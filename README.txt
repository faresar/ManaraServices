MANARA COMMUNITY SERVICES WEBSITE
=================================

CONTENTS
--------
index.html   Main website page
styles.css   Responsive styling and layout
script.js    Mobile navigation, contact form and footer year
config.js    Public contact settings
images/      Optimized Manara photography used throughout the site
README.txt   This file

PREVIEW LOCALLY
---------------
1. Extract the ZIP file, keeping the images folder beside index.html.
2. Open index.html in a modern browser.
3. For a more realistic local preview, run a small static server from this folder:
      python3 -m http.server 8000
   Then visit:
      http://localhost:8000

BEFORE PUBLISHING
-----------------
1. Open config.js.
2. Replace REPLACE_WITH_PUBLIC_EMAIL with Manara's real public email address.
3. Optionally add the public phone number and website URL.
4. Review all service descriptions, eligibility, service availability, fees,
   geographic coverage and organizational claims.
5. Add a privacy policy and any legally required notices before collecting
   personal information.
6. Connect a real form service or backend if you want messages delivered
   without relying on the visitor's email application.

IMPORTANT
---------
This is a static front-end website. The contact form uses mailto and does not
send or store submissions on a server. It is not connected to a booking,
customer-management or payment system.

The content describes the five proposed Manara services:
Manara Voice, Manara Line, Manara Guide, Manara Learn and Manara Circle.
Please verify that each service is actually offered before publishing.

The website uses Google Fonts from fonts.googleapis.com. An internet connection
is required for those fonts. The layout itself remains usable if they fail.

No real phone number, email address, physical address, registration number,
or service claims have been assumed in this package.
