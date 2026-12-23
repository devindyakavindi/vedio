# Documentary cutting room

A video editor for documentaries that runs in the browser, on computers and phones.
Plain HTML, CSS and JavaScript: no build step, no server code, no database.

## Features

- Eight-track timeline: titles, subtitles, overlay, B-roll, main film, narration, music, sounds
- Keyframes for zoom, position, rotation, transparency and volume
- Colour grading with scopes
- Face and number-plate cover that can follow a moving area
- Cut pauses out of speech, and time subtitles to a voice from a pasted script
- Journey lines, arrows, circles and spotlights drawn on the picture
- Built-in sound effects and music beds, with beat marks to cut to
- Export of the whole film or one chapter
- Split, trim, freeze frame, speed, crop, split screen, green screen, transitions
- 19 picture effects and 16 video effects (WebGL)
- Lower thirds, chapter cards, quotes, end credits, .srt import and export
- Narration recording with a script on screen; music lowers under the voice
- A source list that shows which rights are not verified yet
- Guided tour and searchable help
- Exports MP4 or WebM, depending on the browser

## Run it on your computer

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

## Put it online with GitHub Pages

1. Push these files to the `main` branch.
2. Open **Settings > Pages**.
3. Under **Source** choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. The site appears at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

On a phone, open that address and choose **Install app** (Chrome) or **Share > Add to Home Screen** (iPhone).

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page structure and dialogs |
| `style.css` | Design and phone layout |
| `editor.js` | Timeline, playback, effects, export, guide |
| `scenes.js` | Drawn pictures for the sample film |
| `sw.js`, `manifest.webmanifest`, `icon-512.png` | Offline use and home-screen icon |

In `editor.js`, `FX` lists the effects: add one entry to add an effect. `SFX` and `MUS` list the sounds, and `KP` the settings that take keyframes. `HELP` and `TOUR` hold the guide text.

## Good to know

- Projects and footage stay in each visitor's browser (IndexedDB). Nothing is uploaded.
- Export plays the film once, so it takes as long as the film. Keep the page in front.
- Fonts load from Google Fonts; without internet the system fonts are used.
- The sample film's people and places are invented.
