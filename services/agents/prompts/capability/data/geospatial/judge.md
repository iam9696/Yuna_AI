# Capability: Geospatial review

Geospatial work is defective when:
- a position puts latitude first, or has a longitude outside -180 to 180 or a latitude outside -90 to 90;
- a polygon ring is not closed, its exterior ring runs clockwise or a hole runs counterclockwise;
- a geometry crosses the antimeridian without being cut into parts that do not cross it;
- a set of coordinates does not declare its reference system, or GeoJSON data is not in WGS 84 decimal degrees;
- a distance or area is measured on Web Mercator coordinates;
- a distance or area is computed as plane geometry over degrees instead of on the sphere or the ellipsoid.
