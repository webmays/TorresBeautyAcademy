import { CONTACT_INFO } from "./siteContent";

export const COURSES_HEADER_DATA = {
  eyebrow: "FORMAÇÃO QUE TRANSFORMA",
  title: "Cursos & *mentorias*",
  subtitle: "Conheça nossas formações e mentorias profissionais da Torres Beauty Academy e fale no WhatsApp para receber cronogramas, datas e valores de investimento.",
  ctaPill: "Falar no WhatsApp",
  bottomDisclaimer: "Informações completas, cronograma e valores de matrícula via WhatsApp oficial."
};

export const COURSES_LIST = [
  {
    id: "consultoria-micropigmentacao",
    category: "Mentoria VIP Individual • Presencial ou Online",
    title: "Consultoria de Micropigmentação",
    headline: "Aprimoramento técnico e estratégico para profissionais da área",
    description: "Mentoria cirúrgica individualizada com Steffani Torres, voltada para profissionais da área que buscam aprimorar suas habilidades. Você envia suas dúvidas prévias para a criação de um plano sob medida, corrigindo erros práticos e alavancando seus resultados na micropigmentação.",
    fillHeight: true,
    image: "/images/cursos/consultoria-micropigmentacao.webp",
    imagePosition: "center 4%",
    urgencyText: "Atendimento 100% Individual • Vagas Limitadas",
    quickFacts: ["Mentoria individual", "Presencial ou online", "Vagas limitadas"],
    pillars: [
      {
        title: "Foco em Habilidades & Dificuldades",
        desc: "Diagnóstico cirúrgico dos seus pontos cegos com metodologia simples, direta e prática."
      },
      {
        title: "Correção de Técnica & Movimento",
        desc: "Ajuste milimétrico de ângulo, peso de mão, pele sintética, E.V.A., agulhas e colorimetria."
      },
      {
        title: "Prática Supervisionada em Modelo",
        desc: "Execução prática de caso real para você desbloquear o medo e dominar o procedimento."
      },
      {
        title: "Destrave de Vendas & Lucratividade",
        desc: "Estratégia de posicionamento para precificar melhor e atrair clientes de alto padrão."
      }
    ],
    buttonText: "Garantir Minha Vaga",
    whatsappMessage: "Olá Steffani! Gostaria de garantir minha vaga e realizar minha inscrição na Consultoria de Micropigmentação. Poderia me enviar as datas disponíveis e valores de investimento?"
  },
  {
    id: "metodo-brow-boost",
    category: "Especialização • Imersão Intensiva",
    title: "Método Brow Boost",
    headline: "A técnica mais desejada e lucrativa para sobrancelhas naturais",
    description: "Curso intensivo em 1 dia para formar especialistas em Brow Lamination. Domine a técnica que realça a essência única dos fios naturais com segurança, biossegurança e resultados duradouros que encantam clientes.",
    image: "/images/cursos/curso-browboost-v2.webp",
    imageRatio: "1400 / 2096",
    fillHeight: true,
    urgencyText: "Turmas Reduzidas • Vagas Limitadas",
    quickFacts: ["Imersão intensiva", "1 dia", "Turmas reduzidas", "Vagas limitadas"],
    pillars: [
      {
        title: "Imersão Intensiva em 1 Dia",
        desc: "Formato intensivo unindo fundamentos teóricos aprofundados e prática completa."
      },
      {
        title: "Material 100% Incluso & Kit MBB",
        desc: "Você recebe Ecobag exclusiva MBB Torres Beauty, Kit MBB, apostila e scripts de estudo."
      },
      {
        title: "Química, Anatomia & Coloração",
        desc: "Biossegurança, estrutura do pelo, química do produto, coloração e cuidados pré e pós."
      },
      {
        title: "Demonstração e Prática em Modelo",
        desc: "Prática supervisionada em modelo real, certificado impresso e suporte pós-curso."
      },
      {
        title: "Coffee break",
        desc: "Uma pausa com café e lanche para recarregar as energias durante a imersão."
      },
      {
        title: "Happy hour",
        desc: "Encerramento descontraído para celebrar a conquista com a turma."
      }
    ],
    buttonText: "Garantir Minha Vaga",
    whatsappMessage: "Olá Steffani! Gostaria de garantir minha vaga e realizar minha inscrição no curso Método Brow Boost. Poderia me enviar os detalhes de datas e valores de matrícula?"
  },
  {
    id: "curso-lash-lifting",
    category: "Especialização • Curvatura & Nutrição de Cílios",
    title: "Meu Primeiro Lash | Curso de Lash Lifting",
    headline: "Uma nova habilidade, novas oportunidades e mais possibilidades de faturamento!",
    description: [
      "Para quem já atua na área da beleza, o Lash Lifting é a oportunidade de ampliar os serviços, fidelizar clientes e aumentar o faturamento, combinando perfeitamente com procedimentos como o Brow Lamination.",
      "E para quem deseja ingressar no mercado da beleza, é uma excelente porta de entrada para conquistar as primeiras clientes e construir uma nova fonte de renda.",
      "Com teoria, prática real e acompanhamento, você aprende a técnica com segurança e confiança.",
      "Seja para começar ou expandir, seu próximo passo começa aqui!"
    ],
    image: "/images/cursos/curso-lashlifting.webp",
    extraImages: [
      { src: "/images/cursos/curso-lash-antes.webp", alt: "Cílios antes do Lash Lifting", position: "center 40%" },
      { src: "/images/cursos/curso-lash-depois.webp", alt: "Cílios depois do Lash Lifting, curvatura e volume natural", position: "center 40%" }
    ],
    fillHeight: true,
    urgencyText: "Turmas Exclusivas • Vagas Limitadas",
    quickFacts: ["Teoria, prática e acompanhamento", "Turmas exclusivas", "Vagas limitadas"],
    pillars: [
      {
        title: "Biomecânica dos cílios",
        desc: "Projeção, curvatura e escolha estratégica dos moldes para resultados personalizados."
      },
      {
        title: "Coloração & Efeito Rímel Duradouro",
        desc: "Aplicação segura de tintura e protocolos para até 6 a 8 semanas de durabilidade."
      },
      {
        title: "Prática em Modelo Real",
        desc: "Domínio de moldes anatômicos, simetria e alinhamento preciso de cada fio."
      },
      {
        title: "Certificação & Lucro Imediato",
        desc: "Baixo custo de insumos e alta rentabilidade para recuperar o investimento rapidamente."
      }
    ],
    buttonText: "Garantir Minha Vaga",
    whatsappMessage: "Olá Steffani! Gostaria de garantir minha vaga e realizar minha inscrição no curso Meu Primeiro Lash (Lash Lifting). Poderia me enviar os detalhes de datas e valores de matrícula?"
  }
];

export function getCourseWhatsappUrl(message) {
  const base = CONTACT_INFO?.whatsappRaw || "https://wa.me/5528999501731";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const UPCOMING_COURSE_DATA = {
  id: "destrava-brow",
  badge: "Fadas In Action",
  tag: "NOVA FORMAÇÃO • FADAS IN ACTION",
  courseName: "Destrava Brow",
  title: "EM BREVE",
  subtitle: "Uma nova experiência de formação está chegando para elevar sua técnica, presença e resultados.",
  disclaimer: "DETALHES, DATAS E INSCRIÇÕES SERÃO DIVULGADOS EM BREVE.",
  waitlistButton: {
    text: "Entrar na lista de espera",
    whatsappMessage: "Olá Steffani! Gostaria de entrar na lista de espera para a nova formação Destrava Brow (Fadas In Action) e receber as informações em primeira mão."
  },
  image: "/images/cursos/nova-formacao.webp",
  imageAlt: "Steffani Torres — Nova Formação Destrava Brow (Fadas In Action)"
};

