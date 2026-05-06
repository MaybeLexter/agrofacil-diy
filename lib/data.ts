export type Difficulty = "Fácil" | "Médio" | "Difícil";

export interface Step {
  title: string;
  description: string;
}

export interface Tool {
  id: number;
  title: string;
  shortDescription: string;
  difficulty: Difficulty;
  estimatedTime: string;
  iconName: string;
  category: string;
  materials: string[];
  steps: Step[];
}

export const tools: Tool[] = [
  {
    id: 1,
    title: "Irrigação por Gotejamento com Garrafa PET",
    shortDescription:
      "Mantenha suas plantas hidratadas de forma eficiente e econômica com garrafas PET reutilizadas.",
    difficulty: "Fácil",
    estimatedTime: "30 minutos",
    iconName: "Droplets",
    category: "Irrigação",
    materials: [
      "2 garrafas PET de 2 litros",
      "Agulha grossa ou prego fino",
      "Vela ou isqueiro (para aquecer a agulha)",
      "Fita adesiva ou cola quente",
      "Arame ou barbante resistente",
      "Tesoura ou estilete",
    ],
    steps: [
      {
        title: "Prepare os furos na tampa",
        description:
          "Aqueça a agulha na chama da vela e, com cuidado, faça de 3 a 5 furos bem finos na tampa da garrafa. Furos pequenos garantem um gotejamento lento e constante por várias horas.",
      },
      {
        title: "Posicione a garrafa ao lado da planta",
        description:
          "Vire a garrafa de cabeça para baixo e enterre levemente a boca (com a tampa furada) ao lado da raiz da planta, a cerca de 5 cm de profundidade. Use arame ou barbante amarrado a um palito para dar estabilidade.",
      },
      {
        title: "Encha com água e tampe",
        description:
          "Com a garrafa ainda de cabeça para baixo, retire a tampa, encha com água pela base (que ficará para cima) e rosqueie novamente a tampa furada. A pressão da água fará com que ela goteje lentamente pelo solo.",
      },
      {
        title: "Ajuste e monitore o fluxo",
        description:
          "Observe o gotejamento por alguns minutos. Se a água escorrer rápido demais, tampe um ou dois furos com fita. Se for muito lenta, use a agulha para ampliar levemente os furos. Reabasteça a garrafa a cada 1 a 2 dias.",
      },
    ],
  },
  {
    id: 2,
    title: "Composteira Caseira em Baldes",
    shortDescription:
      "Transforme resíduos orgânicos da cozinha em adubo rico e gratuito usando baldes plásticos empilhados.",
    difficulty: "Fácil",
    estimatedTime: "1 hora",
    iconName: "Leaf",
    category: "Solo & Adubo",
    materials: [
      "3 baldes plásticos com tampa (20 litros cada)",
      "Furadeira elétrica ou prego aquecido",
      "Palha seca, serragem ou folhas secas",
      "Restos orgânicos: cascas, borra de café, cascas de ovo",
      "Minhocas californianas (opcional, melhora resultado)",
      "Uma colher ou pau para mexer",
    ],
    steps: [
      {
        title: "Perfure dois dos três baldes",
        description:
          "Faça furos de cerca de 1 cm de diâmetro na base e nas laterais inferiores de dois dos três baldes. O terceiro balde, sem furos, será o reservatório do chorume (adubo líquido).",
      },
      {
        title: "Monte a pilha de baldes",
        description:
          "Coloque o balde sem furos na base. Empilhe os outros dois com furos por cima, um dentro do outro. O líquido percola de cima para baixo e é coletado no balde inferior.",
      },
      {
        title: "Crie as primeiras camadas",
        description:
          "No balde do topo, coloque uma camada de 5 cm de material seco (palha, serragem ou folhas). Por cima, adicione os restos orgânicos úmidos. Alterne sempre: uma camada seca para cada camada úmida, na proporção 1:1.",
      },
      {
        title: "Mantenha a composteira ativa",
        description:
          "A cada 3 dias, revire o conteúdo com um palito ou colher para oxigenar. A mistura deve ficar úmida como uma esponja espremida — nem encharcada, nem ressecada. Em 30 a 45 dias, o adubo fica escuro e com cheiro de terra fresca.",
      },
    ],
  },
  {
    id: 3,
    title: "Estufa de Baixo Custo com Canos de PVC e Lona",
    shortDescription:
      "Proteja mudas e cultivos delicados do frio e das chuvas com uma mini-estufa simples e durável.",
    difficulty: "Médio",
    estimatedTime: "3 horas",
    iconName: "Thermometer",
    category: "Infraestrutura",
    materials: [
      "Canos de PVC de ½ polegada – 6 metros no total",
      "Lona plástica transparente (200 micras ou mais)",
      "6 estacas de madeira ou ferro de 50 cm",
      "Abraçadeiras plásticas ou arame galvanizado",
      "Fita adesiva de construção (silver tape)",
      "Serra para cortar o PVC",
    ],
    steps: [
      {
        title: "Planeje e marque o terreno",
        description:
          "Defina o tamanho da estufa — uma estrutura de 2m de comprimento x 1m de largura x 1,5m de altura é ideal para começar. Marque os quatro cantos no chão com estacas ou pedras e prepare o canteiro interno.",
      },
      {
        title: "Monte o esqueleto de arcos",
        description:
          "Corte os canos de PVC em pedaços de 2 metros. Enterre as estacas nos cantos e nas laterais (3 de cada lado). Curve cada cano de PVC sobre as estacas opostas para formar arcos. Adicione um cano horizontal no centro do topo, prendendo com abraçadeiras, para dar rigidez.",
      },
      {
        title: "Cubra com a lona transparente",
        description:
          "Estenda a lona sobre toda a estrutura de arcos, deixando sobra de 30 cm em todos os lados. Prenda as bordas com abraçadeiras nos canos laterais ou enterre levemente no solo para vedar contra o vento.",
      },
      {
        title: "Faça a entrada e a ventilação",
        description:
          "Em uma das extremidades da estufa, não prenda a lona ao chão — dobre-a e fixe com pregadores ou velcro para criar uma cortina de entrada. Na extremidade oposta, deixe uma abertura permanente de 20 cm na base para circulação de ar.",
      },
      {
        title: "Verifique e finalize",
        description:
          "Confira todas as abraçadeiras e aperte o que estiver frouxo. Em dias muito quentes (acima de 30°C), abra as duas extremidades para ventilar e evitar queima das plantas. Com cuidado, a estrutura dura de 1 a 2 anos.",
      },
    ],
  },
  {
    id: 4,
    title: "Sementeira com Rolos de Papel Higiênico",
    shortDescription:
      "Germine sementes em tubinhos biodegradáveis que vão direto para o solo, sem precisar retirar a muda.",
    difficulty: "Fácil",
    estimatedTime: "20 minutos",
    iconName: "Sprout",
    category: "Semeadura",
    materials: [
      "Rolos de papel higiênico (quantos tiver guardado)",
      "Bandeja ou caixa plástica rasa",
      "Terra com substrato ou composto caseiro",
      "Sementes da sua escolha",
      "Regador com bico fino ou seringa",
    ],
    steps: [
      {
        title: "Faça o fundo dos rolos",
        description:
          "Amasse levemente as bordas de um lado de cada rolo, fazendo 4 dobras como se estivesse fechando uma caixinha de leite. Pressione para firmar o fundo — não precisa ser perfeito.",
      },
      {
        title: "Organize os rolos na bandeja",
        description:
          "Coloque todos os rolos em pé, com o fundo fechado para baixo, dentro da bandeja ou caixa plástica. Eles se apoiam mutuamente quando juntos — quanto mais cheio estiver, mais firme fica.",
      },
      {
        title: "Preencha com substrato",
        description:
          "Encha cada rolo com terra ou substrato rico, chegando a 1 cm da borda. Aperte levemente com o dedo para compactar sem endurecer. A terra deve ficar úmida antes de plantar — molhe antes se estiver seca.",
      },
      {
        title: "Plante as sementes",
        description:
          "Com o dedo, faça um buraco central de 1 a 2 cm de profundidade em cada rolo. Coloque de 1 a 2 sementes e cubra com uma fina camada de terra. Regue com cuidado usando bico fino para não lavar as sementes.",
      },
      {
        title: "Transplante o rolo inteiro",
        description:
          "Quando as mudas tiverem de 4 a 6 folhas (em geral, 3 a 4 semanas), plante o rolo inteiro diretamente no canteiro. O papel higiênico é 100% biodegradável e se decompõe no solo em poucos dias, alimentando a planta.",
      },
    ],
  },
  {
    id: 5,
    title: "Armadilha Ecológica para Pragas",
    shortDescription:
      "Controle moscas, fungus gnats e outros insetos sem veneno usando fermentação natural em garrafa PET.",
    difficulty: "Fácil",
    estimatedTime: "15 minutos",
    iconName: "Bug",
    category: "Manejo de Pragas",
    materials: [
      "1 garrafa PET de 2 litros",
      "200 g de açúcar mascavo ou rapadura",
      "1 litro de água morna",
      "1 sachê (10 g) de fermento biológico seco",
      "Tesoura ou estilete",
      "Barbante para pendurar",
    ],
    steps: [
      {
        title: "Corte a garrafa em duas metades",
        description:
          "Com o estilete, corte a garrafa ao meio, exatamente na metade. A parte de baixo (com fundo) será o recipiente. A parte de cima (com o gargalo) será o funil que dificulta a saída dos insetos.",
      },
      {
        title: "Prepare a isca fermentada",
        description:
          "Dissolva o açúcar mascavo em 1 litro de água morna dentro do recipiente. Adicione o sachê de fermento biológico e mexa brevemente. O fermento começa a agir em 15 minutos, liberando CO₂ — o principal atrativo para os insetos.",
      },
      {
        title: "Monte a armadilha",
        description:
          "Inverta a parte superior da garrafa (gargalo para baixo) e encaixe dentro da parte inferior como um funil. A mistura não deve encostar no funil — deixe pelo menos 3 cm de espaço. Os insetos entram pelo gargalo e não conseguem sair.",
      },
      {
        title: "Instale entre as plantas e monitore",
        description:
          "Amarre o barbante no gargalo e pendure a armadilha a cerca de 1 metro de altura, na sombra, entre os cultivos que sofrem mais com insetos. Troque a isca a cada 15 dias ou quando a fermentação cessar.",
      },
    ],
  },
  {
    id: 6,
    title: "Sistema de Captação de Água da Chuva",
    shortDescription:
      "Aproveite cada chuva para encher um reservatório conectado à calha da sua casa ou paiol.",
    difficulty: "Médio",
    estimatedTime: "2 horas",
    iconName: "CloudRain",
    category: "Água",
    materials: [
      "Tambor plástico de 200 litros com tampa",
      "Cano de PVC de 100 mm (1,5 metro)",
      "1 joelho de 90° e 1 curva de 45° (PVC 100 mm)",
      "Tela mosquiteiro (50 x 50 cm)",
      "1 torneira plástica ½ polegada e vedante",
      "Cola para PVC e furadeira",
    ],
    steps: [
      {
        title: "Posicione e eleve o reservatório",
        description:
          "Escolha um local próximo à calha existente. Coloque o tambor sobre tijolos ou um estrado firme, elevando-o de 30 a 50 cm do chão. A altura permite usar a torneira com facilidade e criar pressão mínima.",
      },
      {
        title: "Desvie o fluxo da calha",
        description:
          "Corte a calha existente em um ponto estratégico e insira um joelho de PVC para desviar a água para dentro do cano de 100 mm. Conduza o cano até a tampa do tambor, vedando todas as conexões com cola PVC.",
      },
      {
        title: "Instale a tela filtrante",
        description:
          "Corte um círculo de tela mosquiteiro um pouco maior que a entrada do tambor. Prenda com elástico largo ou abrace com arame fino. Isso impede folhas, mosquitos e detritos de entrar e contaminar a água.",
      },
      {
        title: "Instale a torneira",
        description:
          "Faça um furo na parte inferior lateral do tambor (a 10 cm do fundo). Encaixe a torneira plástica, usando vedante e a porca de fixação fornecida com ela. Aguarde 30 minutos antes de encher para garantir a vedação.",
      },
      {
        title: "Crie o ladrão de extravasamento",
        description:
          "Faça um segundo furo perto do topo do tambor e encaixe um pedaço de cano. Direcione esse cano para um ponto distante da fundação da casa ou para um jardim. Assim, quando o tambor lotar, a água extra é aproveitada ou descartada com segurança.",
      },
    ],
  },
  {
    id: 7,
    title: "Minhocário Vertical",
    shortDescription:
      "Produza húmus de altíssima qualidade com minhocas californianas em um sistema limpo e sem odor.",
    difficulty: "Médio",
    estimatedTime: "1h 30 minutos",
    iconName: "Layers",
    category: "Solo & Adubo",
    materials: [
      "4 baldes plásticos de 15 a 20 litros com tampas",
      "Furadeira ou prego grosso aquecido",
      "500 g de minhocas californianas (Eisenia foetida)",
      "Serragem úmida ou palha picada",
      "Restos de vegetais e frutas picados",
      "Jornal velho ou papelão (para a cama inicial)",
    ],
    steps: [
      {
        title: "Prepare os baldes",
        description:
          "Faça furos de 1 cm de diâmetro na base e nas laterais dos três baldes superiores. Esses furos permitem a drenagem do húmus líquido e a migração das minhocas para o andar de cima quando o alimento se esgota. O quarto balde, sem furos, fica na base como coletor do chorume.",
      },
      {
        title: "Monte o sistema vertical",
        description:
          "Coloque o balde sem furos na base (o coletor). Empilhe os outros três baldes perfurados por cima, um dentro do outro. As tampas são usadas apenas no balde mais alto para proteger do sol e da chuva.",
      },
      {
        title: "Prepare a cama das minhocas",
        description:
          "No balde mais baixo da pilha (o primeiro perfurado), forre o fundo com jornal velho úmido e adicione 10 cm de serragem úmida. Esse será o lar inicial das minhocas — a umidade deve ser como uma esponja bem espremida.",
      },
      {
        title: "Adicione as minhocas e o primeiro alimento",
        description:
          "Coloque as minhocas californianas sobre a cama de serragem. Cubra com uma fina camada (3 cm) de restos vegetais picados bem pequenos. Nunca adicione carne, laticínios, cebola, alho, pimenta ou cítricos — isso prejudica as minhocas e gera mau cheiro.",
      },
      {
        title: "Mantenha e colha o húmus",
        description:
          "Alimente a cada 3 dias e sempre cubra o alimento com uma camada de serragem. Em 90 dias, o balde inferior estará cheio de húmus escuro e sem cheiro. Retire-o, colha o húmus e o chorume e rotacione os baldes, reiniciando o ciclo.",
      },
    ],
  },
  {
    id: 8,
    title: "Pulverizador Manual Adaptado",
    shortDescription:
      "Monte um pulverizador eficiente para caldas naturais usando garrafa PET e materiais de baixo custo.",
    difficulty: "Fácil",
    estimatedTime: "25 minutos",
    iconName: "Wind",
    category: "Manejo de Pragas",
    materials: [
      "1 garrafa PET de 2 litros com tampa",
      "1 canudo de silicone ou cano fino de PVC (30 cm)",
      "Cola quente ou fita isolante",
      "Agulha ou prego fino e vela (para aquecer)",
      "Estilete",
    ],
    steps: [
      {
        title: "Faça o bocal na tampa",
        description:
          "Aqueça a agulha na vela e faça um furo lateral na tampa da garrafa, com diâmetro suficiente para encaixar justo o canudo ou o cano fino de PVC. O ângulo ideal é de cerca de 45° para que o jato seja direcionado para frente.",
      },
      {
        title: "Encaixe e vede o cano",
        description:
          "Passe o canudo ou cano pelo furo da tampa, deixando 5 cm do lado de dentro e 25 cm do lado de fora. Aplique cola quente ao redor da junção entre o cano e a tampa para vedar completamente e evitar vazamentos.",
      },
      {
        title: "Teste com água limpa",
        description:
          "Encha a garrafa com água, rosqueie a tampa com o cano e aperte a garrafa com a palma da mão. A pressão deve expelir a água pelo bocal em um jato uniforme. Ajuste o ângulo do cano conforme necessário antes de a cola secar completamente.",
      },
      {
        title: "Use com caldas naturais",
        description:
          "Esvazie a água, encha com a calda desejada (sabão de coco diluído a 2%, calda bordalesa ou extrato de nim) e aplique nas plantas afetadas. Para maior alcance, conecte um cano de PVC mais longo ao bocal com fita isolante. Lave o pulverizador após cada uso.",
      },
    ],
  },
  {
    id: 9,
    title: "Nível de Mangueira para Curvas de Nível",
    shortDescription:
      "Determine pontos de mesma altitude no terreno com precisão usando água e mangueira transparente.",
    difficulty: "Médio",
    estimatedTime: "45 minutos",
    iconName: "Ruler",
    category: "Infraestrutura",
    materials: [
      "Mangueira transparente fina de 10 a 15 metros",
      "2 varas de bambu ou madeira com 1,5 metro cada",
      "Fita colorida (verde ou vermelha)",
      "Água com 2 gotas de corante alimentício",
      "Estacas de madeira e um martelo",
    ],
    steps: [
      {
        title: "Monte o instrumento",
        description:
          "Amarre com fita cada ponta da mangueira ao topo de uma vara de bambu, deixando a extremidade aberta. Marque com fita colorida a mesma altura (por exemplo, 1,2 m) em ambas as varas — essa será a linha de referência.",
      },
      {
        title: "Encha a mangueira",
        description:
          "Preencha toda a mangueira com água corada até o nível da marca colorida nas duas varas. Elimine todas as bolhas de ar sacudindo suavemente a mangueira ou elevando os pontos onde ficaram as bolhas — elas distorcem a leitura.",
      },
      {
        title: "Calibre o instrumento",
        description:
          "Com as duas varas lado a lado no mesmo ponto do terreno, verifique se o nível da água está exatamente na marca colorida das duas. Ajuste acrescentando ou retirando água até equilibrar. O instrumento está calibrado quando os dois lados marcam igual.",
      },
      {
        title: "Mapeie os pontos de mesma altitude",
        description:
          "Uma pessoa segura cada vara. Posicionem-se em pontos diferentes do terreno e movam as varas até que o nível da água coincida com a marca colorida nos dois lados. Quando isso acontecer, os dois pés das varas estão exatamente na mesma altitude — fincam uma estaca em cada ponto.",
      },
      {
        title: "Trace e conecte as curvas",
        description:
          "Repita o processo pelo terreno inteiro, sempre partindo de um ponto já marcado. Conecte as estacas com barbante ou calcário. Cada linha formada é uma curva de nível perfeita — ideal para plantar em terraços e reduzir erosão.",
      },
    ],
  },
  {
    id: 10,
    title: "Espantalho Sonoro com Latinhas Recicláveis",
    shortDescription:
      "Afugente pássaros e animais dos canteiros com som e brilho produzidos pelo vento e latinhas velhas.",
    difficulty: "Fácil",
    estimatedTime: "40 minutos",
    iconName: "Volume2",
    category: "Manejo de Pragas",
    materials: [
      "10 a 20 latinhas de alumínio vazias e limpas",
      "Linha de pesca resistente (15 metros)",
      "2 varas de bambu ou madeira (1,5 metro cada)",
      "Martelo e prego",
      "Fita colorida, papel alumínio ou fitas de embalagem",
    ],
    steps: [
      {
        title: "Prepare as latinhas",
        description:
          "Lave e seque bem cada latinha. Com martelo e prego, faça um furo no centro da base e um no centro da parte superior (abertura) de cada lata. Esses furos permitirão enfiar a linha de pesca para criar correntes.",
      },
      {
        title: "Monte as correntes de latinhas",
        description:
          "Passe a linha de pesca pelo furo da base da primeira latinha e dê um nó grande dentro para que não escape. Continue enfiando a linha nas demais, deixando 5 a 8 cm entre cada latinha. Esse espaçamento é essencial para que elas batam umas nas outras ao vento.",
      },
      {
        title: "Construa a estrutura em cruz",
        description:
          "Amarre as duas varas de bambu em formato de cruz usando o barbante — uma horizontal e uma vertical. Fixe a vara vertical firmemente no chão, no centro do canteiro ou área que deseja proteger.",
      },
      {
        title: "Pendure as correntes de latinhas",
        description:
          "Amarre as correntes de latinhas nas pontas das varas e no centro da cruz, de forma que as latinhas fiquem a cerca de 50 cm do chão. Verifique se estão soltas o suficiente para balançar e se chocar livremente com o vento.",
      },
      {
        title: "Adicione elementos visuais",
        description:
          "Para aumentar o efeito repelente, amarre tiras de papel alumínio ou fitas brilhantes de embalagens entre as latinhas. O reflexo da luz solar e o barulho metálico juntos assustam muito mais do que qualquer um dos dois separados. Funciona especialmente bem contra periquitos e sabiás.",
      },
    ],
  },
];

export const difficultyConfig: Record<
  Difficulty,
  { label: string; color: string; bg: string; border: string }
> = {
  Fácil: {
    label: "Fácil",
    color: "text-forest-700",
    bg: "bg-forest-50",
    border: "border-forest-200",
  },
  Médio: {
    label: "Médio",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  Difícil: {
    label: "Difícil",
    color: "text-terra-700",
    bg: "bg-terra-50",
    border: "border-terra-200",
  },
};
