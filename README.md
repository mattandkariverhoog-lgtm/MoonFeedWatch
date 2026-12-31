# Moonshadow Feeding: scale screen

Home-screen page for the feeding tablet in the Feedgood mixer. It loads the feeding app from the
Feed Tracker's Apps Script and adds a live link to the mixer scale over Bluetooth Low Energy.
The key is not stored here: each tablet is set up once from a link that carries it.

# Moonshadow Feed Inventory (inventory/)

Installable home-screen version of the feed inventory app: https://mattandkariverhoog-lgtm.github.io/MoonFeedWatch/inventory/
The screen is the same Index.html the Apps Script inventory app serves. Here it reaches the Feed Inventory Tracker
through the inventory script's data link (doPost) with a per-device key. Set a device up once with
`inventory/?key=KEY&api=DEPLOYMENT_ID`; the key is never stored in this repo.

# Moonshadow Feeding (feeding/)

Installable home-screen version of the feeding app: https://mattandkariverhoog-lgtm.github.io/MoonFeedWatch/feeding/
It loads the live feeding app's own screen from the Feed Tracker's Apps Script, so deploying a new version there updates it too.
It opens on any phone, whatever Google accounts are signed in. Set a device up once with `feeding/#key=KEY`; the key is
never stored in this repo.

Bagged minerals (salt, magnesium sulfate, magnesium oxide, Bovitec) show as pallet stacks; a full stack is 2 t.
