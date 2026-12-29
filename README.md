# Habit Minutes

A habit tracker on one page. Each habit gets a year of squares, one per day.

- **Minutes habits** (reading, practice, study): log how long you spent. More minutes make a stronger color.
- **Yes or no habits**: mark the day done. The color gets stronger as the streak grows, and is full from 7 days in a row. Days you didn't plan don't break a streak.

## Your data

Everything you log stays in your browser. There is no account, nothing is sent anywhere, and it does not sync between devices or browsers.

Clearing site data erases your log, so back it up now and then: open **Settings**, then **Download JSON** or **Copy data**. To restore, paste the contents into the box in Settings and choose **Merge into mine** or **Replace mine**.

**On a phone:** add the page to your home screen and it opens full screen and works offline. On an iPhone, the home screen app keeps its data separate from Safari, so add it first and then start logging there. Share links open in Safari; to use one in the app, paste it into Settings.

## Fork it

1. Fork this repo.
2. In your fork, go to Settings, then Pages, and deploy from the root of `main`.

The app is `index.html`. If you change any Tailwind classes or `src/input.css`, rebuild the CSS (needs Node):

    node src/build.mjs

That runs the Tailwind CLI and writes the result into the page. The command inside it is:

    npx tailwindcss@3.4.17 -c src/tailwind.config.js -i src/input.css --content index.html -o out.css --minify

If you change what the page loads offline, bump the cache name in `sw.js`.
