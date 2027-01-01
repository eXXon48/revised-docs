# Traffic sources

[Revised Navigation](/navigation/) gets live traffic in two ways: **by radio (TMC)** and through **Revised Relay**, our online service. This page names the sources of both. For what each place shows, see [Traffic coverage](/navigation/traffic-coverage).

::: info In development
Live traffic is not in the public release of Navigation yet. This page describes the coming version, as of 1 January 2027.
:::

::: warning Free, without guarantees, for Navigation users only
Traffic is free and comes as it is, without any guarantee. It is meant only for users of Revised Navigation. The [conditions](/navigation/traffic-coverage#conditions) apply to both ways.
:::

## Radio (TMC)

Public radio stations send traffic messages along with their FM programme, in a format called RDS-TMC. The car's own tuner receives them, whatever you are listening to. This needs no internet and no account.

Encrypted services are skipped. Navigation reads only messages that are sent free to everyone.

A message names a place by its number in a national location table. These tables come from:

| Country | Location table |
|---|---|
| Austria | The Location Code has been provided by ASFINAG |
| Germany | Location Code List © Bundesanstalt für Straßenwesen, CC BY 4.0, adapted |
| Italy | Location database of the Ministero delle Infrastrutture e dei Trasporti, adapted |
| Slovakia | TMC location tables 5.0 of the Slovak Road Administration (SSC), adapted |
| Slovenia | Location table of the National Traffic Management Centre, [nap.si](https://nap.si), CC BY-SA 4.0, adapted |

The tables are on the map card, next to the maps.

## Revised Relay

Revised Relay is our server for online traffic. In the app it is the setting **Online traffic**.

1. The car asks Relay for map squares of about 10 km around it and along the route. It does not send its exact position.
2. Relay checks that the car is linked to an account.
3. It reads the sources for those squares, converts them to one format and sends the result to the car.

The car asks again about every two minutes. How fresh the data are depends on the source.

### Privacy

**Revised Relay does not store where you are or where you drive.**

- Relay uses the map squares only to answer the request. It does not save them, log them or link them to your car or account. It keeps no history of your trips.
- The car's sign-in is used only to check that the car is linked.
- The providers below never see your car. Our server asks them for a whole region, city or country, and does not pass on anything about you.
- Radio traffic (TMC) is only received. The car sends nothing for it.

As with any internet service, server and network logs can hold technical data for a short time, such as the IP address and the time of a request. They do not hold the map squares. See the [Privacy Policy](https://cmu-revised.com/privacy).

### Providers

Relay adapts the data of these providers:

| Country | Providers and licences |
|---|---|
| Australia | Transport for NSW, CC BY 4.0<br>Main Roads Western Australia<br>Transport Victoria: motorways CC BY 4.0, streets [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), adapted<br>Transport Canberra and City Services, CC BY 4.0, adapted<br>New South Wales, Queensland and Victoria: data provided by Waze |
| Austria | ASFINAG, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with additions of ASFINAG, adapted<br>Stadt Wien, data.wien.gv.at, CC BY 4.0 |
| Belgium | Vlaams Verkeerscentrum, Meten in Vlaanderen<br>Brussels Mobility, data.mobility.brussels |
| Brazil | Prefeitura de Niterói, with data of Waze |
| Canada | DriveBC, Open Government Licence - British Columbia<br>511 Alberta<br>511 New Brunswick<br>Ministère des Transports et de la Mobilité durable du Québec, CC BY 4.0<br>Ville de Montréal, CC BY 4.0<br>Contains information licensed under the Open Government Licence - Ontario (Ontario 511, 511on.ca), the Open Government Licence - Toronto and the Open Government Licence - City of Calgary<br>City of Winnipeg. Contains information licensed under the Open Government Licence - Canada |
| Costa Rica | Provided by the Comisión Nacional de Emergencias, with data of Waze, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), adapted |
| Croatia | Hrvatske autoceste<br>Hrvatske ceste and Autocesta Zagreb - Macelj, Open Licence of the Republic of Croatia ([Otvorena dozvola](https://data.gov.hr/otvorena-dozvola))<br>All through [promet-info.hr](https://www.promet-info.hr), adapted, updated every 5 to 10 minutes |
| Cyprus | Public Works Department and Waze reports, traffic4cyprus.org.cy, fixcyprus.cy, CC BY 4.0 |
| Czechia | City of Brno, data.brno.cz, with data of Waze, CC BY 4.0 |
| Denmark | Vejdirektoratet |
| Finland | Fintraffic / digitraffic.fi, CC BY 4.0 |
| France | Bison Futé and the Directions interdépartementales des routes, Bordeaux Métropole, Eurométropole de Strasbourg, Département de Loire-Atlantique, Licence Ouverte 2.0<br>Bison Futé with data of the motorway operators, under its licence for real-time traffic data, [bison-fute.gouv.fr](https://www.bison-fute.gouv.fr)<br>Métropole de Lyon, data.grandlyon.com, [Mobility Data Licence](https://data.grandlyon.com/portail/fr/assets/licences/Licence_mobilites_V_02_2021_EN.pdf)<br>Département de la Mayenne with data of Waze, Licence Ouverte<br>Rennes Métropole with data of Autoroutes Trafic, Nantes Métropole, Grenoble (Mobilités M), Ville de Paris, Open Database License (ODbL) |
| Germany | Die Autobahn GmbH des Bundes, in part through Mobilithek under the [GeoNutzV](https://www.gesetze-im-internet.de/geonutzv/), adapted<br>Senatsverwaltung für Mobilität, Verkehr, Klimaschutz und Umwelt Berlin, through [Mobilithek](https://mobilithek.info/offers/110000000003490003), with data of HERE, adapted<br>Freie und Hansestadt Hamburg, MobiData BW and Digitale Plattform Stadtverkehr Berlin, Stadt Chemnitz, Stadt Frankfurt am Main, Stadt Freiburg im Breisgau, Stadt Leipzig, Landeshauptstadt München, Landesbetrieb Mobilität Rheinland-Pfalz, Datenlizenz Deutschland Namensnennung 2.0 ([govdata.de/dl-de/by-2-0](https://www.govdata.de/dl-de/by-2-0))<br>Stadt Köln, Datenlizenz Deutschland Zero 2.0<br>Stadt Ingolstadt, CC BY 4.0<br>Stadt Duisburg, CC BY 3.0 DE<br>Stadt Bochum and Hanse- und Universitätsstadt Rostock, CC0<br>Stadt Stuttgart<br>Stadt Aachen |
| Greece | Attiki Odos and the Hellenic Institute of Transport (CERTH/HIT), data.nap.gov.gr, Open Database License (ODbL) |
| Hong Kong | Transport Department, data.gov.hk |
| Iceland | Vegagerðin, the Icelandic Road and Coastal Administration |
| Italy | Autostrada del Brennero A22, Open Data Hub, CC0<br>5T Torino |
| Jamaica | Provided by the National Works Agency, with data of Waze |
| Latvia | transportdata.gov.lv, National Access Point for Transport Sector Information, CC0 |
| Lithuania | Via Lietuva, eismoinfo.lt |
| Luxembourg | Administration des ponts et chaussées (CITA), data.public.lu |
| Netherlands | Nationaal Dataportaal Wegverkeer (NDW) |
| New Zealand | NZ Transport Agency Waka Kotahi, CC BY 4.0 |
| Poland | Zarząd Dróg i Zieleni w Gdyni, otwartedane.gdynia.pl, CC BY |
| Singapore | Contains information from Traffic Speed Bands and Traffic Incidents of the Land Transport Authority, made available under the terms of the [Singapore Open Data Licence version 1.0](https://data.gov.sg/open-data-licence) |
| Slovenia | National Traffic Management Centre, [nap.si](https://nap.si), CC BY-SA 4.0, adapted |
| South Korea | National Transport Information Center (ITS), its.go.kr, published by Esri Korea |
| Spain | Dirección General de Tráfico, Open Data Euskadi, Ajuntament de Barcelona, Ajuntament de València, Ayuntamiento de Madrid, CC BY 4.0<br>Servei Català de Trànsit, Generalitat de Catalunya<br>Ayuntamiento de Zaragoza<br>Concello de Vigo |
| Sweden | Trafikverket, CC0 |
| Switzerland | Data source: Federal Roads Office (FEDRO) Traffic Data Platform (TDP). |
| Taiwan | Highway Bureau, MOTC (交通部公路局), [Open Government Data License, version 1.0](https://data.gov.tw/license), adapted<br>Taipei City Government, data.taipei |
| Thailand | iTIC Foundation, Metamedia Technology (Longdo Traffic), Department of Highways, Road Accident Victims Protection Company, [CC BY 4.0](https://itic.longdo.com/opendata/), shortened |
| United Kingdom | Powered by National Highways’ Transport Data Feeds<br>Powered by TfL Open Data. Contains OS data © Crown copyright and database rights 2016 and Geomni UK Map data © and database rights 2019.<br>West Midlands: Transport for West Midlands with data of Waze |
| United States | Work zones (WZDx) of the departments of transportation of Delaware, Florida, Idaho, Indiana, Kansas, Kentucky, Louisiana, Maine, Maryland, Minnesota, Mississippi, Missouri, New Hampshire, North Dakota, South Dakota, Vermont and Washington<br>Caltrans, with its Performance Measurement System (PeMS)<br>UDOT<br>Iowa DOT, CC BY 4.0<br>Colorado DOT, cotrip.org<br>Georgia DOT<br>North Carolina DOT<br>Ohio DOT, ohgo.com<br>Oregon DOT, tripcheck.com<br>Washington State DOT<br>Wisconsin DOT<br>Provided by city, county and state authorities, with data of Waze: Arizona, New York, Texas, Pennsylvania, Detroit MI, Germantown TN and Virginia Beach VA<br>Montgomery County GIS and Waze for Cities: Philadelphia area<br>Provided by North Carolina State University, with data of Waze: Raleigh NC |

Some positions: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL.

Where no licence is named, the publisher's own terms apply.

### Licence texts

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ·
[CC BY 3.0 DE](https://creativecommons.org/licenses/by/3.0/de/) ·
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) ·
[Otvorena dozvola (Croatia)](https://data.gov.hr/otvorena-dozvola) ·
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) ·
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) ·
[Datenlizenz Deutschland Namensnennung 2.0](https://www.govdata.de/dl-de/by-2-0) ·
[Datenlizenz Deutschland Zero 2.0](https://www.govdata.de/dl-de/zero-2-0) ·
[Licence Ouverte 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/) ·
[OGL British Columbia](https://www2.gov.bc.ca/gov/content/data/open-data/open-government-licence-bc) ·
[OGL Canada](https://open.canada.ca/en/open-government-licence-canada) ·
[OGL City of Calgary](https://data.calgary.ca/stories/s/Open-Calgary-Terms-of-Use/u45n-7awa) ·
[OGL Ontario](https://www.ontario.ca/page/open-government-licence-ontario) ·
[OGL Toronto](https://open.toronto.ca/open-data-licence/)

The original data belong to their publishers and stay under the publishers' own licences. The rule "only for Navigation users" is about our service. It does not limit what those licences allow you to do with the original data.

Do you publish one of these sources and want something changed or removed? [Contact us](https://cmu-revised.com/contact).
