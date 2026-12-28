# Navigation

Revised Navigation is a free, offline navigation app for Mazda Connect (CMU150). It opens from **Home → Navigation** in place of the factory navigation screen. Maps, address search and routing work without a phone or a data connection.

![The map around Nuremberg with roadworks and a traffic jam on the A9](./img/map-traffic.png)

## What it does

- **Map:** OpenStreetMap data, day and night themes, 3D buildings, adjustable detail.
- **Search:** streets with house numbers, towns and places, all from the SD card. You can save places and return to recent destinations.
- **Routes:** turn-by-turn directions with lanes and speed limits, and alternative routes. You can avoid toll roads, motorways, ferries and unpaved roads.
- **Voice:** spoken directions in 44 languages, with a choice of voices.
- **Speed cameras:** shown on the map, with an optional warning sound.
- **Live traffic:** jams, closed roads and roadworks, and routes around them. See [Live traffic](#live-traffic).

The app works with the touchscreen and with the commander knob.

## What you need

- A car with Mazda Connect (CMU150) and the [Revised Store](/guides/install-store).
- The car [linked to your account](/guides/link-car). Maps are for linked cars.
- An empty SD card of 16, 32 or 64 GB, formatted as FAT32.
- A computer with Chrome or Edge to write the card.

## Set it up

1. On the car, open **Apps → Revised Store → Navigation** and install it.
2. On the computer, open the [maps installer](https://cmu-revised.com/maps/install) and sign in.
3. Pick your countries or regions and a voice, then write the card. The installer checks every file.
4. Put the card in the car's navigation slot and open **Home → Navigation**.

To update the maps, open the installer again with the same card. Only what changed is downloaded.

## Live traffic

::: info In development
Live traffic is not in the public release of Navigation yet. This section describes the coming version.
:::

Traffic comes in two ways. Both are free, and they work together or alone.

| | Radio (TMC) | Revised Relay (online) |
|---|---|---|
| Source | Free messages that radio stations send along with FM (RDS-TMC) | Data that road authorities, cities and other providers publish online, passed on by our server |
| Internet in the car | Not needed | Needed, for example through your phone's hotspot |
| Where | [Austria, Germany, Italy, Slovakia, Slovenia](/navigation/traffic-coverage#radio-tmc) | [Coverage of Revised Relay](/navigation/traffic-coverage#revised-relay) |
| Default | On | Off |

To set it up, open the menu on the map and go to **Settings → Traffic**:

- **Live traffic** turns all traffic on or off.
- **Route around traffic** lets the app choose another way when a road is jammed or closed.
- **Online traffic** turns on Revised Relay. The car must be linked to your account.
- **Traffic messages** lists what is reported near you.

Radio messages take a few minutes to come in after the car starts.

Whose data this is: [Traffic sources](/navigation/traffic-sources).

### What the car sends

For Revised Relay, the car asks our server for map squares of about 10 km around it and along the route. It does not send its exact position. The request identifies the car, because the service is only for linked cars.

**Revised Relay does not store where you are or where you drive.** The squares are used only to answer the request, and are not saved or linked to your car or account. Details: [Privacy](/navigation/traffic-sources#privacy).

## Free, without guarantees

The app, the maps and the traffic data are free. They come as they are, without any guarantee that they are complete, correct, current or available. Road signs, traffic rules and what you see on the road always come first. The [Terms of Service](https://cmu-revised.com/terms#free) apply.

## Credits

Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors and [Organic Maps](https://organicmaps.app). The map engine is based on Organic Maps. All credits and licences are in the app under **Settings → About**.
