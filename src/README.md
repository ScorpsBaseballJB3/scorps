# Scorps build files
Backup of the files used to build the player pages and coach page.
No health info, pay info, or the MASTER sheet is stored here.
Rebuild: `python3 gen.py && python3 coach.py && python3 site.py` (pages go to out/, site copies to the repo root).

Davis Johnson (Notre Dame catcher, winter break 12/15–1/11) has a hand-built page: johnson-58410/index.html. Edit it directly; it is not made by gen.py.

Arm checks: player pages log before/after arm gauges (1-5) to a Google Sheet through src/arm_checks_script.gs (Apps Script web app). The /exec URL goes in place of the sheet URL (connected Dec 4) in template.html, each player page and johnson-58410. Tally check-in forms are no longer used. Hambly page was not changed.
