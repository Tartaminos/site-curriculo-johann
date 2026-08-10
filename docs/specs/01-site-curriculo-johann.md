# 1. Título

Site-currículo bilíngue de Johann Simon Hoffmann

**Status:** Aprovada para implementação

## 2. Contexto

O repositório `site-curriculo-johann` foi criado a partir do `business-site-template` e ainda carrega arquitetura, componentes, conteúdo demonstrativo e presets originalmente pensados para sites de negócios locais.

Este repositório deixa de representar um cliente genérico do template e passa a representar uma instância concreta: o site-currículo profissional de Johann Simon Hoffmann.

A implementação existente já oferece uma base útil que deve ser preservada sempre que fizer sentido:

- Next.js 16.2.12;
- React 19.2.4;
- TypeScript estrito;
- App Router;
- Server Components por padrão;
- CSS Modules;
- CSS Custom Properties;
- composição tipada de páginas;
- catálogo fechado de seções;
- exportação estática;
- testes automatizados;
- validações de acessibilidade;
- compatibilidade com hospedagem estática.

Entretanto, os conceitos de `services`, `products`, `testimonials` e portfólio visual não representam corretamente conceitos de currículo como experiência profissional, competências técnicas, projetos de software e formação acadêmica.

A implementação deve evoluir o domínio de forma explícita, evitando reutilizar um conceito apenas porque seu componente visual já existe.

## 3. Objetivo

Transformar a home atual em um site-currículo single page, bilíngue, estático e profissional que funcione como:

1. currículo online;
2. apresentação profissional;
3. portfólio técnico;
4. ponto central para GitHub e contato profissional;
5. página compartilhável em processos seletivos no Brasil e no exterior.

A página deve permitir que um recruiter ou engenheiro identifique rapidamente:

1. quem é Johann;
2. qual é seu posicionamento profissional;
3. quais tecnologias domina e utiliza profissionalmente;
4. qual é sua experiência;
5. quais evidências técnicas existem do seu trabalho;
6. como acessar seu GitHub;
7. como entrar em contato.

O site deve transmitir competência técnica, experiência real, clareza, organização e maturidade profissional.

Não criar uma experiência visual extravagante, gamificada ou com aparência de template genérico de desenvolvedor.

## 4. Fonte oficial do conteúdo profissional

O conteúdo desta spec consolida dois currículos fornecidos por Johann:

- currículo direcionado a Java Backend;
- currículo direcionado a Ruby on Rails.

Os dois currículos representam o mesmo histórico profissional com ênfases editoriais diferentes.

O site NÃO deve criar duas personas, dois modos de visualização ou duas versões técnicas do perfil.

Não criar:

- `Java Mode`;
- `Ruby Mode`;
- rota `/java`;
- rota `/ruby`;
- temas diferentes por stack;
- experiências diferentes dependendo da stack selecionada.

O site deve representar Johann como Software Engineer com forte atuação backend e experiência relevante tanto em Java quanto em Ruby on Rails.

## 5. Posicionamento profissional

Posicionamento principal em Português:

`Engenheiro de Software | Backend | Java & Ruby on Rails`

Posicionamento principal em Inglês:

`Software Engineer | Backend | Java & Ruby on Rails`

Não posicionar exclusivamente como:

- Java Developer;
- Ruby Developer;
- Rails Developer;
- Frontend Developer.

Essas tecnologias representam especializações importantes dentro de um histórico mais amplo de engenharia de software.

## 6. Decisão arquitetural de composição

Não criar um novo preset global `resume` nesta implementação.

O site-currículo é uma composição específica deste repositório e deve utilizar a capacidade existente de composição explícita da página por meio de `PageSource.explicitSections` quando isso for compatível com a arquitetura atual.

Isso evita:

- adicionar um quarto preset para um único site;
- alterar os presets herdados sem necessidade;
- obrigar o template original a conhecer conceitos específicos de currículo;
- criar abstrações antes de existir necessidade de reutilização.

Novos tipos de conteúdo e seções devem ser criados quando representam conceitos semanticamente distintos.

Os dados concretos de Johann devem permanecer na camada `src/site`.

Componentes compartilhados não podem conter dados pessoais ou profissionais hardcoded.

## 7. Internacionalização

O site deve possuir conteúdo completo em:

- Português do Brasil (`pt-BR`);
- Inglês dos Estados Unidos (`en-US`).

A internacionalização deve ser baseada em páginas estáticas distintas.

Rotas obrigatórias:

- `/` → Português do Brasil;
- `/en/` → Inglês.

Não utilizar troca de idioma puramente client-side mantendo a mesma URL.

Não utilizar estado React global para idioma.

Não exigir biblioteca de i18n nesta primeira versão.

Não carregar traduções de API, CMS ou serviço externo.

Cada idioma deve possuir HTML estático completo, permitindo:

- compartilhamento direto da versão inglesa;
- indexação independente;
- metadata localizada;
- canonical correto;
- `hreflang`;
- funcionamento sem JavaScript.

O idioma padrão será Português do Brasil.

Não realizar redirecionamento automático baseado no idioma do navegador nesta fase.

## 8. Contrato de locale

Criar contrato fechado equivalente a `SiteLocale`.

Valores aceitos inicialmente:

- `pt-BR`;
- `en-US`.

Não espalhar strings arbitrárias de locale pela aplicação.

Adicionar um terceiro idioma futuramente deverá exigir alteração explícita do contrato e conteúdo completo correspondente.

## 9. Seletor de idioma

O header deve possuir um seletor visual compacto de idioma contendo:

- bandeira do Brasil para Português;
- bandeira dos Estados Unidos para Inglês.

Quando Português estiver ativo:

- Brasil representa o idioma atual;
- Estados Unidos aponta para `/en/`.

Quando Inglês estiver ativo:

- Estados Unidos representa o idioma atual;
- Brasil aponta para `/`.

Não usar dropdown para somente dois idiomas.

As duas bandeiras podem permanecer visíveis simultaneamente.

As bandeiras NÃO contam como CTA do site e não devem receber o mesmo peso visual de um botão primário.

Utilizar assets SVG locais, por exemplo:

```text
public/
  flags/
    br.svg
    us.svg
```

A bandeira não pode ser a única informação semântica.

Os controles devem possuir nomes acessíveis equivalentes a:

- `Português (Brasil)`;
- `English (United States)`.

A opção ativa deve utilizar indicação acessível equivalente a `aria-current`.

## 10. Header

O header deve acompanhar o usuário durante o scroll.

Implementar comportamento `sticky` por CSS sempre que tecnicamente suficiente.

Preferir `position: sticky` a lógica JavaScript de scroll.

Não transformar o header em Client Component apenas para acompanhar o scroll.

O header deve possuir:

- identificação curta de Johann;
- navegação interna textual;
- seletor PT/EN;
- um único botão visual de CTA.

### CTA único do header

O único botão visual do header será:

`GitHub`

Destino:

`https://github.com/Tartaminos`

O link deve abrir o perfil real de Johann.

Não adicionar ao header:

- botão de LinkedIn;
- botão de currículo;
- botão de email;
- botão de WhatsApp;
- botão `Hire me`;
- múltiplos CTAs concorrentes.

### Navegação interna

Português:

- Sobre;
- Experiência;
- Stack;
- Projetos;
- Formação;
- Contato.

Inglês:

- About;
- Experience;
- Stack;
- Projects;
- Education;
- Contact.

Os links de navegação devem ser links textuais e não botões visuais.

IDs internos podem permanecer estáveis nos dois idiomas:

- `#about`;
- `#experience`;
- `#skills`;
- `#projects`;
- `#education`;
- `#contact`.

## 11. Política de ações e botões

O site deve deliberadamente possuir poucos CTAs.

Existirão somente dois CTAs visuais principais em toda a experiência:

1. botão `GitHub` no header;
2. botão de contato via WhatsApp na seção de contato.

Não adicionar botões extras ao Hero.

Não adicionar botão de download de currículo nesta primeira implementação.

Não adicionar botões de LinkedIn, email, `Saiba mais`, `Ver projetos`, `Ver experiência`, `Hire me` ou similares apenas para preencher espaço visual.

Links editoriais dentro de um projeto podem existir quando representam um destino real, mas devem ser visualmente secundários e não competir com os dois CTAs principais.

A intenção é reduzir ruído e tornar as ações principais óbvias.

## 12. Estrutura da página

A ordem da página será idêntica nos dois idiomas:

1. Header;
2. Hero;
3. Sobre / About;
4. Experiência / Experience;
5. Stack / Technical Skills;
6. Projetos / Projects;
7. Formação / Education;
8. Contato / Contact;
9. Footer.

Essa ordem é intencional.

O usuário deve entender primeiro o posicionamento profissional, depois histórico, stack, evidências técnicas e formação.

## 13. Hero

O Hero deve ser forte editorialmente, mas simples visualmente.

Não possuir CTA em formato de botão.

### Português

Eyebrow:

`Software Engineer`

Título:

`Johann Simon Hoffmann`

Role:

`Engenheiro de Software | Backend | Java & Ruby on Rails`

Descrição base:

`Engenheiro de Software com mais de 5 anos de experiência em desenvolvimento backend e full stack, atuando em sistemas críticos, projetos internacionais e equipes dos Estados Unidos. Experiência com Java 17, gRPC, Ruby on Rails, SQL, AWS, React e testes automatizados.`

### Inglês

Eyebrow:

`Software Engineer`

Título:

`Johann Simon Hoffmann`

Role:

`Backend | Java & Ruby on Rails`

Descrição base:

`Software Engineer with 5+ years of experience in backend and full-stack development, working on critical systems, international projects, and US-based teams. Experience with Java 17, gRPC, Ruby on Rails, SQL, AWS, React, and automated testing.`

O texto poderá ser refinado editorialmente durante implementação, desde que os fatos permaneçam equivalentes aos currículos fornecidos.

Não utilizar frases genéricas como:

- apaixonado por tecnologia;
- transformando ideias em soluções;
- código que transforma o futuro;
- building amazing experiences.

Priorizar fatos verificáveis.

### Foto

A implementação pode suportar foto profissional, mas ela não é obrigatória para concluir a spec.

Se utilizada:

- asset local;
- dimensões conhecidas;
- alt adequado;
- sem filtros exagerados;
- sem efeitos decorativos que prejudiquem a leitura.

## 14. Sobre / About

Utilizar a seção `about` existente se seu contrato continuar semanticamente adequado.

A seção deve apresentar resumo profissional curto, sem repetir o Hero e sem virar autobiografia extensa.

O conteúdo deve consolidar:

- mais de 5 anos de experiência em desenvolvimento de software;
- atuação backend e full stack;
- aproximadamente 3 anos de experiência com Ruby on Rails;
- aproximadamente 2 anos trabalhando com Java 17 e gRPC;
- experiência com sistemas críticos;
- atuação em equipes de clientes dos Estados Unidos;
- comunicação profissional diária em inglês;
- experiência com cloud e testes automatizados;
- experiência anterior coordenando desenvolvedores.

## 15. Experiência profissional

Criar conceito próprio de experiência profissional.

Sugestão de contrato:

`ProfessionalExperience`

Campos mínimos:

- `id`;
- `company`;
- `role`;
- `startDate`;
- `endDate` opcional;
- `location` opcional;
- `workModel` opcional;
- `summary` opcional;
- `achievements`.

`achievements` deve ser uma coleção de strings.

Criar seção:

`experience`

Variantes iniciais permitidas:

- `timeline`;
- `stacked`.

Para este site, utilizar `timeline`, desde que permaneça legível e simples em mobile.

Cada experiência deve mostrar:

- empresa;
- cargo;
- período;
- breve contexto;
- principais responsabilidades, decisões ou resultados.

Priorizar bullets de impacto e conteúdo técnico real.

### 15.1 QAT Global

Cargo:

`Advanced Programmer Analyst`

Período:

`jul. 2022 - ago. 2026`

Contexto:

- remoto;
- alocação em equipes de clientes dos Estados Unidos;
- comunicação profissional diária em inglês.

A versão final deve selecionar aproximadamente 4 a 6 pontos de maior impacto entre:

- aproximadamente 2 anos com Java 17 e gRPC;
- desenvolvimento de fluxos backend ponta a ponta;
- integração entre frontend, feature flags, Hibernate e novo microsserviço;
- stored procedures;
- criação/proposta de view reutilizável;
- refatoração de fluxo legado relacionado a tags;
- migração de módulos de ExtJS para React;
- migração individual de 4 a 5 módulos em aproximadamente 3 meses;
- performance em estruturas com milhões de nós;
- migração ETL serverless com 3 AWS Lambdas;
- S3;
- IAM;
- CloudWatch;
- DynamoDB;
- microsserviço Ruby integrado ao DynamoDB e serviços AWS;
- cobertura unitária mínima de 90%;
- code review;
- identificação de riscos de performance e manutenibilidade.

Não exibir todos os bullets apenas porque existem no currículo.

Curar os itens de maior impacto.

### 15.2 Ética TI — Coordenador de Equipe / Desenvolvedor Full Stack

Período:

`jul. 2021 - jul. 2022`

Conteúdo relevante:

- coordenação de equipe de 3 desenvolvedores;
- apoio ao PO na priorização;
- distribuição de tarefas;
- code review;
- acompanhamento de entregas;
- mentoria de profissional aprendiz em Ruby on Rails;
- plantão em regime de sobreaviso;
- investigação de incidentes;
- Datadog;
- análise de causa raiz;
- correção de falhas em jobs e integrações;
- incidentes envolvendo comunicação com SAP.

### 15.3 Ética TI — Desenvolvedor Full Stack

Período:

`set. 2019 - jul. 2021`

Conteúdo relevante:

- sistemas de controle fabril e rastreabilidade para o agronegócio;
- maior implantação atendendo 27 fábricas;
- Ruby on Rails;
- JavaScript;
- SQL;
- REST APIs;
- Active Record;
- Sidekiq;
- jobs assíncronos;
- otimização de consultas;
- SQL puro quando necessário;
- contato direto com usuários e áreas de negócio;
- suporte a sistemas críticos em produção.

## 16. Stack e competências técnicas

Criar conceito próprio equivalente a `SkillGroup`.

Campos mínimos:

- `id`;
- `name`;
- `items`.

Criar seção:

`skills`

Variantes iniciais:

- `groups`;
- `compact`.

Para este site utilizar `groups`.

Não utilizar:

- percentuais;
- estrelas;
- barras de progresso;
- beginner/intermediate/expert sem critério objetivo.

### Backend

- Java 17;
- Ruby;
- Ruby on Rails;
- gRPC;
- REST APIs;
- microsserviços;
- Hibernate;
- Active Record;
- Sidekiq;
- Redis.

### Dados

- SQL;
- PostgreSQL;
- Oracle;
- MySQL;
- DynamoDB;
- stored procedures;
- views;
- otimização de queries.

### Cloud e ferramentas

- AWS Lambda;
- S3;
- IAM;
- CloudWatch;
- Docker;
- Git;
- Maven;
- Gradle;
- Swagger / OpenAPI.

### Frontend

- React;
- JavaScript;
- Hooks;
- Context API;
- ExtJS.

### Qualidade e engenharia

- JUnit;
- RSpec;
- Jest;
- testes unitários;
- code review;
- análise de causa raiz;
- cobertura mínima de 90%;
- feature flags;
- padrão Factory.

A lista final deve refletir experiência comprovável e não tecnologias vistas superficialmente.

## 17. Projetos em destaque

Projetos técnicos não devem ser modelados obrigatoriamente como o atual `PortfolioItem`, pois o contrato de portfólio visual exige imagem e representa outro conceito.

Criar modelo equivalente a:

`TechnicalProject`

Campos sugeridos:

- `id`;
- `name`;
- `description`;
- `technologies`;
- `repositoryUrl` opcional;
- `liveUrl` opcional;
- `highlights` opcional.

Criar seção:

`projects`

Variantes iniciais:

- `grid`;
- `featured`.

Inicialmente utilizar `grid`.

Cada projeto deve poder apresentar:

- nome;
- problema ou objetivo;
- stack;
- breve descrição;
- GitHub quando público;
- deploy quando existir;
- pontos técnicos relevantes.

Não listar automaticamente todos os repositórios do GitHub.

Não consumir GitHub API em runtime.

Selecionar manualmente aproximadamente 3 a 6 projetos relevantes.

O trabalho acadêmico:

`Comparação de Desempenho entre REST, GraphQL e gRPC em Aplicação Monolítica Java`

é candidato prioritário a projeto técnico, desde que exista conteúdo público adequado para apresentar.

Links de projeto devem ser visualmente secundários e não competir com os dois CTAs principais do site.

## 18. Formação

Criar conceito equivalente a:

`EducationEntry`

Campos mínimos:

- `id`;
- `institution`;
- `course`;
- `degree` opcional;
- `startDate` opcional;
- `endDate` opcional;
- `description` opcional.

Criar seção:

`education`

Variantes iniciais:

- `list`;
- `timeline`.

Para este site utilizar `list`.

### Português

#### MBA em Engenharia de Software

`Universidade de São Paulo — USP/ESALQ`

`Concluído em junho de 2026`

#### Bacharelado em Educação Física

`UNESP`

`2013 - 2017`

### Inglês

#### MBA in Software Engineering

`University of São Paulo — USP/ESALQ`

`Completed in June 2026`

#### Bachelor's Degree in Physical Education

`UNESP`

`2013 - 2017`

Não ocultar a graduação anterior.

A mudança de área faz parte do histórico e não precisa de justificativa no site.

## 19. Contato

A seção de contato deve ser simples e profissional.

Não exibir:

- endereço residencial;
- mapa;
- horário comercial;
- múltiplos canais em formato de botões concorrentes.

O único CTA visual da seção será WhatsApp.

### Português

Título sugerido:

`Vamos conversar`

Descrição curta voltada a oportunidades profissionais e networking técnico.

Botão:

`Contato via WhatsApp`

### Inglês

Título sugerido:

`Let's talk`

Botão:

`Contact via WhatsApp`

Destino inicial:

`https://wa.me/5519982828418`

O número deriva do telefone profissional informado no currículo.

O link deve utilizar formato compatível com `wa.me` e abrir conversa sem exigir integração com API, SDK ou backend.

Pode ser adicionada uma mensagem inicial curta na URL se isso permanecer simples e codificado corretamente.

Não adicionar botão de email ou LinkedIn nesta primeira versão.

O email pode permanecer como texto de contato se editorialmente útil, mas não como CTA visual concorrente.

## 20. Footer

Reutilizar a seção existente quando semanticamente suficiente.

Conteúdo esperado:

`Johann Simon Hoffmann`

Descrição curta opcional:

`Software Engineer`

Não exibir linguagem de negócio local, endereço ou horário.

Não duplicar os CTAs principais no footer.

## 21. Conteúdo localizado

Organizar conteúdo específico na camada `src/site`.

Estrutura sugerida:

```text
src/site/
  i18n/
    locales.ts

  content/
    pt-BR/
      profile.ts
      experience.ts
      skills.ts
      projects.ts
      education.ts
      actions.ts

    en-US/
      profile.ts
      experience.ts
      skills.ts
      projects.ts
      education.ts
      actions.ts
```

A estrutura final pode variar se houver convenção existente melhor, mas deve manter separação clara entre conteúdo localizado e componentes.

Não utilizar condicionais espalhadas como:

```ts
locale === "pt-BR" ? "Experiência" : "Experience"
```

As seções devem receber conteúdo já localizado.

## 22. Regra de tradução

A versão inglesa deve ser escrita para recrutamento internacional e não apenas traduzida literalmente palavra por palavra.

Exemplos preferidos:

- `Engenheiro de Software` → `Software Engineer`;
- `Experiência profissional` → `Professional Experience`;
- `Formação` → `Education`;
- `Competências técnicas` → `Technical Skills`;
- `Projetos em destaque` → `Featured Projects`.

Preservar terminologia técnica normalmente utilizada em inglês:

- code review;
- root cause analysis;
- feature flags;
- stored procedures;
- microservices;
- unit tests;
- serverless;
- staff augmentation.

Os dois idiomas devem representar os mesmos fatos profissionais.

Não adicionar conquistas ou experiências apenas na versão inglesa.

## 23. Remoção de conteúdo demonstrativo da produção

A página de produção não pode continuar exibindo conteúdo fictício do `Estúdio Horizonte` ou de qualquer cliente demonstrativo.

Remover da composição concreta de produção referências a:

- Estúdio Horizonte;
- Ana Horizonte;
- serviços fictícios;
- produtos fictícios;
- depoimentos fictícios;
- trabalhos fictícios;
- horários comerciais;
- endereço fictício;
- contatos fictícios.

Nenhum conteúdo fictício pode aparecer em:

- `/`;
- `/en/`;
- metadata;
- Open Graph;
- JSON-LD;
- sitemap;
- footer.

As rotas `/demo/*` herdadas não precisam ser removidas nesta spec se continuarem `noindex`, fora da navegação e isoladas da produção.

Não ampliar o escopo apenas para limpar código demonstrativo que não afeta a experiência final.

## 24. Identidade visual

O resultado deve parecer um site profissional de engenheiro de software, não um template de agência ou uma landing page comercial.

Direção visual:

- limpa;
- técnica;
- sóbria;
- forte hierarquia tipográfica;
- bastante espaço em branco;
- cards apenas quando ajudarem a leitura;
- azul como cor de destaque é aceitável;
- contraste elevado;
- poucas cores simultâneas.

Evitar clichês de portfólio de desenvolvedor:

- chuva de código;
- terminal falso;
- Matrix;
- circuitos decorativos;
- partículas;
- gradientes neon excessivos;
- ícones 3D;
- glassmorphism generalizado;
- animações constantes;
- barras percentuais de conhecimento;
- logos gigantes de tecnologias.

Não adicionar biblioteca de ícones apenas para decorar o site.

## 25. Responsividade

Garantir:

- ausência de overflow horizontal em 320 CSS px;
- navegação mobile acessível;
- header sticky funcional em mobile e desktop;
- timeline adaptável para uma coluna;
- skills legíveis em telas pequenas;
- cards de projeto empilháveis;
- seletor de idioma utilizável em mobile;
- GitHub acessível no header sem esmagar a navegação;
- áreas de toque adequadas.

Nenhum conteúdo essencial pode depender de hover.

O header sticky não pode cobrir o início das seções ao navegar por anchors.

Utilizar solução CSS apropriada, como `scroll-margin-top`, quando necessário.

## 26. Acessibilidade

Preservar os requisitos existentes do projeto.

Adicionalmente:

- exatamente um `h1` por página;
- headings em ordem lógica;
- foco visível;
- contraste adequado;
- anchors internas funcionais;
- tecnologias não podem depender somente de cor;
- timeline deve preservar ordem correta no DOM;
- ícones decorativos devem ser ignorados por leitores de tela;
- seletor de idioma deve possuir nome acessível;
- idioma atual deve possuir estado acessível;
- GitHub e WhatsApp devem possuir nomes de link claros;
- header sticky não pode bloquear navegação por teclado ou conteúdo focado.

Nenhuma nova seção estática deve exigir JavaScript cliente para apresentação.

## 27. SEO internacional

Cada idioma deve possuir metadata própria.

### Português

Title:

`Johann Simon Hoffmann | Engenheiro de Software`

`lang`:

`pt-BR`

Canonical:

URL portuguesa.

### Inglês

Title:

`Johann Simon Hoffmann | Software Engineer`

`lang`:

`en-US`

Canonical:

URL inglesa.

Adicionar relações de idioma equivalentes a:

- `hreflang="pt-BR"`;
- `hreflang="en-US"`;
- `hreflang="x-default"` apontando para Português.

Cada página deve canonicalizar para si mesma, nunca para a versão do outro idioma.

Open Graph deve utilizar conteúdo no idioma correspondente.

Não fazer keyword stuffing.

## 28. Structured Data

Revisar JSON-LD herdado de negócio local.

A home de currículo não deve declarar `LocalBusiness` ou informação equivalente de negócio local.

Quando compatível com a infraestrutura existente, utilizar representação adequada para pessoa/profissional.

Dados estruturados podem incluir apenas informações verificáveis e coerentes com o conteúdo visível, como:

- nome;
- profissão;
- URL;
- GitHub;
- formação quando apropriado.

Não incluir:

- salário;
- endereço residencial;
- informação privada;
- dados não exibidos ou não verificáveis.

## 29. Performance e static-first

Preservar `output: "export"`.

Não adicionar:

- banco;
- backend;
- CMS;
- API route;
- Server Action;
- autenticação;
- integração runtime com GitHub;
- integração runtime com LinkedIn;
- API do WhatsApp;
- analytics nesta spec;
- middleware obrigatório para idioma.

Evitar novas dependências.

As páginas `/` e `/en/` devem existir como HTML estático completo.

Não utilizar JavaScript para escolher o idioma correto após hidratação.

## 30. Novos contratos sugeridos

Adicionar em `domain/content` ou organização equivalente já estabelecida contratos equivalentes a:

- `ProfessionalExperience`;
- `SkillGroup`;
- `TechnicalProject`;
- `EducationEntry`.

Adicionar em `domain/sections` contratos equivalentes a:

- `ExperienceSection`;
- `SkillsSection`;
- `ProjectsSection`;
- `EducationSection`.

Adicionar os novos tipos à union discriminada `PageSection` e ao catálogo explícito de renderização.

Não criar contratos genéricos como:

- `GenericCard`;
- `GenericTimelineItem`;
- `ContentBlock`;
- `DynamicSection`.

Preferir conceitos claros do domínio.

## 31. Componentes novos

Estrutura sugerida:

```text
src/sections/
  experience/
    experience.tsx
    experience.module.css

  skills/
    skills.tsx
    skills.module.css

  projects/
    projects.tsx
    projects.module.css

  education/
    education.tsx
    education.module.css
```

Registrar explicitamente as novas seções no catálogo de composição existente.

Não criar registry dinâmico, sistema de plugins ou mecanismo de descoberta automática.

## 32. Server Components

As novas seções devem ser Server Components.

Não adicionar `"use client"` em:

- experience;
- skills;
- projects;
- education.

O seletor de idioma funciona como links normais.

O header sticky funciona por CSS.

GitHub e WhatsApp funcionam como links.

Portanto, esses requisitos não justificam estado cliente.

Se algum comportamento futuro exigir estado real, criar a menor fronteira cliente possível em spec separada.

## 33. Estrutura potencialmente impactada

Poderão ser alterados:

- `src/domain/content.ts`;
- `src/domain/sections.ts`;
- `src/domain/pages.ts` quando necessário ao locale/composição;
- `src/composition/section-catalog.tsx`;
- `src/composition/resolve-page.ts` somente quando novas validações exigirem;
- `src/site/config/site-settings.ts`;
- `src/site/business/business.ts` quando ainda fizer parte da composição concreta;
- `src/site/content/*`;
- `src/site/pages/*`;
- rotas necessárias para `/en/`;
- metadata e SEO concretos;
- estilos do header;
- testes relacionados;
- assets de bandeira;
- documentação diretamente afetada.

Não alterar:

- versões de Next.js;
- versões de React;
- estratégia de exportação;
- arquitetura global sem necessidade comprovada;
- coding guidelines;
- dependências sem necessidade comprovada.

## 34. Testes

Adicionar testes para os novos contratos, seções e idiomas.

### Domínio

Validar quando aplicável:

- IDs vazios;
- IDs duplicados;
- coleções obrigatórias vazias;
- campos obrigatórios;
- locale inválido.

### Componentes

Verificar:

- headings;
- listas;
- semântica;
- links reais;
- conteúdo principal;
- ausência de conteúdo fictício;
- GitHub no header;
- WhatsApp na seção de contato;
- ausência de CTAs adicionais indevidos.

### Internacionalização

Garantir:

- `/` renderiza Português;
- `/en/` renderiza Inglês;
- nenhuma versão mistura headings principais dos dois idiomas;
- bandeira brasileira aponta para `/`;
- bandeira americana aponta para `/en/`;
- idioma atual possui estado acessível;
- metadata portuguesa está correta;
- metadata inglesa está correta;
- canonical é específico por idioma;
- `hreflang` está presente.

### Composição

Garantir sequência:

1. header;
2. hero;
3. about;
4. experience;
5. skills;
6. projects;
7. education;
8. contact;
9. footer.

### E2E

Verificar:

- home abre sem erro;
- `/en/` abre sem erro;
- navegação interna funciona;
- header permanece acessível durante scroll;
- GitHub aponta para `https://github.com/Tartaminos`;
- WhatsApp aponta para o contato configurado;
- seletor de idioma funciona sem depender de estado React;
- mobile não possui overflow;
- anchor não fica escondida pelo header sticky;
- nenhuma rota de produção referencia Estúdio Horizonte;
- axe não reporta violações introduzidas.

## 35. Quality gates

Após implementação executar todos os scripts aplicáveis definidos em `package.json`, incluindo no estado atual:

```bash
npm run lint
npm run typecheck
npm test
SITE_DEPLOY_ENV=preview npm run build
npm run validate:static
npm run test:e2e
```

Não ignorar validação para concluir a implementação.

Falhas preexistentes ou de ambiente devem ser identificadas separadamente.

Não afirmar que um comando passou sem executá-lo.

## 36. Fora do escopo

Esta spec NÃO inclui:

- blog;
- CMS;
- painel administrativo;
- login;
- banco de dados;
- formulário backend;
- envio de email pela aplicação;
- chatbot;
- integração com IA;
- GitHub API;
- LinkedIn API;
- API do WhatsApp;
- busca;
- terceiro idioma;
- dark/light mode configurável;
- analytics;
- comentários;
- testimonials;
- geração automática de currículo;
- download de currículo em PDF como CTA;
- editor visual;
- animações complexas;
- página separada para cada projeto;
- página separada para cada experiência;
- criação de preset global `resume`.

Funcionalidades futuras exigem necessidade concreta e, quando relevante, nova spec.

## 37. Critérios de aceite

A spec será considerada implementada quando:

1. `/` representar exclusivamente Johann em Português;
2. `/en/` representar exclusivamente Johann em Inglês;
3. o Hero apresentar nome e posicionamento profissional;
4. existir resumo profissional;
5. existir seção própria de experiência;
6. existir seção própria de skills;
7. existir seção própria de projetos;
8. existir seção própria de formação;
9. o header acompanhar o scroll por solução simples e acessível;
10. o header possuir somente um CTA visual, GitHub;
11. GitHub apontar para `https://github.com/Tartaminos`;
12. existir somente um segundo CTA visual principal na página, WhatsApp;
13. WhatsApp apontar para `https://wa.me/5519982828418` ou URL equivalente corretamente codificada;
14. o seletor PT/EN utilizar bandeiras brasileira e americana;
15. o seletor funcionar sem JavaScript;
16. o idioma atual ser identificável por tecnologia assistiva;
17. não existirem botões extras de LinkedIn, currículo, email, `Hire me` ou equivalentes;
18. conteúdo fictício da base não aparecer em produção;
19. a página permanecer totalmente estática;
20. nenhuma dependência desnecessária tiver sido adicionada;
21. TypeScript continuar estrito;
22. as novas seções continuarem Server Components;
23. navegação funcionar em desktop e mobile;
24. não houver overflow em 320 px;
25. metadata ser localizada;
26. canonical ser independente por idioma;
27. `hreflang` estar configurado;
28. `lang` do documento corresponder ao conteúdo;
29. fatos profissionais serem equivalentes entre os dois idiomas;
30. testes aplicáveis passarem;
31. lint passar;
32. typecheck passar;
33. build passar;
34. validação estática passar;
35. E2E passar;
36. acessibilidade automatizada não apresentar regressões.

## 38. Definição de pronto

Antes de considerar a implementação concluída:

- revisar o diff completo;
- confirmar ausência de alterações não relacionadas;
- remover conteúdo demonstrativo da produção;
- revisar textos profissionais nos dois idiomas;
- confirmar GitHub;
- confirmar WhatsApp;
- confirmar funcionamento do seletor de idioma;
- confirmar que não existem CTAs extras;
- validar header sticky em desktop e mobile;
- validar navegação por anchors com o header sticky;
- validar metadata;
- validar Open Graph;
- validar JSON-LD;
- executar todos os quality gates;
- documentar qualquer validação não executada;
- documentar qualquer divergência desta spec.

## 39. Instruções para o Codex

- Ler integralmente `AGENTS.md`.
- Ler `docs/ARCHITECTURE.md` e `docs/CODING_GUIDELINES.md` antes de editar código.
- Ler esta spec integralmente.
- Inspecionar a implementação atual antes de criar novos módulos.
- Consultar a documentação instalada em `node_modules/next/dist/docs/` para APIs da versão instalada.
- Implementar somente o escopo desta spec.
- Preservar static-first e `output: "export"`.
- Preservar Server Components por padrão.
- Não adicionar biblioteca de i18n sem necessidade comprovada.
- Não adicionar dependências visuais desnecessárias.
- Não adicionar Tailwind.
- Não transformar header sticky em comportamento JavaScript quando CSS for suficiente.
- Não criar CTA adicional fora de GitHub e WhatsApp.
- Não reutilizar `services`, `testimonials` ou `portfolio` para representar conceitos semanticamente diferentes apenas para reduzir trabalho.
- Não criar abstrações genéricas preventivas.
- Manter dados concretos de Johann na camada `site`.
- Executar todas as validações aplicáveis.
- Revisar o diff completo.
- Informar claramente qualquer divergência, limitação ou validação não executada.
