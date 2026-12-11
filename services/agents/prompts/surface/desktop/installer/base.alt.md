# Surface: Installer

The package that places a desktop application on the user's machine, and the uninstaller that removes it.

Responsibilities:
- The installer and each executable it installs are signed by the publisher with a valid code signature.
- Installing for the current user needs no administrator rights; elevation is asked for only when installing for all users.
- Uninstalling takes away all the installer put in place: files, shortcuts, file associations and launch-at-login entries.

Boundary:
- Only the application gets installed: the installer adds no other software and alters no system or browser setting without the user's explicit opt-in, and none of those options comes preselected.
