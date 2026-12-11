# Quick Actions

Finder Quick Actions (right-click → Quick Actions) for working with DJI mic recordings.

| Action | Accepts | What it does |
| --- | --- | --- |
| **Convert WAV to M4A** | WAV files | Encodes each WAV to AAC `.m4a` (64 kbps, matching DJI exports) next to the original, keeps its dates, checks the new file is the same length, then moves the WAV to the Trash. |
| **Join Audio** | 2+ WAVs or 2+ M4As | Sorts them by filename (DJI names are timestamps) and joins them without re-encoding into `<first file>_joined.<ext>`. Originals are kept. Refuses mixed types or formats. |
| **Upload to Fireflies** | M4A files | Asks for each recording's meeting name (default: the filename) and date/time (default: the file's creation date), then has Fireflies.ai import and transcribe it. Fireflies only fetches from a public URL, so the file is served from this Mac through a temporary ngrok tunnel at a random address, closed once Fireflies has downloaded it. |

## Install

```bash
./install.sh
```

This copies each bundle in `workflows/` into `~/Library/Services` and refreshes the services menu. Re-run it after any edit; the installed copy is what Finder runs.

## Layout

Each `workflows/<Name>.workflow` is an Automator Quick Action whose single "Run Shell Script" step calls the script in its own `Contents/Resources/`. Edit those scripts to change behaviour:

- `workflows/Convert WAV to M4A.workflow/Contents/Resources/wav_to_m4a`
- `workflows/Join Audio.workflow/Contents/Resources/join_audio`
- `workflows/Upload to Fireflies.workflow/Contents/Resources/upload_to_fireflies` (dialog: `meeting_dialog.js`)

## Requirements

- macOS (`afconvert`, `SetFile`, `trash` are built in)
- Homebrew `ffmpeg` at `/opt/homebrew/bin` (used by Join Audio)
- Homebrew `ngrok` 3.x at `/opt/homebrew/bin`, signed in (used by Upload to Fireflies)
- `FIREFLIES_API_KEY=...` in `.env` at the repo root (git-ignored). `install.sh` copies it, readable only by you, into the installed Upload to Fireflies bundle.

To test Upload to Fireflies without sending anything, run its script with `FIREFLIES_DRY_RUN=1`: it serves the file and prints the URL, but doesn't call Fireflies.
