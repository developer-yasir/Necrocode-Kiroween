const fs = require('fs');
const path = require('path');

const wordsRaw = JSON.parse(fs.readFileSync(path.join(__dirname, '../words-synced.json'), 'utf8'));

// Exact scale factor between SAPI internal clock and actual 22050Hz WAV duration
const WAV_DURATION = 137.368;
const SAPI_LAST_POS = wordsRaw[wordsRaw.length - 1].Pos; // 187.725
const SCALE = WAV_DURATION / SAPI_LAST_POS;

console.log(`Scaling ${wordsRaw.length} words with factor: ${SCALE.toFixed(6)}`);

// Scale all timestamps to true WAV seconds
const words = wordsRaw.map(w => ({
  Word: w.Word,
  Pos: w.Pos * SCALE
}));

console.log(`First word: ${words[0].Pos.toFixed(3)}s ("${words[0].Word}")`);
console.log(`Last word: ${words[words.length - 1].Pos.toFixed(3)}s ("${words[words.length - 1].Word}")`);

// Group into punchy, natural YouTube CC phrases (2 to 4 words per cue)
const cues = [];
let cur = [];
let cueStart = words[0].Pos;

for (let i = 0; i < words.length; i++) {
  const w = words[i];
  cur.push(w);

  const nextW = words[i + 1];
  const gap = nextW ? (nextW.Pos - w.Pos) : 999;
  const dur = w.Pos - cueStart;

  // YouTube CC dynamic chunking conditions:
  // - Natural speech pause: gap >= 0.40s
  // - Word limit: 3 to 4 words for rapid, clean YouTube cadence
  // - Max duration: 1.8 seconds per cue
  const isPause = gap >= 0.40;
  const isWordLimit = cur.length >= 4;
  const isTimeLimit = dur >= 1.8 && cur.length >= 2;
  const isLast = !nextW;

  if (isPause || isWordLimit || isTimeLimit || isLast) {
    const cueEnd = nextW ? Math.min(nextW.Pos - 0.05, w.Pos + 0.65) : (w.Pos + 1.2);
    const phrase = cur.map(x => x.Word).join(' ');

    cues.push({
      start: cueStart,
      end: Math.max(cueEnd, cueStart + 0.5),
      text: phrase
    });

    cur = [];
    if (nextW) {
      cueStart = nextW.Pos;
    }
  }
}

console.log(`Generated ${cues.length} dynamic YouTube-style caption cues.`);

// Helpers
function toSrtTime(sec) {
  const h = Math.floor(sec / 3600).toString().padStart(2, '0');
  const m = Math.floor((sec % 3600) / 60).toString().padStart(2, '0');
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  const ms = Math.floor((sec % 1) * 1000).toString().padStart(3, '0');
  return `${h}:${m}:${s},${ms}`;
}

function toAssTime(sec) {
  const h = Math.floor(sec / 3600).toString();
  const m = Math.floor((sec % 3600) / 60).toString().padStart(2, '0');
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  const cs = Math.floor((sec % 1) * 100).toString().padStart(2, '0');
  return `${h}:${m}:${s}.${cs}`;
}

// 1. Write subtitles.srt
let srt = '';
cues.forEach((c, idx) => {
  srt += `${idx + 1}\n${toSrtTime(c.start)} --> ${toSrtTime(c.end)}\n${c.text}\n\n`;
});
fs.writeFileSync(path.join(__dirname, '../subtitles.srt'), srt, 'utf8');

// 2. Write subtitles.ass with Authentic YouTube Closed-Caption Design
// Dimensions: 1356 x 762
// Font: Arial (clean modern sans-serif)
// Fontsize: 15 (compact, clear, looks identical to YouTube CC)
// PrimaryColour: &H00FFFFFF (pure white)
// BackColour: &H95000000 (~75% dark black background box)
// BorderStyle: 3 (opaque background box with rounded-style padding)
// Outline: 4 (inner box padding)
// Alignment: 2 (bottom center)
// MarginV: 100 (elevated cleanly above Windows taskbar)
let ass = `[Script Info]
Title: NecroCode Kiroween - YouTube Style Captions
ScriptType: v4.00+
WrapStyle: 0
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.601
PlayResX: 1356
PlayResY: 762

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: YouTubeCC,Arial,15,&H00FFFFFF,&H000000FF,&H00000000,&H95000000,1,0,0,0,100,100,0,0,3,4,0,2,30,30,100,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`;

cues.forEach((c) => {
  ass += `Dialogue: 0,${toAssTime(c.start)},${toAssTime(c.end)},YouTubeCC,,0,0,100,,${c.text}\n`;
});

fs.writeFileSync(path.join(__dirname, '../subtitles.ass'), ass, 'utf8');

console.log('Saved subtitles.srt and subtitles.ass successfully.');

console.log('\n--- Sample Cues Across Timeline ---');
[0, 10, 25, 45, 70, 95, 110].forEach(i => {
  if (cues[i]) {
    console.log(`Cue #${i+1}: [${toSrtTime(cues[i].start)} -> ${toSrtTime(cues[i].end)}] "${cues[i].text}"`);
  }
});
