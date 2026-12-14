export type GalleryFilter = "cabanas" | "mirante";
export const cabinLabels = { cabanas: "Cabana do Rio", mirante: "Mirante do Caeté" } as const;

const entries: [string, number, number, string][] = [
  ["/cabanadorio/cabana-do-rio-banheira-01.jpeg", 901, 1600, "Banheira de madeira sob o telhado, diante da mata"],
  ["/cabanadorio/cabana-do-rio-banheira-02.jpeg", 900, 1600, "Banheira redonda ao lado da janela aberta para as árvores"],
  ["/cabanadorio/cabana-do-rio-banheira-noite-01.jpeg", 900, 1600, "Banheira iluminada no interior de madeira à noite"],
  ["/cabanadorio/cabana-do-rio-banheira-pessoa-01.jpeg", 900, 1600, "Pessoa apoiada na borda da banheira com vista para a mata"],
  ["/cabanadorio/cabana-do-rio-banheira-pessoa-02.jpeg", 900, 1600, "Banho de espuma diante da luz que entra pela janela"],
  ["/cabanadorio/cabana-do-rio-banheira-pessoa-03.jpeg", 900, 1600, "Pessoa de costas na banheira voltada para a vegetação"],
  ["/cabanadorio/cabana-do-rio-cavalo-lago-01.jpeg", 900, 1600, "Cavalo branco à beira do lago"],
  ["/cabanadorio/cabana-do-rio-cozinha-01.jpeg", 900, 1600, "Bancada de madeira com pia e janela sobre a cozinha"],
  ["/cabanadorio/cabana-do-rio-cozinha-bancada-01.jpeg", 900, 1600, "Detalhe da bancada da cozinha com geladeira ao fundo"],
  ["/cabanadorio/cabana-do-rio-exterior-01.webp", 901, 1600, "Fachada de madeira elevada entre as árvores"],
  ["/cabanadorio/cabana-do-rio-exterior-02.jpeg", 900, 1600, "Cabana de dois pavimentos vista do gramado"],
  ["/cabanadorio/cabana-do-rio-exterior-03.webp", 900, 1600, "Varanda e fachada de madeira em meio à vegetação"],
  ["/cabanadorio/cabana-do-rio-exterior-noite-01.jpeg", 900, 1600, "Fachada da cabana com luzes acesas à noite"],
  ["/cabanadorio/cabana-do-rio-lago-noite-01.jpeg", 900, 1600, "Reflexos das árvores no lago ao anoitecer"],
  ["/cabanadorio/cabana-do-rio-lareira-01.jpeg", 900, 1600, "Lareira preta diante das janelas da sala"],
  ["/cabanadorio/cabana-do-rio-lareira-janelas-01.jpeg", 900, 1600, "Lareira suspensa no canto envidraçado"],
  ["/cabanadorio/cabana-do-rio-lareira-mesa-01.jpeg", 901, 1600, "Taças sobre a mesa diante da lareira acesa"],
  ["/cabanadorio/cabana-do-rio-lareira-poltrona-01.jpeg", 900, 1600, "Poltrona clara junto à lareira e à janela"],
  ["/cabanadorio/cabana-do-rio-paisagem-montanhas-01.jpeg", 901, 1600, "Montanhas e caminho entre as pastagens"],
  ["/cabanadorio/cabana-do-rio-placa-trilha-01.jpeg", 900, 1600, "Placa de madeira indicando a trilha"],
  ["/cabanadorio/cabana-do-rio-poltrona-01.jpeg", 900, 1600, "Poltrona de madeira ao lado da porta de vidro"],
  ["/cabanadorio/cabana-do-rio-poltrona-vista-01.jpeg", 900, 1600, "Poltrona voltada para as árvores e as montanhas"],
  ["/cabanadorio/cabana-do-rio-quarto-01.jpeg", 900, 1600, "Cama preparada junto à janela do quarto"],
  ["/cabanadorio/cabana-do-rio-quarto-02.jpeg", 900, 1600, "Cama de casal e paredes de madeira no quarto"],
  ["/cabanadorio/cabana-do-rio-rio-01.webp", 900, 1600, "Correnteza entre pedras e árvores na margem do rio"],
  ["/cabanadorio/cabana-do-rio-rio-pedras-01.jpeg", 900, 1600, "Leito rochoso do rio cercado pela mata"],
  ["/cabanadorio/cabana-do-rio-sala-janelas-01.jpeg", 1600, 900, "Vista ampla da sala com sofá azul e janelas"],
  ["/cabanadorio/cabana-do-rio-sala-janelas-02.jpeg", 900, 1600, "Sala de madeira com janelas altas junto ao sofá"],
  ["/cabanadorio/cabana-do-rio-sala-janelas-03.jpeg", 1087, 1447, "Painéis de vidro e sofá azul na sala"],
  ["/cabanadorio/cabana-do-rio-sala-lareira-01.jpeg", 900, 1600, "Assentos ao redor da lareira diante da mata"],
  ["/cabanadorio/cabana-do-rio-sala-lareira-02.jpeg", 900, 1600, "Lareira ao lado da rede na sala envidraçada"],
  ["/cabanadorio/cabana-do-rio-sala-rede-01.jpeg", 1173, 1341, "Rede, lareira e sofá diante das janelas da sala"],
  ["/cabanadorio/cabana-do-rio-sala-sofa-01.jpeg", 900, 1600, "Sofá com almofadas no interior de madeira"],
  ["/cabanadorio/cabana-do-rio-sala-sofa-02.jpeg", 900, 1600, "Sofá azul ao lado do acesso à varanda"],
  ["/cabanadorio/cabana-do-rio-varanda-churrasqueira-01.jpeg", 900, 1600, "Churrasqueira e mesa de madeira na varanda coberta"],
  ["/cabanadorio/cabana-do-rio-varanda-lavabo-01.jpeg", 941, 1325, "Pia branca sob o espelho no lavabo de madeira"],
  ["/cabanadorio/cabana-do-rio-varanda-mesa-01.jpeg", 900, 1600, "Mesa e bancos na varanda com piso de madeira"],
  ["/cabanadorio/cabana-do-rio-varanda-mesa-02.jpeg", 941, 1185, "Mesa da varanda diante da vegetação"],
  ["/cabanadorio/cabana-do-rio-varanda-mesa-03.jpeg", 901, 1600, "Refeições ao ar livre na varanda coberta"],
  ["/cabanadorio/cabana-do-rio-varanda-rede-01.jpeg", 900, 1600, "Rede vermelha estendida na varanda"],
  ["/cabanadorio/cabana-do-rio-varanda-rede-02.jpeg", 900, 1600, "Rede junto ao guarda-corpo da varanda"],
  ["/cabanadomirante/mirante-do-caete-banheiro-01.jpeg", 941, 1284, "Pia branca e espelho no banheiro de madeira"],
  ["/cabanadomirante/mirante-do-caete-cozinha-01.jpeg", 900, 1600, "Fogão e bancada na cozinha do Mirante"],
  ["/cabanadomirante/mirante-do-caete-cozinha-mesa-01.jpeg", 901, 1600, "Mesa e cadeiras de madeira junto à cozinha"],
  ["/cabanadomirante/mirante-do-caete-exterior-01.jpeg", 1086, 1448, "Fachada elevada do Mirante vista de baixo"],
  ["/cabanadomirante/mirante-do-caete-exterior-02.webp", 900, 1600, "Escada de madeira no gramado de acesso ao Mirante"],
  ["/cabanadomirante/mirante-do-caete-exterior-03.jpeg", 1086, 1448, "Varanda coberta na frente do Mirante"],
  ["/cabanadomirante/mirante-do-caete-exterior-04.jpeg", 900, 1600, "Lateral de madeira do Mirante sobre o terreno"],
  ["/cabanadomirante/mirante-do-caete-exterior-jardim-01.jpeg", 899, 1600, "Jardim na encosta abaixo da cabana"],
  ["/cabanadomirante/mirante-do-caete-exterior-noite-01.jpeg", 1086, 1448, "Iluminação da escada e da varanda à noite"],
  ["/cabanadomirante/mirante-do-caete-exterior-vista-01.jpeg", 1086, 1448, "Lago visto ao lado da fachada da cabana"],
  ["/cabanadomirante/mirante-do-caete-fogueira-jardim-01.jpeg", 900, 1600, "Bancos ao redor da área de fogueira no jardim"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-01.jpeg", 900, 1600, "Hidromassagem e banco sob a cobertura de vidro"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-02.jpeg", 900, 1600, "Banheira junto ao banco de madeira no espaço envidraçado"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-03.jpeg", 900, 1600, "Vista das árvores pela cobertura de vidro da banheira"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-04.jpeg", 900, 1600, "Hidromassagem cercada pela vegetação"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-05.jpeg", 899, 1600, "Espuma na banheira junto à parede de madeira"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-06.jpeg", 900, 1600, "Detalhe da banheira sob a janela de madeira"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-07.jpeg", 1097, 1434, "Banco e degraus de acesso à hidromassagem"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-08.jpeg", 900, 1600, "Vista frontal da hidromassagem com acabamento de madeira"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-09.jpeg", 1086, 1448, "Hidromassagem e plantas sob a cobertura transparente"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-noite-01.jpeg", 899, 1600, "Hidromassagem com iluminação verde à noite"],
  ["/cabanadomirante/mirante-do-caete-hidromassagem-pessoa-01.jpeg", 898, 1600, "Pessoa junto à hidromassagem no espaço envidraçado"],
  ["/cabanadomirante/mirante-do-caete-lago-quiosque-01.jpeg", 900, 1600, "Aves na água em frente ao quiosque do lago"],
  ["/cabanadomirante/mirante-do-caete-lago-vista-01.jpeg", 900, 1600, "Pedras e vegetação na margem do lago"],
  ["/cabanadomirante/mirante-do-caete-quarto-01.jpeg", 900, 1600, "Quarto com cama de casal e paredes de madeira"],
  ["/cabanadomirante/mirante-do-caete-sala-lareira-01.jpeg", 898, 1600, "Lareira acesa ao lado da poltrona e da janela"],
  ["/cabanadomirante/mirante-do-caete-sala-lareira-02.jpeg", 900, 1600, "Mesa de centro e lareira na sala do Mirante"],
  ["/cabanadomirante/mirante-do-caete-sala-sofa-01.jpeg", 900, 1600, "Sofá azul junto à janela da sala"],
  ["/cabanadomirante/mirante-do-caete-sala-varanda-01.jpeg", 900, 1600, "Sala aberta para a varanda com vista para as montanhas"],
  ["/cabanadomirante/mirante-do-caete-varanda-mesa-01.jpeg", 1086, 1448, "Mesa redonda e cadeiras na varanda de madeira"],
];

export const galleryPhotos = entries.map(([src, width, height, caption]) => {
  const cabin: GalleryFilter = src.startsWith("/cabanadorio/") ? "cabanas" : "mirante";
  return { src, width, height, cabin, cabinName: cabinLabels[cabin], caption, alt: `${caption} — ${cabinLabels[cabin]}`, portrait: height > width };
});

export type GalleryPhoto = (typeof galleryPhotos)[number];

function findPhoto(name: string) {
  const photo = galleryPhotos.find(item => item.src.split("/").at(-1)?.replace(/\.[^.]+$/, "") === name);
  if (!photo) throw new Error(`Fotografia ausente no catálogo: ${name}`);
  return photo;
}

export const haloPhotos = [
  "cabana-do-rio-exterior-01", "mirante-do-caete-sala-varanda-01",
  "cabana-do-rio-banheira-01", "mirante-do-caete-fogueira-jardim-01",
  "cabana-do-rio-rio-01", "mirante-do-caete-sala-lareira-01",
].map(findPhoto);

// Vertical focal points keep the roofline, bath and mountain peak in the wider frame.
const deckFrames: [name: string, focusY: number][] = [
  ["mirante-do-caete-exterior-01", 40],
  ["cabana-do-rio-sala-rede-01", 50],
  ["mirante-do-caete-hidromassagem-03", 61],
  ["cabana-do-rio-paisagem-montanhas-01", 34],
  ["mirante-do-caete-exterior-noite-01", 54],
  ["cabana-do-rio-varanda-rede-01", 53],
];
export const deckPhotos = deckFrames.map(([name, focusY]) => ({ ...findPhoto(name), focusY }));
