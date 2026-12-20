export type TeamMember = {
  initials: string;
  name: string;
  eyebrow: string;
  description: string;
  href?: string;
  linkLabel?: string;
  status?: string;
};

export const teamMembers: TeamMember[] = [
    {
    initials: "AL",
    name: "Alisson de Senna Lima",
    eyebrow: "PORTFÓLIO EM CONSTRUÇÃO",
    description:
      "Em breve, um espaço próprio para apresentar seus projetos, estudos e trajetória profissional.",
    status: "EM BREVE",
  },
  {
    initials: "JF",
    name: "Jane Fernanda Martins",
    eyebrow: "ENGENHEIRA DE SOFTWARE",
    description:
      "Entusiasta do aprendizado, com interesse especial por React, desenvolvimento back-end e inclusão no ambiente de tecnologia.",
    href: "https://jfermartins.netlify.app/",
    linkLabel: "Conheça meu portfólio",
  },

];
