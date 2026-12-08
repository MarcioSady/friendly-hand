// CAMPANHAS E CONTEÚDOS
// Para adicionar um conteúdo novo:
//   1. Coloque a imagem em assets/img/
//   2. Copie um dos blocos abaixo, cole no TOPO da lista e troque os textos.
// Os mais recentes devem ficar em cima. "destaque", "data", "video" e "botao" são opcionais.
// "video": { arquivo: "assets/video/....mp4", capa: "assets/img/....jpg" } mostra um vídeo no cartão.
const CONTEUDOS = [
  {
    imagem: "assets/img/campanha-agua.jpg",
    video: { arquivo: "assets/video/campanha-agua.mp4", capa: "assets/img/campanha-agua-capa.jpg" },
    data: { pt: "Campanha ativa", en: "Active campaign" },
    destaque: { pt: "Água potável para os ribeirinhos", en: "Clean water for riverside families" },
    titulo: {
      pt: "A luta da Mão Amiga agora é de Pescadores de Vida!",
      en: "Mão Amiga's fight is now for Fishers of Life!"
    },
    texto: {
      pt: "Nossas ONGs estão unidas para conseguir água potável para os ribeirinhos nesta dificuldade da seca. \"Porque eu estava com sede, e me destes de beber\" (Mateus 25:35). Junte-se a nós nesta missão: vamos levar água, saúde e esperança para as famílias ribeirinhas da Amazônia.",
      en: "Our NGOs have joined forces to bring clean drinking water to riverside families during this hard drought. \"For I was thirsty and you gave me drink\" (Matthew 25:35). Join us in this mission: let's bring water, health and hope to the riverside families of the Amazon."
    },
    botao: { pt: "Doe com amor", en: "Give with love", link: "#doe" }
  },
  {
    imagem: "assets/img/voluntarios-medicos.jpg?v=2026-12-04",
    data: { pt: "Viagens 2027: março, junho e setembro", en: "2027 trips: March, June and September" },
    destaque: { pt: "Oportunidade para médicos", en: "Opportunity for doctors" },
    titulo: {
      pt: "Médicos voluntários no Barco Mão Amiga I",
      en: "Volunteer doctors on the Mão Amiga I boat"
    },
    texto: {
      pt: "Nas próximas viagens do Barco Mão Amiga I pelos rios da Amazônia, queremos levar atendimento médico às comunidades ribeirinhas. Se você é médico, venha com a gente: você pode ser um voluntário! Juntos, levando saúde e esperança aos ribeirinhos.",
      en: "On the next trips of the Mão Amiga I boat along the Amazon rivers, we want to bring medical care to riverside communities. If you are a doctor, come with us: you can be a volunteer! Together, bringing health and hope to riverside families."
    },
    botao: {
      pt: "Quero ser voluntário",
      en: "I want to volunteer",
      link: "mailto:maoamiga2003@gmail.com?subject=M%C3%A9dico%20volunt%C3%A1rio%20-%20Viagens%202027"
    }
  },
  {
    imagem: "assets/img/voluntarios-dentistas.jpg?v=2026-12-04",
    data: { pt: "Viagens 2027: março, junho e setembro", en: "2027 trips: March, June and September" },
    destaque: { pt: "Oportunidade para dentistas", en: "Opportunity for dentists" },
    titulo: {
      pt: "Dentistas voluntários no Barco Mão Amiga I",
      en: "Volunteer dentists on the Mão Amiga I boat"
    },
    texto: {
      pt: "Nas próximas viagens do Barco Mão Amiga I, queremos cuidar também do sorriso das famílias ribeirinhas da Amazônia. Se você é dentista, venha com a gente: você pode ser um voluntário! Juntos, levando saúde e esperança aos ribeirinhos.",
      en: "On the next trips of the Mão Amiga I boat, we also want to care for the smiles of riverside families in the Amazon. If you are a dentist, come with us: you can be a volunteer! Together, bringing health and hope to riverside families."
    },
    botao: {
      pt: "Quero ser voluntário",
      en: "I want to volunteer",
      link: "mailto:maoamiga2003@gmail.com?subject=Dentista%20volunt%C3%A1rio%20-%20Viagens%202027"
    }
  },
  {
    imagem: "assets/img/campanha-filtro.jpg",
    data: { pt: "Campanha ativa", en: "Active campaign" },
    destaque: { pt: "US$29 por filtro", en: "US$29 per filter" },
    titulo: {
      pt: "Nos ajude a doar um filtro para os ribeirinhos",
      en: "Help us donate a water filter to riverside families"
    },
    texto: {
      pt: "A seca está chegando e os ribeirinhos quase não têm água para beber. O filtro Sawyer Mini remove 99,99999% das bactérias e transforma água de rios e igarapés em água limpa e segura. Um filtro leva saúde, dignidade e esperança para muitas famílias.",
      en: "The dry season is coming and riverside families barely have water to drink. The Sawyer Mini filter removes 99.99999% of bacteria and turns river and stream water into clean, safe drinking water. One filter brings health, dignity and hope to many families."
    },
    botao: { pt: "Doar um filtro", en: "Donate a filter", link: "#doe" }
  },
  {
    imagem: "assets/img/campanha-criancas.jpg",
    data: { pt: "12 de outubro", en: "October 12" },
    titulo: {
      pt: "Dia das Crianças: crianças são um presente de Deus",
      en: "Children's Day: children are a gift from God"
    },
    texto: {
      pt: "Toda criança tem o direito de nascer, ser amada, cuidada e ter um futuro. Proteja nossas crianças desde o ventre. Crianças de hoje, o futuro de amanhã!",
      en: "Every child has the right to be born, loved, cared for and to have a future. Protect our children from the womb. Today's children are tomorrow's future!"
    }
  },
  {
    imagem: "assets/img/campanha-vida.jpg",
    titulo: {
      pt: "Toda vida importa",
      en: "Every life matters"
    },
    texto: {
      pt: "A Bíblia nos ensina que Deus é o Autor da vida e que o ser humano é conhecido, amado e formado por Ele desde o ventre materno. Defender a vida é um ato de amor, de fé e de obediência a Deus.",
      en: "The Bible teaches us that God is the Author of life, and that every human being is known, loved and formed by Him from the mother's womb. Defending life is an act of love, faith and obedience to God."
    }
  },
  {
    imagem: { pt: "assets/img/cartaz-missao-pt.jpg", en: "assets/img/cartaz-missao-en.jpg" },
    titulo: {
      pt: "Uma mão amiga para a África e a Amazônia",
      en: "A friendly hand for Africa and the Amazon"
    },
    texto: {
      pt: "Conheça em uma só arte o nosso trabalho em Guiné-Bissau e na Amazônia, e saiba como contribuir.",
      en: "See our work in Guinea-Bissau and the Amazon in a single poster, and learn how to contribute."
    }
  }
];
