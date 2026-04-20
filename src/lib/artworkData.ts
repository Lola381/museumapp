// Heavy images use compressed versions from src/assets/compressed/
import girlPearl from "@/assets/Girl_with_a_Pearl_Earring.jpg";

// Compressed versions of the large assets
import theScream from "@/assets/compressed/Edvard_Munch,_1893,_The_Scream.jpg";
import saturn from "@/assets/compressed/Francisco_de_Goya,_Saturno_devorando_a_su_hijo_(1819-1823).jpg";
import ivanTerrible from "@/assets/compressed/Iván_el_Terrible_y_su_hijo,_por_Iliá_Repin.jpg";
import nightWatch from "@/assets/compressed/La_ronda_de_noche,_por_Rembrandt_van_Rijn.jpg";
import monaLisa from "@/assets/compressed/Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg";
import birthVenus from "@/assets/compressed/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg";
import greatWave from "@/assets/compressed/Tsunami_by_hokusai_19th_century.jpg";
import starryNight from "@/assets/compressed/Van_Gogh_-_Starry_Night_.jpg";

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  medium: string;
  location: string;
  description: string;
  image: string;
  curatorNote: string;
}

export const artworks: Artwork[] = [
  {
    id: "girl-with-a-pearl-earring",
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    year: "c. 1665",
    medium: "Oil on canvas",
    location: "Mauritshuis, Hague",
    description: "Vermeer's most famous work captures a fleeting moment. The subject turns her head, her lips slightly parted as if about to speak, while her eyes fixate on the viewer. The stark contrast between the dark background and the luminous skin creates an immersive, cinematic depth.",
    image: girlPearl,
    curatorNote: "The light reflecting off the pearl is achieved with only two brushstrokes of lead white."
  },
  {
    id: "the-starry-night",
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    year: "1889",
    medium: "Oil on canvas",
    location: "Museum of Modern Art, New York City",
    description: "Painted from memory during his stay at the asylum of Saint-Rémy-de-Provence, this masterpiece depicts the view from his window just before sunrise. The swirling sky and vibrant colors represent the artist's turbulent emotional state.",
    image: starryNight,
    curatorNote: "The cypress tree in the foreground is often interpreted as a symbol of death reaching for the stars."
  },
  {
    id: "the-scream",
    title: "The Scream",
    artist: "Edvard Munch",
    year: "1893",
    medium: "Oil, tempera, pastel and crayon on cardboard",
    location: "National Gallery, Oslo",
    description: "An iconic expression of human anxiety. Munch recalled walking at sunset when the sky turned blood red and he felt an 'infinite scream' passing through nature.",
    image: theScream,
    curatorNote: "Munch created several versions of this composition; this one is the most famous."
  },
  {
    id: "mona-lisa",
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    year: "c. 1503–1506",
    medium: "Oil on poplar panel",
    location: "Musée du Louvre, Paris",
    description: "Arguably the most famous portrait in the world, renowned for its subject's enigmatic expression and the artist's masterful use of sfumato technique.",
    image: monaLisa,
    curatorNote: "Leonardo never actually finished the painting; he kept it with him until his death."
  },
  {
    id: "the-great-wave",
    title: "The Great Wave off Kanagawa",
    artist: "Katsushika Hokusai",
    year: "c. 1831",
    medium: "Woodblock print",
    location: "Various collections",
    description: "A woodblock print from the series 'Thirty-six Views of Mount Fuji'. It depicts an enormous wave threatening three boats, with Mount Fuji visible in the background.",
    image: greatWave,
    curatorNote: "Despite its power, the wave is composed of patterns that resemble dragon claws."
  },
  {
    id: "the-night-watch",
    title: "The Night Watch",
    artist: "Rembrandt van Rijn",
    year: "1642",
    medium: "Oil on canvas",
    location: "Rijksmuseum, Amsterdam",
    description: "Famous for its colossal size, its dramatic use of light and shadow (tenebrism), and the perception of motion in what would traditionally have been a static military group portrait.",
    image: nightWatch,
    curatorNote: "The captain's hand casting a shadow on his lieutenant's coat shows incredible mastery of perspective."
  },
  {
    id: "the-birth-of-venus",
    title: "The Birth of Venus",
    artist: "Sandro Botticelli",
    year: "c. 1485",
    medium: "Tempera on canvas",
    location: "Uffizi Gallery, Florence",
    description: "Depicting the goddess Venus arriving at the shore after her birth, when she had emerged from the sea fully-grown. It is one of the most famous images from the Italian Renaissance.",
    image: birthVenus,
    curatorNote: "This was one of the first large-scale paintings in Tuscany executed on canvas instead of wood panel."
  },
  {
    id: "saturn-devouring-his-son",
    title: "Saturn Devouring His Son",
    artist: "Francisco Goya",
    year: "c. 1819–1823",
    medium: "Mixed technique on canvas",
    location: "Museo del Prado, Madrid",
    description: "One of the Black Paintings that Goya painted directly onto the walls of his house. It depicts the Greek myth of the Titan Cronus (Saturn) eating one of his children.",
    image: saturn,
    curatorNote: "Goya never intended these paintings for public display; they were personal reflections of his own despair."
  },
  {
    id: "ivan-the-terrible",
    title: "Ivan the Terrible and His Son",
    artist: "Ilya Repin",
    year: "1885",
    medium: "Oil on canvas",
    location: "Tretyakov Gallery, Moscow",
    description: "A harrowing depiction of Tsar Ivan the Terrible cradling his dying son, whom he had just struck in a fit of rage. The painting captures the immediate, devastating realization of his actions.",
    image: ivanTerrible,
    curatorNote: "The psychological intensity of the eyes is considered one of Repin's greatest achievements."
  },
];
