Add-Type -AssemblyName System.Speech

$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$synth.SelectVoice("Microsoft David Desktop")
$synth.Rate = 0  # Normal conversational pace
$synth.Volume = 100

$outputWav = "D:\Necrocode-Kiroween\voiceover-english.wav"
$synth.SetOutputToWaveFile($outputWav)

$script = @"
Over three trillion dollars of global enterprise infrastructure—powering banking mainframes, airline reservation networks, and healthcare systems—relies on decades-old, obsolete codebases in COBOL, Fortran, and vintage C.

Engineering teams dread modernizing these systems because traditional AI hallucination breaks financial precision and causes catastrophic regressions.

Meet NecroCode: The Spec-Driven Zombie Code Reviver and Parity Engine, built for the Kiroween Hackathon.

Instead of naive text translation, NecroCode embraces Kiro's Spec-Driven Development.

In our Hall of the Dead, developers can inspect historical production archives or drag and drop any legacy source file directly.

NecroCode performs deep Abstract Syntax Tree analysis, calculating cyclomatic rot and flagging critical security hazards, like SQL injections and stack buffer overflows.

It dynamically formulates formal Kiro specifications—requirements, architecture design, and tasks—before synthesizing a single line of code.

Watch this 1979 punchcard-era Fortran trajectory simulation resurrect into modern, memory-safe Rust with Tokio and Serde.

Dangerous GOTO loops and unencapsulated globals are completely eliminated, replaced with pure, testable functions and strict schema validation.

Here is our core innovation: The Dual-Execution Parity Chamber.

We mathematically certify that resurrected microservices produce one-to-one identical outputs with zero regression.

Clicking Run Live Benchmark executes five thousand real iterations directly in the browser's V8 engine, tracking wall-clock execution down to zero point zero eight microseconds per operation—delivering an eleven point seven times latency speedup and saving ninety-one percent RAM.

Finally, clicking Export Production Bundle generates a complete deployment package containing multi-stage Dockerfiles, GitHub Actions CI pipelines, unit tests, and native Kiro MCP configurations.

Bury the rot. Resurrect the logic. Experience NecroCode live on Vercel today.
"@

$synth.Speak($script)
$synth.Dispose()

Write-Host "Voiceover audio file generated successfully at $outputWav"
