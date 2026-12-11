# Surface: Mobile Home

The screen a mobile app opens on at launch, from which all its navigation starts.

Responsibilities:
- The start screen is always the home: a launch opens on it, and it is the last screen back passes through before leaving the app.
- When the system has ended the app in the background, opening it again brings back the screen and tab where the user was.
- While there is no content yet, the home tells what will show up there and gives the action that adds it.

Boundary:
- The launch screen holds no home content: no text, no advertising, and it stays only until the home is ready to draw.
