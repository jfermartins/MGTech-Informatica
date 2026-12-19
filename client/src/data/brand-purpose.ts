import {
  Blocks,
  LockKeyhole,
  MessageCircleMore,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export const mission =
  "Simplificar a tecnologia no dia a dia de pessoas e empresas em Praia Grande e região, unindo manutenção técnica de confiança, automação comercial e soluções digitais sob medida — sempre com linguagem clara e resultado prático.";

export const vision =
  "Ser a referência em Praia Grande e região para quem busca suporte técnico confiável, automação e desenvolvimento digital em um único lugar.";

export type CompanyValue = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const values: CompanyValue[] = [
  {
    icon: MessageCircleMore,
    title: "Transparência acima de tudo",
    description:
      'Explicamos o problema e a solução em português claro, sem "tecniquês" para confundir e sem empurrar serviço ou peça que você não precisa.',
  },
  {
    icon: Target,
    title: "Resolução na raiz",
    description:
      "Em vez de remendos temporários, focamos em diagnóstico preciso, boas práticas e soluções duradouras — tanto na bancada quanto no código.",
  },
  {
    icon: LockKeyhole,
    title: "Segurança e respeito aos dados",
    description:
      "Tratamos equipamentos, informações e sistemas dos clientes com responsabilidade e sigilo técnico.",
  },
  {
    icon: Blocks,
    title: "Visão integrada (Máquinas & Gestão)",
    description:
      "Entendemos que o computador parado, a automação que trava e a presença digital fraca fazem parte do mesmo negócio — por isso pensamos a tecnologia como um todo.",
  },
  {
    icon: TrendingUp,
    title: "Evolução constante",
    description:
      "Tecnologia muda rápido, e a gente acompanha de perto para trazer sempre o que há de mais confiável e eficiente para o seu dia a dia.",
  },
];
