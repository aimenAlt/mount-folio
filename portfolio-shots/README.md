# Ramblett portfolio shots

Real app views rendered from the Ramblett web export (main a05be0bb2) with made-up demo data. No mockups, no edited UI, no frames, captions or shadows. Background is the photo set in every file.

| File | Device | Pixels | Theme | Background |
| --- | --- | --- | --- | --- |
| R2-web-light.png | Web, 1440 x 900 at 2x | 2880 x 1800 | Light | Photo, Morning |
| R2-web-dark.png | Web, 1440 x 900 at 2x | 2880 x 1800 | Dark | Photo, Late night |
| R3-web-light.png | Web, 1440 x 900 at 2x | 2880 x 1800 | Light | Photo, Morning |
| R3-web-dark.png | Web, 1440 x 900 at 2x | 2880 x 1800 | Dark | Photo, Late night |

## What is on screen

- R2: Home with the result card (one event, one to-do, one note) above six to-dos.
- R3: Calendar week with five events (Piano, two Swim practices, Dentist, Book fair) and one to-do.

## Where these fall short of the brief

- R2 shows one event, not two or three. Home lists to-dos plus what the last capture made; no existing demo state puts more events on Home.
- R2 and R3 use two different made-up data sets, so the Dentist time differs between them.
- The web app's own shortcut badges ("N" in the capture box, "/" beside Search) are visible. They are part of the real UI and were not removed.

## Skipped, and why

Captured in a cloud container with no simulator, emulator or backend.

- R1, R8 (iPhone recordings), R4, R5, D1, D2, D3 (iPhone shots): need an iOS 26 simulator on the Mac. Web renders are not allowed for iPhone.
- R6, R7 (Android): need the emulator on the Mac.
- R9 (web capture recording): needs the DEV backend. Without it the export uses a stand-in that returns canned results, which would fake the sort.
