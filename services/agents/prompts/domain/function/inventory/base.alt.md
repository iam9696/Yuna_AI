# Domain: Inventory

This artifact follows the stock a business keeps.

Vocabulary that applies:
- Item or reference (artículo, referencia), stock (existencias), location, movement (entrada, salida, ajuste).
- On hand: what is physically present. Reserved: what orders have committed. Available: on hand less reserved.
- Stock count (recuento), cycle count, weighted average price (PMP), first-in, first-out (FIFO).

What "correct" means here:
- Stock carries its acquisition or production cost, and interchangeable goods take their cost by weighted average price or first-in, first-out. Last-in, first-out is never used.
- A stock quantity changes only through a recorded movement holding its quantity, reason, location and time. A count difference goes in as an adjustment movement and never overwrites the quantity. The trap: a «stock» field on the item that anyone can edit.
- On-hand, reserved and available quantities stay separate, and a new order is never promised more than the available quantity.

The typical wrong assumption:
- That keeping inventory comes with barcode scanning, several warehouses, lot or serial tracking, reorder alerts, supplier ordering or stock forecasts. Each exists only as the input declares it, and nothing else is added.
