# Arquitetura e design — MG Tech Informática

## Arquitetura
Site estático de página única com React 19, TypeScript, Vite e Tailwind CSS no starter web-db-user. Não requer servidor nem banco para apresentar conteúdo institucional. A página de entrada está em `client/src/pages/Home.tsx`; a paleta e os estilos globais ficam em `client/src/index.css`. Chamadas para contato usam links editáveis sem coleta de dados. A prévia é servida por `pnpm dev:static` na porta 3000.

## Direção visual
**Movimento:** editorial tecnológico contemporâneo, com referências a interfaces de produtos de hardware premium.

**Alternativas consideradas:** brutalismo de oficina (0,07); catálogo editorial claro (0,04); painel noturno de laboratório (0,06). **Escolha:** painel noturno de laboratório, para dar caráter técnico sem comprometer legibilidade.

**Princípios:** contraste claro, tipografia forte e direta, serviços escaneáveis, CTAs presentes sem pressionar.

**Cores:** fundo azul-marinho profundo, superfícies grafite, texto quase branco e acentos em azul elétrico e ciano, alinhados à referência visual enviada pelo cliente. O ciano destaca ações e estados; o azul reforça tecnologia e confiança.

**Layout:** navegação compacta, hero assimétrico com copy à esquerda e ilustração à direita, blocos de serviços e faixa de contato em sequência vertical responsiva.

**Elementos de assinatura:** molduras técnicas finas e discretas; pequenos indicadores tipo status; marca gráfica com monograma “MG” formado por dois traços geométricos.

**Interação e animação:** estados hover discretos, rolagem nativa, sem animação obrigatória; respeitar redução de movimento.

**Tipografia:** Manrope para títulos e interface; fonte de sistema para leitura prolongada.

**Essência da marca:** suporte de informática prático para pessoas e pequenos negócios, com atendimento próximo e solução clara. Personalidade: confiável, ágil, acessível.

**Voz:** objetiva, humana e sem jargão. Exemplos: “Seu computador pronto para acompanhar seu ritmo.” “Conta o que está acontecendo. A gente ajuda a encontrar o caminho.”

**Logo/wordmark:** wordmark tipográfico MG TECH com símbolo angular de circuito feito em CSS/SVG inline, sem lettering gerado por imagem.

**Cores de marca:** azul elétrico e ciano brilhante sobre marinho profundo.
