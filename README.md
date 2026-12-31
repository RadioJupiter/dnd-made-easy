# D&D Made Easy

A friendly introduction to Dungeons & Dragons fifth edition basics, written for kids ages 8 and up and their families.

Open index.html in any browser. The site is entirely static and works offline, with no accounts or backend. The printable character sheet saves only to the visitor's browser.

## Build and check

    python3 build.py
    python3 tools/check_site.py
    node tools/check_browser.js

Edit lessons in the Python files inside content/, then rebuild. Learning levels are organized in build.py. The browser check needs Node.js 22 or newer and Google Chrome.

## Rules and credits

The lessons use original wording and are based on the basic concepts of the 2014 fifth edition, as shared in the System Reference Document 5.1 by Wizards of the Coast LLC, licensed under Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Some rules are simplified for a first game, and the sample adventure is original.

Dungeons & Dragons is a trademark of Wizards of the Coast. This independent site is not affiliated with or endorsed by Wizards of the Coast.

The Spell Index and Monster Index use structured SRD 5.1 data from https://github.com/5e-bits/5e-database. Monster environment tags come from Open5e (https://open5e.com). The indexes store static JSON in assets/data/; assets/data/offline/ contains equivalent scripts for browsing directly from local files.

The Practice Arena is at practice-arena.html. Its client-side simulation is in assets/arena-engine.js.
