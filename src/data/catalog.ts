/**
 * CATÁLOGO DA LOJA — edite só este arquivo para mudar produtos, preços e links.
 *
 * Para cada produto:
 *  - caktoUrl: cole o link de checkout do produto na Cakto
 *    (ex.: "https://pay.cakto.com.br/abc123"). Enquanto estiver vazio, o botão
 *    de compra aparece como "Em breve" no site publicado.
 *  - priceCents / originalPriceCents: valores em centavos (1290 = R$ 12,90).
 *    Use os MESMOS valores cadastrados na Cakto.
 *  - pageCount, paperFormat, ageRecommendation: confira com o PDF real.
 *
 * Os preços e quantidades abaixo são exemplos para montar a página.
 */
import type {
  Category,
  FaqItem,
  Product,
  ProductWithCategory,
  Testimonial,
} from "@/types/store";

export const store = {
  name: "Mundo de Colorir",
  tagline: "Menos telas, mais criatividade",
  description:
    "Pacotes de desenhos para colorir em PDF, prontos para imprimir em casa e garantir horas de diversão longe das telas.",
  /** Produto mostrado no botão principal "Quero o pacote". */
  mainProductSlug: "mega-pacote-mundo-de-colorir",
  /** E-mail de suporte exibido no rodapé e nas dúvidas. Deixe vazio para ocultar. */
  supportEmail: "",
  /** Redes sociais: cole os links completos. Enquanto vazios, o ícone aparece sem link. */
  instagramUrl: "https://www.instagram.com/mundo_de_colorirfsa/",
  tiktokUrl: "",
};

const img = (name: string) => ({
  coverImage: `/images/${name}-600w.jpg`,
  coverImageLarge: `/images/${name}-1086w.jpg`,
});

export const categories: Category[] = [
  {
    slug: "animais",
    name: "Animais",
    description: "Bichinhos fofos da floresta, da casa e do mar.",
    accentColor: "#F26B5B",
  },
  {
    slug: "princesas-e-principes",
    name: "Princesas",
    description: "Castelos, coroas, unicórnios e contos de fadas.",
    accentColor: "#B7A4D8",
  },
  {
    slug: "dinossauros",
    name: "Dinossauros",
    description: "Dinos simpáticos, vulcões e muita aventura.",
    accentColor: "#63B8A8",
  },
  {
    slug: "espaco-e-aventuras",
    name: "Espaço",
    description: "Foguetes, planetas e astronautas exploradores.",
    accentColor: "#3B82F6",
  },
  {
    slug: "mandalas-e-natureza",
    name: "Natureza",
    description: "Flores, folhas e mandalas para relaxar colorindo.",
    accentColor: "#F4CB67",
  },
  {
    slug: "pacotes",
    name: "Pacote Completo",
    description: "Todos os temas reunidos com o melhor preço.",
    accentColor: "#E2489A",
  },
];

const singleProducts: Product[] = [
  {
    slug: "bichinhos-da-floresta",
    title: "Bichinhos da Floresta",
    subtitle: "Raposinhas, cogumelos, árvores e flores para colorir",
    description:
      "Uma caminhada pela floresta encantada: raposinhas curiosas, cogumelos, samambaias e flores esperando por cor. Traços grossos e bem definidos, fáceis para mãozinhas pequenas e divertidos para crianças maiores.",
    categorySlug: "animais",
    priceCents: 1290,
    originalPriceCents: null,
    caktoUrl: "https://pay.cakto.com.br/at8df9o_1393330",
    ...img("bichinhos-da-floresta"),
    galleryImages: [],
    pageCount: 20,
    paperFormat: "A4",
    ageRecommendation: "3 a 10 anos",
    highlights: ["Traços grossos e fáceis", "Cenários com detalhes para explorar"],
  },
  {
    slug: "pets-fofinhos",
    title: "Pets Fofinhos",
    subtitle: "Cachorrinhos e gatinhos brincando no quintal",
    description:
      "Para quem ama bichinhos de estimação: cachorrinhos, gatinhos, bolinhas e vasos de flores em cenas alegres do dia a dia. Perfeito para colorir junto e inventar nomes para cada pet.",
    categorySlug: "animais",
    priceCents: 1290,
    originalPriceCents: null,
    caktoUrl: "https://pay.cakto.com.br/sbp3a22_1393669",
    ...img("pets-fofinhos"),
    galleryImages: [],
    pageCount: 20,
    paperFormat: "A4",
    ageRecommendation: "3 a 10 anos",
    highlights: ["Personagens fofos e expressivos", "Ótimo para colorir em dupla"],
  },
  {
    slug: "fundo-do-mar",
    title: "Fundo do Mar",
    subtitle: "Tartarugas, golfinhos, peixinhos e corais",
    description:
      "Um mergulho cheio de cor: tartarugas sorridentes, golfinhos, peixinhos, estrelas-do-mar e corais. Ideal para conversar sobre a vida marinha enquanto as cores vão aparecendo.",
    categorySlug: "animais",
    priceCents: 1290,
    originalPriceCents: null,
    caktoUrl: "",
    ...img("fundo-do-mar"),
    galleryImages: [],
    pageCount: 20,
    paperFormat: "A4",
    ageRecommendation: "3 a 10 anos",
    highlights: ["Tema educativo", "Muitos elementos para colorir"],
  },
  {
    slug: "princesas-e-castelos",
    title: "Princesas e Castelos",
    subtitle: "Princesas, príncipes, unicórnios e castelos nas nuvens",
    description:
      "Contos de fadas para colorir: princesas, príncipes, coroas, unicórnios e castelos flutuando sobre as nuvens. Cada página é um convite para inventar uma história nova.",
    categorySlug: "princesas-e-principes",
    priceCents: 1290,
    originalPriceCents: null,
    caktoUrl: "https://pay.cakto.com.br/38pkicz_1393652",
    ...img("princesas-e-castelos"),
    galleryImages: [],
    pageCount: 20,
    paperFormat: "A4",
    ageRecommendation: "3 a 10 anos",
    highlights: ["Personagens encantados", "Estimula a imaginação"],
  },
  {
    slug: "festa-dos-dinossauros",
    title: "Festa dos Dinossauros",
    subtitle: "Dinos simpáticos, vulcões, palmeiras e arco-íris",
    description:
      "Dinossauros super simpáticos brincando num vale com vulcões, palmeiras e arco-íris. Um sucesso garantido com os pequenos exploradores pré-históricos.",
    categorySlug: "dinossauros",
    priceCents: 1290,
    originalPriceCents: null,
    caktoUrl: "https://pay.cakto.com.br/tzahoeg_1393625",
    ...img("festa-dos-dinossauros"),
    galleryImages: [],
    pageCount: 20,
    paperFormat: "A4",
    ageRecommendation: "3 a 10 anos",
    highlights: ["Dinos amigáveis", "Cenas cheias de aventura"],
  },
  {
    slug: "pequeno-astronauta",
    title: "Pequeno Astronauta",
    subtitle: "Foguetes, planetas e estrelas sorridentes",
    description:
      "Uma viagem pelo espaço com um astronauta simpático, foguetes, planetas com anéis e estrelas sorridentes. Para crianças que sonham alto e adoram descobrir o universo.",
    categorySlug: "espaco-e-aventuras",
    priceCents: 1290,
    originalPriceCents: null,
    caktoUrl: "https://pay.cakto.com.br/3ccd832_1393610",
    ...img("pequeno-astronauta"),
    galleryImages: [],
    pageCount: 20,
    paperFormat: "A4",
    ageRecommendation: "3 a 10 anos",
    highlights: ["Tema espacial", "Desenhos grandes e claros"],
  },
  {
    slug: "jardim-tropical",
    title: "Jardim Tropical",
    subtitle: "Tucanos, folhas grandes e flores de hibisco",
    description:
      "As cores do Brasil para colorir: tucanos alegres, folhas de costela-de-adão e flores de hibisco. Uma ótima forma de apresentar a natureza brasileira às crianças.",
    categorySlug: "mandalas-e-natureza",
    priceCents: 1290,
    originalPriceCents: null,
    caktoUrl: "https://pay.cakto.com.br/77x35vh_1393554",
    ...img("jardim-tropical"),
    galleryImages: [],
    pageCount: 20,
    paperFormat: "A4",
    ageRecommendation: "4 a 12 anos",
    highlights: ["Natureza brasileira", "Folhas e flores grandes"],
  },
  {
    slug: "mandalas-e-flores",
    title: "Mandalas e Flores",
    subtitle: "Mandalas simples e florais para relaxar colorindo",
    description:
      "Mandalas florais com formas simples e simétricas, pensadas para crianças maiores e para colorir em família. Um momento calmo para desacelerar e brincar com as cores.",
    categorySlug: "mandalas-e-natureza",
    priceCents: 1499,
    originalPriceCents: null,
    caktoUrl: "https://pay.cakto.com.br/fcwkbcz_1393522",
    ...img("mandalas-e-flores"),
    galleryImages: [],
    pageCount: 20,
    paperFormat: "A4",
    ageRecommendation: "6 anos ou mais",
    highlights: ["Momento de calma", "Para colorir em família"],
  },
];

const bundleSum = singleProducts.reduce((sum, p) => sum + p.priceCents, 0);

const bundle: Product = {
  slug: "mega-pacote-mundo-de-colorir",
  title: "Mega Pacote Mundo de Colorir",
  subtitle: "Todos os temas reunidos em um só pacote para imprimir quantas vezes quiser",
  description:
    "Leve todas as coleções de uma vez: animais, pets, fundo do mar, princesas e castelos, dinossauros, espaço, jardim tropical e mandalas. Um material digital completo, pronto para baixar e imprimir sempre que bater vontade de colorir.",
  categorySlug: "pacotes",
  priceCents: 4990,
  originalPriceCents: bundleSum,
  caktoUrl: "https://pay.cakto.com.br/3fk476j_1393688",
  coverImage: "/images/hero-criancas-colorindo-800w.jpg",
  coverImageLarge: "/images/hero-criancas-colorindo-1448w.jpg",
  galleryImages: singleProducts.map((p) => p.coverImageLarge),
  pageCount: singleProducts.reduce((sum, p) => sum + p.pageCount, 0),
  paperFormat: "A4",
  ageRecommendation: "3 a 12 anos",
  highlights: [
    `Todos os ${singleProducts.length} temas da loja`,
    "Imprima quantas vezes quiser",
    "Melhor preço por página",
  ],
  isBundle: true,
};

export const products: Product[] = [bundle, ...singleProducts];

/**
 * Depoimentos REAIS de clientes. A seção só aparece quando houver pelo menos um.
 * Exemplo: { name: "Ana, mãe do Theo", text: "Meu filho amou os dinossauros!" }
 */
export const testimonials: Testimonial[] = [];

export const faq: FaqItem[] = [
  {
    question: "Como recebo o material?",
    answer:
      "Depois que o pagamento é aprovado na Cakto, você recebe por e-mail o acesso para baixar os arquivos em PDF. No Pix a aprovação costuma ser imediata.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "O pagamento é feito no checkout seguro da Cakto, com as opções disponíveis lá (como Pix e cartão de crédito).",
  },
  {
    question: "Preciso de uma impressora especial?",
    answer:
      "Não. Os desenhos foram feitos para imprimir em impressora comum, em folha A4. Você também pode levar o arquivo a uma papelaria ou gráfica rápida.",
  },
  {
    question: "Posso imprimir mais de uma vez?",
    answer:
      "Sim! O arquivo é seu: imprima quantas vezes quiser para uso pessoal, em família ou em sala de aula.",
  },
  {
    question: "Para qual idade é indicado?",
    answer:
      "Os desenhos têm traços grossos e bem definidos, ótimos para crianças a partir de 3 anos. As mandalas são indicadas para crianças maiores e para colorir em família.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function withCategory(product: Product): ProductWithCategory {
  const category = getCategory(product.categorySlug);
  return {
    ...product,
    categoryName: category?.name ?? "",
    categoryAccent: category?.accentColor ?? "#1C1917",
  };
}

export function getAllProducts(): ProductWithCategory[] {
  return products.map(withCategory);
}

export function getProduct(slug: string): ProductWithCategory | undefined {
  const product = products.find((p) => p.slug === slug);
  return product ? withCategory(product) : undefined;
}

export function getMainProduct(): ProductWithCategory {
  return getProduct(store.mainProductSlug) ?? getAllProducts()[0];
}
