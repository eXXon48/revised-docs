# Traffic coverage

Where [Revised Navigation](/navigation/) has live traffic, and what it shows there. Traffic comes [by radio (TMC)](#radio-tmc), without the internet, and online through [Revised Relay](#revised-relay). For whose data this is, see [Traffic sources](/navigation/traffic-sources).

::: info In development
Live traffic is not in the public release of Navigation yet. The map and the tables show the state of 1 January 2027.
:::

## Map

Click a place to see what the car gets there and whose data it is.

<TrafficCoverage />

## Conditions

::: warning Free, without guarantees, for Navigation users only
- **Free.** Traffic costs nothing. There is no subscription.
- **No guarantees.** The data come from third parties and are passed on as they are. They can be wrong, late, incomplete or missing, and a source can disappear at any time. No jam on the map does not mean that the road is clear.
- **Only for users of Revised Navigation.** Traffic is made for the app. Revised Relay works only in cars linked to an account. It is not a public API and may not be used in other software or services.
- **No location history.** Revised Relay does not store where you are or where you drive. See [Privacy](/navigation/traffic-sources#privacy).

Follow the road signs and the traffic rules. Do not rely on this data for your safety. The [Terms of Service](https://cmu-revised.com/terms#free) apply.
:::

## Radio (TMC)

Traffic messages of these countries work without the internet. They cover jams, closed roads, roadworks and other warnings, mostly on motorways and main roads.

| Country | Stations we heard sending them | In Navigation |
|---|---|:-:|
| **Austria** | Hitradio Ö3, FM4, Radio Steiermark, Radio Wien | ✅ |
| **Germany** | Stations of BR, NDR and SWR | ✅ |
| **Italy** | Rai Radio 2, Rai Radio 3 | ✅ |
| **Slovakia** | Rádio Slovensko | ✅ |
| **Slovenia** | Prvi, Val 202 | ✅ |
| **Belgium** | VRT Radio 2, RTBF Classic 21 | Planned |
| **Czechia** | ČRo Radiožurnál | Planned |

Other stations in these countries may send them too. "Planned" means that the messages are on the air, but Navigation does not have the country's location table yet. So far, reception in a car is confirmed in Germany. The other countries were checked with recorded messages.

Not available by radio:

- **Encrypted:** the services we heard in Australia, Brazil and the USA.
- **Announced, but empty:** France, the Netherlands, Spain, Switzerland.
- **Nothing heard:** Croatia, Denmark, Estonia, Hungary, Ireland, Latvia, Luxembourg, Poland, Portugal, Sweden, Ukraine, the United Kingdom.

## Revised Relay

Revised Relay is our online service. In the app it is the setting **Online traffic**. It needs the internet in the car.

### How to read the tables

| Mark | Jams | Works and closures |
|---|---|---|
| ✅ | Slow and jammed roads are coloured on the map | Signs on the map |
| 🟡 | Single jam reports, shown as signs | Closed roads only |
| – | No data | No data |

Coverage depends on the source. Some report every main street, others only motorways or a few measuring points.

### Europe

| Place | Jams | Works and closures |
|---|:-:|:-:|
| **Austria:** motorways | ✅ | ✅ |
| **Austria:** Vienna | – | ✅ |
| **Belgium:** Flanders | ✅ | ✅ |
| **Belgium:** Brussels | – | ✅ |
| **Croatia:** motorways and state roads | ✅ | ✅ |
| **Cyprus** | ✅ | ✅ |
| **Czechia:** Brno | ✅ | – |
| **Denmark** | 🟡 | ✅ |
| **Finland** | ✅ | ✅ |
| **France:** motorways and state main roads | ✅ | ✅ |
| **France:** Bordeaux, Grenoble | ✅ | ✅ |
| **France:** Lyon, Nantes, Rennes, Strasbourg | ✅ | – |
| **France:** Mayenne | 🟡 | ✅ |
| **France:** Paris | – | ✅ |
| **Germany:** motorways | ✅ | ✅ |
| **Germany:** Hamburg | ✅ | ✅ |
| **Germany:** Baden-Württemberg | 🟡 | ✅ |
| **Germany:** Rhineland-Palatinate | – | ✅ |
| **Germany:** Berlin | ✅ | ✅ |
| **Germany:** Aachen, Bochum, Chemnitz, Cologne, Duisburg, Frankfurt, Freiburg, Ingolstadt, Leipzig, Munich, Rostock, Stuttgart | – | ✅ |
| **Greece:** Athens (Attiki Odos motorway), Thessaloniki | ✅ | – |
| **Iceland** | – | ✅ |
| **Italy:** A22 Brenner motorway | ✅ | ✅ |
| **Italy:** Turin | ✅ | – |
| **Latvia:** state roads (closed roads, accidents, obstacles) | – | 🟡 |
| **Lithuania** | ✅ | ✅ |
| **Luxembourg:** motorways | ✅ | ✅ |
| **Netherlands** | ✅ | ✅ |
| **Poland:** Gdynia | ✅ | – |
| **Slovenia** | ✅ | ✅ |
| **Spain:** main roads | ✅ | ✅ |
| **Spain:** Barcelona, Madrid, Valencia, Vigo | ✅ | ✅ |
| **Spain:** Basque Country, Catalonia | 🟡 | ✅ |
| **Spain:** Zaragoza | – | 🟡 |
| **Sweden:** Stockholm, Gothenburg | ✅ | ✅ |
| **Sweden:** other state roads | – | ✅ |
| **Switzerland:** motorways | ✅ | ✅ |
| **United Kingdom:** motorways of England | ✅ | ✅ |
| **United Kingdom:** London | 🟡 | ✅ |
| **United Kingdom:** West Midlands | ✅ | – |

Loire-Atlantique in France has warnings only, without jams or works.

### North and South America

| Place | Jams | Works and closures |
|---|:-:|:-:|
| **Brazil:** Niterói | ✅ | ✅ |
| **Canada:** Calgary | ✅ | ✅ |
| **Canada:** Winnipeg | ✅ | – |
| **Canada:** Alberta, British Columbia, New Brunswick, Ontario, Quebec with Montreal | – | ✅ |
| **Costa Rica** | ✅ | ✅ |
| **Jamaica** | ✅ | ✅ |
| **USA:** California, Iowa, New York State, Ohio, Philadelphia area, Raleigh, Washington State | ✅ | ✅ |
| **USA:** Texas, Virginia Beach | ✅ | 🟡 |
| **USA:** Detroit area, Germantown (Tennessee) | ✅ | – |
| **USA:** Arizona | 🟡 | ✅ |
| **USA:** Colorado, Georgia, Idaho, Indiana, Kansas, Kentucky, Louisiana, Maine, Maryland, Minnesota, Mississippi, Missouri, New Hampshire, North Carolina, North Dakota, South Dakota, Utah, Vermont, Wisconsin | – | ✅ |

Oregon has incident warnings only. Its live speeds are missing on purpose, for the same reason as Virginia: whoever signs up for them has to pay for the defence and the damages when the state is sued over the use of its data, with no upper limit. Delaware and Florida are connected, but had nothing to report when we checked.

Virginia is missing on purpose, apart from Virginia Beach. The state shares its traffic data for free, but its agreement holds the developer liable, with no upper limit, for third-party claims over an alleged breach, and leaves disputes to the courts of Virginia. That is more than a free app can sign.

### Asia and Pacific

| Place | Jams | Works and closures |
|---|:-:|:-:|
| **Australia:** Victoria (motorways, streets of Melbourne and the larger towns) | ✅ | ✅ |
| **Australia:** Canberra | ✅ | – |
| **Australia:** New South Wales, Queensland | 🟡 | ✅ |
| **Australia:** Western Australia | – | ✅ |
| **Hong Kong** | ✅ | – |
| **New Zealand:** Auckland, Wellington | ✅ | ✅ |
| **New Zealand:** other state highways | – | ✅ |
| **Singapore** | ✅ | ✅ |
| **South Korea** | ✅ | – |
| **Taiwan:** provincial roads | ✅ | – |
| **Taiwan:** Taipei | ✅ | ✅ |
| **Thailand** | 🟡 | ✅ |
