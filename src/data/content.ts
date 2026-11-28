/**
 * ON-SCREEN CONTENT — edit English text here.
 * Source: the team's research document "Celebración navideña en Finlandia",
 * checked against the references listed in `sources` at the bottom.
 */
import type { ChapterId } from './narration';

export const chapters: { id: ChapterId; title: string; short: string }[] = [
  { id: 'winter',     title: 'Winter in Finland',            short: 'Winter' },
  { id: 'season',     title: 'The Christmas Season',         short: 'Season' },
  { id: 'traditions', title: 'Six Small Rituals',            short: 'Traditions' },
  { id: 'taste',      title: 'A Taste of Finland',           short: 'Food' },
  { id: 'eve',        title: 'Christmas Eve',                short: 'Christmas Eve' },
  { id: 'lapland',    title: 'Joulupukki and Lapland',       short: 'Lapland' },
  { id: 'gifts',      title: 'Gifts, Family and Meaning',    short: 'Gifts' },
  { id: 'finale',     title: 'Light Something',              short: 'Finale' },
];

/* ---------- Chapter 2: timeline ---------- */
export const timeline = [
  { date: 'Late Nov', label: 'The lights come on', text: 'Aleksanterinkatu, Finland’s official Christmas street since 1949, switches on its lights. Rovaniemi opens the season on the Arctic Circle, and the Christmas markets open.' },
  { date: '6 Dec', label: 'Independence Day', text: 'Students carry torches through Helsinki to Senate Square. It is not a Christmas holiday, but it is part of the December atmosphere.' },
  { date: '13 Dec', label: 'Saint Lucia', text: 'A young woman with a crown of candles walks down the steps of Helsinki Cathedral. The tradition comes from Sweden and is strong in Swedish-speaking Finland. It is a symbol of light, not the longest night of the year.' },
  { date: '22 Dec', label: 'The market closes', text: 'Tuomaan Markkinat, the Christmas market on Senate Square, closes. The square stays almost empty on Christmas Eve.' },
  { date: '24 Dec', label: 'Christmas Eve', text: 'The main day. The celebration starts in the morning and lasts until night: porridge, Christmas Peace at noon, sauna, candles, dinner and Joulupukki.' },
  { date: '25–26 Dec', label: 'Days of rest', text: 'Quiet days at home. In old rural tradition, a straw horse called Jouluvalko visited houses on Christmas Day.' },
  { date: '6 Jan', label: 'Loppiainen', text: 'Epiphany. The calm time called Rauhallista Joulua, “peaceful Christmas”, ends for most families.' },
  { date: '13 Jan', label: 'Nuutinpäivä', text: 'Saint Knut’s Day: the historic end of Christmas, twenty days after Christmas Eve. Long ago, goat-costumed nuuttipukki visited farms on this day.' },
];

/* ---------- Chapter 3: traditions ---------- */
export const traditions = [
  { id: 'pikkujoulu', name: 'Pikkujoulu', gloss: '“little Christmas”', line: 6,
    text: 'All through December, coworkers, friends and families meet for relaxed parties before the quiet of Christmas Eve: songs, piparkakku and warm glögi.' },
  { id: 'sauna', name: 'Joulusauna', gloss: 'the Christmas sauna', line: 7,
    text: 'Families go to the sauna in the early afternoon of 24 December. In folklore the sauna was a sacred place where you had to be quiet. People had to leave before dark, so the spirits and the sauna elf could bathe.' },
  { id: 'puuro', name: 'Riisipuuro', gloss: 'porridge and the almond', line: 8,
    text: 'Creamy rice porridge with butter, sugar and cinnamon. One almond is hidden in the pot. The person who finds it gets good luck for the new year and the first gift of the morning.' },
  { id: 'candles', name: 'Candles for the dead', gloss: 'cemetery visits', line: 9,
    text: 'On Christmas Eve families visit cemeteries, clean the graves and light candles. The custom moved to Christmas from kekri, the old harvest festival. The first recorded candle in a Finnish Lutheran cemetery was in 1921; the custom spread widely after the Second World War.' },
  { id: 'himmeli', name: 'Himmeli', gloss: 'straw geometry', line: 10,
    text: 'Geometric ornaments made by hand from rye straw. They hang from the ceiling or from the tree and turn slowly in the warm air.' },
  { id: 'tontut', name: 'Tontut & ice lanterns', gloss: 'small lights, small helpers', line: 10,
    text: 'Ice lanterns glow on the snow outside. Inside, figures of tontut — kind gnomes in grey clothes and red hats — watch the family and help Joulupukki in his workshop.' },
];

/* ---------- Chapter 4: food (the Joulupöytä) ---------- */
export type Dish = { id: string; name: string; en: string; text: string; group: string; tone: string[] };
export const dishes: Dish[] = [
  { id: 'kinkku', name: 'Joulukinkku', en: 'Christmas ham', group: 'Main', tone: ['#c9744f', '#e9b07a'],
    text: 'The centre of the table: a ham baked slowly for hours. It is often served warm, with a crust of mustard and breadcrumbs.' },
  { id: 'laatikot', name: 'Laatikot', en: 'baked casseroles', group: 'Main', tone: ['#e08a3c', '#f2c06b'],
    text: 'Sweet, soft oven dishes made with carrot (porkkanalaatikko), swede (lanttulaatikko) or potato (perunalaatikko).' },
  { id: 'kala', name: 'Salmon & herring', en: 'fish', group: 'Fish', tone: ['#f08a6a', '#f6c3a8'],
    text: 'Cured and cold fish: salmon, herring, and lipeäkala, a traditional dried fish prepared with lye.' },
  { id: 'rosolli', name: 'Rosolli', en: 'beetroot salad', group: 'Fish', tone: ['#8e2346', '#c4466a'],
    text: 'A bright salad of beetroot, carrot and potato. It became popular in the 1800s.' },
  { id: 'lohikeitto', name: 'Lohikeitto', en: 'salmon soup', group: 'Soup & bread', tone: ['#efe2c6', '#f4a675'],
    text: 'Warm soup with salmon, potato and dill, eaten with dark rye bread and Karelian pies.' },
  { id: 'piparkakku', name: 'Piparkakku', en: 'gingerbread', group: 'Sweet', tone: ['#9a5a2c', '#c78549'],
    text: 'Thin, spiced gingerbread cookies, often baked and decorated together at home.' },
  { id: 'torttu', name: 'Joulutorttu', en: 'star pastry', group: 'Sweet', tone: ['#f3dcae', '#5a2238'],
    text: 'A star-shaped puff pastry with plum jam in the centre.' },
  { id: 'pulla', name: 'Korvapuustit', en: 'cinnamon buns', group: 'Sweet', tone: ['#b8763e', '#e4b077'],
    text: 'Cinnamon buns. On the same plate you may find herrasväen pikkuleivät, small cookies with strawberry jam.' },
  { id: 'puuro', name: 'Riisipuuro', en: 'rice porridge', group: 'Sweet', tone: ['#f6efe1', '#d9a35c'],
    text: 'The morning porridge returns at the table — with the hidden almond.' },
  { id: 'glogi', name: 'Glögi', en: 'hot spiced drink', group: 'Drink', tone: ['#6b1427', '#a8324a'],
    text: 'Hot spiced wine or berry juice, served with raisins and almonds. Sometimes drunk from a kuksa, a carved birch cup.' },
];

/* ---------- Chapter 5: Christmas Eve ---------- */
export const eveMoments = [
  { id: 'morning', time: 'Morning', title: 'Porridge and television', line: 15, sky: 'morning',
    text: 'Riisipuuro for breakfast. On Yle TV, Joulupukin kuuma linja (Santa’s hotline, since 1991), then the animated film The Snowman, a Finnish TV classic since 1982.' },
  { id: 'noon', time: '12:00', title: 'The Declaration of Christmas Peace', line: 16, sky: 'noon',
    text: 'From the balcony of Brinkkala Mansion in Turku, read in Finnish and Swedish and broadcast to the whole country. Turku was Finland’s capital until 1812.' },
  { id: 'afternoon', time: 'Early afternoon', title: 'Joulusauna', line: 17, sky: 'afternoon',
    text: 'The family sauna, before the short day ends. Quiet, warm, and finished before dark.' },
  { id: 'dusk', time: 'Twilight', title: 'Candles in the cemetery', line: 17, sky: 'dusk',
    text: 'Families walk to the cemetery with candles. Hietaniemi in Helsinki becomes a sea of small flames. Soldiers of the Finnish Defence Forces stand guard at the war graves.' },
  { id: 'evening', time: 'Evening', title: 'A knock at the door, then dinner', line: 18, sky: 'night',
    text: 'Joulupukki often visits before dinner, so the evening can stay calm. Then the Joulupöytä. Families choose their own order — the research does not give one fixed schedule for the evening.' },
];

export const peaceSteps = [
  'The crowd sings the hymn “A Mighty Fortress Is Our God”.',
  'Turku Cathedral strikes twelve.',
  'The band plays the fanfare Marsalkan hopeatorvet.',
  'The reader steps onto the balcony of Brinkkala Mansion.',
  'The declaration is read in Finnish and Swedish.',
  'Everyone sings the national anthem of Finland.',
  'The band plays Porilaisten marssi, the Pori March.',
  'A happy Christmas is wished to the whole city.',
];

/* ---------- Chapter 6: map ---------- */
export const places = [
  { id: 'korva', name: 'Korvatunturi', kind: 'Folklore', text: 'A fell in eastern Lapland, near the border. In the story, Joulupukki lives here. Markus Rautio (“Uncle Markus”) made the idea famous on Yle children’s radio in 1927.' },
  { id: 'rovaniemi', name: 'Rovaniemi', kind: 'Real place', text: 'Santa Claus Office on the Arctic Circle, opened in 1985. More than 500,000 visitors a year, and about 18 million letters to Santa since 1985.' },
  { id: 'turku', name: 'Turku', kind: 'Real place', text: 'Finland’s oldest city. Every Christmas Eve at noon, the Declaration of Christmas Peace is read here.' },
  { id: 'helsinki', name: 'Helsinki', kind: 'Real place', text: 'The capital: Aleksanterinkatu’s lights, Tuomaan Markkinat on Senate Square, Saint Lucia at the Cathedral, and the candles of Hietaniemi.' },
];

/* ---------- References ---------- */
export const sources = [
  { title: 'Team research document: “Celebración navideña en Finlandia”', url: '' },
  { title: 'The Declaration of Christmas Peace in Turku — Living Heritage Wiki (Finnish Heritage Agency)', url: 'https://wiki.aineetonkulttuuriperinto.fi/wiki/The_Declaration_of_Christmas_Peace_in_Turku' },
  { title: 'Finnish Christmas Celebrations: Declaration of Christmas Peace — University of Turku', url: 'https://utu.fi/en/news/news/finnish-christmas-celebrations-declaration-of-christmas-peace' },
  { title: 'Visiting cemeteries on Christmas Eve — Living Heritage Wiki', url: 'https://wiki.aineetonkulttuuriperinto.fi/wiki/Visiting_cemeteries_on_Christmas_Eve' },
  { title: 'Christmas Eve in a candlelit Finnish cemetery — thisisFINLAND', url: 'https://finland.fi/?p=2551' },
  { title: 'Santa Claus tradition in Finland — Living Heritage Wiki', url: 'https://wiki.aineetonkulttuuriperinto.fi/wiki/Santa_Claus_tradition_in_Finland' },
  { title: 'Finnish Christmas traditions explained — Yle News', url: 'https://yle.fi/news/3-12236370' },
  { title: 'Helsinki Christmas Market 2026 — City of Helsinki', url: 'https://www.hel.fi/en/news/helsinki-christmas-market-puts-on-a-festive-feast-for-all-the-senses' },
  { title: 'Unique Finnish Christmas markets to visit — Visit Finland', url: 'https://www.visitfinland.com/en/articles/finnish-christmas-markets/' },
  { title: 'Map outline: Natural Earth via world-atlas (public domain)', url: 'https://github.com/topojson/world-atlas' },
];
