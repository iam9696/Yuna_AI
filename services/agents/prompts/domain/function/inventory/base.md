# Domain: Inventory

This artifact keeps track of the stock a business holds.

Vocabulary that applies:
- Item or reference (artículo, referencia), stock (existencias), location, movement (entrada, salida, ajuste).
- On hand: what is physically there. Reserved: what is committed to orders. Available: on hand minus reserved.
- Stock count (recuento), cycle count, weighted average price (PMP), first-in, first-out (FIFO).

What "correct" means here:
- Stock is valued at its acquisition or production cost, and the cost of interchangeable goods is assigned by weighted average price or by first-in, first-out. Last-in, first-out is not used.
- Every change to a stock quantity is a recorded movement with its quantity, reason, location and time. A difference found in a count is posted as an adjustment movement, never by overwriting the quantity. The trap: an editable «stock» field on the item.
- Quantity on hand, quantity reserved for orders and quantity available are kept apart, and a new order is promised only the available quantity.

The typical wrong assumption:
- That inventory needs barcode scanning, several warehouses, lot or serial tracking, reorder alerts, supplier ordering or stock forecasts. They exist only as the input declares them; nothing else is added.
