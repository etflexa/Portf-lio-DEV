# 💻 Portfólio — Eduardo Teixeira

Portfólio profissional de **Eduardo Teixeira**, desenvolvedor **Full Stack & IA**. Construído com HTML, CSS e JavaScript puros, sem etapa de build, com visual dark tech e estética inspirada em animação japonesa: halftone, speed lines, painéis estilo mangá, selo hanko, tipografia japonesa e pétalas de sakura animadas.

🔗 **Acesse:** https://teixeiradev.com.br/

![Preview do portfólio](./preview.jpg)

---

## ✨ Destaques

* Hero com efeito de digitação, painel de perfil estilo mangá e animações de entrada.
* Fundo com grid em perspectiva, speed lines, halftone e pétalas de sakura em `<canvas>`.
* Seções: **Sobre**, **Experiência**, **Projetos**, **Stack**, **Formação & Certificações** e **Contato**.
* Seletor de idiomas no header com bandeiras do Brasil, EUA e Espanha — conteúdo completo em **pt-BR**, **en-US** e **es-ES**.
  A escolha fica salva no navegador e também pode ser aberta direto por URL (`?lang=en` ou `?lang=es`).
* Timeline profissional com métricas de impacto destacadas.
* Projetos com links para demos ao vivo e repositórios.
* Menu mobile acessível, link ativo por seção, reveal on scroll e botão "voltar ao topo".
* Formulário de contato via Formspree com envio por `fetch` e fallback para o formulário nativo.
* SEO com Open Graph, Twitter Card, JSON-LD (`Person`), canonical, `sitemap.xml` e `robots.txt`.
* Respeita `prefers-reduced-motion`, navegação por teclado e foco visível.
* Currículo em PDF disponível para download no site.

---

## 📁 Estrutura

```
PORTIFOLIO_DEV/
├── index.html              # página principal
├── css/style.css           # tema, animações, layout e responsividade
├── js/main.js              # menu, reveals, typing, canvas e formulário
├── js/i18n.js              # traduções pt-BR / en-US / es-ES e seletor de idioma
├── img/                    # retrato, screenshots dos projetos e favicon
├── curriculo.pdf           # currículo atualizado (download do site)
├── curriculo.html          # fonte do currículo em PDF (impressão)
├── curriculo_ia.pdf        # registro original da análise de currículo (não usado pelo site)
├── preview.jpg             # preview para este README
├── favicon.ico
├── robots.txt
├── sitemap.xml
└── google3423c3a752185b38.html
```

---

## 🚀 Rodar localmente

Não há dependências para instalar. Basta servir a pasta:

```bash
cd PORTIFOLIO_DEV
python3 -m http.server 8000
```

Depois acesse **http://localhost:8000**.

> O formulário usa um endpoint do Formspree configurado em `index.html` (`action="https://formspree.io/f/xojkpzdk"`). Se quiser trocar a destinação das mensagens, altere esse atributo.

---

## 🧰 Tecnologias

* **HTML5** semântico
* **CSS3** — variáveis, `clip-path`, gradientes, animações e `prefers-reduced-motion`
* **JavaScript** puro — `IntersectionObserver`, Canvas 2D e `fetch`
* **i18n** — dicionários em `js/i18n.js`, atributo `lang` dinâmico, persistência em `localStorage` e `?lang=`
* **Google Fonts** — Space Grotesk, JetBrains Mono e Noto Sans JP
* **Formspree** para o formulário de contato
* **SEO** — JSON-LD, Open Graph, Twitter Card, sitemap e robots

---

## 📄 Currículo

O botão **Baixar currículo** aponta para `curriculo.pdf`, gerado a partir de `curriculo.html` com os dados mais recentes do currículo (incluindo a pós-graduação concluída em 12/2026 e a experiência voluntária em cibersegurança).

O arquivo `curriculo_ia.pdf` é o registro original da avaliação ATS usada como base para a atualização; ele foi mantido na pasta apenas como referência e **não é vinculado no site**.

> Os botões de download usam o mesmo `curriculo.pdf` em português nas três versões do site. Se quiser, é possível gerar versões em inglês e espanhol do currículo depois.

---

## 🔗 Links

* **Portfólio:** https://teixeiradev.com.br/
* **Repositório:** https://github.com/etflexa/Portf-lio-DEV
* **LinkedIn:** https://www.linkedin.com/in/eduardoteixeiradev/
* **GitHub:** https://github.com/etflexa
* **YouTube:** https://www.youtube.com/@teixeiraeduardo2310

---

## ✍️ Autor

Desenvolvido por **Eduardo Teixeira Flexa**.
