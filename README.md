# Magic Colouring Book

A lightweight, touch-first colouring app designed for a 4-year-old and tuned to run smoothly on older/budget Android tablets as well as Samsung FE tablets.

## Features
- **Automatic "Stay Inside the Lines"** (ON by default): Wherever her finger starts touching, the paint stays strictly inside that exact shape — even if she scribbles all over the screen, it won't spill into neighbouring parts or over eyes, wheels, stars, or sprinkles.
- **12 Kid-Friendly Colouring Pages**:
  - **Animals**: Cute Kitty, Unicorn, Happy Dino, Butterfly & Flowers
  - **Princess**: Princess, Fairy Castle, Mermaid
  - **Cars & Go!**: Happy Car, Space Rocket, Choo-Choo Train
  - **Fun**: Birthday Cupcake, Rainbow House
- **Kid-Sized Controls**:
  - Big **Finger Brush** (3 sizes), **Tap-to-Fill Bucket**, **Rainbow Sparkle Brush**, and **Eraser**
  - **16 bright colours** visible at once with no scrolling (adapts automatically to landscape & portrait)
  - **Palm / resting-hand protection**: ignores accidental second touches while colouring
  - **Kid-safe Reset** (asks for a big green checkmark before clearing) + unlimited **Undo**
  - **Auto-saves progress** per picture + **Save Picture** button (downloads a PNG)
  - Gentle optional sound pops & chimes (mute button included)

## How to Put It on Both Tablets

### Option 1: Easiest — Copy `index.html` directly (100% offline, no internet needed)
`index.html` is completely self-contained (zero external libraries or images).
1. Copy `index.html` to the tablet (via USB cable, Google Drive, email, or WhatsApp to yourself).
2. Open it in **Chrome** or **Samsung Internet**.
3. Tap **Pictures** → the **Fullscreen** icon (top right) so the browser bar disappears.

### Option 2: Best Experience — Install as a Fullscreen App ("Add to Home Screen")
If you serve this folder over HTTPS (e.g., free on **GitHub Pages** or **Netlify Drop**):
1. Open the URL once in **Chrome** or **Samsung Internet** on each tablet.
2. Tap the browser menu (**⋮**) → **Add to Home screen** / **Install app**.
3. It now launches fullscreen like a real native app with its own icon and works **100% offline** afterwards!

### Option 3: Quick Test on Your PC / Local Wi-Fi
From this folder on your PC, run:
```powershell
npx serve .
```
(or `python -m http.server 8080`) and open `http://<your-pc-ip>:8080` in Chrome on the tablet.
