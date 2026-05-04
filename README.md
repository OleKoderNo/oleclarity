# Noroff Reader

A small Chrome extension that improves readability on Noroff's Moodle learning platform.

## Why I built this

While working through Noroff learning material, I noticed several UX and typography issues:

- Excessive spacing between paragraphs
- Headings too close to content
- Inconsistent reading flow
- Use of empty paragraphs for spacing
- Manual line breaks used inside list items

These issues made the content harder to read and reduced overall usability.

## What this extension does

This extension fixes readability by:

- Limiting line width for better reading
- Improving paragraph spacing and line height
- Creating a clearer heading hierarchy
- Cleaning up unnecessary spacing elements
- Removing empty paragraphs and redundant line breaks

## How it works

The extension injects CSS and JavaScript into Noroff Moodle book pages.

### CSS

Improves typography:

- Line height
- Spacing rhythm
- Code block readability
- List spacing

### JavaScript

Cleans up bad HTML structure:

- Removes empty paragraph elements used as fake spacing
- Removes line breaks used as fake spacing

## Installation

1. Clone or download this repository
2. Open Chrome
3. Go to: chrome://extensions
4. Enable Developer mode
5. Click Load unpacked
6. Select the `oleclarity` folder

## Scope

This extension only runs on Noroff Moodle book pages:

https://learning.noroff.no/mod/book/

It does not affect other websites.

## Tech

- Chrome Extension (Manifest v3)
- Vanilla JavaScript
- CSS

## Future improvements

- Toggle on/off button

## Author

Ole
Frontend Developer
