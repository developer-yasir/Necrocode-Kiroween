import { NextResponse } from 'next/server';
import { analyzeLegacyCode } from '@/lib/analyzer';
import { resurrectLegacyCode } from '@/lib/engine';
import { SupportedSourceLanguage, SupportedTargetLanguage, TargetArchitecture } from '@/lib/types';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      code,
      sourceLanguage,
      targetLanguage = 'TypeScript',
      targetArchitecture = 'REST_API',
      apiKey,
    } = body;

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: 'Source code is required' }, { status: 400 });
    }

    // Step 1: Deep Static AST & Vulnerability Analysis
    const analysis = analyzeLegacyCode(code, sourceLanguage as SupportedSourceLanguage);

    // Step 2: Spec Generation, Modern Synthesis & Parity Simulation
    const result = await resurrectLegacyCode({
      code,
      sourceLanguage: analysis.detectedLanguage,
      targetLanguage: targetLanguage as SupportedTargetLanguage,
      targetArchitecture: targetArchitecture as TargetArchitecture,
      analysis,
      apiKey,
    });

    return NextResponse.json({ success: true, result });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Resurrection failed' }, { status: 500 });
  }
}
