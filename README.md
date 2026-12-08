# Typist

Typist is a webpage that tests your typing skills against a timer, with a words mode and a sentences mode.

It was built as a final demo project, to practice and test understanding of the JavaScript covered during the semester.

<!-- Live version: https://mischievousploy.github.io/TypistProject/ (uncomment once GitHub Pages is enabled) -->

![Words mode after a finished round](screenshot.png)

## What it does

Type the text on screen before the timer runs out. At the end of a round, the page shows your score, your words per second and a history of scores from previous sessions.

## JavaScript concepts used

- Fetch API to load quotes for sentences mode
- `localStorage` to keep the score history between sessions
- DOM manipulation to update the text, score, timer and result message
- Event handling for typing input and buttons
- Timers for the countdown

## Needs work

- Sentences mode often fetches quotes of two or more sentences, so the amount of text varies a lot between rounds.
- Words mode does not yet color correct and incorrect input properly ([#7](https://github.com/MischievousPloy/TypistProject/issues/7)).
- The round length is 10 seconds with no way to change it. A player-selected duration is planned, with 1 minute as the default ([#8](https://github.com/MischievousPloy/TypistProject/issues/8)).

## Run locally

Clone the repository and open `index.html` in a browser.