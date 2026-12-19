// ─────────────────────────────────────────────────────────────
//  ALLE INHOUD STAAT HIER. Pas aan, run `npm run build`, klaar.
//  Alles met "TODO" is plaatshouder-tekst die nog vervangen moet worden.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Horst Arts & Music Festival',
  dates: '06–08.05.2027',
  datesLong: 'donderdag 6 – zaterdag 8 mei 2027',
  place: 'Asiat park, Vilvoorde',
  // Zet hier de echte ticketlink. Leeg = knop scrolt naar het ticketblok op de landingspagina.
  ticketUrl: '',
  theme:
    'Everything is almost something. Een geluid, een object, een sticker op je jas: op Horst kan bijna alles een ding worden. ' +
    'Drie dagen lang plakt Asiat park vol met muziek en kunst die in geen enkel hokje past.',
};

// Gradients: green | purple | red  (zie style.css)
export const djs = [
  {
    slug: 'objekt', name: 'Objekt', sticker: 'objekt', bg: 'red', page: true,
    day: 'za 8 mei', time: '23:30 – 01:00', stage: 'Hal',
    tags: ['bass', 'electro', 'techno'],
    intro: 'Berlijnse dj en producer TJ Hertz. Zijn sets zijn precies, bas-zwaar en altijd een beetje buiten het hokje.',
    bio: [
      'Objekt is de artiestennaam van TJ Hertz, dj en producer in Berlijn. Hij staat bekend om releases op het label PAN en om sets waarin techno, bass en electro door elkaar lopen zonder dat het ooit rommelig wordt.',
      'Op Horst sluit hij de zaterdag af in de Hal. Verwacht een set die draait om textuur: korte ritmes, scherpe geluiden en een vloer die nooit stilstaat. TODO: bio controleren en aanvullen met de officiële tekst.',
    ],
  },
  {
    slug: 'brodinski', name: 'Brodinski', sticker: 'brodinski', bg: 'purple', page: true,
    day: 'vr 7 mei', time: '23:00 – 00:30', stage: 'Hal',
    tags: ['techno', 'hiphop', 'club'],
    intro: 'Franse dj en producer uit Reims, oprichter van Bromance. Techno met de energie van hiphop.',
    bio: [
      'Brodinski komt uit Reims en richtte het label Bromance op. Hij is een van de dj’s die techno en hiphop het sterkst met elkaar verbonden hebben, en dat hoor je in zijn sets: hard, snel en met veel overgave.',
      'Op Horst speelt hij op vrijdagavond, midden in de nacht van het weekend. TODO: bio controleren en aanvullen met de officiële tekst.',
    ],
  },
  {
    slug: 'eris-drew', name: 'Eris Drew', sticker: 'eris-drew', bg: 'green', page: true,
    day: 'do 6 mei', time: '22:00 – 00:00', stage: 'Hal',
    tags: ['house', 'disco', 'rave'],
    intro: 'Amerikaanse dj en producer met euforische sets waarin house, disco en rave samensmelten.',
    bio: [
      'Eris Drew is een Amerikaanse dj en producer en runt samen met Octo Octa het label T4T LUV NRG. Haar sets zijn warm, euforisch en gebouwd op de gedachte dat een dansvloer een plek van zorg moet zijn.',
      'Op Horst trapt zij het weekend af op donderdagavond. TODO: bio controleren en aanvullen met de officiële tekst.',
    ],
  },
  // Wel op de lineup, geen detailpagina (opdracht vraagt er 3):
  { slug: 'djrum', name: 'DJ Rum', sticker: 'djrum', page: false, day: 'do 6 mei', time: '00:00 – 01:30', stage: 'Hal' },
  { slug: 'dvs1', name: 'DVS1', sticker: 'dvs1', page: false, day: 'vr 7 mei', time: '01:00 – 03:00', stage: 'Hal' },
];

export const artists = [
  {
    slug: 'studio-vlaag', name: 'Studio Vlaag', bg: 'green', page: true,
    work: 'Plakwerk (installatie)',
    where: 'Asiat park, hoofdweide',
    when: 'do – za, 14:00 – 22:00',
    intro: 'Een collectief dat dagelijkse voorwerpen laat groeien tot een landschap van stickers, tape en karton.',
    bio: [
      'Studio Vlaag bouwt installaties uit materiaal dat normaal in de papiercontainer eindigt. Voor Horst maken ze “Plakwerk”: een kamer waarin elk oppervlak, van muur tot meubel, dicht zit met stickers die bezoekers zelf mee kunnen plakken.',
      'De installatie groeit tijdens het festival. Op donderdag is ze leeg, op zaterdag is ze af. TODO: naam, werk en tekst vervangen door de echte kunstenaar uit de Arts-lijst.',
    ],
  },
  { slug: 'collectief-pluche', name: 'Collectief Pluche', page: false, note: 'textiel / performance' },
  { slug: 'atelier-nul', name: 'Atelier Nul', page: false, note: 'licht / geluid' },
  { slug: 'duo-halfzacht', name: 'Duo Halfzacht', page: false, note: 'beeldhouwwerk' },
  { slug: 'bureau-stekker', name: 'Bureau Stekker', page: false, note: 'interactieve objecten' },
  { slug: 'mevrouw-klei', name: 'Mevrouw Klei', page: false, note: 'keramiek / workshop' },
];

// Timetable (voorlopig, TODO: echte uren)
export const days = [
  {
    key: 'do', label: 'DO', long: 'Donderdag 6 mei', bg: 'green',
    slots: [
      { t: '14:00', who: 'Arts open', where: 'Asiat park', type: 'arts' },
      { t: '16:00', who: 'Workshop: tape + karton', where: 'Atelier', type: 'arts' },
      { t: '18:00', who: 'Doors', where: 'Poort', type: 'info' },
      { t: '19:00', who: 'Hallo Hallo', where: 'Weide', type: 'music' },
      { t: '20:30', who: 'Tante Turbo', where: 'Weide', type: 'music' },
      { t: '22:00', who: 'Eris Drew', where: 'Hal', type: 'music', slug: 'eris-drew' },
      { t: '00:00', who: 'DJ Rum', where: 'Hal', type: 'music' },
      { t: '02:00', who: 'Motorik Marie', where: 'Toren', type: 'music' },
    ],
  },
  {
    key: 'vr', label: 'VR', long: 'Vrijdag 7 mei', bg: 'purple',
    slots: [
      { t: '14:00', who: 'Arts open', where: 'Asiat park', type: 'arts' },
      { t: '16:00', who: 'Studio Vlaag: plakken met je buren', where: 'Hoofdweide', type: 'arts', slug: 'studio-vlaag' },
      { t: '18:00', who: 'Plastic Parade', where: 'Weide', type: 'music' },
      { t: '20:00', who: 'Oranje Blok', where: 'Weide', type: 'music' },
      { t: '21:30', who: 'Slow Loris Club', where: 'Toren', type: 'music' },
      { t: '23:00', who: 'Brodinski', where: 'Hal', type: 'music', slug: 'brodinski' },
      { t: '01:00', who: 'DVS1', where: 'Hal', type: 'music' },
      { t: '03:00', who: 'Zondag Zonder', where: 'Poort', type: 'music' },
    ],
  },
  {
    key: 'za', label: 'ZA', long: 'Zaterdag 8 mei', bg: 'red',
    slots: [
      { t: '12:00', who: 'Arts open', where: 'Asiat park', type: 'arts' },
      { t: '15:00', who: 'Performance: Collectief Pluche', where: 'Hoofdweide', type: 'arts' },
      { t: '18:00', who: 'Slotmoment Plakwerk', where: 'Hoofdweide', type: 'arts', slug: 'studio-vlaag' },
      { t: '20:00', who: 'Korte Broek', where: 'Weide', type: 'music' },
      { t: '21:30', who: 'La Vague Bleue', where: 'Toren', type: 'music' },
      { t: '23:30', who: 'Objekt', where: 'Hal', type: 'music', slug: 'objekt' },
      { t: '01:30', who: 'Nachtbus 5', where: 'Hal', type: 'music' },
      { t: '03:00', who: 'Afterglow', where: 'Poort', type: 'info' },
    ],
  },
];

export const faq = [
  ['Wanneer en waar is Horst?', 'Van donderdag 6 tot en met zaterdag 8 mei 2027 in Asiat park, Vilvoorde.'],
  ['Hoe kom ik aan tickets?', 'Via de TICKET-knop rechtsboven. Die staat op elke pagina. TODO: verkoopstart en prijzen invullen.'],
  ['Wat kost het?', 'TODO: prijzen invullen. Dag- en weekendtickets worden aangekondigd bij de start van de verkoop.'],
  ['Hoe laat gaat alles open?', 'De Arts-zone gaat overdag open, de muziek start ’s avonds. Zie de timetable voor alle uren (voorlopig).'],
  ['Hoe geraak ik er?', 'Vilvoorde ligt vlak bij Brussel en heeft een eigen treinstation. We raden trein of fiets aan. Een volledige route en fietsparking volgen.'],
  ['Is er eten en drinken?', 'Ja, op het terrein. Welke foodtrucks en bars er staan, kondigen we later aan. Er komt gratis water.'],
  ['Is Horst toegankelijk?', 'We willen dat iedereen kan komen. TODO: toegankelijkheidsinfo, rolstoelroute en contactpersoon invullen.'],
  ['Mag ik stickers meebrengen?', 'Ja, en we hopen het. Plak ze op de daarvoor voorziene muren, niet op de kunstwerken of de bomen.'],
  ['Kan ik mijn ticket terugbetaald krijgen?', 'TODO: annulatiebeleid invullen.'],
  ['Wat als het regent?', 'De Hal en de Arts-tenten blijven open. Neem een regenjas mee, je hebt je handen nodig voor stickers.'],
];

export const practical = [
  { k: 'Wanneer', v: 'do 6 – za 8 mei 2027' },
  { k: 'Waar', v: 'Asiat park, Vilvoorde' },
  { k: 'Uren', v: 'Arts overdag, muziek ’s avonds (voorlopig)' },
  { k: 'Tickets', v: 'Via de TICKET-knop' },
  { k: 'Bereikbaar', v: 'Trein, fiets, tram (route volgt)' },
  { k: 'Leeftijd', v: 'TODO: invullen' },
];

// ───── verzonnen plaatshouder-inhoud (TODO: vervangen door echte info) ─────
export const stats = [
  { n: 3, l: 'dagen', c: 'yellow' }, { n: 4, l: 'stages', c: 'cyan' }, { n: 40, l: 'acts', c: 'magenta', plus: true },
  { n: 12, l: 'makers', c: 'lime' }, { n: 1, l: 'park', c: 'orange' },
];
export const swapWords = ['something', 'a party', 'an object', 'a sticker', 'a sound', 'a bassline', 'a collage', 'a riot', 'a secret', 'a dance', 'a sculpture', 'a poster', 'a rave', 'a feeling', 'a mess', 'a loop', 'a friend', 'a beat', 'noise', 'art', 'you', 'something'];
// Volledige line-up-wand. Alle niet-echte namen zijn grappige plaatshouders.
export const lineupWall = [
  { day: 'DO 6 MEI', bg: 'yellow', rows: [['ERIS DREW', 'DJ RUM'], ['NOOR KALEIDO'], ['TANTE TURBO', 'ZWART GAT'], ['KLEIN VERZET'], ['HALLO HALLO', 'MOTORIK MARIE'], ['BETON & BLOEM']] },
  { day: 'VR 7 MEI', bg: 'cyan', rows: [['BRODINSKI'], ['DVS1', 'SLOW LORIS CLUB'], ['PLASTIC PARADE'], ['ORANJE BLOK', 'DJ SNIPPER'], ['CRASH COURSE'], ['ZONDAG ZONDER']] },
  { day: 'ZA 8 MEI', bg: 'magenta', rows: [['OBJEKT'], ['LA VAGUE BLEUE', 'KORTE BROEK'], ['FRITUUR FUTURISM'], ['GROTE MOND', 'NACHTBUS 5'], ['PAPIEREN MAAN'], ['AND MANY MORE']] },
];
export const zones = [
  { id: 'poort', name: 'Poort', text: 'Ingang, bagcheck, sticker-balie en infopunt.' },
  { id: 'hal', name: 'Hal', text: 'De grote nachtzaal. Eris Drew, Brodinski, Objekt en de rest van de headliners.' },
  { id: 'weide', name: 'Weide', text: 'Open podium voor de vroege uren en de zonsondergang.' },
  { id: 'toren', name: 'Toren', text: 'Kleine stage tegen de koeltorens, voor het late werk.' },
  { id: 'hoofdweide', name: 'Hoofdweide', text: 'Arts: installaties, performances en Plakwerk van Studio Vlaag.' },
  { id: 'food', name: 'Food + water', text: 'Eetkramen, gratis water en schaduw.' },
];
export const tiers = [
  { name: 'Day', price: '€ XX', c: 'cyan', items: ['1 dag naar keuze', 'Arts + music', 'Toegang alle stages'] },
  { name: 'Weekend', price: '€ XXX', c: 'yellow', items: ['Do + vr + za', 'Arts + music', 'Gratis sticker-pack'], hot: true },
  { name: 'Camping', price: '€ XX', c: 'lime', items: ['Plek op de camping', 'Enkel met weekendticket', 'Douches + water'] },
];
export const manifest = ['Geen hokjes', 'Aanraken mag', 'Plak mee', 'Dag en nacht', 'Alles is bijna'];
