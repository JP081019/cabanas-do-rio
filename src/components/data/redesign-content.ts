import { cabins as existingCabins, contactLinks } from "./site-content";

export type Photo = { src: string; alt: string; caption: string; portrait?: boolean; cabinName?: string };
export type CabinId = "rio" | "mirante";
export type Cabin = {
  id: CabinId;
  name: string;
  concept: string;
  headline: string;
  description: string;
  amenities: string[];
  photos: Photo[];
  airbnbUrl: string;
  bookingUrl: string;
};
export const riverPhoto: Photo = {
  src: "/cabanadorio/cabana-do-rio-rio-01.jpeg",
  alt: "Correnteza entre pedras e árvores na margem do rio",
  caption: "O rio, no seu próprio tempo.",
};
export const cabinCollection: Cabin[] = [
  {
    id: "rio",
    name: "Cabana do Rio",
    concept: "Estar dentro da natureza",
    headline: "Durma entre as árvores. Acorde ao som do rio.",
    description:
      "Madeira, janelas abertas para o verde e o rio logo ali. Um refúgio com a sensação de uma casa na árvore, para trocar a pressa por presença.",
    amenities: ["Acesso ao rio", "Vista para o jardim", "Cozinha", "Wi-Fi", "Roupa de cama"],
    airbnbUrl: existingCabins[0].airbnbUrl,
    bookingUrl: existingCabins[0].bookingUrl,
    photos: [
      {
        src: "/cabanadorio/cabana-do-rio-exterior-01.jpeg",
        alt: "Fachada de madeira elevada entre as árvores",
        caption: "Seu lugar entre as árvores.",
        portrait: true,
      },
      {
        src: "/cabanadorio/cabana-do-rio-sala-rede-01.jpeg",
        alt: "Rede, lareira e sofá diante das janelas da sala",
        caption: "A mata faz parte da sala.",
      },
      {
        src: "/cabanadorio/cabana-do-rio-banheira-02.jpeg",
        alt: "Banheira redonda ao lado da janela aberta para as árvores",
        caption: "Um banho quente cercado pelo verde.",
        portrait: true,
      },
      {
        src: "/cabanadorio/cabana-do-rio-exterior-03.jpeg",
        alt: "Varanda e fachada de madeira em meio à vegetação",
        caption: "A natureza, por todos os lados.",
      },
      {
        src: "/cabanadorio/cabana-do-rio-sala-janelas-03.jpeg",
        alt: "Painéis de vidro e sofá azul na sala",
        caption: "Uma pausa junto à janela.",
      },
      {
        src: "/cabanadorio/cabana-do-rio-sala-janelas-01.jpeg",
        alt: "Vista ampla da sala com sofá azul e janelas",
        caption: "Madeira e aconchego.",
      },
      {
        src: "/cabanadorio/cabana-do-rio-poltrona-01.jpeg",
        alt: "Poltrona de madeira ao lado da porta de vidro",
        caption: "Um convite a ficar.",
        portrait: true,
      },
      {
        src: "/cabanadorio/cabana-do-rio-varanda-rede-01.jpeg",
        alt: "Rede vermelha estendida na varanda",
        caption: "Sem compromisso com o relógio.",
        portrait: true,
      },
      {
        src: "/cabanadorio/cabana-do-rio-quarto-02.jpeg",
        alt: "Cama de casal e paredes de madeira no quarto",
        caption: "Descanso em cada detalhe.",
      },
      {
        src: "/cabanadorio/cabana-do-rio-cozinha-01.jpeg",
        alt: "Bancada de madeira com pia e janela sobre a cozinha",
        caption: "O seu próprio ritmo.",
      },
      {
        src: "/cabanadorio/cabana-do-rio-lareira-mesa-01.jpeg",
        alt: "Taças sobre a mesa diante da lareira acesa",
        caption: "Fique mais um pouco.",
        portrait: true,
      },
      {
        src: "/cabanadorio/cabana-do-rio-varanda-churrasqueira-01.jpeg",
        alt: "Churrasqueira e mesa de madeira na varanda coberta",
        caption: "Momentos à mesa.",
      },
    ],
  },
  {
    id: "mirante",
    name: "Mirante do Caeté",
    concept: "Contemplar a paisagem",
    headline: "Um refúgio para olhar mais longe.",
    description:
      "A paisagem se abre, o olhar vai longe e o dia ganha outro ritmo. Uma cabana de madeira à beira da água, feita para contemplar o horizonte de Alfredo Wagner.",
    amenities: [
      "Vista para o horizonte",
      "À beira da água",
      "Cozinha",
      "Wi-Fi",
      "Vista para o pátio",
    ],
    airbnbUrl: existingCabins[1].airbnbUrl,
    bookingUrl: existingCabins[1].bookingUrl,
    photos: [
      {
        src: "/cabanadomirante/mirante-do-caete-sala-varanda-01.jpeg",
        alt: "Sala aberta para a varanda com vista para as montanhas",
        caption: "O horizonte é seu.",
        portrait: true,
      },
      {
        src: "/cabanadomirante/mirante-do-caete-exterior-02.jpeg",
        alt: "Escada de madeira no gramado de acesso ao Mirante",
        caption: "Um refúgio acima da rotina.",
        portrait: true,
      },
      {
        src: "/cabanadomirante/mirante-do-caete-hidromassagem-04.jpeg",
        alt: "Hidromassagem cercada pela vegetação",
        caption: "Contemple. Sem pressa.",
        portrait: true,
      },
      {
        src: "/cabanadomirante/mirante-do-caete-fogueira-jardim-01.jpeg",
        alt: "Bancos ao redor da área de fogueira no jardim",
        caption: "Lá fora, a vida acontece devagar.",
        portrait: true,
      },
      {
        src: "/cabanadomirante/mirante-do-caete-hidromassagem-05.jpeg",
        alt: "Espuma na banheira junto à parede de madeira",
        caption: "A luz entra. A pressa sai.",
        portrait: true,
      },
      {
        src: "/cabanadomirante/mirante-do-caete-quarto-01.jpeg",
        alt: "Quarto com cama de casal e paredes de madeira",
        caption: "Aconchego para terminar o dia.",
        portrait: true,
      },
      {
        src: "/cabanadomirante/mirante-do-caete-cozinha-01.jpeg",
        alt: "Fogão e bancada na cozinha do Mirante",
        caption: "Prepare o dia do seu jeito.",
        portrait: true,
      },
      {
        src: "/cabanadomirante/mirante-do-caete-sala-lareira-01.jpeg",
        alt: "Lareira acesa ao lado da poltrona e da janela",
        caption: "O calor de estar aqui.",
        portrait: true,
      },
      {
        src: "/cabanadomirante/mirante-do-caete-sala-sofa-01.jpeg",
        alt: "Sofá azul junto à janela da sala",
        caption: "A paisagem sempre por perto.",
        portrait: true,
      },
    ],
  },
];
export const experienceMoments = [
  {
    time: "Manhã",
    title: "O primeiro compromisso pode esperar.",
    text: "Abra a janela. Deixe o verde entrar.",
    photo: cabinCollection[0].photos[1],
  },
  {
    time: "Tarde",
    title: "Aqui, fazer nada também faz parte.",
    text: "Encontre o seu ritmo no caminho da água.",
    photo: riverPhoto,
  },
  {
    time: "Fim de tarde",
    title: "Deixe o tempo passar.",
    text: "Um banho quente. A natureza bem perto.",
    photo: {
      src: "/cabanadorio/cabana-do-rio-banheira-pessoa-01.jpeg",
      alt: "Pessoa apoiada na borda da banheira com vista para a mata",
      caption: "Só estar aqui.",
      portrait: true,
    },
  },
  {
    time: "Ao anoitecer",
    title: "Fique mais um pouco.",
    text: "Recolha o dia no aconchego da madeira.",
    photo: cabinCollection[0].photos[10],
  },
];
export const faqItems = [
  {
    question: "Qual cabana combina comigo?",
    answer:
      "A Cabana do Rio é para estar dentro da natureza, cercado pelas árvores e pelo som da água. O Mirante do Caeté convida a contemplar a paisagem e o horizonte. As duas têm cozinha e Wi-Fi.",
    link: "Compare as cabanas",
    href: "#comparar",
  },
  {
    question: "Como faço minha reserva?",
    answer:
      "Escolha a cabana e o período que você tem em mente. Consulte os valores e a disponibilidade no Airbnb ou no Booking, ou converse diretamente conosco pelo WhatsApp. A confirmação da reserva acontece no canal escolhido.",
    link: "Planeje sua estadia",
    href: "#disponibilidade",
  },
  {
    question: "Como chegar às cabanas?",
    answer:
      "Estamos na Rua Anitápolis, S/N, em Caeté, Alfredo Wagner, Santa Catarina. Abra o mapa para traçar a rota a partir do seu ponto de partida.",
    link: "Veja o caminho",
    href: "#localizacao",
  },
  {
    question: "Posso acessar o rio?",
    answer:
      "Os hóspedes da Cabana do Rio têm acesso ao rio. Há trechos rasos e outros mais profundos. Crianças devem estar sempre acompanhadas por um responsável.",
  },
  {
    question: "As cabanas têm cozinha e Wi-Fi?",
    answer:
      "Sim. As duas cabanas têm cozinha e Wi-Fi. Na Cabana do Rio também estão incluídos roupa de cama e utensílios básicos de cozinha.",
  },
  {
    question: "E os horários, pets e outras dúvidas?",
    answer:
      "Consulte as regras e os horários atualizados no anúncio da cabana escolhida ou fale conosco antes de reservar. Vamos ajudar a planejar a sua estadia.",
    link: "Converse pelo WhatsApp",
    href: contactLinks.whatsapp,
  },
];
export function whatsappMessage(message: string) {
  return `${contactLinks.whatsapp}?text=${encodeURIComponent(message)}`;
}
