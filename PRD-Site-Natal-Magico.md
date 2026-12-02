# PRD — Site Temático de Natal: "Natal Mágico" (Livro Digital de Colorir)

**Produto:** Landing page / site de pré-lançamento e venda do livro digital de colorir "Natal Mágico"  
**Marca:** Sonhos em Palavras  
**URL:** natal.sonhosempalavras.com  
**Status:** Pré-lançamento (produto em preparação / vendas ainda não disponíveis)  
**Versão:** 1.0  
**Autor:** Equipe de produto e design  
**Referências:** Landing Page Design (elayadesign/ai-design-skills), High-Converting Landing Pages (ccycv/high-converting-landing-pages), DesignCode — Avoid AI Slop in Vibe-Coded Landing Pages

---

## 1. Visão Geral e Contexto

O site apresenta o **Natal Mágico**, um livro digital de colorir em PDF A4 com 24 aventuras independentes, 6 desenhos extras e 35 páginas, protagonizado por **Nina, a capivara, e Téo, o sabiá**, em cenários de Natal brasileiro.

O site está em **pré-lançamento**: o produto está pronto/em preparação, as vendas ainda não estão disponíveis e há botões de CTA desativados na página atual.

**Objetivo deste PRD:** definir os requisitos, seções, conteúdos, regras visuais e de conversão, e os checkitems de validação para construir (ou reformular) o site temático de Natal, cobrindo tudo o que foi apontado como falta na avaliação da página atual e evitando o padrão de "AI slop" / vibe-coded landing pages (gradientes genéricos, cantos arredondados em tudo, tipografia sem hierarquia, cópias vazias e espaçamento aleatório).

---

## 2. Princípios Anti-Vibe-Coding (Identidade Visual)

Antes de qualquer decisão visual, aplicar esses princípios para que o site **não pareça gerado por IA sem critério**:

| Princípio | Regra |
|---|---|
| **Uma marca, não uma coleção de componentes** | Todo elemento deve seguir a mesma identidade visual; não misturar estilos de botões, cards ou ícones aleatórios. |
| **Paleta restrita** | Máximo de 1 cor principal, 1 secundária, 2 neutros e 1 cor de destaque. Nenhuma cor do arco-íris ou gradientes de fundo "bonitinhos". |
| **Tipografia com hierarquia** | Uma única família aprovada. h1, h2, h3, body, caption e button com tamanhos e pesos definidos. Nunca misturar fontes só porque "ficou bonito". |
| **Espaçamento tokenado** | Nenhuma margem ou padding inventado (ex: `19px`, `22px`). Usar apenas os tokens definidos. |
| **Componentes com estados** | Todo botão, input e card tem hover, active, focus, disabled e loading definidos. Sem interação "flutuante" sem feedback. |
| **Logo com regras de uso** | Tamanho mínimo, espaço de respiração, versão em PB e uso em fundos claro/escuro definidos. |
| **Mobile como composição distinta** | Não apenas "encolher o desktop". Reorganizar prova e CTAs para toque e clareza mobile. |
| **Acessibilidade como regra, não opcional** | Contraste WCAG AA, touch targets de 44px, foco visível e navegação por teclado em todo o site. |

---

## 3. Objetivos e Métricas de Sucesso

| Objetivo | Métrica de sucesso | Como medir |
|---|---|---|
| Captar interesse durante o pré-lançamento | X cadastros no waitlist / avise-me | Taxa de conversão do formulário de pré-cadastro |
| Deixar a oferta clara acima da dobra | % de visitantes que rolam para a seção "O que você recebe" | Mapas de calor / scroll depth |
| Gerar confiança antes da abertura de vendas | Nº de visualizações de FAQ e páginas de prévia | Eventos de clique e tempo na página |
| Preparar conversão de venda ao abrir | Nº de cliques no CTA principal no dia do lançamento | Conversão clique → checkout |
| Manter padrão ético e acessível | Zero dark patterns; contraste WCAG AA; 44px touch targets | Auditoria de acessibilidade e revisão de copy |

---

## 4. Público-Alvo e Intenção do Visitante

### ICP (Perfil de Cliente Ideal)
- Pais, mães, avós e educadores de crianças de **5 a 7 anos**.
- Famílias que buscam atividades afetivas, offline e imprimíveis para o Natal.
- Público que valoriza identidade brasileira, natureza e afeto em vez de consumismo genérico.

### Intenções do visitante no site
1. **Saber o que é o produto** (o que vem no livro, formato, páginas).
2. **Ver se é adequado para a criança** (idade, nível de dificuldade, personagens).
3. **Saber como comprar / quando estará disponível** (pré-venda, waitlist, aviso de lançamento).
4. **Tirar dúvidas específicas** (papel, ordem das aventuras, arquivo físico vs digital).
5. **Confirmar confiança na marca** (quem está por trás, condições de uso, suporte).

---

## 5. Estrutura da Página (Seções e Ordem)

Aplicando a estrutura obrigatória da skill **Landing Page Design (Part A2)**:

### Acima da dobra (obrigatório)
1. **Hero:** título (outcome + audiência), subtítulo, CTA principal, uma prova sinal, hero visual.
2. **Navegação:** links para O livro, Espie as páginas, Como funciona, Dúvidas + status de lançamento.
3. **Link "Pular para o conteúdo"** (acessibilidade).

### Meio da página (o argumento)
4. **O que há no livro / números:** 24 aventuras, 6 extras, 35 páginas A4.
5. **Benefícios:** 3 a 5, orientados a outcome (ex: "Uma cena de cada vez", "Tempo de criar junto", "Simples de preparar").
6. **Como funciona:** 3 passos (Acesse seu PDF → Escolha a aventura → Imprima e aproveite).
7. **Prova social / prévias:** galeria de ilustrações reais (ampliar prévia).
8. **Tagline reveal (obrigatório):** seção separada do hero, mínimo duas linhas, palavras ativando uma a uma ao scroll.
9. **O que você recebe:** lista detalhada do PDF (24 aventuras, 6 extras, 35 páginas A4, capa colorida, orientações, calendário opcional, página de identificação, certificado).

### Final (tratamento de objeções)
10. **FAQ:** 6 a 12 perguntas e respostas (livro físico?, imprimir todas?, ordem?, papel?, desenhos coloridos?, acesso ao material?).
11. **Risk reversal:** produto 100% digital, cancelamento/análise de reembolso (se aplicar), suporte, garantia de entrega do arquivo.
12. **CTA final:** idêntico ao topo.

---

## 6. Conteúdo e Copywriting

### Regras gerais (A5 e B8)
- [ ] **Sem hífen dentro de frases** (`-`). Reescrever a frase.
- [ ] **Sem palavras órfãs** na última linha. Usar `text-wrap: balance` em títulos e `text-wrap: pretty` no corpo.
- [ ] **Sem palavras proibidas:** "revolutionize", "supercharge", "cutting edge", "effortless", "transform your workflow", "take it to the next level", "harness the power", "world class". Substituir por linguagem simples e direta.
- [ ] **Sentence case** em títulos e botões.
- [ ] **Nenhum fato inventado:** preços, garantias, estatísticas e depoimentos só entram com fonte real ou placeholder marcado `{{preço}}`, `{{depoimento}}`.
- [ ] **Nomes reais/específicos:** Nina, a capivara, e Téo, o sabiá. Não reutilizar uma mesma ilustração para duas pessoas/personagens diferentes.
- [ ] **Nenhum Lorem Ipsum.** Todo conteúdo é copy real da marca.

### Hero (acima da dobra)
- [ ] Título: outcome + audiência. Exemplo: *"O Natal brasileiro vira uma aventura para colorir."*
- [ ] Subtítulo: esclarece o que é e para quem. Exemplo: *"Imagine abrir uma página e descobrir um novo pedacinho do Natal. Com Nina, a capivara, e Téo, o sabiá, cada desenho vira um convite à imaginação."*
- [ ] CTA principal: verbo + o que ela ganha. Exemplo: *"Avise-me quando lançar"* (pré-lançamento) ou *"Quero meu Natal Mágico"* (quando abrir vendas). Nunca "Saiba mais" ou "Enviar".
- [ ] Uma prova sinal: estatística (`24 aventuras`, `6 extras`, `35 páginas`) ou depoimento curto.
- [ ] Hero visual: capa oficial do livro ou ilustração principal de Nina e Téo.

### Benefícios (3 a 5, outcome driven)
- [ ] Cada item: **negrito no benefício** + prova/detalhe.
- Exemplo: **Uma cena de cada vez** — as 24 aventuras são independentes; dá para escolher a favorita e começar por ela.

### Como funciona (3 passos)
- [ ] 01 — Acesse seu PDF (área de membros da Kiwify após compra).
- [ ] 02 — Escolha a aventura (cenas independentes).
- [ ] 03 — Imprima e aproveite (papel A4, retrato, escala 100%).

### FAQ (6 a 12 perguntas)
- [ ] Vou receber um livro físico?
- [ ] Preciso imprimir as 35 páginas?
- [ ] É preciso seguir a ordem das aventuras?
- [ ] Qual papel devo usar?
- [ ] Os desenhos já vêm coloridos?
- [ ] Como vou ter acesso ao material?
- [ ] Quando o livro estará disponível para compra? (novo, para pré-lançamento)
- [ ] Posso compartilhar o PDF com outras famílias? (licença de uso)

### Tagline reveal (obrigatório, B11)
- [ ] Seção separada do hero, não empilhada diretamente embaixo.
- [ ] Mínimo duas linhas de texto.
- [ ] Benefício ou tagline na voz da marca.
- [ ] Heading 3 a Heading 1, max-width como o hero.
- [ ] Texto começa em tom abafado (25–35% opacidade da cor base).
- [ ] Ao scroll, palavras transicionam individualmente da cor abafada para a cor total, em ordem de leitura.
- [ ] Curva base B7 (`cubic-bezier(0.22,1,0.36,1)`, `duration-500`), nunca linear.
- [ ] `prefers-reduced-motion`: mostrar texto final em cor total, sem animação palavra por palavra.
- [ ] Implementar com `IntersectionObserver` por palavra (ou listener throttled via `requestAnimationFrame`). Nunca `window.addEventListener('scroll')` sem throttle.

### CTA de pré-lançamento (prioridade máxima, item faltante da avaliação)
- [ ] Substituir botões desativados por **"Avise-me quando lançar"** com formulário simples (nome + e-mail).
- [ ] Aviso de privacidade visível próximo ao formulário.
- [ ] Confirmação após cadastro: "Obrigado! Você será avisado quando o Natal Mágico estiver disponível."
- [ ] Se não houver captação de contatos, explicar qual é o próximo passo para quem se interessou.

---

## 7. Identidade Visual de Marca (Anti-Vibe-Coding)

Esta seção vale para **todo o site**, não apenas a landing page. O objetivo é evitar que o site pareça um template de IA genérico.

### 7.1 Paleta de Marca Restrita

Usar no máximo 5 cores, definidas como tokens:

| Função | Cor (sugestão Natal brasileiro) | Uso |
|---|---|---|
| **Cor principal** | `#A94F43` (terracota / vermelho natalino suave) | Botão principal, links, destaques |
| **Cor secundária** | `#153C32` (verde floresta escuro) | Títulos, navegação, fundo de seções alternadas |
| **Neutro claro** | `#FBF8F0` (creme quente) | Fundo principal, backgrounds de seção |
| **Neutro escuro** | `#18382F` (texto escuro) | Corpo de texto principal |
| **Destaque** | `#EFC795` (ouro/âmbar suave) | Badges, preços, ícones de destaque |

Regras:
- [ ] **Nunca gradiente de fundo.** Fundos são planos. Gradiente só permitido no texto do hero (B5): `#FFFFFF` → `#9B9B9B` (dark) ou `#000000` → `#666666` (light).
- [ ] **Cantos arredondados com critério.** Não arredondar tudo. Usar raios definidos e fórmula de nested radius (B3) quando houver shapes dentro de shapes com gap < 32px.
- [ ] **Contraste WCAG AA mínimo** para todo texto e botão, incluindo textos pequenos sobre fundos coloridos.

### 7.2 Tipografia Hierárquica Única

Usar **uma única família aprovada** (Geist, Manrope, Geist Mono ou Poppins). Nenhuma outra fonte.

| Escala | Uso | Peso | Exemplo |
|---|---|---|---|
| `text-6xl` / 60px | H1 (hero) | Semibold | Título da página |
| `text-5xl` / 48px | H2 (seções) | Semibold | "Pequenas histórias. Grandes momentos." |
| `text-3xl` / 30px | H3 | Semibold | Títulos de cards |
| `text-base` / 16px | Body | Regular/Medium | Parágrafos, descrições |
| `text-sm` / 14px | Caption | Regular | Metadados, helper text, benefícios |
| `text-lg` / 18px | Button | Semibold | Texto de botões |

Regras:
- [ ] **Nunca itálico** em nenhuma parte da interface.
- [ ] **Peso máximo:** semibold ou bold. Nunca ultra bold (900/black).
- [ ] **Tamanhos só na escala Tailwind.** Se não cair exatamente, snapar para o passo abaixo mais próximo, usando linha de altura do passo.
- [ ] Todo texto usa estilo nomeado: `heading-1`, `body-4`, `button-md`, `caption-2` (kebab-case).
- [ ] Sem hífen em cópia; sem palavras órfãs (`text-wrap: balance` em títulos, `pretty` no corpo).

### 7.3 Sistema de Componentes

Cada componente deve ter estados definidos. Não componentes "bonitinhos" sem comportamento.

| Componente | Estados obrigatórios |
|---|---|
| **Botão primário** | Hover (background shift ou scale), Active (`scale(0.98)` ou `translateY(1px)`), Focus (anel visível), Disabled (opacidade reduzida, cursor não-allowed), Loading (skeleton, não spinner circular) |
| **Botão secundário** | Mesmos estados acima, com cor secundária |
| **Input** | Focus (anel visível), Error (borda vermelha + mensagem inline), Disabled, Placeholder com contraste suficiente |
| **Card** | Borda em todo redor (nunca só um lado), shadow sutil ou nenhum, hover com translate discreto |
| **Badge** | Fundo plano, texto pequeno, maiúsculo opcional, contraste suficiente |

Regras de motion (B7):
- [ ] Curva base: `cubic-bezier(0.22,1,0.36,1)` com `duration-500` para layout/posição. Hover: `duration-300` mínimo 200ms.
- [ ] Animar apenas `transform` e `opacity`. Nunca `top`, `left`, `width`, `height`.
- [ ] Respeitar `prefers-reduced-motion`.

### 7.4 Regras de Aplicação da Logo

- [ ] **Tamanho mínimo definido** (ex: 120px de largura em desktop, 80px em mobile).
- [ ] **Espaço de respiração:** ao redor da logo, deixar espaço livre igual à altura do símbolo (ou pelo menos 16px).
- [ ] **Versão em PB:** logo funcionando em fundo branco, preto e transparente.
- [ ] **Fundos claro/escuro:** versão da logo com contraste adequado em cada fundo da paleta.
- [ ] **Não distorcer:** nunca esticar ou comprimir a logo.

---

## 8. Sistema Visual e Regras de Design da Landing Page (Part B)

### Tipografia (B1)
- [ ] **Uma única fonte aprovada:** Geist, Manrope, Geist Mono ou Poppins. (Não usar Inter, Roboto, Arial, Open Sans, Helvetica.)
- [ ] **Nunca itálico** em nenhuma parte da interface.
- [ ] **Peso máximo:** semibold ou bold. Nunca ultra bold (900/black).
- [ ] **Tamanhos só na escala Tailwind:** texto-xs a 9xl. Se não cair exatamente, snapar para o passo **abaixo** mais próximo, usando linha de altura do passo.
- [ ] Todo texto usa um estilo nomeado: Heading 1–6, Title 1–5, Body 1–6, Button-lg/md/sm/Xsm, Caption 1–5.
- [ ] Definir cada estilo uma vez como classe reutilizável (kebab-case: `heading-1`, `body-4`, `button-md`, `caption-2`).

### Espaçamento (B2)
- [ ] Usar apenas os tokens: 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px.
- [ ] Botão principal: 8px vertical, 12px horizontal.

### Bordas e fundos (B4)
- [ ] **Nunca borda só de um lado do card.** Borda em todo redor ou nenhuma.
- [ ] **Nunca gradiente em fundo.** Fundos são planos.
- [ ] Gradiente só permitido no texto do hero (B5): dark `#FFFFFF` → `#9B9B9B`; light `#000000` → `#666666`.

### Cores (tema Natal brasileiro)
- [ ] Definir paleta de fundos escuros (se usar dark mode) apenas com: `#000000`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, `#131209`.
- [ ] Manter contraste WCAG AA mínimo para todos os textos e botões. (Item faltante da avaliação: contraste insuficiente.)

### Hero (B5)
- [ ] Título e subtítulo com **max-width de 680px**.
- [ ] Quebras de linha em pontos significativos, nunca cortando frase de forma estranha.
- [ ] Cor do título em gradiente esquerda-para-direita (conforme tema claro/escuro).

### Ícones (B6)
- [ ] Usar apenas Phosphor, Solar ou Iconamoon. Nunca Material Icons / Material Symbols.

### Motion (B7)
- [ ] Curva base: `ease-[cubic-bezier(0.22,1,0.36,1)]` + `duration-500` para layout/posição. Hover: `duration-300` mínimo 200ms.
- [ ] Animar apenas `transform` e `opacity`. Nunca `top`, `left`, `width`, `height`.
- [ ] Respeitar `prefers-reduced-motion`.
- [ ] Scroll reveal: seções sobem 32px (Spacing-400) e desbotam de 0 para 100% em 600–800ms. Uma vez só, sem replay ao subir.
- [ ] Gatilho via `IntersectionObserver` ou Framer Motion `whileInView`. Nunca scroll listener não throttled.

### Navegação (B7)
- [ ] Barra compacta flutuante fora da borda superior, centralizada, superfície translúcida com blur de fundo.
- [ ] Toggle de menu: ícone se transforma entre estados (não troca instantâneo), animado com curva base.
- [ ] Menu mobile: painel de altura total, fundo base da superfície com opacidade alta + blur forte.
- [ ] Entrada dos links: um após outro em ordem de leitura, cada um sobe 24px (Spacing-300) enquanto desbota. Step de 60ms entre itens, cap total de 400ms.

---

## 9. Conversão, Ética e Dark Patterns (High-Converting)

- [ ] **Um único CTA principal acima da dobra.** Nenhum CTA concorrente acima da dobra.
- [ ] **Match mensagem com origem:** se vier de ads/e-mail, espelhar o título do anúncio no hero (mesma promessa e tom visual).
- [ ] **Benefício primeiro:** características são o que faz; benefícios são o que significa para o visitante.
- [ ] **Especificidade:** evitar "economize tempo e simplifique". Usar *"imprima em A4, escala 100%, sem ajustar à página"*.
- [ ] **Risk reversal:** pelo menos um de: free trial, free plan, no credit card, cancel anytime, money back guarantee. Para produto digital pré-lançamento: transparência sobre entrega do arquivo e suporte.
- [ ] **Objeções como seção, não rodapé:** FAQ mais cedo para ofertas de alta fricção. Prova ao lado da afirmação que apoia.
- [ ] **Zero dark patterns:** sem temporizadores falsos, sem termos ocultos, sem continuidade forçada, sem contagem regressiva enganosa.
- [ ] **Preços transparentes:** quando houver preço, exibi-lo claramente antes do checkout. Não inventar preço.
- [ ] **Sem prova social inventada:** depoimentos, logos e estatísticas só com fonte real ou placeholder marcado.

---

## 10. Requisitos Técnicos, SEO e AEO (A7 e B10)

- [ ] **`<title>`, meta descrição, `og:image`, tags sociais** preenchidos.
- [ ] **Favicon customizado e marcado.**
- [ ] **Alt text em toda imagem significativa.**
- [ ] **HTML semântico:** `<nav>`, `<main>`, `<article>`, `<aside>`, `<section>`.
- [ ] **Links de privacidade e termos no rodapé.**
- [ ] **404 customizado e com marca.**
- [ ] **Validação client-side de formulário:** formato de e-mail e campos obrigatórios.
- [ ] **Skip to content link** para usuários de teclado.
- [ ] **Cookie consent** onde a legislação exigir.
- [ ] **Sem links mortos.** Botão apontando para `#` está vinculado ou está visualmente desabilitado.
- [ ] **Página atual indicada na navegação.**
- [ ] **Um jeito de voltar de toda página.**
- [ ] **Check em 390px:** sem overflow horizontal, botões mantêm texto dentro, ação principal visível na primeira tela.
- [ ] **SEO/AEO:** FAQ em formato de pergunta e resposta simples. Adicionar FAQ schema se apropriado.
- [ ] **Indexação:** usar `noindex` para páginas de campanha por tempo limitado ou ad-only; indexar ofertas evergreen. A página de pré-lançamento pode ficar `noindex, nofollow, noarchive` até estar pronta para divulgação.
- [ ] **Rastreamento/analytics:** preparar eventos de cadastro no waitlist, clique no CTA, abertura de FAQ e visualização de prévia.

---

## 11. Acessibilidade e Mobile (High-Converting non-negotiables)

- [ ] **Touch targets mínimos de 44px** em todo elemento interativo.
- [ ] **Vídeo sem som por padrão** (se houver vídeo de demonstração).
- [ ] **Composições mobile e desktop distintas**, compartilhando o mesmo design system; reorganizar prova e CTAs para toque e clareza mobile.
- [ ] **Contraste WCAG AA** para texto e botões (revisar textos pequenos sobre fundos coloridos).
- [ ] **Nomes acessíveis correspondentes aos rótulos visíveis** (corrigir label-content-name mismatch).
- [ ] **Teste a 390px:** sem overflow horizontal, botões com texto dentro, ação principal visível na primeira tela.
- [ ] **Foco visível** em todo elemento interativo (requisito de acessibilidade, não opcional).
- [ ] **Estados de todos os elementos interativos:** hover, active (`scale(0.98)` ou `translateY(1px)`), focus, loading (skeleton), empty, error (inline e específico, nunca `alert()`).
- [ ] **Nenhum link morto.**

---

## 12. Checkitems de Validação (Checklist de Lançamento)

### Estratégia e copy
- [ ] Uma oferta, uma audiência, uma ação primária.
- [ ] Nenhum CTA concorrente acima da dobra.
- [ ] Números específicos em vez de verbos vagos.
- [ ] Pelo menos uma reversão de risco.
- [ ] Prova ao lado da afirmação que apoia.
- [ ] Layout escolhido deliberadamente (Classic hero + sections = A).
- [ ] Nenhum hífen em cópia, sem palavras órfãs.
- [ ] Nenhuma palavra proibida.

### Visual e identidade
- [ ] Paleta restrita (máximo 5 cores de marca), sem gradiente de fundo.
- [ ] Uma única família tipográfica, sem itálico, sem ultra bold.
- [ ] Cada tamanho de fonte na escala Tailwind.
- [ ] Cada elemento de texto usa estilo nomeado.
- [ ] Cada espaçamento vem da tabela B2.
- [ ] Raio aninhado segue fórmula (quando gap < 32px).
- [ ] Sem borda de um só lado, sem gradiente de fundo.
- [ ] Título e subtítulo do hero com max-width 680px e quebras significativas.
- [ ] Ícones de Phosphor, Solar ou Iconamoon.
- [ ] Toda transição usa curva base B7; scroll reveals usam IntersectionObserver.
- [ ] Tagline reveal presente, mínimo duas linhas, palavras ativam uma a uma.
- [ ] Nenhum preço, estatística ou depoimento inventado; fatos ausentes usam `{{placeholder}}`.
- [ ] Checado a 390px sem overflow.
- [ ] Logo com tamanho mínimo, espaço de respiração, versão PB e uso em fundos claro/escuro.

### Conteúdo e envio
- [ ] Copy real, nomes e números críveis, sem filler words proibidos.
- [ ] Estados hover, active, focus, loading, empty, error presentes.
- [ ] Sem links mortos; item atual indicado na navegação.
- [ ] 404, links legais, validação de formulário, favicon, meta tags, alt text.
- [ ] Acessibilidade: contraste AA, touch targets 44px, nomes acessíveis correspondentes.

---

## 13. Milestones Sugeridos

| Fase | Entrega | Checkitems-chave |
|---|---|---|
| **1. Pré-lançamento / Waitlist** | Hero + CTA "Avise-me quando lançar" + formulário + privacidade + FAQ básico | Estratégia, conversão ética, acessibilidade mobile |
| **2. Corpo da página** | Benefícios, como funciona, prévias, o que você recebe, tagline reveal | Copy A5, visual B1–B7, prova social real |
| **3. Conversão e legal** | CTA final, termos, privacidade, suporte, 404, favicon, meta tags | B10 ship requirements |
| **4. QA e lançamento** | Auditoria acessibilidade, teste 390px, Lighthouse, validação de formulário | Todos os checkitems da seção 12 |

---

## 14. Riscos e Mitigações

| Risco | Mitigação |
|---|---|
| Vendas não abrem no prazo | Manter waitlist ativo com aviso de privacidade e comunicar novo prazo por e-mail |
| Prévia de imagem quebrada (ex: Aventura 23 em branco) | Revisar todas as imagens de prévia antes do deploy; ter fallback com placeholders marcados |
| Conteúdo comercial (preço, licença) não pronto no lançamento | Não ativar CTA de compra até publicar preço, termos e suporte; usar waitlist até lá |
| Baixa acessibilidade ou contraste | Rodar auditoria Lighthouse + teste manual com leitor de tela antes de liberar |
| Uso de dark patterns para forçar cadastro | Manter copy ética, sem temporizadores falsos; opt-in claro e revogável |
| Site parecer genérico / vibe-coded | Seguir a seção 7 (Identidade Visual de Marca) e não adicionar componentes fora do design system |

---

## 15. Referências

- [Landing Page Design — elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills/blob/main/skills/landing-page-design/SKILL.md)
- [High-Converting Landing Pages — ccycv/high-converting-landing-pages](https://github.com/ccycv/high-converting-landing-pages)
- [Avoid AI Slop in Vibe-Coded Landing Pages — DesignCode](https://designcode.io/articles/avoid-ai-slop-vibe-coded-landing-pages)
- Avaliação da página atual: `natal.sonhosempalavras.com` (pontos positivos e itens a melhorar)
