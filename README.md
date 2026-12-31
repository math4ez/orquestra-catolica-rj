# Orquestra Católica do Rio de Janeiro (OCRJ) — Site Oficial

Site institucional oficial da **Orquestra Católica do Rio de Janeiro (OCRJ)**, associação sem fins lucrativos fundada em 29 de março de 2009 na Paróquia São Lourenço (Bangu, Rio de Janeiro/RJ) pelo Pe. Marcelo Batista e pelo Maestro Carlos Pimenta Junior.

O site é utilizado pela OCRJ para apresentar sua história, divulgar seus ciclos anuais de **concertos sacros, missas solenes e eventos culturais**, apresentar a escola gratuita de música **Projeto Acordes & Vida**, exibir o acervo oficial de vídeos e fotografias e facilitar **convites para apresentações, inscrições e apoio via PIX**.

**Site no ar:** https://orquestracatolicarj.vercel.app/

---

## Principais funcionalidades

- **Apresentação & Marcos de Impacto:** Hero na Sala Cecília Meireles e indicadores atualizados automaticamente (anos de atuação desde 2009, ~40 músicos, jovens acolhidos no Acordes & Vida e Prêmio Construtores da Paz na ALERJ).
- **A Orquestra:** História desde a fundação em 2009, linha do tempo, biografias do Maestro Carlos Pimenta Junior e da presidência (Joyce Figueiredo), formação dos naipes (Cordas, Madeiras, Metais, Percussão/Teclados/Coro) e vínculo com a Paróquia São Lourenço.
- **Projeto Acordes & Vida:** Apresentação da escola gratuita de música para crianças e adolescentes em Bangu com player de 5 vídeos oficiais das aulas e da luthieria.
- **Temporada & Ciclos Anuais (manutenção zero):** Principais apresentações anuais da OCRJ (*Aniversário em Abril*, *Missa Solene de São Lourenço em 10 de Agosto*, *Concerto pela Paz e Educação*, *Grande Concerto de Natal* e *Natal Paroquial*) com filtros por categoria, modal de repertório característico e integração direta com o Instagram oficial (`@orquestracatolicarj`) para datas confirmadas.
- **Acervo de Mídia em 3 abas:**
  - **Vídeos Oficiais (14):** Player com playlist de gravações da OCRJ e fallback automático em caso de falha de conexão.
  - **Instagram (9):** Destaques e Reels de grandes comemorações (2025–2026) com modal de visualização.
  - **Galeria de Fotos (15):** Filtros temáticos, enquadramento ajustado por foto e lightbox com navegação por teclado.
- **Participe & Convide a OCRJ:** Fluxos prontos de atendimento pelo WhatsApp do Maestro Carlos Pimenta para:
  - Inscrever crianças/jovens no Projeto Acordes & Vida;
  - Convidar a orquestra para missas solenes, festas de padroeiro, jubileus, escolas e concertos;
  - Audições para músicos voluntários.
- **Amigos da Orquestra (Apoio via PIX):** Gerador **100% local/offline** de **QR Code PIX** em SVG (padrão ISO/IEC 18004 + BR Code EMV/Banco Central) e botão *PIX Copia e Cola*, com valores sugeridos (`R$ 30`, `40`, `50`, `100`) e opção de **valor livre**.
- **Dúvidas Frequentes (FAQ) & Contato Direto:** Respostas rápidas sobre o projeto social, espírito ecumênico e aplicação das doações, além de canais diretos de contato sem formulários simulados.
- **Acessibilidade, Idiomas e SEO:** Suporte completo a **Português (`PT`)**, **Inglês (`EN`)** e **Espanhol (`ES`)**, controle de tamanho de fonte (`A-`/`A`/`A+`), modo **Alto Contraste**, trava de paleta (`color-scheme: only light`), Open Graph (prévia para WhatsApp/redes sociais) e dados estruturados `JSON-LD`.

---

## Estrutura do projeto

Site **100% estático** em HTML, CSS e JavaScript puro (sem dependências de build ou backend):

```text
.
├── index.html          # Estrutura semântica, SEO/Open Graph, JSON-LD e modais (<dialog>)
├── styles.css          # Sistema visual editorial, responsividade e modo Alto Contraste
├── app.js              # Interatividade, abas de mídia, gerador offline de QR Code PIX e i18n (PT/EN/ES)
├── assets/
│   └── official/       # Favicon SVG, logotipos da OCRJ e Acordes & Vida, fotos oficiais otimizadas
├── LEIA-ME.txt         # Guia rápido de uso local
└── README.md           # Documentação do projeto
```

---

## Como executar localmente

Não é necessário instalar nada:

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` diretamente no navegador (Chrome, Edge, Firefox ou Safari) — ou sirva a pasta com qualquer servidor estático local.

---

## Hospedagem e deploy

- O repositório `math4ez/orquestra-catolica-rj` está conectado à **Vercel** com deploy automático a cada push na branch `main`:
  - **Produção (Vercel):** https://orquestracatolicarj.vercel.app/
  - **Espelho (GitHub Pages):** https://math4ez.github.io/orquestra-catolica-rj/

---

## Canais oficiais da OCRJ

- **Telefone / WhatsApp / PIX (Maestro Carlos Pimenta):** `+55 (21) 99588-0289`
- **E-mail institucional:** `contato@orquestracatolicadorj.com.br`
- **E-mail do Maestro:** `maestrocarlospimenta@orquestracatolicadorj.com.br`
- **Instagram:** [@orquestracatolicarj](https://www.instagram.com/orquestracatolicarj/)
- **Facebook:** [Orquestra Católica do Rio de Janeiro](https://www.facebook.com/profile.php?id=100057789664379)
- **Sede administrativa:** Rua Silva Cardoso, 154, Sala 320 — Bangu, Rio de Janeiro/RJ
