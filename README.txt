LISFLEX WEBSITE

FILES
- index.html: website structure and content
- style.css: complete responsive styling
- script.js: mobile navigation, active navigation, artist search/filter and newsletter feedback
- Pictures/hero-background.png: generated hero background image
- Pictures/artists/: add your artist photographs here
- Pictures/tracks/: add track cover images here if you later add them
- Pictures/events/: add event photographs here
- Pictures/playlists/: add playlist artwork here

ADDING ARTIST PHOTOS
Use these exact filenames inside Pictures/artists/:
kelvin-momo.jpg
kabza-de-small.jpg
dj-maphorisa.jpg
thukhuthela.jpg
central-cee.jpg
dave.jpg
dax.jpg
juice-wrld.jpg
given-da-chief.jpg
killer-kid.jpg
h-and-them.jpg

You can use .png or .webp too, but if you do, update the matching src in index.html.

ARTIST PROFILE LINKS
The Artist profile links open Spotify search pages for the named artists. This avoids guessing a direct artist ID. Check the result is the correct artist before using it.

IMPORTANT
The newsletter currently provides front-end feedback only. It does not store email addresses or send newsletters. A mailing-list service or backend is needed for real subscriptions.

OPENING THE WEBSITE
Extract the ZIP, then open index.html in a browser. Keep index.html, style.css, script.js and the Pictures folder together in the same LisFlex folder.

ARTIST DATA
Artist information is stored in artists.json. The website loads this file with JavaScript and builds the featured artist cards automatically. When adding an artist, add an object to the artists array with name, genre, tag, image, and profile fields. Keep image paths relative to this www folder.
