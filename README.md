# Fresh Harvest — CW-06
Thirunavukkarasu Palaniappa | Graduate

## Run
Install Node.js, open this folder in a terminal, run `npm install`, then `npm start`. Run `npm test -- --watchAll=false` separately. The project uses the course's legacy React API.

## Deploy
Create an empty public GitHub repository. Set homepage in package.json to your actual https://USERNAME.github.io/REPOSITORY URL. Run git init, git add ., git commit -m "CW-06 React", git branch -M main, git remote add origin YOUR_REPOSITORY_URL, git push -u origin main, then npm run deploy. In GitHub Settings > Pages choose gh-pages branch and /(root). Verify the live URL before submitting it with the source and reflections to i-college.

## Manual checks (expected, not observed)
- Initial count 0; three clicks produce 3.
- All: 8 items; Fruit: 4; Vegetables: 4.
- All + APP: Apple and Pineapple; Vegetables + APP: empty.
- Search [ produces no results, not an exception.
- Reset restores all eight items. Tab through controls and verify visible focus.
- Check browser console and mobile layout.

## Graduate optional performance exercise
Compare baseline filtering with a memoized filter using a partner-supplied dataset and interaction sequence. Predict that repeated identical inputs may benefit from caching, while changed inputs may not. Use the same build mode, browser and machine, warm up both variants, alternate order, collect at least 10 trials each, and record raw timings, median and spread. Separately record render counts and DOM mutations. A lack of improvement falsifies the predicted benefit for that workload. Repeat with a partner-selected counterexample. No measurements are supplied here; collect your own.

## Before submission
Review reflection drafts, complete learning hub activities yourself, run tests, and record actual observations. The starter produce dataset was not included in the supplied instructions; this project uses eight unique sample names. Compare against the official starter if exact records are required. No live URL or runtime test results are claimed.
# cw6-web-
