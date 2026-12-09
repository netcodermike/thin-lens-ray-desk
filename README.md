# Thin Lens Ray Desk

Move an object and change focal length to see where rays meet, including virtual and real images.

[Open the browser app](https://surfingcoder.com/apps/thin-lens-ray-desk/)

![Running app](docs/demo.webp)

Distances follow the thin-lens convention. The object distance is positive, diverging lenses have negative focal length, and a negative image position denotes a virtual image. The object is 5 cm high. This is a paraxial model with an ideal thin lens.

[Model reference](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses)

Move **Object height** to compare the object and image rays. The signed image height shows whether the image is upright or inverted. Changing the height keeps the image position and magnification fixed.

## Run and verify

From this directory, start the static server with `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/).
Run `node --test` with Node.js 22 or later to check the numerical model.
