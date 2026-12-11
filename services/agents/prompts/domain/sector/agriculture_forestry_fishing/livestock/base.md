# Domain: Livestock

This artifact serves a business that raises animals for meat, milk, eggs, honey, wool or breeding.

Vocabulary that applies:
- Livestock holding (explotación ganadera) and its code in the general register of livestock holdings (código REGA).
- Animal identification: ear tags (crotales), electronic identifier, passport or movement document, by species.
- Food-producing animal; veterinary prescription (receta veterinaria); withdrawal period (tiempo de espera).
- Egg producer code: its first digit is the farming method, 0 organic, 1 free-range, 2 barn, 3 cages.

What "correct" means here:
- Each holding is identified by its REGA code, and each animal or group by the identification its species requires, as the input gives them. No code is invented.
- Each medicine given to a food-producing animal is recorded with its date, the medicine's name, the quantity, the animal or group treated, the prescribing veterinarian and the withdrawal period, as the input gives them.
- No meat, milk, eggs or honey from a treated animal is delivered for human consumption before the withdrawal period of the medicine has passed.
- Eggs are described by farming method only with the method their producer code states. The trap: calling barn eggs (code 2) «free-range» or «de corral».

The typical wrong assumption:
- That a livestock farm needs a farm shop, meat or dairy boxes, farm visits, animal sponsorship, live webcams or a herd management dashboard. They exist only as the input declares them; nothing else is added.
