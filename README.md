# Antariksh Lab

A student-focused space science learning lab. The repository contains four small, self-contained projects built with HTML, CSS, and vanilla JavaScript.

**Try on a phone or laptop:** [Open the live Antariksh Lab](https://broyadav780-netizen.github.io/Antariksh-Lab/)

## Projects

| Project | What it does | Entry point |
|---|---|---|
| KakshaKosh | Source-grounded Orbits and Satellites study kit, source bibliography, original notes, and notebook workflow checklist | [KakshaKosh/](KakshaKosh/) |
| KakshaBoard | Topic tracker, timezone-safe exam countdown, eight flashcards, and a six-question quiz with saved best score and attempt count | [KakshaBoard/](KakshaBoard/) |
| GrahaLok | Responsive canvas solar-system model with planet facts and motion controls | [GrahaLok/](GrahaLok/) |
| UdaanPick | Weighted comparison helper for PSLV, GSLV Mk II, LVM3, and SSLV | [UdaanPick/](UdaanPick/) |

## Run locally

The pages have no package dependencies or build step. Open index.html in a modern browser, or serve the project root over HTTP:

    python -m http.server 8000

Then visit http://localhost:8000.

## Quality checks

With Node.js installed, run:

    node scripts/check-project.mjs

The check validates every local HTML asset link, parses inline JavaScript, and checks every project page. Browser interaction smoke checks should also be performed after UI changes.

GitHub Actions runs this project check on pushes and pull requests.

The current scripted interaction checks exercised KakshaBoard progress/quiz flows, UdaanPick ranking/presets, and GrahaLok selection/controls. KakshaKosh is a source-linked study kit rather than a connected notebook service; source uploads, cited chat, and notebook features require testing in the user's notebook account. Its cited NCERT PDF could not be fetched by the available source checker during this audit, so that source link still needs manual availability review.

## GitHub Pages

GitHub Pages is configured to publish the repository root from main using GitHub Actions. The live URL is listed above.

## Project notes and limitations

- KakshaBoard saves progress in the browser's local storage on that device.
- KakshaBoard persists checked topics, exam date, current flashcard, quiz best score, and completed attempts; clearing site storage removes them.
- GrahaLok scales orbit radii for display; its animation is illustrative and is not a physical ephemeris.
- UdaanPick scores are invented sample values for classroom comparison, not official payload, price, reliability, or flexibility data.
- KakshaKosh includes source links and a study kit. Notebook Studio features and share-link permissions are account-specific and must be checked in the selected notebook product.

## Sources

See [KakshaKosh/](KakshaKosh/) for the study kit and [KakshaKosh/NOTEBOOK.md](KakshaKosh/NOTEBOOK.md) for the eight-source bibliography and [KakshaKosh/class-notes.md](KakshaKosh/class-notes.md) for original revision notes.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please keep factual claims sourced and label illustrative data clearly.
