import {
  Code2,
  Cpu,
  HardDrive,
  Laptop,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  text: string;
};

/**
 * Edite este arquivo para adicionar, remover ou ajustar os serviços exibidos no site.
 * Para adicionar um item, inclua um objeto com ícone, título e descrição.
 */
const services: Service[] = [
  {
    icon: Wrench,
    title: "Manutenção de computadores",
    text: "Diagnóstico e reparo para devolver estabilidade e desempenho ao seu equipamento.",
  },
  {
    icon: HardDrive,
    title: "Formatação e configuração",
    text: "Sistema organizado, programas essenciais e computador pronto para a rotina.",
  },
  {
    icon: Cpu,
    title: "Upgrade e montagem",
    text: "Orientação para atualizar ou montar uma máquina que faça sentido para você.",
  },
  {
    icon: Laptop,
    title: "Suporte para o dia a dia",
    text: "Ajuda com ajustes, periféricos e aquelas dúvidas que não podem esperar.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento de websites",
    text: "Criação de sites modernos, responsivos e alinhados aos objetivos do seu negócio.",
  },
  {
    icon: Smartphone,
    title: "Aplicativos Android",
    text: "Desenvolvimento de aplicativos Android pensados para as necessidades do seu projeto.",
  },
];

export default services;
