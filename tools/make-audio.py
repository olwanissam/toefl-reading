"""Makes the recordings in audio/ from the text in js/content/mock.

Needs Node, ffmpeg and Piper (pip install piper-tts), plus four free voices in one folder:
john, kristin, cori and vctk (.onnx and .onnx.json, renamed to those short names) from
https://huggingface.co/rhasspy/piper-voices

    python tools/make-audio.py VOICES_FOLDER [--all]

Without --all, only recordings whose text or voice has changed are made again.
"""
import hashlib, json, pathlib, subprocess, sys

from piper_tts import PiperVoice, SynthesisConfig

ROOT = pathlib.Path(__file__).resolve().parent.parent
VOICES = {  # name: (model, speaker, speed; above 1 is slower)
    "usm": ("john", None, 1.05), "usf": ("kristin", None, 1.05), "ukf": ("cori", None, 1.05),
    "ukm": ("vctk", "p226", 1.15), "aum": ("vctk", "p374", 1.15), "caf": ("vctk", "p303", 1.15),
}
PAUSE, AFTER_INTRO, EDGE = 0.45, 1.0, 0.25
folder, everything = pathlib.Path(sys.argv[1]), "--all" in sys.argv
script = f"import('{(ROOT / 'js/content/mock/index.js').as_uri()}').then((m) => console.log(JSON.stringify(m.recordings())))"
jobs = json.loads(subprocess.run(["node", "-e", script], capture_output=True, text=True, check=True).stdout)
index_file = ROOT / "audio/index.json"
index = json.loads(index_file.read_text()) if index_file.exists() else {}
index_file.parent.mkdir(exist_ok=True)
loaded = {}


def speak(name, text):
    model, speaker, speed = VOICES[name]
    voice = loaded.get(model) or loaded.setdefault(model, PiperVoice.load(folder / f"{model}.onnx"))
    speaker_id = voice.config.speaker_id_map[speaker] if speaker else None
    config = SynthesisConfig(speaker_id=speaker_id, length_scale=speed)
    rate = voice.config.sample_rate
    gap = b"\0\0" * int(rate * 0.18)
    return rate, gap.join(chunk.audio_int16_bytes for chunk in voice.synthesize(text, config))


for job in jobs:
    key = hashlib.sha256(json.dumps([job["lines"], [VOICES[v] for v, _ in job["lines"]]]).encode()).hexdigest()[:16]
    target = ROOT / job["file"]
    if not everything and target.exists() and index.get(job["file"], {}).get("key") == key:
        continue
    pieces, rate = [], 22050
    for i, (name, text) in enumerate(job["lines"]):
        rate, sound = speak(name, text)
        if i:
            pieces.append(b"\0\0" * int(rate * (AFTER_INTRO if i == 1 and job.get("intro") else PAUSE)))
        pieces.append(sound)
    edge = b"\0\0" * int(rate * EDGE)
    raw = edge + b"".join(pieces) + edge
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", "-",
                    "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-b:a", "40k", str(target)], input=raw, check=True)
    index[job["file"]] = {"key": key, "seconds": round(len(raw) / 2 / rate, 1)}
    print(job["file"], index[job["file"]]["seconds"], flush=True)

wanted = {job["file"] for job in jobs}
index_file.write_text(json.dumps({k: v for k, v in sorted(index.items()) if k in wanted}, indent=1) + "\n")
print("total seconds", round(sum(v["seconds"] for v in index.values())))
