# Helping with Himal Walk

Himal Walk lets anyone walk real Himalayan trails in a browser, for free. You don't need to write code to make it better. Much of what it still lacks is known best by people who live and work on these trails.

Write in English, Nepali, French or German, whichever is easiest.

## If you know the treks

No code needed: [open an issue](https://github.com/utsabpanta/himal-walk/issues/new/choose) and fill in one of the short forms. You need a free GitHub account. Issues are public, so leave out phone numbers and anything private.

- **Lodge owners:** tell us if your lodge has closed, moved, changed its name, is missing, or should come off. The names come from public maps, so please correct [OpenStreetMap](https://www.openstreetmap.org/) too if you can. Then every map gets it right.
- **Guides and porters:** the guide in the app, Maya, is made up, and no working guide has checked what Maya says yet. All the lines are in [`src/guide.js`](src/guide.js). Tell us what you would say differently.
- **People from Gurung, Nubri, Sherpa and the other communities on the way:** tell us where a custom, a dance, a dress, a house or a name is wrong. Nobody who dances these dances has checked them yet.
- **Nepali speakers:** the app has no Nepali version yet. Names of villages and peaks in Devanagari would be a good start.
- **French and German speakers:** the Manaslu pages have not been read by a native speaker.

## If you write code

Start with the [README](README.md). It says how to run the app, where things are and how to test.

1. For anything larger than a small fix, open an issue first, so that nobody works for nothing.
2. Make a branch in your own copy, change one thing, and run `npm test`.
3. Open a pull request and say what a visitor will notice.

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
