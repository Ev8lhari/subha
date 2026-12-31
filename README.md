# Beautiful You — Birthday Surprise Website

A no-framework birthday experience designed for GitHub Pages. It works on phones and desktops.

## Personalise the photos
1. Open `assets/photos/`.
2. Add your four photos and name them exactly:
   - `photo1.jpg`
   - `photo2.jpg`
   - `photo3.jpg`
   - `photo4.jpg`
3. Optional background photo: add `background.jpg` to `assets/`. To use it, add this CSS rule to the end of `style.css`:
   `body.lit { background: linear-gradient(#17111dcc,#17111dcc), url("assets/background.jpg") center/cover fixed; }`

Use JPG, PNG or WebP photos. If using PNG/WebP, either convert them to JPG or update the matching image filenames in `index.html`.

## Background music and gallery background
- A gentle original instrumental loop is included at `assets/birthday-ambience.wav`. It starts after she taps the bulb (the first user interaction) and can be paused/resumed with the music button at the bottom-right.
- Add a photo named `gallery-background.jpg` inside `assets/`. It will fill the background of the whole **Beautiful You** gallery section, behind all four gallery photos. A dark overlay keeps the gallery text readable.

## Change the message or name
Open `index.html` in a text editor and search for `Nagasubhashini` or the message paragraphs in the `messageScene` section. Replace the text with your own.

## Publish free with GitHub Pages
1. Sign in at https://github.com and create a **New repository**.
2. Name it `beautiful-you-birthday` (or any name). Set it to **Public** and create it.
3. Upload the contents of this folder (`index.html`, `style.css`, `script.js`, `assets/`, and this README) to the repository root. Do not upload only the ZIP file.
4. Open the repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch **main** and folder **/(root)**, then press **Save**.
7. Wait a minute or two. GitHub will show your live website address in the Pages section, usually:
   `https://YOUR-USERNAME.github.io/beautiful-you-birthday/`

## Notes
- No paid hosting, framework, build step, or API key is needed.
- The Google Fonts import uses an internet connection; fallback fonts are included.
- The 23 celebration button advances once per press and automatically opens the “stepping into 24” surprise on press 23.
- The hoodie-and-jeans character is drawn with CSS, so it does not need a 3D model download.
