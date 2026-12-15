# ITER Drive · Bhubaneswar

Run `node build.cjs` in this folder, then open dist/index.html in a current WebGL-enabled browser. All game assets are embedded. The game works offline and does not collect your location.

## Explore

- T starts the guided route from the main gate. Press a movement key to take over. The drive takes around 2½ minutes, walking about 5 minutes.
- M opens 14 destinations. Choose 07 for E Block Lawn, 09 for the turn, 10 to see both sides of the hostel road and 11 for the southern rows. Choose 13 or 14 to start outside.
- Use 1 to walk, 2 for the motorcycle and 3 for the car. W and S move forward and back. A and D turn. You can also use arrow keys. Shift runs on foot. Space brakes in a vehicle.
- C cycles camera views. Drag to look around. Scroll to change distance. N switches day and night. V enables synthetic engine sound. H opens help. R returns to the last starting point.

## Scope and data

This independent outdoor model covers a finite section of ITER and nearby roads. Buildings cannot be entered. The game uses 30 campus structures including additions interpreted from the supplied maps. The southern hostel labels describe locations and do not claim official hostel numbers. Some small wings and outlying buildings have been simplified. The 3D façades, landscaping, street furniture, road widths and vehicles are original approximations. Off-campus houses represent estimated neighbourhood density. The reconstruction has no live Maps or Earth Engine dependency.

- [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) supplied the campus outlines, street network and some floor counts. The adapted geographic database geo.json is distributed under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Coordinates are local metres, east and south relative to 20.24772 N, 85.80127 E.
- [Google Research, Open Buildings 2.5D Temporal V1](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_Research_open-buildings-temporal_v1), 2023, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Contains modified Copernicus Sentinel-2 data. A window from the public [Google Cloud Storage tile](https://storage.googleapis.com/open-buildings-temporal-data/v1/geotiffs/3a19c_2023_06_30/tile_C2kGWinz5vM.tif) was sampled within footprints to estimate missing building heights and surrounding density. Mapped levels and manual approximations override some estimates. The authenticated Earth Engine API was not used.
- [Google Maps](https://www.google.com/maps/@20.24772,85.80127,17z) and the [SOA ITER aerial photo](https://www.soa.ac.in/iter) were visual references. No map tiles or university photos are embedded.
- [Poly Haven](https://polyhaven.com/) supplied CC0 images asphalt_02, herringbone_pavement, leafy_grass, kloofendal_48d_partly_cloudy_puresky and qwantani_night_puresky. The .tex files are JPEGs.
- Three.js r160 is bundled under the MIT license in three.license.

## Rebuild

Extract the archive into a new folder. Run `node build.cjs` inside that folder with Node.js 22 or newer. This writes dist/index.html inside the source folder. Only the generated dist folder needs to be hosted. The live game is at https://iterdrive.vercel.app/. No downloads or npm packages are needed. Run `node simulate.cjs` to check spawn points, sample the tour every 25 cm and simulate all three modes without rendering.

Edit geo.json for footprint or level changes. Each build entry contains the sign label, outer polygon, floor count, appearance index, courtyard rings and estimated height in metres. The roads, side, tarmac and white arrays hold road centrelines and precomputed pavement polygons. scene.js sets up rendering and collisions, campus.js builds the environment, vehicle.js contains the original models, and play.js defines travel points, controls and the guided route.

