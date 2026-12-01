export type Video =
  | {
      provider: "local";
      src: string;
      kind: "full" | "preview";
      width: number;
      height: number;
      format?: "mp4" | "hls";
      fallbackPreview?: string;
    }
  | {
      provider: "youtube" | "vimeo" | "drive";
      id: string;
      kind: "full" | "preview";
    };

export interface Project {
  slug: string;
  title: string;
  titleConfirmed: boolean;
  titleFont?: "multiscript";
  poster: string | null;
  posterAlt: string | null;
  role: string | null;
  year: number | null;
  duration: string | null;
  synopsis: string | null;
  personalNotes?: string[];
  credits?: string[];
  video: Video | null;
  preview?: string;
  gallery?: string[];
  focalPoint?: string;
}

export const profile = {
  name: "David López Félix",
  biography: [
    "David López Félix estudia cine en CENTRO y se desempeña como sonidista, editor, director y productor. Le interesan especialmente la dirección, el sonido, la fotografía, el guion y la producción. Para él, el cine es una de las formas más honestas de transmitir emociones.",
    "Disfruta trabajar con otras personas, aprender de sus experiencias y descubrir nuevas maneras de contar historias a través de la imagen y el sonido.",
  ],
  email: "davidlf1207@gmail.com",
  emailProvisional: false,
  socialLinks: [
    { label: "@david.lf12", url: "https://www.instagram.com/david.lf12/" },
    { label: "David López Félix", url: "https://www.linkedin.com/in/david-lópez-06690331b" },
  ],
};

// Public editorial content only. Source inventories remain outside this repository.
// Paths refer only to approved web derivatives, never the original movie files.
export const projects: Project[] = [
  {
    slug: "pieza-audiovisual",
    title: "люθρonske々",
    titleConfirmed: true,
    titleFont: "multiscript",
    poster: "images/rework/pieza-audiovisual-1280.webp",
    posterAlt:
      "Radiografía de un tórax superpuesta a un paisaje urbano, fotograma de люθρonske々.",
    role: "Dirección, guion y edición",
    year: null,
    duration: "00:55",
    synopsis: "Todos somos carne y hueso.",
    personalNotes: [
      "Tantos problemas en el mundo, y a veces se nos olvida que todos somos el mismo conjunto de huesos y de órganos.",
      "A veces para crear no necesitas la mejor producción, ni la mejor cámara, solo una idea y un medio.",
      "люθρonske々 significa iguales en varios idiomas.",
    ],
    video: {
      provider: "local",
      src: "media/pieza-audiovisual-full.mp4",
      kind: "full",
      width: 1280,
      height: 720,
    },
    preview: "media/pieza-audiovisual-preview.mp4",
    gallery: [
      "images/rework/pieza-audiovisual-detail-1-1280.webp",
      "images/rework/pieza-audiovisual-detail-2-1280.webp",
    ],
  },
  {
    slug: "azul",
    title: "Azul",
    titleConfirmed: true,
    poster: "images/rework/azul-1280.webp",
    posterAlt: "Primer plano de un hombre ante una pared de tonos cálidos.",
    role: "Dirección de fotografía",
    year: null,
    duration: "06:38",
    synopsis: "¿Qué significa el azul?",
    personalNotes: [
      "No tiene nada de malo en pedir ayuda y conseguir habilidades conforme a las experiencias ajenas.",
      "Primera experiencia fotografiando un proyecto.",
    ],
    credits: ["Dirigido por Maximiliano López Zamora."],
    video: {
      provider: "local",
      src: "media/azul-full.mp4",
      kind: "full",
      width: 1280,
      height: 720,
    },
    preview: "media/azul-preview.mp4",
    gallery: [
      "images/rework/azul-detail-1-1280.webp",
      "images/rework/azul-detail-2-1280.webp",
    ],
  },
  {
    slug: "comezon",
    title: "Comezón",
    titleConfirmed: true,
    poster: "images/rework/comezon-1280.webp",
    posterAlt: "Un hombre sentado en una cama frente a la luz de una ventana.",
    role: "Guion y dirección",
    year: null,
    duration: "06:52",
    synopsis: "Un adicto a la pornografía asiste a una cita con una mujer.",
    personalNotes: [
      "El proyecto del que estoy más orgulloso.",
      "Hablé de una de las adicciones más poco tratadas, la pornografía.",
    ],
    credits: [
      "Dirección de foto: Carlos Piña Sánchez.",
      "AD: Maximiliano López Zamora.",
      "Sonido: Carina Mejía del Ángel.",
    ],
    video: {
      provider: "local",
      src: "media/comezon-full.mp4",
      kind: "full",
      width: 1280,
      height: 720,
    },
    preview: "media/comezon-preview.mp4",
    gallery: [
      "images/rework/comezon-detail-1-1280.webp",
      "images/rework/comezon-detail-2-1280.webp",
    ],
  },
  {
    slug: "mujer-muneca",
    title: "Mujer muñeca",
    titleConfirmed: true,
    poster: "images/rework/mujer-muneca-1280.webp",
    posterAlt: "Una mujer de vestido frente a un tocador con espejo.",
    role: "Sonido directo",
    year: null,
    duration: "05:59",
    synopsis:
      "Una mujer llega a un cuarto a intentar empezar de nuevo, cuando un fantasma de su pasado la empieza a perseguir.",
    personalNotes: [
      "Primera experiencia con sonido directo, encontré un gusto nuevo en el cine.",
      "Experiencia desafiante, debido a los planos tan abiertos que tenía.",
    ],
    credits: ["Dirigido por Carina Mejía del Ángel."],
    video: {
      provider: "local",
      src: "media/mujer-muneca-full.mp4",
      kind: "full",
      width: 1280,
      height: 720,
    },
    preview: "media/mujer-muneca-preview.mp4",
    gallery: [
      "images/rework/mujer-muneca-detail-1-1280.webp",
      "images/rework/mujer-muneca-detail-2-1280.webp",
    ],
  },
  {
    slug: "doble",
    title: "Doble",
    titleConfirmed: true,
    poster: "images/rework/doble-1280.webp",
    posterAlt: "Un teclista con chaqueta azul bajo las luces de un escenario.",
    role: "Codirección de arte · Jefatura de producción",
    year: null,
    duration: "30:41",
    synopsis:
      "La historia de una banda, repasando sus momentos más importantes con música acompañando.",
    personalNotes: [
      "La música siempre ha sido una parte gigantesca en mi vida, y hacer una especie de musical fue especial para mí.",
      "Métodos para financiación.",
      "Aceptar la crítica y abrazarla.",
    ],
    credits: ["Dirigido por Daniel López Lara."],
    video: {
      provider: "local",
      src: "media/doble/index.m3u8",
      format: "hls",
      fallbackPreview: "media/doble-fragment.mp4",
      kind: "full",
      width: 1280,
      height: 720,
    },
    preview: "media/doble-preview.mp4",
    gallery: [
      "images/rework/doble-detail-1-1280.webp",
      "images/rework/doble-detail-2-1280.webp",
    ],
  },
  {
    slug: "tallas",
    title: "Martés",
    titleConfirmed: true,
    poster: "images/rework/tallas-1280.webp",
    posterAlt: "Dos hombres sentados en una habitación iluminada tenuemente.",
    role: "Dirección y guion",
    year: null,
    duration: "03:13",
    synopsis:
      "Dos amigos pasan su último rato juntos antes de que uno de ellos se vaya a mudar.",
    personalNotes: [
      "Primer proyecto que dirigí.",
      "Confianza en mí mismo.",
      "Este proyecto llegó en un punto de muy baja confianza en mí, y me enseñó a que con trabajo y buena comunicación puedo hacer cosas buenas.",
    ],
    video: {
      provider: "local",
      src: "media/tallas-full.mp4",
      kind: "full",
      width: 1280,
      height: 720,
    },
    preview: "media/tallas-preview.mp4",
    gallery: [
      "images/rework/tallas-detail-1-1280.webp",
      "images/rework/tallas-detail-2-1280.webp",
    ],
  },
  {
    slug: "no-soy-yo-quien-digo-ser-cuando-me-lo-cuento",
    title: "No soy yo quien digo ser cuando me lo cuento",
    titleConfirmed: true,
    poster: "images/rework/no-soy-yo-quien-digo-ser-cuando-me-lo-cuento-1280.webp",
    posterAlt: "Dibujo a color de un interior con una mesa, plantas y una televisión, fotograma de No soy yo quien digo ser cuando me lo cuento.",
    role: "Edición y dibujos",
    year: null,
    duration: "01:18",
    synopsis: null,
    credits: ["Dirigido por Matías Vázquez de Cima."],
    video: {
      provider: "local",
      src: "media/no-soy-yo-quien-digo-ser-cuando-me-lo-cuento-full.mp4",
      kind: "full",
      width: 960,
      height: 720,
    },
    preview: "media/no-soy-yo-quien-digo-ser-cuando-me-lo-cuento-preview.mp4",
  },
];

// Editorial sequence chosen from the inspected imagery, independently of source order.
const editorialOrder = [
  "comezon",
  "azul",
  "mujer-muneca",
  "doble",
  "tallas",
  "pieza-audiovisual",
  "no-soy-yo-quien-digo-ser-cuando-me-lo-cuento",
];
projects.sort(
  (a, b) => editorialOrder.indexOf(a.slug) - editorialOrder.indexOf(b.slug),
);

export function localPath(path = "") {
  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}
