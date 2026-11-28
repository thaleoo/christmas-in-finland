/**
 * TEAM SPEAKERS
 * Edit names here. Order = speaker number.
 * `photo` is optional: put an image in /public/speakers/ and write its file name,
 * e.g. photo: 'thaleo.jpg'. Without a photo, the initial is shown.
 */
export interface Speaker {
  id: string;        // used in file names and links, no spaces
  name: string;      // shown on screen
  color: string;     // identity color for the speaker's mark
  photo?: string;
}

export const speakers: Speaker[] = [
  { id: 's1', name: 'Thaleo',   color: '#f2b35b' }, // amber
  { id: 's2', name: 'Sam',      color: '#8fc1e3' }, // frost blue
  { id: 's3', name: 'Cristian', color: '#d9675f' }, // lingonberry
  { id: 's4', name: 'Sender',   color: '#86b89a' }, // spruce
  { id: 's5', name: 'Elifelec', color: '#c9a2e0' }, // twilight
  { id: 's6', name: 'Santiago', color: '#e8d9b5' }, // birch
];

export const speakerById = (id: string) => {
  const s = speakers.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown speaker: ${id}`);
  return s;
};

export const speakerNumber = (id: string) =>
  String(speakers.findIndex((s) => s.id === id) + 1).padStart(2, '0');
