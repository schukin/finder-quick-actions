# Quick Actions

Finder Quick Actions (right-click → Quick Actions) for working with DJI mic recordings.

| Action | Accepts | What it does |
| --- | --- | --- |
| **Convert WAV to M4A** | WAV files | Encodes each WAV to AAC `.m4a` (64 kbps, matching DJI exports) next to the original, keeps its dates, checks the new file is the same length, then moves the WAV to the Trash. |
| **Join Audio** | 2+ WAVs or 2+ M4As | Sorts them by filename (DJI names are timestamps) and joins them without re-encoding into `<first file>_joined.<ext>`. Originals are kept. Refuses mixed types or formats. |

## Install

```bash
./install.sh
```

This copies each bundle in `workflows/` into `~/Library/Services` and refreshes the services menu. Re-run it after any edit; the installed copy is what Finder runs.

## Layout

Each `workflows/<Name>.workflow` is an Automator Quick Action whose single "Run Shell Script" step calls the script in its own `Contents/Resources/`. Edit those scripts to change behaviour:

- `workflows/Convert WAV to M4A.workflow/Contents/Resources/wav_to_m4a`
- `workflows/Join Audio.workflow/Contents/Resources/join_audio`

## Requirements

- macOS (`afconvert`, `SetFile`, `trash` are built in)
- Homebrew `ffmpeg` at `/opt/homebrew/bin` (used by Join Audio)
