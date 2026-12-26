import asyncio
import edge_tts
from pathlib import Path

TEXT = Path("scripts/narration.txt").read_text(encoding="utf-8").strip()
VOICE = "en-IN-NeerjaNeural"
RATE = "-4%"

async def main():
    Path("out/audio").mkdir(parents=True, exist_ok=True)
    communicate = edge_tts.Communicate(TEXT, VOICE, rate=RATE, volume="+0%", pitch="+0Hz")
    await communicate.save("out/audio/narration.mp3")
    print("Created out/audio/narration.mp3 using", VOICE)

asyncio.run(main())
