export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: "Ajuar" | "Amigurumis" | "Accesorios";
  material: string;
  size: string;
  tag?: string;
  image: string;
  description: string;
  features: string[];
};

export const products: Product[] = [
  {
    id: "pl-001",
    name: "Ajuar Nido Serena",
    slug: "ajuar-nido-serena",
    price: 38900,
    category: "Ajuar",
    material: "Algodon organico y lana hipoalergenica",
    size: "Recien nacido",
    tag: "Nuevo",
    image: "/images/product-placeholder.svg",
    description:
      "Set tejido a mano con manta, gorrito y pechera. Paleta arena y textura sutil para una bienvenida calida.",
    features: ["Tejido a mano", "Lana natural", "Listo para regalo"],
  },
  {
    id: "pl-002",
    name: "Manta Nube",
    slug: "manta-nube",
    price: 25900,
    category: "Ajuar",
    material: "Algodon peinado",
    size: "80 x 100 cm",
    tag: "Favorito",
    image: "/images/product-placeholder.svg",
    description:
      "Manta ligera de trama cerrada, ideal para cochecito o cuna. Suavidad y calidez sin exceso.",
    features: ["Suave al tacto", "Apta para piel sensible", "Limpieza facil"],
  },
  {
    id: "pl-003",
    name: "Amigurumi Osito",
    slug: "amigurumi-osito",
    price: 19900,
    category: "Amigurumis",
    material: "Algodon mercerizado",
    size: "22 cm",
    tag: "Edicion limitada",
    image: "/images/product-placeholder.svg",
    description:
      "Osito clasico con detalles minimalistas y ojos bordados. Perfecto para compania segura.",
    features: ["Ojos bordados", "Relleno hipoalergenico", "Costuras reforzadas"],
  },
  {
    id: "pl-004",
    name: "Sonajero Aro de Madera",
    slug: "sonajero-aro-madera",
    price: 12900,
    category: "Accesorios",
    material: "Madera natural + hilo de algodon",
    size: "12 cm",
    image: "/images/product-placeholder.svg",
    description:
      "Sonajero tejido con aro de madera natural. Texturas suaves y sonido discreto.",
    features: ["Madera tratada", "Textura sensorial", "Hecho a mano"],
  },
  {
    id: "pl-005",
    name: "Gorro Recien Nacido",
    slug: "gorro-recien-nacido",
    price: 9900,
    category: "Ajuar",
    material: "Algodon organico",
    size: "0-3 meses",
    image: "/images/product-placeholder.svg",
    description:
      "Gorro tejido con textura de punto arroz. Liviano y termico a la vez.",
    features: ["Tejido respirable", "Ajuste delicado", "Color arena"],
  },
  {
    id: "pl-006",
    name: "Amigurumi Coneja",
    slug: "amigurumi-coneja",
    price: 21900,
    category: "Amigurumis",
    material: "Algodon peinado",
    size: "24 cm",
    image: "/images/product-placeholder.svg",
    description:
      "Coneja tejida con orejas largas y lazo de hilo. Inspirada en tonos pastel.",
    features: ["Detalles bordados", "Tacto suave", "Ideal para regalo"],
  },
  {
    id: "pl-007",
    name: "Babero Textura Lino",
    slug: "babero-textura-lino",
    price: 8500,
    category: "Accesorios",
    material: "Algodon + lino",
    size: "0-6 meses",
    image: "/images/product-placeholder.svg",
    description:
      "Babero con terminacion en borde scallop y textura tipo lino. Minimal y funcional.",
    features: ["Borde delicado", "Facil de lavar", "Secado rapido"],
  },
  {
    id: "pl-008",
    name: "Amigurumi Alpaca",
    slug: "amigurumi-alpaca",
    price: 23900,
    category: "Amigurumis",
    material: "Algodon hipoalergenico",
    size: "26 cm",
    image: "/images/product-placeholder.svg",
    description:
      "Alpaca tejida con textura tipo boucle y detalles suaves en beige claro.",
    features: ["Hilo boucle", "Relleno liviano", "Acabado premium"],
  },
];

export const featuredProducts = products.slice(0, 4);

export const categories = ["Ajuar", "Amigurumis", "Accesorios"] as const;

export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);
