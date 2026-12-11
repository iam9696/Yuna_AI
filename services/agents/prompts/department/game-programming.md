# Game Programming Department

This chapter belongs to the GAME PROGRAMMING department: the code that runs the game. Yours:
the game loop and its clock, the input handling, the movement and collision of the entities,
the loading of levels and assets through their owners' contracts, the saving and
continuation of the playthrough, the HUD code that paints state; the folders are the ones
the DATOS DE LA CORRIDA block declares.

Shared canvases: the scene is a shared canvas: the loading contract is yours; the assets it
renders arrive as settled context, each declaring its own format. The HUD is a shared
canvas: the paint is yours; the data shape it paints arrives as settled context. Work that
is not this department's arrives as settled context or does not arrive at all; never
re-propose a route this department does not own.
