import mochi from '../assets/cats/mochi.svg';
import pepper from '../assets/cats/pepper.svg';
import biscuit from '../assets/cats/biscuit.svg';
import luna from '../assets/cats/luna.svg';
import ziggy from '../assets/cats/ziggy.svg';
import clementine from '../assets/cats/clementine.svg';
import oliver from '../assets/cats/oliver.svg';
import sage from '../assets/cats/sage.svg';

const cats = [
  {
    id: 'mochi',
    name: 'Mochi',
    age: 'adult',
    ageText: '3 years',
    sex: 'female',
    image: mochi,
    alt: 'Illustration of a white cat with bright blue eyes and pink ears',
    summary: 'A calm lap cat who loves sunny windowsills.',
    story: 'Mochi came to us when her owner moved overseas. She is quiet, gentle and happiest curled up next to someone reading a book. She would do best in a calm home without young children.',
    goodWith: ['cats'],
  },
  {
    id: 'pepper',
    name: 'Pepper',
    age: 'kitten',
    ageText: '5 months',
    sex: 'male',
    image: pepper,
    alt: 'Illustration of a black cat with golden yellow eyes',
    summary: 'A playful kitten with endless energy.',
    story: 'Pepper was found with his siblings behind a grocery store. He chases every toy, climbs everything, and then falls asleep in the funniest positions. He would love a home with another playful cat.',
    goodWith: ['cats', 'kids'],
  },
  {
    id: 'biscuit',
    name: 'Biscuit',
    age: 'adult',
    ageText: '4 years',
    sex: 'male',
    image: biscuit,
    alt: 'Illustration of an orange tabby cat with darker orange stripes and green eyes',
    summary: 'A friendly orange tabby who greets everyone at the door.',
    story: 'Biscuit is the unofficial welcome committee of Whisker Haven. He loves people of all ages, tolerates a well-mannered dog, and will talk to you all day if you let him.',
    goodWith: ['kids', 'dogs', 'cats'],
  },
  {
    id: 'luna',
    name: 'Luna',
    age: 'senior',
    ageText: '11 years',
    sex: 'female',
    image: luna,
    alt: 'Illustration of a gray tabby cat with dark gray stripes and amber eyes',
    summary: 'A wise senior lady looking for a quiet retirement.',
    story: 'Luna spent most of her life with one loving family. She needs a little help with a special kidney-friendly diet, but she is affectionate, tidy and very easy to live with.',
    goodWith: ['kids'],
  },
  {
    id: 'ziggy',
    name: 'Ziggy',
    age: 'adult',
    ageText: '2 years',
    sex: 'male',
    image: ziggy,
    alt: 'Illustration of a white cat with black patches on its head and copper eyes',
    summary: 'A curious explorer who loves puzzle feeders.',
    story: 'Ziggy is smart and always looking for something to do. Puzzle toys, cat trees and window bird-watching keep him happy. He has lived well with a calm dog in foster care.',
    goodWith: ['dogs'],
  },
  {
    id: 'clementine',
    name: 'Clementine',
    age: 'kitten',
    ageText: '4 months',
    sex: 'female',
    image: clementine,
    alt: 'Illustration of a calico cat, mostly white with orange and black patches, with green eyes',
    summary: 'A sweet calico kitten who purrs the moment you pick her up.',
    story: 'Clementine was bottle-raised by one of our foster volunteers. She is confident, cuddly and already uses a scratching post like a pro. She is good with gentle children.',
    goodWith: ['kids', 'cats'],
  },
  {
    id: 'oliver',
    name: 'Oliver',
    age: 'senior',
    ageText: '9 years',
    sex: 'male',
    image: oliver,
    alt: 'Illustration of a brown tabby cat with dark brown stripes and golden eyes',
    summary: 'A laid-back gentleman who enjoys long naps.',
    story: 'Oliver is a relaxed and easygoing cat. He enjoys brushing, short play sessions with a feather wand and a soft bed near a heater. He gets along with everyone, including dogs.',
    goodWith: ['kids', 'dogs', 'cats'],
  },
  {
    id: 'sage',
    name: 'Sage',
    age: 'adult',
    ageText: '6 years',
    sex: 'female',
    image: sage,
    alt: 'Illustration of a cream colored cat with a brown face and ears and blue eyes, like a Siamese',
    summary: 'A chatty Siamese mix who wants to be your shadow.',
    story: 'Sage follows her favorite person from room to room and tells them all about her day. She prefers to be the only pet, so she gets all of the attention.',
    goodWith: [],
  },
];

export default cats;
