MANHATTAN FREEFLIGHT — OFFLINE ELECTRON PROJECT
================================================

TARGET
- Electron: 22.3.27 (pinned exactly in package.json)
- Windows x64
- Intended for packaging as a Windows portable EXE and testing in Winlator.
- No network requests, remote maps, web APIs, or online assets at runtime.

BUILD ON A WINDOWS OR LINUX PC
1. Install Node.js 18.x (recommended for this Electron generation).
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:
     npm install
     npm start
5. Build the Windows portable package:
     npm run dist

Output:
     dist/Manhattan-Freeflight-0.2.0-Win64.exe

IMPORTANT
- The ZIP is source code, not the finished EXE. Electron and dependencies must be installed once to build it.
- After packaging, the app runs locally without internet.
- This is an early procedural-city foundation. It does not contain licensed NYC photogrammetry or true scanned 4K building assets yet.
- For Winlator, try the portable EXE with a Windows x64 container. Performance depends heavily on the device and Winlator graphics backend.

CONTROLS
Keyboard:
  W/A/S/D: fly
  Mouse: look
  Space/C: rise/descend
  Shift: boost
  Ctrl: slow
  Q/E: roll
  R: reset altitude
  Esc: release mouse

Gamepad:
  Left stick: move/strafe
  Right stick: look
  A/Cross: rise
  B/Circle: descend
  X/Square: boost
  Y/Triangle: reset position
  LB: slow
  RB: boost

All city geometry is generated locally by the app. No NPCs, traffic, or building collision are implemented.
