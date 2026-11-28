/**
 * NARRATION SCRIPT — 24 lines, 4 per speaker.
 *
 * To add a recording: save it as public/audio/line-XX.mp3 (XX = the line number,
 * e.g. line-07.mp3). The site finds it automatically. No code change needed.
 * To change who says a line, change `speaker` (s1–s6, see speakers.ts).
 */
export type ChapterId =
  | 'winter' | 'season' | 'traditions' | 'taste'
  | 'eve' | 'lapland' | 'gifts' | 'finale';

export interface Line {
  n: number;          // line number → audio/line-XX.mp3
  speaker: string;    // speaker id
  chapter: ChapterId;
  text: string;       // transcript (also shown for accessibility)
}

export const audioFile = (n: number) => `audio/line-${String(n).padStart(2, '0')}.mp3`;

export const lines: Line[] = [
  { n: 1, speaker: 's1', chapter: 'winter', text: 'Welcome to Finland in winter. Outside, the snow is deep and the air is cold and quiet. Inside, there are candles and warm windows. This is Christmas in Finland, and we are your guides.' },
  { n: 2, speaker: 's2', chapter: 'winter', text: 'In December the days are very short. In Helsinki, the sun sets around three in the afternoon. In Lapland there is the polar night, called kaamos, with a soft blue twilight. So Finns bring light inside their homes.' },

  { n: 3, speaker: 's3', chapter: 'season', text: 'The season starts early. At the end of November, the Christmas lights are switched on in Helsinki, on Aleksanterinkatu street. The Christmas markets open, and there is an opening ceremony in Rovaniemi, on the Arctic Circle.' },
  { n: 4, speaker: 's4', chapter: 'season', text: 'On December sixth, Finland celebrates Independence Day with a student torch parade in Helsinki. On December thirteenth, we have Saint Lucia. A young woman wears a crown of candles. She is a symbol of light in the dark.' },
  { n: 5, speaker: 's5', chapter: 'season', text: 'The big day is December twenty-fourth, Christmas Eve. Finns celebrate it all day, not at midnight. December twenty-fifth and twenty-sixth are quiet days of rest, and the calm mood can last until January sixth.' },

  { n: 6, speaker: 's6', chapter: 'traditions', text: 'In December, many Finns go to pikkujoulu. It means “little Christmas”. Friends, family and coworkers meet before the big holiday. They sing, eat gingerbread cookies and drink hot glögi.' },
  { n: 7, speaker: 's1', chapter: 'traditions', text: 'On Christmas Eve, many families take the Christmas sauna in the early afternoon. Old folklore says the sauna is a special place, and you must stay quiet there. After dark, the spirits take their turn.' },
  { n: 8, speaker: 's2', chapter: 'traditions', text: 'Christmas Eve morning starts with riisipuuro, a rice porridge with butter, sugar and cinnamon. One almond is hidden in the pot. Whoever finds it gets good luck for the year, and the first gift of the morning.' },
  { n: 9, speaker: 's3', chapter: 'traditions', text: 'In the evening, families visit cemeteries. They clean the graves and light candles for people they love. The custom has old roots in the harvest festival, kekri. It became common after the Second World War.' },
  { n: 10, speaker: 's4', chapter: 'traditions', text: 'To bring light into the dark, Finns make himmeli. These are geometric decorations made of rye straw, hanging from the ceiling or the tree. Outside, ice lanterns glow on the snow. Friendly gnomes called tontut watch over the home.' },

  { n: 11, speaker: 's5', chapter: 'taste', text: 'Now, the food. Christmas dinner is the Joulupöytä, a big buffet table. The star is the joulukinkku, a slow-baked ham. Around it you find laatikot, sweet baked dishes made with carrot, swede or potato.' },
  { n: 12, speaker: 's6', chapter: 'taste', text: 'There is a lot of fish too: salmon, herring and lipeäkala. There is also rosolli, a colorful beetroot salad. And lohikeitto is a warm soup with salmon, potato and dill, served with dark Finnish bread.' },
  { n: 13, speaker: 's1', chapter: 'taste', text: 'For something sweet, try piparkakku, spiced gingerbread cookies. Joulutorttu is a star-shaped pastry with plum jam. There are also strawberry jam cookies and cinnamon buns called korvapuustit.' },
  { n: 14, speaker: 's2', chapter: 'taste', text: 'To drink, Finns have glögi, a hot spiced drink with raisins and almonds. You can have it with wine or without alcohol. At the Tuomaan Markkinat market in Helsinki, you can try it while you look at handmade crafts.' },

  { n: 15, speaker: 's3', chapter: 'eve', text: 'Let’s follow Christmas Eve. In the morning, families watch television. First comes Joulupukin kuuma linja, where Santa talks to children on the phone. It started in 1991. Then comes a sad, classic cartoon called The Snowman.' },
  { n: 16, speaker: 's4', chapter: 'eve', text: 'At twelve o’clock, the country stops to listen to the Declaration of Christmas Peace from Turku. It has continued, almost without a break, for about seven hundred years. Since 1886, it is read from the balcony of the Brinkkala house, in Finnish and Swedish. Today it is a tradition, not a law.' },
  { n: 17, speaker: 's5', chapter: 'eve', text: 'In the early afternoon, it is sauna time. As evening comes, many families go to the cemeteries. At Hietaniemi, in Helsinki, thousands of candles shine on the snow. Soldiers stand guard at the war graves.' },
  { n: 18, speaker: 's6', chapter: 'eve', text: 'Often before dinner, Joulupukki arrives and knocks on the door. Then the family sits down at the Joulupöytä. Outside, it is dark and quiet. Inside, there are candles, food and people together.' },

  { n: 19, speaker: 's1', chapter: 'lapland', text: 'Joulupukki is the Finnish Santa Claus. He comes from old goat-costumed visitors called nuuttipukki. But he is special: he does not come secretly down the chimney. He knocks on the door and asks, “Onko täällä kilttejä lapsia?” That means, “Are there any good children here?”' },
  { n: 20, speaker: 's2', chapter: 'lapland', text: 'Where does he live? The story says Korvatunturi, a hill in eastern Lapland. It became famous in 1927, when Markus Rautio told it on children’s radio. It is a story, folklore, not a real address.' },
  { n: 21, speaker: 's3', chapter: 'lapland', text: 'Today, many people visit the Santa Claus Office in Rovaniemi, on the Arctic Circle. It opened in 1985, and it welcomes more than five hundred thousand visitors a year. So this Christmas story is also a modern tourist attraction.' },

  { n: 22, speaker: 's4', chapter: 'gifts', text: 'Gifts begin with letters. Children write about their wishes and their good actions. On Christmas Eve they sing a song before they get their presents. Another special gift is the kuksa, a handmade birch cup from Sami craft. It means: I wish you happiness.' },
  { n: 23, speaker: 's5', chapter: 'gifts', text: 'What is the heart of a Finnish Christmas? Peace, quiet and time at home. The big market in Helsinki closes on December twenty-second, so the Senate Square is empty on Christmas Eve. The wish is simple: Rauhallista Joulua, a peaceful Christmas.' },

  { n: 24, speaker: 's6', chapter: 'finale', text: 'In Finland, Christmas is not loud. It is a candle in the snow, a warm sauna, a full table, and people together. When the dark is long, light is something you share. Thank you for visiting with us.' },
];

export const linesFor = (chapter: ChapterId) => lines.filter((l) => l.chapter === chapter);
export const line = (n: number) => {
  const l = lines.find((x) => x.n === n);
  if (!l) throw new Error(`No line ${n}`);
  return l;
};
