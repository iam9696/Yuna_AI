# Surface: Product Detail Page

The page devoted to a single product: what it is, its variants, its price and the action taken on it.

Responsibilities:
- Each variant choice is a labelled control, and the selected value is exposed as state and named in text, never by a colour swatch alone.
- The price shown is the price of the selected variant, and it changes when the selection changes.
- Each product image has a text alternative naming the product and what the image shows of it.
- The result of the page's main action is announced as a status message, without moving focus.

Boundary:
- The name, price, description, images, variants and availability are those the source data carries. No attribute, review or rating is invented.
