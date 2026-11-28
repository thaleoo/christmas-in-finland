# Christmas in Finland

An interactive website about Finnish Christmas traditions, made for an English class.
It is narrated by the six team members: **Thaleo, Sam, Cristian, Sender, Elifelec and Santiago**.

It is a static site built with [Astro](https://astro.build). There is no backend and no database.

---

## 1. Install and run on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install        # once, to download the dependencies
npm run dev        # starts the site at http://localhost:4321/christmas-in-finland/
```

Leave `npm run dev` running and edit the files. The browser updates by itself.

To test the final version:

```bash
npm run build      # creates the final site in the dist/ folder
npm run preview    # shows that final site
```

## 2. Add the team's recordings

1. Each person records their 4 lines. The words are in `src/data/narration.ts`, and the list of who says what is in `public/audio/README.txt`.
2. Save each recording as **MP3** with its line number: `line-01.mp3`, `line-02.mp3` … `line-24.mp3`.
3. Put the files in `public/audio/`.
4. Restart `npm run dev`, or run `npm run build` again.

The site checks which files exist when it is built. Lines with a recording get a working play button. Lines without one say "Recording not added yet" and show the transcript. The "Who speaks where" section counts how many recordings each person has added.

Recording tips: use a phone in a quiet room, keep it about 20 cm from your mouth, and leave half a second of silence at the start and the end. If your phone saves `.m4a`, convert it to `.mp3` with a free converter.

## 3. Change names, speakers or text

| What to change | File |
| --- | --- |
| Names, colors, optional photos | `src/data/speakers.ts` |
| The 24 narration lines, and who says each one | `src/data/narration.ts` |
| On-screen text: timeline, traditions, food, Christmas Eve, map, sources | `src/data/content.ts` |
| Chapter layout | `src/pages/index.astro` |
| Colors, fonts, spacing | `src/styles/global.css` |
| Interactions (audio, tabs, candles, snow) | `src/scripts/main.ts` |

To change who says a line, edit its `speaker:` value (`s1` = Thaleo … `s6` = Santiago). The participation table updates by itself.

To add a photo, put the image in `public/speakers/` and add `photo: 'name.jpg'` to that person in `speakers.ts`.

## 4. Publish on GitHub Pages

1. Create a repository on GitHub called `christmas-in-finland` and upload this folder (without `node_modules` and `dist`).
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to the `main` branch. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
4. The site will be at `https://<your-user>.github.io/christmas-in-finland/`.

If the repository has another name, or your GitHub user is not `mrnova-code`, change `SITE_URL` and `BASE_PATH` in `astro.config.mjs`.

For the classroom, you can also open the site without internet: run `npm run build`, then `npm run preview`, and open the address it shows.

## 5. Accessibility

- Audio never plays by itself. Every voice has a transcript.
- Everything works with the keyboard. The timeline and traditions lists use the arrow keys, and Esc closes the chapter menu.
- Snow and animations turn off when the computer is set to "reduce motion", and snow has an on/off button.
- Speakers are identified by name, number and color, never by color alone.
