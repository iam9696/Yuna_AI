# Surface: Product Detail Page

The page given to one product: what it is, its variants, its price and the action that can be taken on it.

Responsibilities:
- Every variant choice is a control with a label; the chosen value is exposed as state and named in words, and a colour swatch alone never names it.
- The displayed price belongs to the variant currently selected, and it updates whenever the selection does.
- Every image of the product carries a text alternative with the product's name and what that image shows of it.
- After the page's main action, a status message announces the result, and focus stays where it was.

Boundary:
- Name, price, description, images, variants and availability come from the source data as it holds them. No attribute, review or rating is made up.
