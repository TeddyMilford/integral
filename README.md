# Habit Minutes

A habit tracker on one page. Each habit gets a year of squares, one per day.

**Use it:** https://teddymilford.github.io/habit-minutes/

<img src="screenshots/phone-light.png" width="300" alt="The app on a phone in light mode, with example habits"> <img src="screenshots/phone-dark.png" width="300" alt="The app on a phone in dark mode, with example habits">

The habits shown are examples.

- **Minutes habits**: log how long you spent. Each tap adds to the day, or type the day's total. More minutes make a stronger color.
- **Yes or no habits**: mark the day done. The color gets stronger as the streak grows, and is full from 7 days in a row. Days you didn't plan don't break a streak.
- **Set days or times a week**: plan certain days, or aim for a number of days a week. With a weekly goal, the streak counts weeks.
- **Averages**: each habit's average week over 4 weeks, 12 months and all time. Skipped days count as zero.
- **Older years**: once your log goes back more than a year, you can pick any year to see it.
- **Archive**: put a habit away and keep its log. Restore it any time.

Changing a goal or the planned days only counts from that day on.

## Your data

Everything you log stays in your browser. There is no account, nothing is sent anywhere, and it does not sync between devices or browsers.

Clearing site data erases your log, so back it up now and then: open **Settings**, then **Download JSON** or **Copy data**. To restore, open **Settings** and choose the backup file, or paste copied data.

**On a phone:** add the page to your home screen and it opens full screen and works offline. On an iPhone, the home screen app keeps its data separate from Safari, so add it first and then start logging there. Share links open in Safari; to use one in the app, paste it into Settings.

## Fork it

1. Fork this repo.
2. In your fork, go to Settings, then Pages, and deploy from the root of `main`.

The app is `index.html`. If you change any Tailwind classes or `src/input.css`, rebuild the CSS (needs Node):

    node src/build.mjs

That runs the Tailwind CLI and writes the result into the page. The command inside it is:

    npx tailwindcss@3.4.17 -c src/tailwind.config.js -i src/input.css --content index.html -o out.css --minify

If you change what the page loads offline, bump the cache name in `sw.js`.

## Logo

The logo is h̄, the mean of h, for habit. These are all the versions that were drawn:

<img src="logos/1-table.png" width="80" alt="1-table"> <img src="logos/2-qed.png" width="80" alt="2-qed"> <img src="logos/3-power.png" width="80" alt="3-power"> <img src="logos/4-sigma.png" width="80" alt="4-sigma"> <img src="logos/5-integral.png" width="80" alt="5-integral"> <img src="logos/6-streak.png" width="80" alt="6-streak"> <img src="logos/7-tally.png" width="80" alt="7-tally"> <img src="logos/8-night.png" width="80" alt="8-night"> <img src="logos/a-hbar.png" width="80" alt="a-hbar"> <img src="logos/b-hmean.png" width="80" alt="b-hmean"> <img src="logos/c-xbar.png" width="80" alt="c-xbar"> <img src="logos/d-mu.png" width="80" alt="d-mu"> <img src="logos/e-bracket.png" width="80" alt="e-bracket"> <img src="logos/f-sumn.png" width="80" alt="f-sumn"> <img src="logos/g-hbar-night.png" width="80" alt="g-hbar-night"> <img src="logos/h-hbar-rust.png" width="80" alt="h-hbar-rust"> <img src="logos/i-hmean-blue.png" width="80" alt="i-hmean-blue"> <img src="logos/j-hmean-night.png" width="80" alt="j-hmean-night"> <img src="logos/k-hmean-sky.png" width="80" alt="k-hmean-sky"> <img src="logos/l-sumbar.png" width="80" alt="l-sumbar"> <img src="logos/m-sumt.png" width="80" alt="m-sumt"> <img src="logos/n-sumh.png" width="80" alt="n-sumh"> <img src="logos/o-sum-night.png" width="80" alt="o-sum-night"> <img src="logos/p-q3.png" width="80" alt="p-q3">
