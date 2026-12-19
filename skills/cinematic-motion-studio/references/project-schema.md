# Project manifest

The manifest separates approved references from timed shots and final overlays.

```json
{
  "id": "shamsaja-commercial-license",
  "aspectRatio": "9:16",
  "width": 1080,
  "height": 1920,
  "fps": 30,
  "durationSeconds": 60,
  "brand": {
    "name": "شمس أجا",
    "primary": "#08342C",
    "background": "#F7F4ED",
    "accent": "#C5A059",
    "font": "IBM Plex Sans Arabic"
  },
  "references": {
    "characterSheet": "assets/fahad-character-sheet.png",
    "environmentSheet": "assets/cafe-environment-sheet.png",
    "styleFrame": "assets/style-frame-01.png"
  },
  "shots": [
    {
      "id": "shot-01",
      "start": 0,
      "duration": 8,
      "character": "fahad",
      "environment": "cafe",
      "camera": "wide-dolly-in",
      "action": "Fahad opens the cafe in morning light",
      "copy": "تجديد رخصة محلك؟"
    }
  ]
}
```

Shot IDs must be unique. `start + duration` must not exceed `durationSeconds`. Every shot must declare `character` and `environment` when continuity is required.
