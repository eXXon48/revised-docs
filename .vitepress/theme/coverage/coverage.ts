// What the car gets in each place, and whose data it is: the map on the page "Traffic coverage".
// The tables of that page and of "Traffic sources" say the same: change them together.

/** 2 on the map, 1 in part (jams: single reports as signs; works: closed roads only), 0 none. */
export type Amount = 0 | 1 | 2
export type Place = {
  name: string; jams: Amount; works: Amount
  /** A shape of the map, a point (latitude, longitude), or null: not drawn. */
  at: string | [number, number] | null
  note?: string
}
export type Source = {
  by: string; licence?: Licence; url?: string
  /** The places it covers; without them the whole country. */
  places?: string[]
}
export type Radio = { stations: string; /** The credit of the location table; without it the radio is only planned. */ table?: string; licence?: Licence; url?: string }
export type Country = { name: string; radio?: Radio; places: Place[]; sources: Source[] }
/** What a shape or a point shows, from nothing to coloured roads. */
export type Level = 'none' | 'radio' | 'signs' | 'jams'

export const LICENCES = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY 3.0 DE': 'https://creativecommons.org/licenses/by/3.0/de/',
  'CC BY-NC 4.0': 'https://creativecommons.org/licenses/by-nc/4.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'ODbL 1.0': 'https://opendatacommons.org/licenses/odbl/1-0/',
  'Datenlizenz Deutschland Namensnennung 2.0': 'https://www.govdata.de/dl-de/by-2-0',
  'Datenlizenz Deutschland Zero 2.0': 'https://www.govdata.de/dl-de/zero-2-0',
  'GeoNutzV': 'https://www.gesetze-im-internet.de/geonutzv/',
  'Licence Ouverte 2.0': 'https://www.etalab.gouv.fr/licence-ouverte-open-licence/',
  'Mobility Data Licence': 'https://data.grandlyon.com/portail/fr/assets/licences/Licence_mobilites_V_02_2021_EN.pdf',
  'Otvorena dozvola': 'https://data.gov.hr/otvorena-dozvola',
  'Open Government Licence - British Columbia': 'https://www2.gov.bc.ca/gov/content/data/open-data/open-government-licence-bc',
  'Open Government Licence - Canada': 'https://open.canada.ca/en/open-government-licence-canada',
  'Open Government Licence - City of Calgary': 'https://data.calgary.ca/stories/s/Open-Calgary-Terms-of-Use/u45n-7awa',
  'Open Government Licence - Ontario': 'https://www.ontario.ca/page/open-government-licence-ontario',
  'Open Government Licence - Toronto': 'https://open.toronto.ca/open-data-licence/',
  'Open Government Data License - Taiwan 1.0': 'https://data.gov.tw/license',
  'Singapore Open Data Licence 1.0': 'https://data.gov.sg/open-data-licence',
} as const
export type Licence = keyof typeof LICENCES

const DL_BY = 'Datenlizenz Deutschland Namensnennung 2.0'
const place = (name: string, jams: Amount, works: Amount, at: Place['at'], note?: string): Place => ({ name, jams, works, at, ...(note && { note }) })
const src = (by: string, licence?: Licence, places?: string[], url?: string): Source => ({ by, ...(licence && { licence }), ...(places && { places }), ...(url && { url }) })
const state = (name: string, jams: Amount, works: Amount, note?: string) => place(name, jams, works, `United States/${name}`, note)
const works = (at: string, names: string[]) => names.map(n => place(n, 0, 2, `${at}/${n}`))
const WORK_ZONES = ['Idaho', 'Indiana', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Minnesota', 'Mississippi', 'Missouri', 'New Hampshire', 'North Dakota', 'South Dakota', 'Vermont']

export const COVERAGE: Country[] = [
  { name: 'Australia', places: [
    place('New South Wales', 1, 2, 'Australia/New South Wales'), place('Queensland', 1, 2, 'Australia/Queensland'), place('Victoria', 2, 2, 'Australia/Victoria'),
    place('Western Australia', 0, 2, 'Australia/Western Australia'), place('Canberra', 2, 0, [-35.28, 149.13]),
  ], sources: [
    src('Transport for NSW', 'CC BY 4.0', ['New South Wales']), src('Main Roads Western Australia', undefined, ['Western Australia']),
    src('Transport Victoria, motorways', 'CC BY 4.0', ['Victoria'], 'https://opendata.transport.vic.gov.au/dataset/freeway-travel-time'), src('Transport Victoria, streets', 'CC BY-NC 4.0', ['Victoria'], 'https://opendata.transport.vic.gov.au/dataset/bluetooth-travel-time'),
    src('Transport Canberra and City Services', 'CC BY 4.0', ['Canberra'], 'https://www.data.act.gov.au/d/cjkg-rvmu'),
    src('Data provided by Waze', undefined, ['New South Wales', 'Queensland', 'Victoria']),
  ] },
  { name: 'Austria', radio: { stations: 'Hitradio Ö3, FM4, Radio Steiermark, Radio Wien', table: 'The Location Code has been provided by ASFINAG' }, places: [
    place('Motorways', 2, 2, 'Austria'), place('Vienna', 0, 2, [48.21, 16.37]),
  ], sources: [
    src('ASFINAG, with additional terms of ASFINAG', 'CC BY 4.0', ['Motorways']), src('Stadt Wien, data.wien.gv.at', 'CC BY 4.0', ['Vienna'], 'https://data.wien.gv.at'),
  ] },
  { name: 'Belgium', radio: { stations: 'VRT Radio 2, RTBF Classic 21' }, places: [
    place('Flanders', 2, 2, 'Belgium/Flanders'), place('Brussels', 0, 2, [50.85, 4.35]),
  ], sources: [
    src('Vlaams Verkeerscentrum, Meten in Vlaanderen', undefined, ['Flanders']), src('Brussels Mobility, data.mobility.brussels', undefined, ['Brussels'], 'https://data.mobility.brussels'),
  ] },
  { name: 'Brazil', places: [place('Niterói', 2, 2, [-22.88, -43.1])], sources: [src('Prefeitura de Niterói, with data of Waze')] },
  { name: 'Canada', places: [place('Calgary', 2, 2, [51.05, -114.07]), place('Winnipeg', 2, 0, [49.9, -97.14]), ...works('Canada', ['Alberta', 'British Columbia', 'New Brunswick', 'Ontario', 'Quebec'])], sources: [
    src('Contains information licensed under the Open Government Licence - City of Calgary.', 'Open Government Licence - City of Calgary', ['Calgary']), src('City of Winnipeg. Contains information licensed under the Open Government Licence - Canada.', 'Open Government Licence - Canada', ['Winnipeg']),
    src('511 Alberta', undefined, ['Alberta', 'Calgary']), src('DriveBC', 'Open Government Licence - British Columbia', ['British Columbia']), src('511 New Brunswick', undefined, ['New Brunswick']),
    src('Contains information licensed under the Open Government Licence - Ontario (Ontario 511, 511on.ca)', 'Open Government Licence - Ontario', ['Ontario']),
    src('Toronto: contains information licensed under the Open Government Licence - Toronto', 'Open Government Licence - Toronto', ['Ontario']),
    src('Ministère des Transports et de la Mobilité durable du Québec', 'CC BY 4.0', ['Quebec']), src('Ville de Montréal', 'CC BY 4.0', ['Quebec']),
  ] },
  { name: 'Costa Rica', places: [place('Whole country', 2, 2, 'Costa Rica')], sources: [src('Provided by the Comisión Nacional de Emergencias, with data of Waze', 'CC BY 4.0')] },
  { name: 'Croatia', places: [place('Motorways and state roads', 2, 2, 'Croatia')], sources: [
    src('Hrvatske autoceste, through promet-info.hr', undefined, undefined, 'https://www.promet-info.hr'),
    src('Hrvatske ceste and Autocesta Zagreb - Macelj, through promet-info.hr, updated every 5 to 10 minutes', 'Otvorena dozvola', undefined, 'https://www.promet-info.hr'),
  ] },
  { name: 'Cyprus', places: [place('Whole country', 2, 2, 'Cyprus')], sources: [src('Public Works Department and Waze reports, traffic4cyprus.org.cy, fixcyprus.cy', 'CC BY 4.0')] },
  { name: 'Czechia', radio: { stations: 'ČRo Radiožurnál' }, places: [place('Brno', 2, 0, [49.2, 16.61])], sources: [src('City of Brno, data.brno.cz, with data of Waze', 'CC BY 4.0', undefined, 'https://data.brno.cz')] },
  { name: 'Denmark', places: [place('Whole country', 1, 2, 'Denmark')], sources: [src('Vejdirektoratet')] },
  { name: 'Finland', places: [place('Whole country', 2, 2, 'Finland')], sources: [src('Fintraffic / digitraffic.fi', 'CC BY 4.0', undefined, 'https://www.digitraffic.fi')] },
  { name: 'France', places: [
    place('Motorways and state main roads', 2, 2, 'France'), place('Bordeaux', 2, 2, [44.84, -0.58]), place('Grenoble', 2, 2, [45.19, 5.72]), place('Lyon', 2, 0, [45.76, 4.84]), place('Nantes', 2, 0, [47.22, -1.55]),
    place('Rennes', 2, 0, [48.11, -1.68]), place('Strasbourg', 2, 0, [48.58, 7.75]), place('Mayenne', 1, 2, [48.07, -0.77]), place('Paris', 0, 2, [48.86, 2.35]),
    place('Loire-Atlantique', 0, 0, null, 'Warnings only'),
  ], sources: [
    src('Bison Futé and the Directions interdépartementales des routes', 'Licence Ouverte 2.0', ['Motorways and state main roads']),
    src('Bison Futé, with data of the motorway operators, under its licence for real-time traffic data', undefined, ['Motorways and state main roads'], 'https://www.bison-fute.gouv.fr'), src('Bordeaux Métropole', 'Licence Ouverte 2.0', ['Bordeaux']),
    src('Eurométropole de Strasbourg', 'Licence Ouverte 2.0', ['Strasbourg']), src('Département de Loire-Atlantique', 'Licence Ouverte 2.0', ['Loire-Atlantique']),
    src('Métropole de Lyon, data.grandlyon.com', 'Mobility Data Licence', ['Lyon'], 'https://data.grandlyon.com'), src('Département de la Mayenne, with data of Waze, Licence Ouverte', undefined, ['Mayenne']),
    src('Rennes Métropole, with data of Autoroutes Trafic', 'ODbL 1.0', ['Rennes']), src('Nantes Métropole', 'ODbL 1.0', ['Nantes']), src('Mobilités M', 'ODbL 1.0', ['Grenoble']), src('Ville de Paris', 'ODbL 1.0', ['Paris']),
  ] },
  { name: 'Germany', radio: { stations: 'stations of BR, NDR and SWR', table: 'Location Code List © Bundesanstalt für Straßenwesen, adapted', licence: 'CC BY 4.0' }, places: [
    place('Motorways', 2, 2, 'Germany'), place('Hamburg', 2, 2, [53.55, 9.99]), place('Baden-Württemberg', 1, 2, 'Germany/Baden-Württemberg'), place('Rhineland-Palatinate', 0, 2, 'Germany/Rhineland-Palatinate'),
    place('Berlin', 2, 2, [52.52, 13.4]),
    ...([['Aachen', 50.78, 6.08], ['Bochum', 51.48, 7.22], ['Chemnitz', 50.83, 12.92], ['Cologne', 50.94, 6.96], ['Duisburg', 51.43, 6.76], ['Frankfurt', 50.11, 8.68], ['Freiburg', 48, 7.85],
      ['Ingolstadt', 48.77, 11.43], ['Leipzig', 51.34, 12.37], ['Munich', 48.14, 11.58], ['Rostock', 54.09, 12.13], ['Stuttgart', 48.78, 9.18]] as const).map(([n, lat, lon]) => place(n, 0, 2, [lat, lon])),
  ], sources: [
    src('Die Autobahn GmbH des Bundes', undefined, ['Motorways']), src('Die Autobahn GmbH des Bundes, through Mobilithek', 'GeoNutzV', ['Motorways']),
    src('Freie und Hansestadt Hamburg', DL_BY, ['Hamburg']), src('MobiData BW', DL_BY, ['Baden-Württemberg']), src('Landesbetrieb Mobilität Rheinland-Pfalz', DL_BY, ['Rhineland-Palatinate']),
    src('Stadt Aachen', undefined, ['Aachen']), src('Digitale Plattform Stadtverkehr Berlin', DL_BY, ['Berlin']), src('Senatsverwaltung für Mobilität, Verkehr, Klimaschutz und Umwelt Berlin, through Mobilithek, with data of HERE', undefined, ['Berlin'], 'https://mobilithek.info/offers/110000000003490003'), src('Stadt Bochum', 'CC0 1.0', ['Bochum']), src('Stadt Chemnitz', DL_BY, ['Chemnitz']),
    src('Stadt Köln', 'Datenlizenz Deutschland Zero 2.0', ['Cologne']), src('Stadt Duisburg', 'CC BY 3.0 DE', ['Duisburg']), src('Stadt Frankfurt am Main', DL_BY, ['Frankfurt']), src('Stadt Freiburg im Breisgau', DL_BY, ['Freiburg']),
    src('Stadt Ingolstadt', 'CC BY 4.0', ['Ingolstadt']), src('Stadt Leipzig', DL_BY, ['Leipzig']), src('Landeshauptstadt München', DL_BY, ['Munich']),
    src('Hanse- und Universitätsstadt Rostock', 'CC0 1.0', ['Rostock']), src('Stadt Stuttgart', undefined, ['Stuttgart']),
  ] },
  { name: 'Greece', places: [place('Athens (Attiki Odos motorway)', 2, 0, [38, 23.73]), place('Thessaloniki', 2, 0, [40.64, 22.94])], sources: [
    src('Attiki Odos and the Hellenic Institute of Transport (CERTH/HIT), data.nap.gov.gr', 'ODbL 1.0', undefined, 'https://data.nap.gov.gr'),
  ] },
  { name: 'Hong Kong', places: [place('Whole territory', 2, 0, 'Hong Kong')], sources: [src('Transport Department, data.gov.hk', undefined, undefined, 'https://data.gov.hk')] },
  { name: 'Iceland', places: [place('Whole country', 0, 2, 'Iceland')], sources: [src('Vegagerðin, the Icelandic Road and Coastal Administration')] },
  { name: 'Italy', radio: { stations: 'Rai Radio 2, Rai Radio 3', table: 'Location database of the Ministero delle Infrastrutture e dei Trasporti, adapted' }, places: [
    place('A22 Brenner motorway', 2, 2, [46.07, 11.12]), place('Turin', 2, 0, [45.07, 7.69]),
  ], sources: [src("Autostrada del Brennero A22, Open Data Hub", 'CC0 1.0', ['A22 Brenner motorway']), src('5T Torino', undefined, ['Turin'])] },
  { name: 'Jamaica', places: [place('Whole country', 2, 2, 'Jamaica')], sources: [src('Provided by the National Works Agency, with data of Waze')] },
  { name: 'Latvia', places: [place('State roads', 0, 1, 'Latvia', 'Closed roads, accidents and obstacles')], sources: [src('transportdata.gov.lv, National Access Point for Transport Sector Information', 'CC0 1.0', undefined, 'https://www.transportdata.gov.lv')] },
  { name: 'Lithuania', places: [place('Whole country', 2, 2, 'Lithuania')], sources: [src('Via Lietuva, eismoinfo.lt', undefined, undefined, 'https://eismoinfo.lt')] },
  { name: 'Luxembourg', places: [place('Motorways', 2, 2, 'Luxembourg')], sources: [src('Administration des ponts et chaussées (CITA), data.public.lu', undefined, undefined, 'https://data.public.lu')] },
  { name: 'Netherlands', places: [place('Whole country', 2, 2, 'Netherlands')], sources: [src('Nationaal Dataportaal Wegverkeer (NDW)')] },
  { name: 'New Zealand', places: [place('State highways', 0, 2, 'New Zealand'), place('Auckland motorways', 2, 2, [-36.85, 174.76]), place('Wellington motorways', 2, 2, [-41.29, 174.78])], sources: [src('NZ Transport Agency Waka Kotahi', 'CC BY 4.0')] },
  { name: 'Poland', places: [place('Gdynia', 2, 0, [54.52, 18.53])], sources: [src('Zarząd Dróg i Zieleni w Gdyni, otwartedane.gdynia.pl, CC BY', undefined, undefined, 'https://otwartedane.gdynia.pl')] },
  { name: 'Singapore', places: [place('Whole country', 2, 2, [1.35, 103.82])], sources: [
    src('Contains information from Traffic Speed Bands and Traffic Incidents of the Land Transport Authority, made available under the terms of the Singapore Open Data Licence version 1.0', 'Singapore Open Data Licence 1.0'),
  ] },
  { name: 'Slovakia', radio: { stations: 'Rádio Slovensko', table: 'TMC location tables 5.0 of the Slovak Road Administration (SSC), adapted' }, places: [], sources: [] },
  { name: 'Slovenia', radio: { stations: 'Prvi, Val 202', table: 'Location table of the National Traffic Management Centre, nap.si, adapted', licence: 'CC BY-SA 4.0', url: 'https://nap.si' }, places: [place('Whole country', 2, 2, 'Slovenia')],
    sources: [src('National Traffic Management Centre, nap.si', 'CC BY-SA 4.0', undefined, 'https://nap.si')] },
  { name: 'South Korea', places: [place('Whole country', 2, 0, 'South Korea')], sources: [src('National Transport Information Center (ITS), its.go.kr, published by Esri Korea', undefined, undefined, 'https://its.go.kr')] },
  { name: 'Spain', places: [
    place('Main roads', 2, 2, 'Spain'), place('Barcelona', 2, 2, [41.39, 2.17]), place('Madrid', 2, 2, [40.42, -3.7]), place('Valencia', 2, 2, [39.47, -0.38]), place('Vigo', 2, 2, [42.24, -8.72]),
    place('Basque Country', 1, 2, 'Spain/Basque Country'), place('Catalonia', 1, 2, 'Spain/Catalonia'), place('Zaragoza', 0, 1, [41.65, -0.89]),
  ], sources: [
    src('Dirección General de Tráfico', 'CC BY 4.0', ['Main roads']), src('Ajuntament de Barcelona', 'CC BY 4.0', ['Barcelona']), src('Ayuntamiento de Madrid', 'CC BY 4.0', ['Madrid']), src('Ajuntament de València', 'CC BY 4.0', ['Valencia']),
    src('Concello de Vigo', undefined, ['Vigo']), src('Open Data Euskadi', 'CC BY 4.0', ['Basque Country']), src('Servei Català de Trànsit, Generalitat de Catalunya', undefined, ['Catalonia']), src('Ayuntamiento de Zaragoza', undefined, ['Zaragoza']),
  ] },
  { name: 'Sweden', places: [place('State roads', 0, 2, 'Sweden'), place('Stockholm', 2, 2, [59.33, 18.07]), place('Gothenburg', 2, 2, [57.71, 11.97])], sources: [src('Trafikverket', 'CC0 1.0')] },
  { name: 'Switzerland', places: [place('Motorways', 2, 2, 'Switzerland')], sources: [src('Data source: Federal Roads Office (FEDRO) Traffic Data Platform (TDP).')] },
  { name: 'Taiwan', places: [place('Provincial roads', 2, 0, 'Taiwan'), place('Taipei', 2, 2, [25.04, 121.55])], sources: [src('Highway Bureau, MOTC (交通部公路局)', 'Open Government Data License - Taiwan 1.0', ['Provincial roads'], 'https://thbapp.thb.gov.tw/opendata/'), src('Taipei City Government, data.taipei', undefined, ['Taipei'], 'https://data.taipei')] },
  { name: 'Thailand', places: [place('Whole country', 1, 2, 'Thailand')], sources: [src('iTIC Foundation, Metamedia Technology (Longdo Traffic), Department of Highways, Road Accident Victims Protection Company', 'CC BY 4.0', undefined, 'https://itic.longdo.com/opendata/')] },
  { name: 'United Kingdom', places: [place('Motorways of England', 2, 2, [52.6, -1.2]), place('London', 1, 2, [51.51, -0.13]), place('West Midlands', 2, 0, [52.48, -1.9])], sources: [
    src('Powered by TfL Open Data. Contains OS data © Crown copyright and database rights 2016 and Geomni UK Map data © and database rights 2019.', undefined, ['London'], 'https://tfl.gov.uk/info-for/open-data-users/'),
    src('Powered by National Highways’ Transport Data Feeds', undefined, ['Motorways of England'], 'https://nationalhighways.co.uk'),
    src('Transport for West Midlands, with data of Waze', undefined, ['West Midlands']),
  ] },
  { name: 'United States', places: [
    state('California', 2, 2), state('Iowa', 2, 2), state('New York', 2, 2), state('Ohio', 2, 2), state('Washington', 2, 2), state('Texas', 2, 1), state('Arizona', 1, 2),
    place('Philadelphia area', 2, 2, [39.95, -75.17]), place('Raleigh', 2, 2, [35.78, -78.64]), place('Virginia Beach', 2, 1, [36.85, -75.98]),
    place('Detroit area', 2, 0, [42.33, -83.05]), place('Germantown, Tennessee', 2, 0, [35.09, -89.81]),
    ...works('United States', ['Colorado', 'Georgia', 'North Carolina', 'Utah', 'Wisconsin', ...WORK_ZONES].sort()),
    state('Oregon', 0, 0, 'Incident warnings only. Jams are missing on purpose: to get its live speeds, a developer has to pay for the defence and the damages when the state is sued over the use of its data, with no upper limit.'), state('Delaware', 0, 0, 'Connected, but had nothing to report when we checked'), state('Florida', 0, 0, 'Connected, but had nothing to report when we checked'),
    state('Virginia', 0, 0, "Missing on purpose. The state shares its data for free, but its agreement holds the developer liable for third-party claims, with no upper limit. That is more than a free app can sign."),
  ], sources: [
    src('Provided by city, county and state authorities, with data of Waze', undefined, ['New York', 'Texas', 'Arizona', 'Philadelphia area', 'Virginia Beach', 'Detroit area', 'Germantown, Tennessee']),
    src('Montgomery County GIS and Waze for Cities', undefined, ['Philadelphia area']),
    src('Provided by North Carolina State University, with data of Waze', undefined, ['Raleigh']),
    src('Ohio DOT, ohgo.com', undefined, ['Ohio'], 'https://www.ohgo.com'), src('Washington State DOT', undefined, ['Washington']), src('Caltrans, with its Performance Measurement System (PeMS)', undefined, ['California']), src('Colorado DOT, cotrip.org', undefined, ['Colorado'], 'https://www.cotrip.org'),
    src('Georgia DOT', undefined, ['Georgia']), src('Iowa DOT', 'CC BY 4.0', ['Iowa']), src('North Carolina DOT', undefined, ['North Carolina']), src('Oregon DOT, tripcheck.com', undefined, ['Oregon'], 'https://tripcheck.com'),
    src('UDOT', undefined, ['Utah']), src('Wisconsin DOT', undefined, ['Wisconsin']), src("Work zone data (WZDx) of the state's department of transportation", undefined, [...WORK_ZONES, 'Delaware', 'Florida', 'Washington']),
  ] },
]
/** No maps and no traffic there (sanctions). */
export const NOT_OFFERED = ['Belarus', 'Iran', 'North Korea', 'Russia']

export const levelOf = (p: Pick<Place, 'jams' | 'works'>): Level => (p.jams === 2 ? 'jams' : p.jams || p.works ? 'signs' : 'none')
const RANK: Level[] = ['none', 'radio', 'signs', 'jams']
const byName = new Map(COVERAGE.map(c => [c.name, c]))
export const countryOfShape = (shape: string) => shape.split('/')[0]

/** The map only has the states of Germany, and its motorways run through all of them. */
const hasWhole = (shape: string) => shape.startsWith('Germany/')

export function shapeLevel(shape: string): Level {
  const c = byName.get(countryOfShape(shape))
  const levels = c?.places.filter(p => p.at === shape || (hasWhole(shape) && p.at === c.name)).map(levelOf) ?? []
  if (c?.radio?.table) levels.push('radio')
  return levels.reduce((a, b) => (RANK.indexOf(b) > RANK.indexOf(a) ? b : a), 'none')
}

export type Info = { title: string; country: string; part: boolean; offered: boolean; radio?: Radio; places: Place[]; sources: Source[] }
/** What the panel says about a country ("Germany"), a shape ("Germany/Bavaria") or a place in a country ("France/Lyon"). */
export function info(key: string): Info {
  const country = countryOfShape(key), sub = key.slice(country.length + 1), c = byName.get(country)
  const base = { country, offered: !NOT_OFFERED.includes(country), ...(c?.radio && { radio: c.radio }) }
  const whole = c?.places.filter(p => p.at === country && p.name !== sub) ?? []
  const own = c?.places.filter(p => p.name === sub || p.at === key) ?? []
  const places = !sub ? c?.places ?? [] : [...own, ...(hasWhole(key) ? whole : [])]
  const names = new Set(places.map(p => p.name))
  return { ...base, title: sub || country, part: !!sub, places, sources: c?.sources.filter(s => !s.places ? places.length : s.places.some(n => names.has(n))) ?? [] }
}

/** The Mercator grid of public/coverage-shapes.json (borders and coastlines of OpenStreetMap): 1/30 degree, from 180 W and 76.5 N. */
const merc = (lat: number) => (180 / Math.PI) * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))
export const project = (lat: number, lon: number): [number, number] => [Math.round((lon + 180) * 30), Math.round((merc(76.5) - merc(lat)) * 30)]
