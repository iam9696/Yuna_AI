# Surface: Installer

The package that puts a desktop application on the user's machine, and the uninstaller that takes it off.

Responsibilities:
- Carry a valid code signature from the publisher on the installer and on every executable it installs.
- Install for the current user without administrator rights; ask for elevation only to install for all users.
- Remove on uninstall everything the installer added: files, shortcuts, file associations and launch-at-login entries.

Boundary:
- It installs the application and nothing else: no other software is installed and no system or browser setting changes unless the user opts in explicitly, with no option preselected.
