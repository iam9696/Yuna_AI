# Technology: CSS review

A stylesheet is defective when:
- it uses `!important` to win a conflict between rules;
- it styles through an ID selector, or qualifies a class selector with an element type;
- a `font-size` is set in `px`;
- a direction-dependent spacing, border, alignment or offset is written with left or right instead of a logical property or value;
- it lays out a page or a component with `float` instead of flexbox or grid.
