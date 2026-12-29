# Integral

A habit tracker in one HTML file. One square per day.

**Use it:** https://teddymilford.github.io/integral/

<img src="screenshots/phone-light.png" width="300" alt="The app on a phone in light mode, with example habits"> <img src="screenshots/phone-dark.png" width="300" alt="The app on a phone in dark mode, with example habits">

The habits shown are examples.

- **Minutes**: tap to add minutes, or type the day's total. More minutes, stronger color.
- **Yes or no**: mark the day done. Color gets stronger with the streak, full at 7 days.
- **Schedule**: set days, or a number of days a week. Weekly goals count streaks in weeks.
- **Averages**: per week, over 4 weeks, 12 months and all time. Skipped days count as zero.
- **Past years**: shown once the log goes back more than a year.
- **Archive**: hides a habit and keeps its log.

Changes to a goal or schedule apply from that day on.

## Name

An integral is a sum over time.

It was first called Habit Minutes. The storage key is still `habit-minutes` so old logs and backups work.

## Data

Data is stored in your browser. There is no account, no server and no sync. Clearing site data erases it.

- **Back up**: Settings, then **Download JSON** or **Copy data**.
- **Restore**: Settings, then choose the file or paste the data.

On a phone, add the page to your home screen. It works offline. On an iPhone the home screen app stores its data separately from Safari, so add it before you start logging. Share links open in Safari; to use one in the app, paste it into Settings.

## Fork it

1. Fork this repo.
2. In your fork, go to Settings, then Pages, and deploy from the root of `main`.

The app is `index.html`. If you change any Tailwind classes or `src/input.css`, rebuild the CSS (needs Node):

    node src/build.mjs

That runs the Tailwind CLI and writes the result into the page. The command inside it is:

    npx tailwindcss@3.4.17 -c src/tailwind.config.js -i src/input.css --content index.html -o out.css --minify

If you change what the page loads offline, bump the cache name in `sw.js`.

## Logo

h̄, the mean of h, for habit. All the versions drawn:

<img src="logos/1-table.png" width="80" alt="1-table"> <img src="logos/2-qed.png" width="80" alt="2-qed"> <img src="logos/3-power.png" width="80" alt="3-power"> <img src="logos/4-sigma.png" width="80" alt="4-sigma"> <img src="logos/5-integral.png" width="80" alt="5-integral"> <img src="logos/6-streak.png" width="80" alt="6-streak"> <img src="logos/7-tally.png" width="80" alt="7-tally"> <img src="logos/8-night.png" width="80" alt="8-night"> <img src="logos/a-hbar.png" width="80" alt="a-hbar"> <img src="logos/b-hmean.png" width="80" alt="b-hmean"> <img src="logos/c-xbar.png" width="80" alt="c-xbar"> <img src="logos/d-mu.png" width="80" alt="d-mu"> <img src="logos/e-bracket.png" width="80" alt="e-bracket"> <img src="logos/f-sumn.png" width="80" alt="f-sumn"> <img src="logos/g-hbar-night.png" width="80" alt="g-hbar-night"> <img src="logos/h-hbar-rust.png" width="80" alt="h-hbar-rust"> <img src="logos/i-hmean-blue.png" width="80" alt="i-hmean-blue"> <img src="logos/j-hmean-night.png" width="80" alt="j-hmean-night"> <img src="logos/k-hmean-sky.png" width="80" alt="k-hmean-sky"> <img src="logos/l-sumbar.png" width="80" alt="l-sumbar"> <img src="logos/m-sumt.png" width="80" alt="m-sumt"> <img src="logos/n-sumh.png" width="80" alt="n-sumh"> <img src="logos/o-sum-night.png" width="80" alt="o-sum-night"> <img src="logos/p-q3.png" width="80" alt="p-q3">
