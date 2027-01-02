# Helping with Himal Walk

Himal Walk lets anyone walk real Himalayan trails in a browser, for free. You don't need to write code to make it better. Much of what it still lacks is known best by people who live and work on these trails.

Write in English, Nepali, French or German, whichever is easiest.

## If you know the treks

No code needed: [open an issue](https://github.com/utsabpanta/himal-walk/issues/new/choose) and fill in one of the short forms. They are in English and simple Nepali. The Nepali has not been checked by a Nepali speaker yet, so please correct it too. You need a free GitHub account. Issues are public, so leave out phone numbers and anything private.

- **Lodge owners:** tell us if your lodge has closed, moved, changed its name, is missing, or should come off. The names come from public maps, so please correct [OpenStreetMap](https://www.openstreetmap.org/) too if you can. Then every map gets it right.
- **Guides and porters:** the guide in the app, Maya, is made up, and no working guide has checked what Maya says yet. All the lines are in [`src/guide.js`](src/guide.js), and what porters, villagers and tea house hosts say is in [`src/people.js`](src/people.js). If you speak Nepali, please check those. Tell us what you would say differently.
- **Gurung, Magar, Tamang, Kutang, Nubri and Sherpa people, the people of Samdo, and everyone else who lives along the way:** tell us where a custom, a dance, a dress, a house or a name is wrong. Nobody who dances these dances has checked them yet.
- **Nepali speakers:** the app has no Nepali version yet. Names of villages and peaks in Devanagari would be a good start.
- **French and German speakers:** the Manaslu pages have not been read by a native speaker.

**What happens next:** somebody who looks after Himal Walk reads it, may ask you a question under it, and changes the app or says why not. GitHub sends you a mail when there is an answer. If a lodge owner asks for their lodge to come off, it comes off.

## If you only want to change some words

Open the file on GitHub, like [`src/guide.js`](src/guide.js) or [`pages/content.mjs`](pages/content.mjs), and press the pencil at the top right. GitHub makes a copy for you. Change the words, press "Commit changes", and then "Propose changes" and "Create pull request". Nothing goes live until somebody has looked at it, so you can't break anything.

## If you write code

Start with the [README](README.md). It says how to run the app, where things are and how to test.

1. For anything larger than a small fix, open an issue first, so that nobody works for nothing.
2. Press "Fork" on GitHub to get your own copy, and fetch it:
   ```sh
   git clone https://github.com/YOUR-NAME/himal-walk.git
   cd himal-walk
   git switch -c a-short-name-for-your-change
   ```
3. Change one thing, and look at it with `python3 -m http.server 8000` (on Windows: `py -m http.server 8000`).
4. Run `npm run quick`. It needs Node 22 and Python 3, and nothing else, on Linux, Mac or Windows. On Linux, run the part of `npm test` that your change touches too: the README has a table. On a Mac or on Windows, leave those out and say so.
5. Save it and send it to your copy:
   ```sh
   git commit -am "What changes, in plain words"
   git push -u origin a-short-name-for-your-change
   ```
6. GitHub now shows a button, "Compare & pull request". Press it, and say what a visitor will notice.

**What happens next:** the quick tests run by themselves. Somebody reads your change, runs the drawing tests, and may ask for something. Once it is merged, it is live a few minutes later.

Good first things: names in Devanagari, a fix from an open issue, better words for a screen reader, or faster loading on a slow phone.

The app uses no libraries while it runs, and no build step. Please keep it that way, because it has to open fast on a cheap phone.

## What we hold to

- **Say what is real.** Anything made up is called made up, in the app.
- **Real businesses stay neutral.** Every lodge has the same signboard and the same card. None is called open, good or recommended.
- **Safety has a source.** Advice on altitude, permits and danger names an official or medical source and the day it was read. No doses of medicine, ever.
- **Respect.** No religious dances, no caricatures, and nothing about how people here behave unless a source or someone from there says so. If people from a place ask for a change to how it is shown, they come first.
- **Privacy.** No cookies, no trackers, no accounts. Progress stays on the visitor's device.
- **Be kind.** Talk to others here as you would in a lodge dining room. Comments that demean people are removed.

## Whose work is whose

What you send is published under the [MIT licence](LICENSE), like the rest of the code, and by sending it you agree to that. Only send what you made yourself or may pass on, and name the source of any data, font, picture or sound. What is in this repository, and on which terms, is in [NOTICE.md](NOTICE.md).

To report a security problem, use "Report a vulnerability" on the repository's Security tab if it is there. Otherwise open an issue that says only that you found one, without the details.
