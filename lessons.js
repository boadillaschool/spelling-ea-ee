import { WORDS } from './data.js';

const PH_F_WORDS = Object.freeze([
  { id: 'dolphin', word: 'dolphin', pattern: 'ph', cue: 'delfín', sentence: 'The dolphin jumps out of the water.' },
  { id: 'telephone', word: 'telephone', pattern: 'ph', cue: 'teléfono', sentence: 'The telephone is ringing.' },
  { id: 'alphabet', word: 'alphabet', pattern: 'ph', cue: 'abecedario', sentence: 'I know the letters of the alphabet.' },
  { id: 'trophy', word: 'trophy', pattern: 'ph', cue: 'trofeo', sentence: 'Our team won a trophy.' },
  { id: 'photograph', word: 'photograph', pattern: 'ph', cue: 'fotografía', sentence: 'This photograph shows a sunny day.' },
  { id: 'elephant', word: 'elephant', pattern: 'ph', cue: 'elefante', sentence: 'The elephant has a long trunk.' },
  { id: 'pharmacy', word: 'pharmacy', pattern: 'ph', cue: 'farmacia', sentence: 'We buy medicine at the pharmacy.' },
  { id: 'family', word: 'family', pattern: 'f', cue: 'familia', sentence: 'My family eats dinner together.' },
  { id: 'friends', word: 'friends', pattern: 'f', cue: 'amigos', sentence: 'My friends play with me.' },
  { id: 'people', word: 'people', pattern: '', cue: 'personas', sentence: 'The people are walking in the park.' },
].map(Object.freeze));

const SH_CH_WORDS = Object.freeze([
  { id: 'shorts', word: 'shorts', pattern: 'sh', cue: 'pantalones cortos', sentence: 'I wear shorts on a sunny day.' },
  { id: 'shops', word: 'shops', pattern: 'sh', cue: 'tiendas', sentence: 'There are three shops on this street.' },
  { id: 'shells', word: 'shells', pattern: 'sh', cue: 'conchas', sentence: 'We found shells on the beach.' },
  { id: 'shoes', word: 'shoes', pattern: 'sh', cue: 'zapatos', sentence: 'I put on my shoes.' },
  { id: 'chops', word: 'chops', pattern: 'ch', cue: 'chuletas', sentence: 'There are two chops on the plate.' },
  { id: 'cheese', word: 'cheese', pattern: 'ch', cue: 'queso', sentence: 'I like cheese in my sandwich.' },
  { id: 'child', word: 'child', pattern: 'ch', cue: 'niño o niña', sentence: 'The child is reading a book.' },
  { id: 'chess', word: 'chess', pattern: 'ch', cue: 'ajedrez', sentence: 'We play chess together.' },
  { id: 'you', word: 'you', pattern: '', cue: 'tú', sentence: 'You are my friend.' },
  { id: 'your', word: 'your', pattern: '', cue: 'tu (algo que te pertenece)', sentence: 'This is your bag.' },
].map(Object.freeze));

const LONG_I_WORDS = Object.freeze([
  { id: 'cried', word: 'cried', pattern: 'ie', cue: 'lloró', sentence: 'The baby cried.' },
  { id: 'tied-up', word: 'tied up', pattern: 'ie', cue: 'até con cuerda', sentence: 'I tied up the parcel with string.' },
  { id: 'lied', word: 'lied', pattern: 'ie', cue: 'mintió', sentence: 'He lied about eating the last biscuit.' },
  { id: 'night', word: 'night', pattern: 'igh', cue: 'noche', sentence: 'The stars shine at night.' },
  { id: 'frighten', word: 'frighten', pattern: 'igh', cue: 'asustar', sentence: 'Loud noises can frighten the cat.' },
  { id: 'light', word: 'light', pattern: 'igh', cue: 'luz', sentence: 'Please turn on the light.' },
  { id: 'tights', word: 'tights', pattern: 'igh', cue: 'leotardos', sentence: 'She wears blue tights.' },
  { id: 'sky', word: 'sky', pattern: 'y', cue: 'cielo', sentence: 'The sky is blue.' },
  { id: 'fly', word: 'fly', pattern: 'y', cue: 'volar', sentence: 'Birds can fly.' },
  { id: 'dry', word: 'dry', pattern: 'y', cue: 'seco', sentence: 'The towel is dry.' },
].map(Object.freeze));

const SPLIT_I_WORDS = Object.freeze([
  { id: 'mice', word: 'mice', pattern: 'i…e', cue: 'ratones', sentence: 'The mice eat cheese.' },
  { id: 'rice', word: 'rice', pattern: 'i…e', cue: 'arroz', sentence: 'I eat rice with my lunch.' },
  { id: 'fire', word: 'fire', pattern: 'i…e', cue: 'fuego', sentence: 'The fire keeps us warm.' },
  { id: 'bike', word: 'bike', pattern: 'i…e', cue: 'bicicleta', sentence: 'I ride my bike in the park.' },
  { id: 'pine', word: 'pine', pattern: 'i…e', cue: 'pino', sentence: 'The pine tree is tall.' },
  { id: 'five', word: 'five', pattern: 'i…e', cue: 'cinco', sentence: 'I have five pencils.' },
  { id: 'line', word: 'line', pattern: 'i…e', cue: 'línea', sentence: 'Draw a straight line.' },
  { id: 'kite', word: 'kite', pattern: 'i…e', cue: 'cometa', sentence: 'My kite flies in the sky.' },
  { id: 'nine', word: 'nine', pattern: 'i…e', cue: 'nueve', sentence: 'There are nine stars.' },
  { id: 'slide', word: 'slide', pattern: 'i…e', cue: 'tobogán', sentence: 'I go down the slide.' },
].map(Object.freeze));

const MAGIC_E_WORDS = Object.freeze([
  { id: 'smoke', word: 'smoke', pattern: 'o…e', cue: 'humo', sentence: 'Smoke comes out of the chimney.' },
  { id: 'home', word: 'home', pattern: 'o…e', cue: 'casa', sentence: 'I go home after school.' },
  { id: 'bone', word: 'bone', pattern: 'o…e', cue: 'hueso', sentence: 'The dog has a big bone.' },
  { id: 'phone', word: 'phone', pattern: 'o…e', cue: 'teléfono', sentence: 'Mum is talking on the phone.' },
  { id: 'mule', word: 'mule', pattern: 'u…e', cue: 'mula', sentence: 'The mule carries a heavy bag.' },
  { id: 'cube', word: 'cube', pattern: 'u…e', cue: 'cubo', sentence: 'I put an ice cube in my drink.' },
  { id: 'tune', word: 'tune', pattern: 'u…e', cue: 'melodía', sentence: 'She hums a happy tune.' },
  { id: 'wake-up', word: 'wake up', pattern: 'a…e', cue: 'despertarse', sentence: 'I wake up at seven o’clock.' },
  { id: 'came', word: 'came', pattern: 'a…e', cue: 'vino', sentence: 'My friend came to my party.' },
  { id: 'mistake', word: 'mistake', pattern: 'a…e', cue: 'error', sentence: 'It is OK to make a mistake.' },
  { id: 'because', word: 'because', pattern: '', cue: 'porque', sentence: 'I am happy because it is sunny.' },
  { id: 'should', word: 'should', pattern: '', cue: 'debería', sentence: 'You should brush your teeth.' },
].map(Object.freeze));

const VOWEL_WORDS = Object.freeze([
  Object.freeze({ id: 'rat', word: 'rat', pattern: 'a', cue: 'rata', sentence: 'The rat has a long tail.' }),
  Object.freeze({ id: 'gate', word: 'gate', pattern: 'a…e', cue: 'puerta de jardín', sentence: 'Please close the garden gate.' }),
  Object.freeze({ id: 'bed', word: 'bed', pattern: 'e', cue: 'cama', sentence: 'My bed is soft and warm.' }),
  Object.freeze({ id: 'beads', word: 'beads', pattern: 'ea', cue: 'cuentas de collar', sentence: 'The beads are on a string.' }),
  Object.freeze({ id: 'pin', word: 'pin', pattern: 'i', cue: 'alfiler', sentence: 'The pin has a round head.' }),
  SPLIT_I_WORDS.find(item => item.id === 'pine'),
  Object.freeze({ id: 'socks', word: 'socks', pattern: 'o', cue: 'calcetines', sentence: 'I put on my socks.' }),
  Object.freeze({ id: 'soak', word: 'soak', pattern: 'oa', cue: 'poner en remojo', sentence: 'I soak the cloth in water.' }),
  SH_CH_WORDS.find(item => item.id === 'you'),
  SH_CH_WORDS.find(item => item.id === 'your'),
]);

const IR_WORDS = Object.freeze([
  { id: 'skirt', word: 'skirt', pattern: 'ir', cue: 'falda', sentence: 'She wears a blue skirt.' },
  { id: 'bird', word: 'bird', pattern: 'ir', cue: 'pájaro', sentence: 'The bird is singing in the tree.' },
  { id: 'first', word: 'first', pattern: 'ir', cue: 'primero', sentence: 'I am first in the line.' },
  { id: 'birthday', word: 'birthday', pattern: 'ir', cue: 'cumpleaños', sentence: 'Today is my birthday.' },
  { id: 'thirsty', word: 'thirsty', pattern: 'ir', cue: 'tener sed', sentence: 'I am thirsty after playing.' },
  { id: 'shirt', word: 'shirt', pattern: 'ir', cue: 'camisa', sentence: 'My shirt has three buttons.' },
  { id: 'thirteen', word: 'thirteen', pattern: 'ir', cue: 'trece', sentence: 'There are thirteen stars.' },
  { id: 'dirty', word: 'dirty', pattern: 'ir', cue: 'sucio', sentence: 'My boots are dirty.' },
  { id: 'said', word: 'said', pattern: '', cue: 'dijo', sentence: 'She said hello to me.' },
  { id: 'one', word: 'one', pattern: '', cue: 'uno', sentence: 'I have one apple.' },
].map(Object.freeze));

const UR_WORDS = Object.freeze([
  { id: 'fur', word: 'fur', pattern: 'ur', cue: 'pelaje', sentence: 'The cat has soft fur.', ipa: 'fɜː', phonicsSound: 'er', phonicsLabel: 'Sonido ur' },
  { id: 'curly', word: 'curly', pattern: 'ur', cue: 'rizado', sentence: 'The girl has curly hair.', ipa: 'ˈkɜːli', phonicsSound: 'er', phonicsLabel: 'Sonido ur' },
  { id: 'purple', word: 'purple', pattern: 'ur', cue: 'morado', sentence: 'The grapes are purple.', ipa: 'ˈpɜːpəl', phonicsSound: 'er', phonicsLabel: 'Sonido ur' },
  { id: 'thursday', word: 'Thursday', pattern: 'ur', cue: 'jueves', sentence: 'Thursday comes after Wednesday.', ipa: 'ˈθɜːzdeɪ', phonicsSound: 'er', phonicsLabel: 'Sonido ur' },
  { id: 'hurt', word: 'hurt', pattern: 'ur', cue: 'hacerse daño', sentence: 'I hurt my foot.', ipa: 'hɜːt', phonicsSound: 'er', phonicsLabel: 'Sonido ur' },
  { id: 'turn', word: 'turn', pattern: 'ur', cue: 'girar', sentence: 'Turn left at the corner.', ipa: 'tɜːn', phonicsSound: 'er', phonicsLabel: 'Sonido ur' },
  { id: 'church', word: 'church', pattern: 'ur', cue: 'iglesia', sentence: 'The church has a tall tower.', ipa: 'tʃɜːtʃ', phonicsSound: 'er', phonicsLabel: 'Sonido ur' },
  { id: 'nurse', word: 'nurse', pattern: 'ur', cue: 'enfermera', sentence: 'The nurse helps people feel better.', ipa: 'nɜːs', phonicsSound: 'er', phonicsLabel: 'Sonido ur' },
  { id: 'only', word: 'only', pattern: null, cue: 'solo, únicamente', sentence: 'There is only one apple.', ipa: 'ˈəʊnli', phonicsSound: 'oa', phonicsLabel: 'Sonido o' },
  { id: 'old', word: 'old', pattern: null, cue: 'viejo', sentence: 'The old tree has a wide trunk.', ipa: 'əʊld', phonicsSound: 'oa', phonicsLabel: 'Sonido o' },
].map(Object.freeze));

const AR_WORDS = Object.freeze([
  { id: 'party', word: 'Party', pattern: 'ar', cue: 'fiesta', sentence: 'The party has balloons and a cake.' },
  { id: 'farmer', word: 'Farmer', pattern: 'ar', cue: 'granjero', sentence: 'The farmer grows carrots.' },
  { id: 'park', word: 'Park', pattern: 'ar', cue: 'parque', sentence: 'We play in the park.' },
  { id: 'start', word: 'Start', pattern: 'ar', cue: 'empezar', sentence: 'We start the race together.' },
  { id: 'shark', word: 'Shark', pattern: 'ar', cue: 'tiburón', sentence: 'The shark swims in the sea.' },
  { id: 'march', word: 'March', pattern: 'ar', cue: 'marzo', sentence: 'March comes after February.' },
  { id: 'markers', word: 'Markers', pattern: 'ar', cue: 'rotuladores', sentence: 'I draw with colourful markers.' },
  { id: 'cards', word: 'Cards', pattern: 'ar', cue: 'tarjetas', sentence: 'We make cards for our friends.' },
  { id: 'father', word: 'Father', pattern: null, cue: 'padre', sentence: 'My father reads me a story.' },
  { id: 'mother', word: 'Mother', pattern: null, cue: 'madre', sentence: 'My mother gives me a hug.' },
].map(Object.freeze));

const LONG_A_WORDS = Object.freeze([
  Object.freeze({ id: 'tail', word: 'tail', pattern: 'ai', cue: 'cola', sentence: 'The dog wags its tail.' }),
  Object.freeze({ id: 'tray', word: 'tray', pattern: 'ay', cue: 'bandeja', sentence: 'The cups are on the tray.' }),
  Object.freeze({ id: 'scales', word: 'scales', pattern: 'a…e', cue: 'balanza', sentence: 'The scales show how much the apples weigh.' }),
  Object.freeze({ id: 'chain', word: 'chain', pattern: 'ai', cue: 'cadena', sentence: 'The bike has a metal chain.' }),
  Object.freeze({ id: 'clay', word: 'clay', pattern: 'ay', cue: 'arcilla', sentence: 'I make a pot with clay.' }),
  Object.freeze({ id: 'space', word: 'space', pattern: 'a…e', cue: 'espacio exterior', sentence: 'The rocket flies into space.' }),
  Object.freeze({ id: 'waist', word: 'waist', pattern: 'ai', cue: 'cintura', sentence: 'The belt goes around my waist.' }),
  Object.freeze({ id: 'hay', word: 'hay', pattern: 'ay', cue: 'heno', sentence: 'The horse eats hay.' }),
  Object.freeze({ id: 'skateboard', word: 'skateboard', pattern: 'a…e', cue: 'monopatín', sentence: 'I ride my skateboard in the park.' }),
  Object.freeze({ id: 'sunday', word: 'Sunday', pattern: 'ay', cue: 'domingo', sentence: 'Sunday comes after Saturday.' }),
  UR_WORDS.find(item => item.id === 'only'),
  Object.freeze({ id: 'once', word: 'once', pattern: null, cue: 'una vez', sentence: 'I knocked on the door once.' }),
]);

export const LESSONS = Object.freeze([
  Object.freeze({
    id: '2026-09-25', date: 'Viernes 25 de septiembre de 2026', shortDate: '25/09/2026',
    title: 'Palabras con ea y ee', patterns: Object.freeze(['ea', 'ee']),
    intro: 'Las letras ea y ee suenan igual, pero se escriben distinto: ea en «meat» y ee en «street».',
    words: WORDS, storageKey: 'spelling-ea-ee:v1',
  }),
  Object.freeze({
    id: '2026-10-02', date: 'Viernes 2 de octubre de 2026', shortDate: '02/10/2026',
    title: 'Palabras con ph y f', patterns: Object.freeze(['ph', 'f']),
    intro: 'Las letras ph suenan como f: ph en «dolphin» y f en «family». También practicamos «people», una palabra especial.',
    words: PH_F_WORDS, storageKey: 'spelling-ea-ee:list:2026-10-02:v1',
  }),
  Object.freeze({
    id: '2026-10-16', date: 'Viernes 16 de octubre de 2026', shortDate: '16/10/2026',
    title: 'Palabras con sh y ch', patterns: Object.freeze(['sh', 'ch']),
    intro: 'Escucha la diferencia entre sh en «shorts» y ch en «chess». También practicamos «you» y «your», dos palabras especiales.',
    words: SH_CH_WORDS, storageKey: 'spelling-ea-ee:list:2026-10-16:v1',
  }),
  Object.freeze({
    id: '2026-10-19', date: 'Añadida el 19 de octubre de 2026', shortDate: '19/10/2026',
    title: 'El sonido /aɪ/: ie, igh y y', patterns: Object.freeze(['ie', 'igh', 'y']),
    intro: 'El sonido /aɪ/ se escribe de distintas formas: ie en «cried», igh en «night» y y en «sky». «Tied up» es una sola expresión: recuerda el espacio.',
    words: LONG_I_WORDS, storageKey: 'spelling-ea-ee:list:2026-10-19:v1',
  }),
  Object.freeze({
    id: '2026-10-30', date: 'Viernes 30 de octubre de 2026', shortDate: '30/10/2026',
    title: 'Palabras con i…e', patterns: Object.freeze(['i…e']),
    intro: 'Fíjate en la i y la e final: entre ellas hay otra letra. Escucha cada palabra y recuerda las dos letras separadas.',
    words: SPLIT_I_WORDS, storageKey: 'spelling-ea-ee:list:2026-10-30:v1',
  }),
  Object.freeze({
    id: '2026-11-06', date: 'Viernes 6 de noviembre de 2026', shortDate: '06/11/2026',
    title: 'La e mágica: o…e y u…e', patterns: Object.freeze(['o…e', 'u…e', 'a…e']),
    intro: 'La e final no suena, pero hace que la vocal diga su nombre: o…e en «home», u…e en «cube» y a…e en «came». También practicamos «because» y «should», dos palabras especiales.',
    words: MAGIC_E_WORDS, storageKey: 'spelling-ea-ee:list:2026-11-06:v1',
  }),
  Object.freeze({
    id: '2026-11-13', date: 'Viernes 13 de noviembre de 2026', shortDate: '13/11/2026',
    title: 'Escucha y compara las vocales', patterns: Object.freeze(['a', 'a…e', 'e', 'ea', 'i', 'i…e', 'o', 'oa']),
    intro: 'Escucha y compara: rat y gate, bed y beads, pin y pine, socks y soak. Fíjate en las letras de cada vocal. También repasamos «you» y «your».',
    words: VOWEL_WORDS, storageKey: 'spelling-ea-ee:list:2026-11-13:v1',
  }),
  Object.freeze({
    id: '2026-11-20', date: 'Viernes 20 de noviembre de 2026', shortDate: '20/11/2026',
    title: 'Palabras con ir', patterns: Object.freeze(['ir']),
    intro: 'Fíjate en las letras ir de «bird» y «shirt». Escucha cada palabra y recuerda cómo se escribe. También practicamos «said» y «one», dos palabras especiales.',
    words: IR_WORDS, storageKey: 'spelling-ea-ee:list:2026-11-20:v1',
  }),
  Object.freeze({
    id: '2026-11-21', date: 'Añadida el 21 de noviembre de 2026', shortDate: '21/11/2026',
    title: 'Palabras con ur', patterns: Object.freeze(['ur']),
    intro: 'Escucha el sonido /ɜː/ en las palabras con ur. También practicamos «only» y «old», dos palabras especiales con el sonido /əʊ/.',
    words: UR_WORDS, storageKey: 'spelling-ea-ee:list:2026-11-21:v1',
  }),
  Object.freeze({
    id: '2026-11-27', date: 'Añadida el 27 de noviembre de 2026', shortDate: '27/11/2026',
    title: 'Palabras con ar', patterns: Object.freeze(['ar']),
    intro: 'Fíjate en las letras ar de «Party» y «Park». Escucha cada palabra y recuerda cómo se escribe. También practicamos «Father» y «Mother», dos palabras especiales.',
    words: AR_WORDS, storageKey: 'spelling-ea-ee:list:2026-11-27:v1',
  }),
  Object.freeze({
    id: '2026-12-08', date: 'Añadida el 8 de diciembre de 2026', shortDate: '08/12/2026',
    title: 'El sonido /eɪ/: ai, ay y a…e', patterns: Object.freeze(['ai', 'ay', 'a…e']),
    intro: 'Escucha ai en «tail», ay en «tray» y las letras separadas a…e en «space». Fíjate también en a…e dentro de «scales» y «skateboard». Recuerda la mayúscula de «Sunday». «Only» y «once» son palabras especiales.',
    words: LONG_A_WORDS, storageKey: 'spelling-ea-ee:list:2026-12-08:v1',
  }),
]);

// A repeated weekly word shares its unchanged media; progress remains lesson-scoped.
export const ALL_WORDS = Object.freeze([...new Map(
  LESSONS.flatMap(lesson => lesson.words).map(item => [item.id, item]),
).values()]);

export function getLesson(search) {
  const id = new URLSearchParams(search).get('list');
  return LESSONS.find(lesson => lesson.id === id) ?? null;
}

export function getLessonHref(lesson) {
  return `./?list=${encodeURIComponent(lesson.id)}`;
}
