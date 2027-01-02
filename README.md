# Integral

A habit tracker in one HTML file. One square per day.

**Use it:** https://teddymilford.github.io/integral/

<img src="screenshots/phone-paper-light.png" width="190" alt="Paper look on a phone in light mode, with example habits"> <img src="screenshots/phone-pad-light.png" width="190" alt="Graph pad look on a phone in light mode, with example habits"> <img src="screenshots/phone-poster-light.png" width="190" alt="Poster look on a phone in light mode, with example habits"> <img src="screenshots/phone-soft-light.png" width="190" alt="Soft look on a phone in light mode, with example habits">

<img src="screenshots/phone-paper-dark.png" width="190" alt="Paper look on a phone in dark mode, with example habits"> <img src="screenshots/phone-pad-dark.png" width="190" alt="Graph pad look on a phone in dark mode, with example habits"> <img src="screenshots/phone-poster-dark.png" width="190" alt="Poster look on a phone in dark mode, with example habits"> <img src="screenshots/phone-soft-dark.png" width="190" alt="Soft look on a phone in dark mode, with example habits">

Paper, Graph pad, Poster and Soft, in light and dark. The habits shown are examples.

<img src="screenshots/desktop-paper-light.png" width="780" alt="Paper look on a wide screen, showing the last 12 months">

- **Yes or no**: tap the circle. Color gets stronger with the streak, full at 7 days.
- **Minutes**: tap the circle to log the goal. Tap it again to change the amount: pick the goal, 15 under or 15 over, or type a number and tap the check. Closing the sheet any other way changes nothing. More minutes, stronger color.
- **Grid**: a habit's grid shows once it is logged today. **Show all grids**, under the list, shows the rest.
- **On a phone**: each habit is one row: name, grid, today's circle. The squares shrink until the page fits on one screen.
- **Any day**: tapping the grid opens today. Hold a square, or right-click it, to open that day.
- **Edit a habit**: tap its name.
- **Stars**: mark the days you finish something.
- **Averages**: one curve per habit, the 4-week average against the goal. The total is beside it.
- **Schedule**: set days, or a number of days a week.
- **Past years**: shown once the log goes back more than a year.
- **Archive**: hides a habit and keeps its log.

Changes to a goal or schedule apply from that day on.

## Looks

There are four. Pick one in Settings, under **Look**. The choice is saved in your browser and is not part of a backup.

- **Paper**: the default. Set like a math paper, with rules in place of cards and numbered habits. Totals are written Σ for days and ∫ for minutes.
- **Graph pad**: days are squares filled in on graph paper, under a title block. In dark mode it is a blueprint.
- **Poster**: heavy sans type, with each habit's total as the largest thing on the page. Days are dots.
- **Soft**: rounded white cards. Totals are shown under Averages only.

All four have a light and a dark version. Settings has Auto, Light and Dark; Auto follows the device. [mockups/styles.html](mockups/styles.html) is the mockup they were chosen from.

To change a look, edit its block at the end of `src/input.css` and rebuild the CSS.

## Name

An integral is a sum over time.

It was first called Habit Minutes. The storage key is still `habit-minutes` so old logs and backups work.

## Data

Data is stored in your browser. There is no account, no server and no sync. Clearing site data erases it.

- **Back up**: Settings, then **Back up**.
- **Restore**: Settings, then **Restore** and choose the file. To paste data or a link, open **More**.

On a phone, add the page to your home screen. It works offline. On an iPhone the home screen app stores its data separately from Safari, so add it before you start logging. Share links open in Safari; to use one in the app, paste it into Settings, under **More**.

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
