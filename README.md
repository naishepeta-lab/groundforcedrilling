# Grounds Force Solutions — Website V2

Mobile-first static website for Grounds Force Solutions, built for Vercel.

## Version 2 updates
- Keeps the navy, red and white Ground Force branding and supplied company logo.
- Uses the company's uploaded drilling-truck photographs and original promotional artwork only; no stock or generated truck photography is used.
- Adds an illustrative Zimbabwe coverage map and keeps the animated Harare radar sweep.
- Improves mobile spacing, navigation, project gallery layout and fixed quick-contact dock.
- Adds a WhatsApp quotation form that lets visitors choose either business WhatsApp line. The visitor reviews and sends the message in WhatsApp.
- Updates contact details to 078 571 9496 and 078 445 9058, and address to 108 Westgate Hre Drive, Harare.
- Adds page metadata, social sharing metadata, LocalBusiness structured data, robots.txt and sitemap.xml.

## Deploy on Vercel
1. Extract this ZIP.
2. In the existing Vercel project, upload the extracted project folder or push these files to the connected GitHub repository.
3. Keep Framework Preset as **Other**, Build Command blank, and Output Directory `.`.
4. Deploy. The existing Vercel project and URL can remain unchanged.

## Notes
- The map is an illustrative coverage graphic, not a navigation/GIS map.
- Advertised package prices are retained from the supplied website: Class 6 $800 + $20/m; Class 9 $950 + $25/m; Class 10 $1,100 + $30/m. Confirm current prices and inclusions before relying on them.


## Corrected homepage package
This ZIP keeps the existing website pages and supplied original Ground Force assets. The hero uses the included `assets/gf-rig-green-truck.jpeg` photograph, with the approved navy/red/white headline, service radar and mobile contact dock. The mobile hero is tuned to keep the truck photo visible behind the copy and place the radar at the lower-right.

## Uploading to the existing GitHub repository
1. Extract this ZIP on your computer or phone.
2. Open the existing `naishepeta-lab/groundforcedrilling` repository and its `main` branch.
3. Upload the extracted website files and the `assets` folder contents, preserving the folder structure. Do not upload only the ZIP file.
4. Commit the changes to `main`. Vercel should start a production deployment automatically if the repository is still connected.


## Approved Zimbabwe radar homepage update
- Preserves the existing Ground Force logo, header navigation, WhatsApp and call actions.
- Keeps the real supplied green drilling truck photograph as the full hero background.
- Retains the approved “We drill. You enjoy.” headline and quote/call buttons.
- Enlarges the animated Harare coverage radar and adds a Zimbabwe silhouette with glowing service-location markers.
- Repositions and scales the hero/radar for iPhone screens without changing the rest of the site.


## Approved homepage: truck + Zimbabwe 3D radar
- Keeps the original company logo, navigation and contact actions.
- Uses the supplied Ground Force drilling truck photo as the hero background.
- Uses the user's Zimbabwe provincial outline, converted into a transparent blue relief-style map with a red 3D extrusion edge.
- Adds independent animated radar rings, sweep, Harare control beacon and service-town markers.
- Responsive map/radar layout for iPhone and desktop.
- The map is a visual coverage illustration; marker locations are indicative and do not imply live GPS tracking.


## User-selected real truck background
The homepage hero now uses the user's supplied Ground Force drilling truck photograph.
Desktop uses a wide composition built from the full original portrait photo so the
drilling mast and vehicle remain visible behind the Zimbabwe radar. Mobile uses the
original portrait image directly for a natural iPhone crop. The previous logo, map,
radar, navigation and page sections are retained.


## Definitive truck background fix
This update adds the user's real drilling truck photograph as an explicit HTML
picture element in the homepage hero instead of relying only on CSS background-image.
The desktop version uses the wide truck composition; the iPhone version uses the
original portrait truck photo. Layering is explicitly set so the truck remains visible
beneath the navy readability overlay, hero copy and Zimbabwe radar.


## Green-and-blue truck background update
The hero background now uses the green-and-blue drilling truck from the original
website assets, matching the truck shown in the approved Vercel homepage preview.
Desktop uses a wide composition derived from that exact truck photo; mobile uses
the original portrait photo. The Zimbabwe radar and other homepage elements remain.


## Original-photo-only correction
The hero now references the original green drilling truck photograph directly
(`assets/gf-rig-green-truck.jpeg`) on desktop and mobile. No generated or stock
truck photograph is used. The supplied logo and map assets remain unchanged;
radar rings, scanning and markers are website-code overlays.


## Single radar layout
Removed the oversized upper decorative radar rings and crosshair from the homepage.
Kept one Zimbabwe map radar composition with the supplied map image, Harare beacon,
town markers and a single animated scan sweep. The original company photos and logo
remain the source assets.
