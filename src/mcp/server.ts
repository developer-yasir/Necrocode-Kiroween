import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { analyzeLegacyCode } from '../lib/analyzer';
import { resurrectLegacyCode } from '../lib/engine';
import { SupportedSourceLanguage, SupportedTargetLanguage, TargetArchitecture } from '../lib/types';

/**
 * NecroCode Native MCP Server for Kiro IDE
 * Exposes Spec-Driven Legacy Code Modernization Tools to Kiro Agents
 */

const server = new Server(
  {
    name: 'necrocode-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register MCP Tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'analyze_legacy_code',
        description: 'Analyzes any legacy source code file (COBOL, Fortran, C, PHP4, Python 2, etc.), detects syntax, extracts business rules, and audits vulnerabilities.',
        inputSchema: {
          type: 'object',
          properties: {
            code: { type: 'string', description: 'The source code content to analyze' },
            hintedLanguage: { type: 'string', description: 'Optional language hint' },
          },
          required: ['code'],
        },
      },
      {
        name: 'resurrect_code_with_specs',
        description: 'Transforms legacy code into modern typed code (TypeScript, Python, Rust, Go) and generates formal Kiro specs (requirements.md, design.md, tasks.md) with parity verification.',
        inputSchema: {
          type: 'object',
          properties: {
            code: { type: 'string', description: 'The legacy code to resurrect' },
            targetLanguage: {
              type: 'string',
              enum: ['TypeScript', 'Python', 'Rust', 'Go'],
              description: 'Desired modern target language',
            },
            targetArchitecture: {
              type: 'string',
              enum: ['REST_API', 'Library', 'CLI'],
              description: 'Target architecture style',
            },
          },
          required: ['code', 'targetLanguage'],
        },
      },
    ],
  };
});

// Handle Tool Calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === 'analyze_legacy_code') {
      const code = String(args?.code || '');
      const hint = args?.hintedLanguage as SupportedSourceLanguage | undefined;
      const analysis = analyzeLegacyCode(code, hint);

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(analysis, null, 2),
          },
        ],
      };
    }

    if (name === 'resurrect_code_with_specs') {
      const code = String(args?.code || '');
      const targetLanguage = (args?.targetLanguage || 'TypeScript') as SupportedTargetLanguage;
      const targetArchitecture = (args?.targetArchitecture || 'REST_API') as TargetArchitecture;

      const analysis = analyzeLegacyCode(code);
      const result = await resurrectLegacyCode({
        code,
        sourceLanguage: analysis.detectedLanguage,
        targetLanguage,
        targetArchitecture,
        analysis,
      });

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                resurrectedCode: result.resurrectedCode,
                unitTestsCode: result.unitTestsCode,
                kiroSpecs: result.specs,
                parity: result.parity,
              },
              null,
              2
            ),
          },
        ],
      };
    }

    throw new Error(`Unknown tool: ${name}`);
  } catch (error: any) {
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text: `Error executing ${name}: ${error.message}`,
        },
      ],
    };
  }
});

async function run() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('NecroCode MCP Server running on stdio');
}

run().catch((err) => {
  console.error('Fatal MCP Server error:', err);
  process.exit(1);
});
