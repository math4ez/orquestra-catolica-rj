/* ==========================================================================
   Orquestra Católica do Rio de Janeiro (OCRJ) — Complete Official Prototype
   - 14 Official Concert MP4 Videos (VideosOrq) + 5 Acordes & Vida School MP4s
   - Real 2026 Instagram High-Res Photos & Zero-Broken-Iframe Rich Modal
   - Dynamic EMV/Banco Central BR Code PIX QR Code (Key: +5521995880289)
   - Nossos Naipes, Paróquia São Lourenço, 3 WhatsApp Flows, i18n (PT/EN/ES)
   ========================================================================== */

(() => {
  "use strict";

  /* ---------------- 1. Translations (PT / EN / ES) ---------------- */
  const I18N = {
    pt: {
      "meta.title": "Orquestra Católica do Rio de Janeiro (OCRJ) — Música Sacra & Projeto Acordes & Vida",
      "aria.utilityBar": "Acessibilidade e idioma",
      "aria.mainNav": "Navegação principal",
      "aria.openMenu": "Abrir menu completo",
      "aria.closeMenu": "Fechar menu",
      "aria.calendar": "Agenda oficial no Instagram e ciclos do ano",
      "aria.playlist": "Playlist de 14 vídeos oficiais da OCRJ",
      "aria.mediaTabs": "Acervo de mídia da OCRJ",
      "aria.socialLinks": "Redes sociais oficiais",
      "aria.backToTop": "Voltar ao topo",
      "a11y.skip": "Ir para o conteúdo principal",
      "a11y.jumpSchedule": "Ir para a programação",
      "a11y.contrast": "Alto contraste",
      "a11y.backToTop": "Topo",
      "utility.season": "Criada em 2009 · Arquidiocese do Rio de Janeiro · Associação sem Fins Lucrativos",
      "brand.name": "Orquestra Católica do Rio de Janeiro",
      "nav.schedule": "Temporada",
      "nav.orchestra": "A Orquestra",
      "nav.education": "Acordes & Vida",
      "nav.media": "Vídeos",
      "nav.gallery": "Galeria",
      "nav.participate": "Participe",
      "nav.support": "Amigos da OCRJ",
      "nav.tickets": "Apoiar via PIX",
      "nav.menu": "Menu",
      "hero.eyebrow": "Desde 2009 · Servindo à Igreja no Rio de Janeiro",
      "hero.title": "Evangelizando com a boa música católica.",
      "hero.lead": "A música transforma vidas — dom de Deus. Unimos a tradição da música sacra orquestral às celebrações solenes, grandes concertos no Rio de Janeiro e à formação gratuita de crianças no Projeto Acordes & Vida.",
      "hero.ctaPrimary": "Assistir vídeos oficiais",
      "hero.ctaSecondary": "Participe ou convide a OCRJ",
      "hero.nextLabel": "Ciclos Anuais",
      "hero.nextDate": "AGENDA NO INSTAGRAM",
      "hero.nextTitle": "Concertos & Missas Solenes",
      "hero.nextMeta": "Datas confirmadas em @orquestracatolicarj · Regência: Maestro Carlos Pimenta Junior",
      "hero.nextPrice": "Entrada franca na maioria dos eventos",
      "hero.nextAction": "Ver ciclos anuais →",
      "statement.quote": "Da solenidade da liturgia aos grandes palcos do Rio, levamos a música sacra orquestral para tocar corações e abrir caminhos.",
      "statement.sub": "Unimos a tradição sinfônica ao serviço comunitário: concertos abertos ao público, celebrações paroquiais e formação musical gratuita para crianças e jovens.",
      "statement.cta": "Conheça nossa trajetória →",
      "schedule.eyebrow": "Temporada & Ciclos Anuais",
      "schedule.title": "Principais Apresentações do Ano",
      "schedule.intro": "Todos os anos, a OCRJ percorre o Rio de Janeiro com ciclos tradicionais de música sacra, celebrações litúrgicas e projetos educativos. As datas e horários confirmados são divulgados em primeira mão no nosso Instagram oficial.",
      "filter.all": "Todos os ciclos",
      "filter.sacred": "Concertos Sacros",
      "filter.mass": "Missas Solenes",
      "filter.social": "Paz & Educação",
      "filter.free": "Entrada Franca",
      "seasonHub.badge": "Agenda em tempo real",
      "seasonHub.title": "Datas confirmadas no Instagram",
      "seasonHub.desc": "Acompanhe os próximos concertos, missas solenes e endereços confirmados diretamente no perfil oficial <strong>@orquestracatolicarj</strong> ou convide a orquestra para sua comunidade.",
      "seasonHub.igBtn": "Ver próximas datas no Instagram ↗",
      "seasonHub.waBtn": "Convidar via WhatsApp ↗",
      "seasonHub.note": "A maioria das apresentações em paróquias tem entrada franca (com ação solidária opcional de 1 kg de alimento).",
      "orchestra.eyebrow": "Nossa História",
      "orchestra.title": "Nascida na Paróquia São Lourenço para servir à Igreja e à comunidade.",
      "orchestra.p1": "Fundada em 29 de março de 2009 pelo Rev.mo Padre Marcelo Batista e pelo Maestro Carlos Pimenta Junior, sob a intercessão de São Lourenço, a OCRJ nasceu em Bangu para fortalecer a música sacra católica e formar novos instrumentistas.",
      "orchestra.p2": "Após 18 meses de preparação, estreou em <strong>10 de agosto de 2010</strong>. Hoje reúne cerca de <strong>40 músicos</strong> de diversas paróquias do Rio de Janeiro — acolhendo também irmãos evangélicos em espírito ecumênico.",
      "orchestra.leadershipTitle": "Regência & Diretoria",
      "timeline.y2009": "Fundação na Paróquia São Lourenço (Bangu) pelo Pe. Marcelo Batista e Maestro Carlos Pimenta Junior.",
      "timeline.y2010": "Estreia oficial em 10 de agosto, solenidade de São Lourenço, após 18 meses de formação musical.",
      "timeline.y2025": "Apresentação histórica na Catedral Metropolitana do RJ pelos 450 anos da Arquidiocese e Concerto de Natal em Bangu.",
      "timeline.y2026": "Prêmio Construtores da Paz na ALERJ, Concerto de 17 Anos (Realengo), Concerto pela Paz (Notre Dame Ipanema) e Natal na Sala Cecília Meireles com Joanna.",
      "team.maestroRole": "Maestro Fundador & Regente Titular",
      "team.maestroExcerpt": "Formado pela Escola Villa-Lobos e UFRJ, ex-Maestro Adjunto da Banda Sinfônica da PMERJ. Idealizador da OCRJ e do Projeto Acordes & Vida.",
      "team.naipesRole": "Presidência & Gestão Institucional",
      "team.naipesExcerpt": "Presidente da associação sem fins lucrativos OCRJ, à frente das parcerias culturais, projetos sociais e articulação com paróquias e escolas no Rio de Janeiro.",
      "team.readBio": "Ler trajetória completa →",
      "team.readNaipes": "Sobre a diretoria e formação →",
      "naipes.eyebrow": "Formação Orquestral",
      "naipes.title": "Nossos Naipes (~40 Músicos)",
      "naipes.strings": "Cordas",
      "naipes.stringsDesc": "Violinos, violas, violoncelos e contrabaixo — base expressiva do repertório sacro e erudito.",
      "naipes.woodwinds": "Madeiras",
      "naipes.woodwindsDesc": "Flautas transversais, clarinetes e saxofones (alto e tenor) em diálogo melódico.",
      "naipes.brass": "Metais",
      "naipes.brassDesc": "Trompas, trompetes, trombones e tuba que dão solenidade às marchas e celebrações.",
      "naipes.percussion": "Percussão, Teclados & Coro",
      "naipes.percussionDesc": "Bateria, percussão sinfônica, piano/teclados e coralistas convidados nas grandes missas.",
      "parish.badge": "Igreja-Berço · Bangu/RJ",
      "parish.title": "Paróquia São Lourenço",
      "parish.desc": "Nossa casa espiritual em Bangu, hoje conduzida pelo Pároco <strong>Pe. Sidnei Junior</strong> — ponto de encontro dos ensaios comunitários, celebrações do padroeiro e da escola de música.",
      "parish.hq": "<strong>Sede administrativa:</strong> Rua Silva Cardoso, 154, Sala 320 — Bangu",
      "parish.ecumenical": "Espírito ecumênico: músicos católicos e irmãos evangélicos unidos pela arte sacra.",
      "edu.eyebrow": "Escola de Música · Impacto Social",
      "edu.badgeSub": "Música para crianças e jovens · Bangu/RJ",
      "edu.title": "Projeto Acordes & Vida: música como instrumento de futuro.",
      "edu.desc": "Mantido pelas doações dos Amigos da Orquestra, o Projeto Acordes & Vida acolhe crianças e adolescentes — inclusive em situação de vulnerabilidade social — oferecendo aulas gratuitas de teoria musical e prática instrumental em Bangu, formando cidadãos e novos músicos independentemente de religião.",
      "edu.prog1Title": "Iniciação & Teoria",
      "edu.prog1Desc": "Testes semestrais de musicalidade e acolhimento contínuo de crianças e adolescentes.",
      "edu.prog2Title": "Orquestra Acordes & Vida",
      "edu.prog2Desc": "Prática de conjunto com apresentações oficiais, incluindo homenagem na ALERJ em 2026.",
      "edu.videoBadge": "Vídeos Oficiais · Escola de Música",
      "edu.vidTodos": "Todos",
      "edu.vidAlunos": "Alunos",
      "edu.vidGrupo": "Grupo",
      "edu.vidInstr": "Instrumentos",
      "edu.vidLutier": "Luthieria",
      "metrics.m1": "Anos servindo à Igreja e à cultura no RJ (desde 2009)",
      "metrics.m2": "Músicos nos naipes de cordas, sopros, percussão e teclados",
      "metrics.m3": "Crianças e jovens acolhidos nos testes de 2026 do Acordes & Vida",
      "metrics.m4": "Prêmio Construtores da Paz concedido pela ALERJ",
      "media.eyebrow": "Acervo Oficial · Vídeos & Redes",
      "media.title": "Vídeos, Instagram & Galeria",
      "media.intro": "Alterne entre as 14 gravações oficiais da OCRJ, os destaques do Instagram (@orquestracatolicarj) e a galeria fotográfica oficial sem precisar rolar uma página longa.",
      "media.tabVideos": "Vídeos Oficiais (14)",
      "media.tabInstagram": "Instagram (9)",
      "media.tabGallery": "Galeria de Fotos (15)",
      "media.watchBadge": "Vídeo Oficial · Acervo OCRJ",
      "media.openVideoFile": "Abrir vídeo ↗",
      "media.videoError": "Não foi possível carregar este vídeo agora (verifique sua conexão).",
      "media.videoErrorIg": "Ver no Instagram ↗",
      "media.playlistBadge": "14 Gravações Oficiais",
      "media.openSite": "Página original ↗",
      "insta.eyebrow": "Instagram Oficial · @orquestracatolicarj",
      "insta.title": "Reels & Grandes Comemorações (2025–2026)",
      "insta.followBtn": "Seguir @orquestracatolicarj ↗",
      "insta.showAll": "Ver todas as comemorações (9)",
      "insta.showLess": "Mostrar menos",
      "insta.watchModal": "Ver detalhes",
      "insta.openExternal": "Assistir / Abrir no Instagram ↗",
      "gallery.title": "Galeria Fotográfica Oficial (15 Fotos)",
      "gallery.hint": "Acervo oficial da OCRJ e do Instagram (2025–2026) — filtre por tema ou clique para ampliar",
      "gallery.fAll": "Todas (15)",
      "gallery.fConcerts": "Grandes Concertos (5)",
      "gallery.fChristmas": "Natal & Solenidades (3)",
      "gallery.fAcordes": "Acordes & Vida / ALERJ (3)",
      "gallery.fMusicians": "Músicos & Regência (4)",
      "gallery.showAll": "Ver todas as 15 fotos",
      "gallery.showLess": "Mostrar menos fotos",
      "gallery.cap0": "Orquestra Completa — Concerto Solene",
      "gallery.cap1": "Maestro Carlos Pimenta — 17 Anos OCRJ (2026)",
      "gallery.cap2": "Sala Cecília Meireles — Concerto de Natal (2026)",
      "gallery.cap3": "Concerto de 17 Anos — Realengo (2026)",
      "gallery.cap4": "Concertos Especiais com Cantores Convidados",
      "gallery.cap5": "Família OCRJ — Músicos e Coro",
      "gallery.prev": "← Anterior",
      "gallery.next": "Próxima →",
      "participate.eyebrow": "Fale Direto Conosco",
      "participate.title": "Participe ou Convide a OCRJ",
      "participate.intro": "Escolha a opção abaixo para iniciar o atendimento direto pelo WhatsApp do Maestro Carlos Pimenta (21) 99588-0289 com a mensagem já pronta.",
      "participate.c1Badge": "Aulas Gratuitas",
      "participate.c1Title": "Inscrever criança no Acordes & Vida",
      "participate.c1Desc": "Quer incluir seu filho ou jovem na lista de interesse para o próximo teste de musicalidade em Bangu? Receba datas, horários e orientações diretamente.",
      "participate.c1Cta": "Inscrever interesse via WhatsApp ↗",
      "participate.c2Badge": "Paróquias & Escolas",
      "participate.c2Title": "Convidar a OCRJ para seu evento",
      "participate.c2Desc": "Leve a Orquestra Católica do Rio de Janeiro para missas solenes, festas de padroeiro, jubileus, concertos natalinos ou encontros pela paz e educação.",
      "participate.c2Cta": "Solicitar agenda via WhatsApp ↗",
      "participate.c3Badge": "Músicos Voluntários",
      "participate.c3Title": "Quero tocar na Orquestra",
      "participate.c3Desc": "Toca violino, viola, violoncelo, flauta, clarinete, saxofone, trompa, trompete, trombone ou percussão? Venha servir com seu dom nos ensaios da OCRJ.",
      "participate.c3Cta": "Falar sobre audições ↗",
      "support.eyebrow": "Amigos da Orquestra",
      "support.title": "Ajude a manter viva a música sacra e o Projeto Acordes & Vida.",
      "support.desc": "A Orquestra Católica do Rio de Janeiro é uma associação sem fins lucrativos mantida pela generosidade de seus apoiadores. Sua colaboração sustenta as aulas gratuitas para crianças e adolescentes, manutenção de instrumentos e concertos abertos ao público.",
      "support.tabPf": "Amigos da Orquestra (PIX)",
      "support.tabPj": "Paróquias & Patrocinadores",
      "support.chooseAmount": "Contribuição sugerida (Amigos da Orquestra):",
      "support.customBtn": "Outro valor (livre)",
      "support.customLabel": "Digite o valor desejado (opcional):",
      "support.customPlaceholder": "Ex: 25,00",
      "support.customHint": "Deixe em branco para definir o valor direto no app do seu banco.",
      "support.qrHint": "Aponte a câmera do app do seu banco:",
      "support.copyBrCode": "PIX Copia e Cola",
      "support.copyPix": "Copiar chave celular",
      "support.partnerTitle": "Parcerias Institucionais, Escolas & Paróquias",
      "support.partnerDesc": "Empresas, colégios e comunidades paroquiais podem apoiar a manutenção da escola de música Acordes & Vida ou realizar concertos comemorativos, missas solenes e encontros culturais pela paz e educação.",
      "support.entity": "Atendimento Diretoria",
      "support.whatsappMaestro": "WhatsApp (Maestro Carlos Pimenta)",
      "support.ctaPartner": "Enviar e-mail à diretoria",
      "support.ctaWhatsapp": "Falar no WhatsApp ↗",
      "footer.address": "Associação sem Fins Lucrativos · Desde 2009\nRua Silva Cardoso, 154, Sala 320 — Bangu, Rio de Janeiro/RJ",
      "footer.copy": "© {year} Orquestra Católica do Rio de Janeiro (OCRJ) · Associação sem Fins Lucrativos.",
      "footer.transparency": "Quem Somos",
      "footer.privacy": "Amigos da Orquestra",
      "footer.accessibility": "Acessibilidade",
      "contactBox.title": "Fale direto com a OCRJ",
      "contactBox.desc": "Para convites, aulas gratuitas do Projeto Acordes & Vida, audições ou apoio, fale diretamente com o Maestro Carlos Pimenta ou pelos nossos canais oficiais.",
      "contactBox.phoneLabel": "Telefone / WhatsApp / PIX (Maestro Carlos Pimenta)",
      "contactBox.emailLabel": "E-mail institucional",
      "contactBox.maestroEmailLabel": "E-mail do Maestro",
      "contactBox.whatsappBtn": "Chamar no WhatsApp ↗",
      "contactBox.instagramBtn": "Acompanhar no Instagram ↗",
      "drawer.title": "OCRJ · Navegação",
      "drawer.col1": "A Orquestra",
      "drawer.col2": "Participe & Apoio",
      "drawer.faq": "Dúvidas Frequentes",
      "drawer.contact": "Contato Direto",
      "faq.eyebrow": "Dúvidas Frequentes",
      "faq.title": "Perguntas comuns antes de falar conosco.",
      "faq.desc": "Respostas rápidas sobre o Projeto Acordes & Vida, participação de músicos e apoio via PIX.",
      "faq.q1": "As aulas do Projeto Acordes & Vida são realmente gratuitas? Como inscrever uma criança?",
      "faq.a1": "Sim, 100% gratuitas — mantidas pelas doações dos Amigos da Orquestra. Acolhemos crianças e adolescentes em Bangu por meio de testes semestrais de musicalidade. Basta clicar em \"Inscrever interesse via WhatsApp\" na seção Participe para entrar na lista da próxima turma.",
      "faq.q2": "Preciso ser católico para estudar na escola ou tocar na Orquestra?",
      "faq.a2": "Não. A OCRJ tem identidade católica e espírito ecumênico: o Projeto Acordes & Vida recebe crianças e jovens independentemente de religião, e a orquestra também acolhe irmãos evangélicos e músicos de outras comunidades unidos pelo amor à música sacra.",
      "faq.q3": "Como funciona o apoio via PIX e onde o valor é aplicado?",
      "faq.a3": "O PIX vai 100% direto para a chave oficial da OCRJ (sem taxas de intermediadores). Os recursos mantêm as aulas gratuitas, partituras, cordas, palhetas e a luthieria dos instrumentos usados pelas crianças do Projeto Acordes & Vida.",
      "drawer.escHint": "Pressione Esc ou clique fora do painel para fechar.",
      "modal.repertoire": "Repertório Característico",
      "modal.a11y": "Informações & Acolhimento",
      "modal.tickets": "Entrada",
      "modal.igDates": "Datas no Instagram ↗",
      "modal.inviteCycle": "Convidar a OCRJ (WhatsApp) ↗",
      "concert.detailsBtn": "Ver repertório",
      "concert.empty": "Nenhum ciclo encontrado para o filtro selecionado."
    },
    en: {
      "meta.title": "Catholic Orchestra of Rio de Janeiro (OCRJ) — Sacred Music & Projeto Acordes & Vida",
      "aria.utilityBar": "Accessibility and language",
      "aria.mainNav": "Main navigation",
      "aria.openMenu": "Open full menu",
      "aria.closeMenu": "Close menu",
      "aria.calendar": "Official Instagram schedule and annual cycles",
      "aria.playlist": "Playlist of 14 official OCRJ videos",
      "aria.mediaTabs": "OCRJ media archive",
      "aria.socialLinks": "Official social media",
      "aria.backToTop": "Back to top",
      "a11y.skip": "Skip to main content",
      "a11y.jumpSchedule": "Jump to schedule",
      "a11y.contrast": "High contrast",
      "a11y.backToTop": "Top",
      "utility.season": "Founded 2009 · Archdiocese of Rio de Janeiro · Non-Profit Association",
      "brand.name": "Catholic Orchestra of Rio de Janeiro",
      "nav.schedule": "Season",
      "nav.orchestra": "The Orchestra",
      "nav.education": "Acordes & Vida",
      "nav.media": "Videos",
      "nav.gallery": "Gallery",
      "nav.participate": "Join Us",
      "nav.support": "Friends of OCRJ",
      "nav.tickets": "Support via PIX",
      "nav.menu": "Menu",
      "hero.eyebrow": "Since 2009 · Serving the Church in Rio de Janeiro",
      "hero.title": "Evangelizing through sacred Catholic music.",
      "hero.lead": "Music transforms lives — a gift from God. We unite the orchestral sacred music tradition with solemn Masses, major concerts in Rio de Janeiro, and free music education for children through Projeto Acordes & Vida.",
      "hero.ctaPrimary": "Watch official videos",
      "hero.ctaSecondary": "Join or invite OCRJ",
      "hero.nextLabel": "Annual Cycles",
      "hero.nextDate": "DATES ON INSTAGRAM",
      "hero.nextTitle": "Concerts & Solemn Masses",
      "hero.nextMeta": "Confirmed dates on @orquestracatolicarj · Conductor: Maestro Carlos Pimenta Junior",
      "hero.nextPrice": "Free admission at most events",
      "hero.nextAction": "View annual cycles →",
      "statement.quote": "From solemn liturgies to Rio's landmark stages, we bring orchestral sacred music to inspire hearts and open new paths.",
      "statement.sub": "Uniting symphonic tradition with community service: open concerts, parish celebrations, and free music education for children and youth.",
      "statement.cta": "Discover our story →",
      "schedule.eyebrow": "Season & Annual Cycles",
      "schedule.title": "Signature Performances",
      "schedule.intro": "Every year, OCRJ performs across Rio de Janeiro in traditional cycles of sacred music, solemn liturgies, and educational projects. Confirmed dates and times are announced first on our official Instagram.",
      "filter.all": "All cycles",
      "filter.sacred": "Sacred Concerts",
      "filter.mass": "Solemn Masses",
      "filter.social": "Peace & Education",
      "filter.free": "Free Admission",
      "seasonHub.badge": "Live updates",
      "seasonHub.title": "Confirmed dates on Instagram",
      "seasonHub.desc": "Follow upcoming concerts, solemn Masses, and confirmed venues directly on <strong>@orquestracatolicarj</strong> or invite the orchestra to your community.",
      "seasonHub.igBtn": "See upcoming dates on Instagram ↗",
      "seasonHub.waBtn": "Invite via WhatsApp ↗",
      "seasonHub.note": "Most parish performances offer free admission (with an optional 1 kg non-perishable food donation).",
      "orchestra.eyebrow": "Our Story",
      "orchestra.title": "Born at São Lourenço Parish to serve the Church and community.",
      "orchestra.p1": "Founded on March 29, 2009 by Fr. Marcelo Batista and Maestro Carlos Pimenta Junior under the patronage of Saint Lawrence, OCRJ began in Bangu to enrich Catholic sacred music and train new instrumentalists.",
      "orchestra.p2": "Following 18 months of preparation, it debuted on <strong>August 10, 2010</strong>. Today it gathers around <strong>40 musicians</strong> across parishes in Rio — welcoming Christian musicians of other denominations in an ecumenical spirit.",
      "orchestra.leadershipTitle": "Conducting & Board",
      "timeline.y2009": "Founded at São Lourenço Parish (Bangu) by Fr. Marcelo Batista and Maestro Carlos Pimenta Junior.",
      "timeline.y2010": "Official debut on August 10, Feast of Saint Lawrence, after 18 months of training.",
      "timeline.y2025": "Historic concert at Rio's Metropolitan Cathedral for the Archdiocese's 450th anniversary and Christmas Concert in Bangu.",
      "timeline.y2026": "Builders of Peace Award at ALERJ, 17th Anniversary Concert (Realengo), Peace Concert (Notre Dame Ipanema), and Christmas Concert at Sala Cecília Meireles with Joanna.",
      "team.maestroRole": "Founding Maestro & Chief Conductor",
      "team.maestroExcerpt": "Trained at Villa-Lobos Music School and UFRJ, former Associate Conductor of the PMERJ Symphonic Band. Founder of OCRJ and Acordes & Vida.",
      "team.naipesRole": "Presidency & Institutional Management",
      "team.naipesExcerpt": "President of the non-profit OCRJ association, leading cultural partnerships, social projects, and parish/school outreach in Rio de Janeiro.",
      "team.readBio": "Read full biography →",
      "team.readNaipes": "About leadership & ensemble →",
      "naipes.eyebrow": "Orchestral Sections",
      "naipes.title": "Our Sections (~40 Musicians)",
      "naipes.strings": "Strings",
      "naipes.stringsDesc": "Violins, violas, cellos, and double bass — the expressive core of our sacred repertoire.",
      "naipes.woodwinds": "Woodwinds",
      "naipes.woodwindsDesc": "Flutes, clarinets, and saxophones (alto & tenor) in melodic dialogue.",
      "naipes.brass": "Brass",
      "naipes.brassDesc": "Horns, trumpets, trombones, and tuba bringing solemnity to liturgical celebrations.",
      "naipes.percussion": "Percussion, Keyboards & Choir",
      "naipes.percussionDesc": "Drums, symphonic percussion, keyboards, and guest choir for solemn Masses.",
      "parish.badge": "Home Parish · Bangu, Rio",
      "parish.title": "São Lourenço Parish",
      "parish.desc": "Our spiritual home in Bangu, now pastored by <strong>Fr. Sidnei Junior</strong> — meeting point for rehearsals, patron saint liturgies, and our free music school.",
      "parish.hq": "<strong>Administrative office:</strong> Rua Silva Cardoso, 154, Suite 320 — Bangu",
      "parish.ecumenical": "Ecumenical spirit: Catholic and evangelical musicians united through sacred art.",
      "edu.eyebrow": "Music School · Social Impact",
      "edu.badgeSub": "Music for children & youth · Bangu, Rio",
      "edu.title": "Projeto Acordes & Vida: music as a bridge to the future.",
      "edu.desc": "Sustained by Friends of the Orchestra donations, Projeto Acordes & Vida welcomes children and teens — including underserved youth — with free music theory and instrument lessons in Bangu, open to all faiths.",
      "edu.prog1Title": "Music Foundations",
      "edu.prog1Desc": "Semi-annual musicality assessments welcoming new cohorts of children and teens.",
      "edu.prog2Title": "Acordes & Vida Youth Ensemble",
      "edu.prog2Desc": "Ensemble training with public recitals, including representing OCRJ at ALERJ in 2026.",
      "edu.videoBadge": "Official Videos · Music School",
      "edu.vidTodos": "All",
      "edu.vidAlunos": "Students",
      "edu.vidGrupo": "Ensemble",
      "edu.vidInstr": "Instruments",
      "edu.vidLutier": "Luthier",
      "metrics.m1": "Years serving the Church and culture in Rio (since 2009)",
      "metrics.m2": "Musicians across strings, winds, brass, percussion, and keyboards",
      "metrics.m3": "Children and teens welcomed in 2026 Acordes & Vida auditions",
      "metrics.m4": "Builders of Peace Award granted by ALERJ",
      "media.eyebrow": "Official Archive · Videos & Social",
      "media.title": "Videos, Instagram & Gallery",
      "media.intro": "Switch between 14 official OCRJ recordings, Instagram highlights (@orquestracatolicarj), and the official photo gallery in one compact hub.",
      "media.tabVideos": "Official Videos (14)",
      "media.tabInstagram": "Instagram (9)",
      "media.tabGallery": "Photo Gallery (15)",
      "media.watchBadge": "Official Video · OCRJ Archive",
      "media.openVideoFile": "Open video ↗",
      "media.videoError": "Could not load this video right now (check your connection).",
      "media.videoErrorIg": "Watch on Instagram ↗",
      "media.playlistBadge": "14 Official Recordings",
      "media.openSite": "Original page ↗",
      "insta.eyebrow": "Official Instagram · @orquestracatolicarj",
      "insta.title": "Reels & Landmark Celebrations (2025–2026)",
      "insta.followBtn": "Follow @orquestracatolicarj ↗",
      "insta.showAll": "View all celebrations (9)",
      "insta.showLess": "Show fewer",
      "insta.watchModal": "View details",
      "insta.openExternal": "Watch / Open on Instagram ↗",
      "gallery.title": "Official Photo Gallery (15 Photos)",
      "gallery.hint": "Official OCRJ & Instagram archive (2025–2026) — filter by theme or click to enlarge",
      "gallery.fAll": "All (15)",
      "gallery.fConcerts": "Major Concerts (5)",
      "gallery.fChristmas": "Christmas & Solemnities (3)",
      "gallery.fAcordes": "Acordes & Vida / ALERJ (3)",
      "gallery.fMusicians": "Musicians & Conducting (4)",
      "gallery.showAll": "View all 15 photos",
      "gallery.showLess": "Show fewer photos",
      "gallery.cap0": "Full Orchestra — Solemn Concert",
      "gallery.cap1": "Maestro Carlos Pimenta — 17th Anniversary (2026)",
      "gallery.cap2": "Sala Cecília Meireles — Christmas Concert (2026)",
      "gallery.cap3": "17th Anniversary Concert — Realengo (2026)",
      "gallery.cap4": "Special Concerts with Guest Vocalists",
      "gallery.cap5": "OCRJ Family — Musicians & Choir",
      "gallery.prev": "← Previous",
      "gallery.next": "Next →",
      "participate.eyebrow": "Connect Directly",
      "participate.title": "Join or Invite OCRJ",
      "participate.intro": "Select an option below to message Maestro Carlos Pimenta on WhatsApp +55 (21) 99588-0289 with a pre-filled inquiry.",
      "participate.c1Badge": "Free Classes",
      "participate.c1Title": "Enroll a child in Acordes & Vida",
      "participate.c1Desc": "Join the interest list for the next musicality assessment in Bangu and receive dates and guidelines.",
      "participate.c1Cta": "Message via WhatsApp ↗",
      "participate.c2Badge": "Parishes & Schools",
      "participate.c2Title": "Invite OCRJ to your event",
      "participate.c2Desc": "Host the Catholic Orchestra of Rio de Janeiro for solemn Masses, patron feasts, jubilees, or school concerts.",
      "participate.c2Cta": "Request dates via WhatsApp ↗",
      "participate.c3Badge": "Volunteer Musicians",
      "participate.c3Title": "Play with the Orchestra",
      "participate.c3Desc": "Play strings, woodwinds, brass, or percussion? Serve with your musical gift in OCRJ rehearsals and concerts.",
      "participate.c3Cta": "Ask about auditions ↗",
      "support.eyebrow": "Friends of the Orchestra",
      "support.title": "Help sustain sacred music and Projeto Acordes & Vida.",
      "support.desc": "OCRJ is a non-profit association sustained by supporters. Your generosity keeps free lessons for children and public sacred concerts alive.",
      "support.tabPf": "Friends of OCRJ (PIX)",
      "support.tabPj": "Parishes & Sponsors",
      "support.chooseAmount": "Suggested monthly support (Friends of the Orchestra):",
      "support.customBtn": "Custom amount",
      "support.customLabel": "Enter desired amount in BRL (optional):",
      "support.customPlaceholder": "e.g., 25.00",
      "support.customHint": "Leave blank to choose any amount directly in your banking app.",
      "support.qrHint": "Scan with your Brazilian banking app:",
      "support.copyBrCode": "Copy PIX Code",
      "support.copyPix": "Copy Phone Key",
      "support.partnerTitle": "Institutional Partnerships, Schools & Parishes",
      "support.partnerDesc": "Companies, schools, and parishes can sponsor Projeto Acordes & Vida or host commemorative concerts, solemn Masses, and Peace & Education gatherings.",
      "support.entity": "Board Contact",
      "support.whatsappMaestro": "WhatsApp (Maestro Carlos Pimenta)",
      "support.ctaPartner": "Email the board",
      "support.ctaWhatsapp": "Message on WhatsApp ↗",
      "footer.address": "Non-Profit Association · Since 2009\nRua Silva Cardoso, 154, Suite 320 — Bangu, Rio de Janeiro/RJ",
      "footer.copy": "© {year} Catholic Orchestra of Rio de Janeiro (OCRJ) · Non-Profit Association.",
      "footer.transparency": "About Us",
      "footer.privacy": "Friends of OCRJ",
      "footer.accessibility": "Accessibility",
      "contactBox.title": "Contact OCRJ directly",
      "contactBox.desc": "For event invitations, free Projeto Acordes & Vida classes, auditions, or support, reach Maestro Carlos Pimenta directly or write to our official channels.",
      "contactBox.phoneLabel": "Phone / WhatsApp / PIX (Maestro Carlos Pimenta)",
      "contactBox.emailLabel": "Institutional email",
      "contactBox.maestroEmailLabel": "Maestro's email",
      "contactBox.whatsappBtn": "Message on WhatsApp ↗",
      "contactBox.instagramBtn": "Follow on Instagram ↗",
      "drawer.title": "OCRJ · Navigation",
      "drawer.col1": "The Orchestra",
      "drawer.col2": "Join & Support",
      "drawer.faq": "FAQ",
      "drawer.contact": "Direct Contact",
      "faq.eyebrow": "Frequently Asked Questions",
      "faq.title": "Common questions before reaching out.",
      "faq.desc": "Quick answers about Projeto Acordes & Vida, joining as a musician, and PIX donations.",
      "faq.q1": "Are Projeto Acordes & Vida classes really free? How can I enroll a child?",
      "faq.a1": "Yes, 100% free — funded by Friends of the Orchestra donations. We welcome children and teens in Bangu through semi-annual musicality assessments. Click \"Message via WhatsApp\" in the Join Us section to join the list for the next cohort.",
      "faq.q2": "Do I need to be Catholic to study at the school or play in the Orchestra?",
      "faq.a2": "No. OCRJ has a Catholic identity and an ecumenical spirit: Projeto Acordes & Vida welcomes children and youth of all faiths, and the orchestra also welcomes Christian musicians from other denominations united by sacred music.",
      "faq.q3": "How do PIX donations work and how are they used?",
      "faq.a3": "100% of every PIX donation goes directly to OCRJ's official key with zero platform fees. Funds sustain free classes, sheet music, strings, reeds, and instrument luthier care for Projeto Acordes & Vida students.",
      "drawer.escHint": "Press Esc or click outside to close.",
      "modal.repertoire": "Signature Repertoire",
      "modal.a11y": "Details & Hospitality",
      "modal.tickets": "Admission",
      "modal.igDates": "Dates on Instagram ↗",
      "modal.inviteCycle": "Invite OCRJ (WhatsApp) ↗",
      "concert.detailsBtn": "View repertoire",
      "concert.empty": "No cycles found for the selected filter."
    },
    es: {
      "meta.title": "Orquesta Católica de Río de Janeiro (OCRJ) — Música Sacra y Proyecto Acordes & Vida",
      "aria.utilityBar": "Accesibilidad e idioma",
      "aria.mainNav": "Navegación principal",
      "aria.openMenu": "Abrir menú completo",
      "aria.closeMenu": "Cerrar menú",
      "aria.calendar": "Agenda oficial en Instagram y ciclos anuales",
      "aria.playlist": "Lista de 14 videos oficiales de la OCRJ",
      "aria.mediaTabs": "Archivo multimedia de la OCRJ",
      "aria.socialLinks": "Redes sociales oficiales",
      "aria.backToTop": "Volver arriba",
      "a11y.skip": "Ir al contenido principal",
      "a11y.jumpSchedule": "Ir a la agenda",
      "a11y.contrast": "Alto contraste",
      "a11y.backToTop": "Arriba",
      "utility.season": "Creada en 2009 · Arquidiócesis de Río de Janeiro · Asociación sin Fines de Lucro",
      "brand.name": "Orquesta Católica de Río de Janeiro",
      "nav.schedule": "Temporada",
      "nav.orchestra": "La Orquesta",
      "nav.education": "Acordes & Vida",
      "nav.media": "Videos",
      "nav.gallery": "Galería",
      "nav.participate": "Participa",
      "nav.support": "Amigos OCRJ",
      "nav.tickets": "Apoyar por PIX",
      "nav.menu": "Menú",
      "hero.eyebrow": "Desde 2009 · Sirviendo a la Iglesia en Río de Janeiro",
      "hero.title": "Evangelizando con la buena música católica.",
      "hero.lead": "La música transforma vidas — don de Dios. Unimos la tradición de la música sacra orquestal con misas solemnes, grandes conciertos en Río de Janeiro y la formación gratuita de niños en el Proyecto Acordes & Vida.",
      "hero.ctaPrimary": "Ver videos oficiales",
      "hero.ctaSecondary": "Participa o invita a la OCRJ",
      "hero.nextLabel": "Ciclos Anuales",
      "hero.nextDate": "FECHAS EN INSTAGRAM",
      "hero.nextTitle": "Conciertos y Misas Solemnes",
      "hero.nextMeta": "Fechas confirmadas en @orquestracatolicarj · Dirección: Maestro Carlos Pimenta Junior",
      "hero.nextPrice": "Entrada libre en la mayoría de eventos",
      "hero.nextAction": "Ver ciclos anuales →",
      "statement.quote": "De la solemnidad litúrgica a los grandes escenarios de Río, llevamos la música sacra orquestal para inspirar y transformar vidas.",
      "statement.sub": "Unimos tradición sinfónica y servicio comunitario: conciertos abiertos al público, misas parroquiales y formación musical gratuita para niños y jóvenes.",
      "statement.cta": "Conoce nuestra trayectoria →",
      "schedule.eyebrow": "Temporada y Ciclos Anuales",
      "schedule.title": "Principales Presentaciones del Año",
      "schedule.intro": "Cada año, la OCRJ recorre Río de Janeiro con ciclos tradicionales de música sacra, celebraciones litúrgicas y proyectos educativos. Las fechas confirmadas se anuncian primero en nuestro Instagram oficial.",
      "filter.all": "Todos los ciclos",
      "filter.sacred": "Conciertos Sacros",
      "filter.mass": "Misas Solemnes",
      "filter.social": "Paz y Educación",
      "filter.free": "Entrada Libre",
      "seasonHub.badge": "Agenda en tiempo real",
      "seasonHub.title": "Fechas confirmadas en Instagram",
      "seasonHub.desc": "Sigue los próximos conciertos, misas solemnes y lugares confirmados en <strong>@orquestracatolicarj</strong> o invita a la orquesta a tu comunidad.",
      "seasonHub.igBtn": "Ver próximas fechas en Instagram ↗",
      "seasonHub.waBtn": "Invitar por WhatsApp ↗",
      "seasonHub.note": "La mayoría de las presentaciones en parroquias tienen entrada libre (con colecta solidaria opcional de 1 kg de alimento).",
      "orchestra.eyebrow": "Nuestra Historia",
      "orchestra.title": "Nacida en la Parroquia San Lorenzo para servir a la Iglesia.",
      "orchestra.p1": "Fundada el 29 de marzo de 2009 por el P. Marcelo Batista y el Maestro Carlos Pimenta Junior bajo el patrocinio de San Lorenzo, la OCRJ nació en Bangu para fortalecer la música sacra católica y formar nuevos músicos.",
      "orchestra.p2": "Tras 18 meses de preparación debutó el <strong>10 de agosto de 2010</strong>. Hoy reúne cerca de <strong>40 músicos</strong> de diversas parroquias de Río en espíritu de comunión y fraternidad ecuménica.",
      "orchestra.leadershipTitle": "Dirección y Directiva",
      "timeline.y2009": "Fundación en la Parroquia San Lorenzo (Bangu) por el P. Marcelo Batista y el Maestro Carlos Pimenta Junior.",
      "timeline.y2010": "Estreno oficial el 10 de agosto, fiesta de San Lorenzo.",
      "timeline.y2025": "Presentación histórica en la Catedral Metropolitana de Río por los 450 años de la Arquidiócesis y Concierto de Navidad en Bangu.",
      "timeline.y2026": "Premio Constructores de la Paz en la ALERJ, Concierto 17 Años (Realengo), Concierto por la Paz (Notre Dame Ipanema) y Navidad en Sala Cecília Meireles con Joanna.",
      "team.maestroRole": "Maestro Fundador y Director Titular",
      "team.maestroExcerpt": "Formado en la Escuela Villa-Lobos y UFRJ, ex Director Adjunto de la Banda Sinfónica de la PMERJ. Idealizador de la OCRJ y Acordes & Vida.",
      "team.naipesRole": "Presidencia y Gestión Institucional",
      "team.naipesExcerpt": "Presidenta de la asociación sin fines de lucro OCRJ, impulsando alianzas culturales y proyectos sociales en Río de Janeiro.",
      "team.readBio": "Leer trayectoria completa →",
      "team.readNaipes": "Sobre la directiva y formación →",
      "naipes.eyebrow": "Formación Orquestal",
      "naipes.title": "Nuestras Secciones (~40 Músicos)",
      "naipes.strings": "Cuerdas",
      "naipes.stringsDesc": "Violines, violas, violonchelos y contrabajo — base expresiva del repertorio sacro.",
      "naipes.woodwinds": "Maderas",
      "naipes.woodwindsDesc": "Flautas transversales, clarinetes y saxofones en diálogo melódico.",
      "naipes.brass": "Metales",
      "naipes.brassDesc": "Trompas, trompetas, trombones y tuba para la solemnidad de las celebraciones.",
      "naipes.percussion": "Percusión, Teclados y Coro",
      "naipes.percussionDesc": "Batería, percusión sinfónica, teclados y coro invitado en misas solemnes.",
      "parish.badge": "Parroquia Origen · Bangu/RJ",
      "parish.title": "Parroquia San Lorenzo",
      "parish.desc": "Nuestra casa espiritual en Bangu, hoy conducida por el párroco <strong>P. Sidnei Junior</strong> — punto de encuentro de los ensayos comunitarios y de la escuela de música.",
      "parish.hq": "<strong>Sede administrativa:</strong> Rua Silva Cardoso, 154, Sala 320 — Bangu",
      "parish.ecumenical": "Espíritu ecuménico: músicos católicos y evangélicos unidos por el arte sacro.",
      "edu.eyebrow": "Escuela de Música · Impacto Social",
      "edu.badgeSub": "Música para niños y jóvenes · Bangu/RJ",
      "edu.title": "Proyecto Acordes & Vida: la música como puente hacia el futuro.",
      "edu.desc": "Sostenido por los Amigos de la Orquesta, acoge a niños y adolescentes ofreciendo clases gratuitas de teoría e instrumento en Bangu.",
      "edu.prog1Title": "Iniciación y Teoría",
      "edu.prog1Desc": "Pruebas semestrales de musicalidad y acogida continua de nuevos alumnos.",
      "edu.prog2Title": "Orquesta Acordes & Vida",
      "edu.prog2Desc": "Práctica de conjunto con presentaciones oficiales, incluyendo homenaje en la ALERJ en 2026.",
      "edu.videoBadge": "Videos Oficiales · Escuela de Música",
      "edu.vidTodos": "Todos",
      "edu.vidAlunos": "Alumnos",
      "edu.vidGrupo": "Grupo",
      "edu.vidInstr": "Instrumentos",
      "edu.vidLutier": "Lutería",
      "metrics.m1": "Años sirviendo a la Iglesia y la cultura en Río (desde 2009)",
      "metrics.m2": "Músicos en cuerdas, vientos, percusión y teclados",
      "metrics.m3": "Niños y jóvenes acogidos en las pruebas 2026 de Acordes & Vida",
      "metrics.m4": "Premio Constructores de la Paz otorgado por la ALERJ",
      "media.eyebrow": "Archivo Oficial · Videos y Redes",
      "media.title": "Videos, Instagram y Galería",
      "media.intro": "Alterna entre 14 grabaciones oficiales de la OCRJ, los destacados de Instagram (@orquestracatolicarj) y la galería fotográfica oficial en un solo espacio.",
      "media.tabVideos": "Videos Oficiales (14)",
      "media.tabInstagram": "Instagram (9)",
      "media.tabGallery": "Galería de Fotos (15)",
      "media.watchBadge": "Video Oficial · Archivo OCRJ",
      "media.openVideoFile": "Abrir video ↗",
      "media.videoError": "No se pudo cargar este video ahora (verifica tu conexión).",
      "media.videoErrorIg": "Ver en Instagram ↗",
      "media.playlistBadge": "14 Grabaciones Oficiales",
      "media.openSite": "Página original ↗",
      "insta.eyebrow": "Instagram Oficial · @orquestracatolicarj",
      "insta.title": "Reels y Grandes Celebraciones (2025–2026)",
      "insta.followBtn": "Seguir @orquestracatolicarj ↗",
      "insta.showAll": "Ver todas las celebraciones (9)",
      "insta.showLess": "Mostrar menos",
      "insta.watchModal": "Ver detalles",
      "insta.openExternal": "Ver / Abrir en Instagram ↗",
      "gallery.title": "Galería Fotográfica Oficial (15 Fotos)",
      "gallery.hint": "Archivo oficial de la OCRJ e Instagram (2025–2026) — filtra por tema o haz clic para ampliar",
      "gallery.fAll": "Todas (15)",
      "gallery.fConcerts": "Grandes Conciertos (5)",
      "gallery.fChristmas": "Navidad y Solemnidades (3)",
      "gallery.fAcordes": "Acordes & Vida / ALERJ (3)",
      "gallery.fMusicians": "Músicos y Dirección (4)",
      "gallery.showAll": "Ver todas las 15 fotos",
      "gallery.showLess": "Mostrar menos fotos",
      "gallery.cap0": "Orquesta Completa — Concierto Solemne",
      "gallery.cap1": "Maestro Carlos Pimenta — 17 Años OCRJ (2026)",
      "gallery.cap2": "Sala Cecília Meireles — Concierto de Navidad (2026)",
      "gallery.cap3": "Concierto 17 Años — Realengo (2026)",
      "gallery.cap4": "Conciertos Especiales con Solistas Invitados",
      "gallery.cap5": "Familia OCRJ — Músicos y Coro",
      "gallery.prev": "← Anterior",
      "gallery.next": "Siguiente →",
      "participate.eyebrow": "Habla Directo",
      "participate.title": "Participa o Invita a la OCRJ",
      "participate.intro": "Elige una opción para escribir directamente al WhatsApp del Maestro Carlos Pimenta +55 (21) 99588-0289.",
      "participate.c1Badge": "Clases Gratuitas",
      "participate.c1Title": "Inscribir niño en Acordes & Vida",
      "participate.c1Desc": "Únete a la lista de interés para la próxima prueba de musicalidad en Bangu.",
      "participate.c1Cta": "Escribir por WhatsApp ↗",
      "participate.c2Badge": "Parroquias y Colegios",
      "participate.c2Title": "Invitar a la OCRJ a tu evento",
      "participate.c2Desc": "Lleva la orquesta a misas solemnes, fiestas patronales, jubileos o conciertos escolares.",
      "participate.c2Cta": "Consultar agenda ↗",
      "participate.c3Badge": "Músicos Voluntarios",
      "participate.c3Title": "Quiero tocar en la Orquesta",
      "participate.c3Desc": "¿Tocas cuerdas, vientos o percusión? Ven a servir con tu talento en la OCRJ.",
      "participate.c3Cta": "Consultar audiciones ↗",
      "support.eyebrow": "Amigos de la Orquesta",
      "support.title": "Ayuda a sostener la música sacra y Acordes & Vida.",
      "support.desc": "La OCRJ es una asociación sin fines de lucro sostenida por sus colaboradores. Tu aporte mantiene clases gratuitas para niños y conciertos abiertos al público.",
      "support.tabPf": "Amigos de la Orquesta (PIX)",
      "support.tabPj": "Parroquias y Patrocinadores",
      "support.chooseAmount": "Aporte sugerido (Amigos de la Orquesta):",
      "support.customBtn": "Otro valor (libre)",
      "support.customLabel": "Ingresa el valor deseado en R$ (opcional):",
      "support.customPlaceholder": "Ej: 25,00",
      "support.customHint": "Déjalo vacío para elegir el valor directamente en tu aplicación bancaria.",
      "support.qrHint": "Escanea con tu aplicación bancaria:",
      "support.copyBrCode": "PIX Copia y Pega",
      "support.copyPix": "Copiar clave celular",
      "support.partnerTitle": "Alianzas Institucionales, Colegios y Parroquias",
      "support.partnerDesc": "Empresas, colegios y parroquias pueden apoyar la escuela de música o invitar a la orquesta para conciertos conmemorativos y misas solemnes.",
      "support.entity": "Contacto Directiva",
      "support.whatsappMaestro": "WhatsApp (Maestro Carlos Pimenta)",
      "support.ctaPartner": "Escribir a la directiva",
      "support.ctaWhatsapp": "Escribir por WhatsApp ↗",
      "footer.address": "Asociación sin Fines de Lucro · Desde 2009\nRua Silva Cardoso, 154, Sala 320 — Bangu, Rio de Janeiro/RJ",
      "footer.copy": "© {year} Orquesta Católica de Río de Janeiro (OCRJ) · Asociación sin Fines de Lucro.",
      "footer.transparency": "Quiénes Somos",
      "footer.privacy": "Amigos de la Orquesta",
      "footer.accessibility": "Accesibilidad",
      "contactBox.title": "Habla directo con la OCRJ",
      "contactBox.desc": "Para invitaciones, clases gratuitas del Proyecto Acordes & Vida, audiciones o apoyo, comunícate directamente con el Maestro Carlos Pimenta o nuestros canales oficiales.",
      "contactBox.phoneLabel": "Teléfono / WhatsApp / PIX (Maestro Carlos Pimenta)",
      "contactBox.emailLabel": "Correo institucional",
      "contactBox.maestroEmailLabel": "Correo del Maestro",
      "contactBox.whatsappBtn": "Escribir por WhatsApp ↗",
      "contactBox.instagramBtn": "Seguir en Instagram ↗",
      "drawer.title": "OCRJ · Navegación",
      "drawer.col1": "La Orquesta",
      "drawer.col2": "Participa y Apoyo",
      "drawer.faq": "Preguntas Frecuentes",
      "drawer.contact": "Contacto Directo",
      "faq.eyebrow": "Preguntas Frecuentes",
      "faq.title": "Dudas comunes antes de escribirnos.",
      "faq.desc": "Respuestas rápidas sobre el Proyecto Acordes & Vida, participación de músicos y apoyo por PIX.",
      "faq.q1": "¿Las clases del Proyecto Acordes & Vida son realmente gratuitas? ¿Cómo inscribir a un niño?",
      "faq.a1": "Sí, 100% gratuitas — sostenidas por las donaciones de los Amigos de la Orquesta. Acogemos niños y adolescentes en Bangu mediante pruebas semestrales de musicalidad. Haz clic en \"Escribir por WhatsApp\" en la sección Participa para anotarte en el próximo grupo.",
      "faq.q2": "¿Debo ser católico para estudiar en la escuela o tocar en la Orquesta?",
      "faq.a2": "No. La OCRJ tiene identidad católica y espíritu ecuménico: el Proyecto Acordes & Vida recibe niños y jóvenes sin distinción de religión, y la orquesta también acoge músicos cristianos de otras comunidades unidos por la música sacra.",
      "faq.q3": "¿Cómo funcionan las donaciones por PIX y en qué se utilizan?",
      "faq.a3": "El 100% del PIX va directo a la clave oficial de la OCRJ sin comisiones. Los aportes sostienen clases gratuitas, partituras, cuerdas y el mantenimiento de los instrumentos de los niños del Proyecto Acordes & Vida.",
      "drawer.escHint": "Pulsa Esc o haz clic fuera para cerrar.",
      "modal.repertoire": "Repertorio Característico",
      "modal.a11y": "Información y Acogida",
      "modal.tickets": "Entrada",
      "modal.igDates": "Fechas en Instagram ↗",
      "modal.inviteCycle": "Invitar a la OCRJ (WhatsApp) ↗",
      "concert.detailsBtn": "Ver repertorio",
      "concert.empty": "No se encontraron ciclos para el filtro seleccionado."
    }
  };

  /* ---------------- 2. Official OCRJ Concert Videos (14 MP4s from VideosOrq) ---------------- */
  const VIDEO_TAGS = {
    Sacro: { pt: "Sacro", en: "Sacred", es: "Sacro" },
    Litúrgico: { pt: "Litúrgico", en: "Liturgical", es: "Litúrgico" },
    Louvor: { pt: "Louvor", en: "Praise", es: "Alabanza" },
    Concerto: { pt: "Concerto", en: "Concert", es: "Concierto" },
    Clássico: { pt: "Clássico", en: "Classical", es: "Clásico" },
    Erudito: { pt: "Erudito", en: "Orchestral", es: "Orquestal" },
    Solene: { pt: "Solene", en: "Solemn", es: "Solemne" },
    Especial: { pt: "Especial", en: "Special", es: "Especial" },
    Cinema: { pt: "Cinema", en: "Film Score", es: "Cine" }
  };

  const OFFICIAL_VIDEOS = [
    { title: "Ave Maria", sub: { pt: "Repertório Sacro · Orquestra Católica do Rio de Janeiro", en: "Sacred Repertoire · Catholic Orchestra of Rio de Janeiro", es: "Repertorio Sacro · Orquesta Católica de Río de Janeiro" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/AveMaria.mp4", poster: "assets/official/orq-completa.jpeg", tag: "Sacro" },
    { title: "A Barca", sub: { pt: "Clássico Litúrgico · Acervo oficial OCRJ", en: "Liturgical Classic · Official OCRJ Archive", es: "Clásico Litúrgico · Archivo oficial OCRJ" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/abarca.mp4", poster: "assets/official/insta/realengo-17anos-2.webp", tag: "Litúrgico" },
    { title: "Tudo é do Pai", sub: { pt: "Arranjo Sinfônico · Orquestra Católica do RJ", en: "Symphonic Arrangement · Catholic Orchestra of Rio", es: "Arreglo Sinfónico · Orquesta Católica de Río" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/TudoedoPaiVelho.mp4", poster: "assets/official/orq-altar.jpeg", tag: "Louvor" },
    { title: "Força e Vitória", sub: { pt: "Concerto Solene · Regência: Maestro Carlos Pimenta Junior", en: "Solemn Concert · Conducted by Maestro Carlos Pimenta Junior", es: "Concierto Solemne · Dirección: Maestro Carlos Pimenta Junior" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/forcavitoriaNovo.mp4", poster: "assets/official/orq-completa.jpeg", tag: "Concerto" },
    { title: "Hallelujah", sub: { pt: "Apresentação Orquestral & Coral · OCRJ", en: "Orchestral & Choral Performance · OCRJ", es: "Presentación Orquestal y Coral · OCRJ" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/hallelujahNovo.mp4", poster: "assets/official/orq-solistas.jpeg", tag: "Clássico" },
    { title: "Ressuscita-me", sub: { pt: "Arranjo Orquestral · Acervo oficial OCRJ", en: "Orchestral Arrangement · Official OCRJ Archive", es: "Arreglo Orquestal · Archivo oficial OCRJ" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/UmMilagre3.mp4", poster: "assets/official/orq-altar.jpeg", tag: "Sacro" },
    { title: "Trumpet Voluntary", sub: { pt: "Naipe de Metais e Cordas · Orquestra Católica do RJ", en: "Brass & Strings · Catholic Orchestra of Rio", es: "Metales y Cuerdas · Orquesta Católica de Río" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/TRUMPET%20VOLUNTARY.mp4", poster: "assets/official/insta/sala-cecilia-palco.jpg", tag: "Erudito" },
    { title: "Marcha Triunfal", sub: { pt: "Grande Formação Orquestral · OCRJ", en: "Full Orchestral Ensemble · OCRJ", es: "Gran Formación Orquestal · OCRJ" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/MARCHA%20TRIUNFAL.mp4", poster: "assets/official/orq-grupo-igreja.jpeg", tag: "Solene" },
    { title: "Sonda-me", sub: { pt: "Celebração Litúrgica · Orquestra Católica do RJ", en: "Liturgical Celebration · Catholic Orchestra of Rio", es: "Celebración Litúrgica · Orquesta Católica de Río" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/SONDA-ME.mp4", poster: "assets/official/orq-altar.jpeg", tag: "Litúrgico" },
    { title: "Como és Lindo", sub: { pt: "Canto Litúrgico em Arranjo Orquestral · OCRJ", en: "Liturgical Hymn in Orchestral Arrangement · OCRJ", es: "Canto Litúrgico en Arreglo Orquestal · OCRJ" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/ComoEsLindoVelho.mp4", poster: "assets/official/insta/realengo-17anos-1.webp", tag: "Litúrgico" },
    { title: "Happy Days", sub: { pt: "Repertório Comemorativo · Orquestra Católica do RJ", en: "Commemorative Repertoire · Catholic Orchestra of Rio", es: "Repertorio Conmemorativo · Orquesta Católica de Río" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/HappyDays.mp4", poster: "assets/official/orq-solistas.jpeg", tag: "Especial" },
    { title: "Êxodus", sub: { pt: "Tema Sinfônico · Acervo oficial OCRJ", en: "Symphonic Theme · Official OCRJ Archive", es: "Tema Sinfónico · Archivo oficial OCRJ" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/ExodusAnt.mp4", poster: "assets/official/orq-completa.jpeg", tag: "Cinema" },
    { title: "Tema de A Lista de Schindler", sub: { pt: "Solo de Cordas e Orquestra · Acervo OCRJ", en: "Solo Strings & Orchestra · OCRJ Archive", es: "Solo de Cuerdas y Orquesta · Archivo OCRJ" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/Schindler1.mp4", poster: "assets/official/insta/sala-cecilia-palco.jpg", tag: "Cinema" },
    { title: "Deus é Maior", sub: { pt: "Concerto pela Paz · Orquestra Católica do RJ", en: "Concert for Peace · Catholic Orchestra of Rio", es: "Concierto por la Paz · Orquesta Católica de Río" }, src: "https://www.orquestracatolicadorj.com.br/VideosOrq/DeusMaior1.mp4", poster: "assets/official/insta/realengo-17anos-2.webp", tag: "Louvor" }
  ];

  /* 5 Official Acordes & Vida Music School Videos (from MonsOrq) */
  const SCHOOL_VIDEOS = {
    todos: {
      src: "https://www.orquestracatolicadorj.com.br/MonsOrq/Todos.mp4",
      caption: {
        pt: "Apresentação coletiva dos alunos da Escola de Música — Projeto Acordes & Vida.",
        en: "Group showcase of the OCRJ Music School — Projeto Acordes & Vida.",
        es: "Presentación colectiva de los alumnos de la Escuela de Música — Acordes & Vida."
      }
    },
    alunos: {
      src: "https://www.orquestracatolicadorj.com.br/MonsOrq/Alunos.mp4",
      caption: {
        pt: "Aulas gratuitas de iniciação e prática instrumental para crianças e adolescentes.",
        en: "Free music theory and instrument classes for children and teens.",
        es: "Clases gratuitas de teoría y práctica instrumental para niños y jóvenes."
      }
    },
    grupo: {
      src: "https://www.orquestracatolicadorj.com.br/MonsOrq/Grupo.mp4",
      caption: {
        pt: "Prática de conjunto da Orquestra Acordes & Vida em Bangu.",
        en: "Ensemble rehearsal of the Acordes & Vida Youth Orchestra in Bangu.",
        es: "Ensayo de conjunto de la Orquesta Acordes & Vida en Bangu."
      }
    },
    instrumentos: {
      src: "https://www.orquestracatolicadorj.com.br/MonsOrq/Instrumentos.mp4",
      caption: {
        pt: "Instrumentos mantidos pelas doações dos Amigos da Orquestra para empréstimo aos alunos.",
        en: "Instruments maintained by Friends of the Orchestra donations for student use.",
        es: "Instrumentos mantenidos por los Amigos de la Orquesta para los alumnos."
      }
    },
    lutier: {
      src: "https://www.orquestracatolicadorj.com.br/MonsOrq/Lutier.mp4",
      caption: {
        pt: "Cuidado, manutenção e luthieria dos instrumentos usados pelos jovens estudantes.",
        en: "Care and luthier maintenance of the instruments used by young students.",
        es: "Cuidado y mantenimiento de lutería de los instrumentos de los estudiantes."
      }
    }
  };

  /* 9 Landmark Celebration Reels & Posts (2025–2026) with their REAL local images! */
  const INSTAGRAM_HIGHLIGHTS = [
    {
      id: "ig0",
      type: "Reel",
      date: "06 SET 2025",
      title: {
        pt: "Catedral Metropolitana do RJ — Celebra Rio (450 Anos)",
        en: "Rio Metropolitan Cathedral — Celebra Rio (450 Years)",
        es: "Catedral Metropolitana de Río — Celebra Rio (450 Años)"
      },
      desc: {
        pt: "Apresentação histórica na Catedral de São Sebastião do RJ celebrando os 450 anos da Arquidiocese / Prelazia do Rio, com transmissão da Rádio Catedral FM 106.7 e participação do Pe. Fábio Escobar.",
        en: "Historic concert at Rio's Metropolitan Cathedral celebrating 450 years of the Archdiocese of Rio de Janeiro.",
        es: "Presentación histórica en la Catedral Metropolitana celebrando los 450 años de la Arquidiócesis de Río."
      },
      thumb: "assets/official/insta/catedral-450anos.jpg",
      thumbPos: "center 42%",
      credits: "Catedral Metropolitana do RJ · Rádio Catedral FM",
      url: "https://www.instagram.com/catedralfm106.7/reel/DOQy9HMEfpt/"
    },
    {
      id: "ig1",
      type: "Reel",
      date: "04 DEZ 2026",
      title: {
        pt: "Sala Cecília Meireles — Concerto de Natal com Joanna",
        en: "Sala Cecília Meireles — Christmas Concert with Joanna",
        es: "Sala Cecília Meireles — Concierto de Navidad con Joanna"
      },
      desc: {
        pt: "OCRJ no palco da Sala Cecília Meireles a convite da cantora Joanna, produção de Karen Keldani, solo do Pe. Gleuson Gomes e regência do Maestro Carlos Pimenta.",
        en: "OCRJ on stage at Sala Cecília Meireles with singer Joanna, produced by Karen Keldani and conducted by Maestro Carlos Pimenta.",
        es: "OCRJ en la Sala Cecília Meireles junto a la cantante Joanna y dirección del Maestro Carlos Pimenta."
      },
      thumb: "assets/official/insta/sala-cecilia-palco.jpg",
      thumbPos: "center 46%",
      credits: "Sala Cecília Meireles · @orquestracatolicarj",
      url: "https://www.instagram.com/orquestracatolicarj/reel/DgiiQyWCq3n/"
    },
    {
      id: "ig2",
      type: "Post",
      date: "26 JUN 2026",
      title: {
        pt: "Prêmio Construtores da Paz na ALERJ & Acordes & Vida",
        en: "Builders of Peace Award at ALERJ & Acordes & Vida",
        es: "Premio Constructores de la Paz en la ALERJ"
      },
      desc: {
        pt: "Homenagem oficial na Assembleia Legislativa do RJ à presidente Joyce Figueiredo e a 11 jovens musicistas da Orquestra Acordes & Vida representando a OCRJ.",
        en: "Official honor at the Rio de Janeiro State Assembly to OCRJ President Joyce Figueiredo and 11 Acordes & Vida youth musicians.",
        es: "Homenaje oficial en la ALERJ a Joyce Figueiredo y 11 jóvenes de la Orquesta Acordes & Vida."
      },
      thumb: "assets/official/insta/acordes-alerj-sax.webp",
      thumbPos: "center 58%",
      credits: "Assembleia Legislativa do RJ · @orquestracatolicarj",
      url: "https://www.instagram.com/orquestracatolicarj/p/DaDJZeJkfFq/"
    },
    {
      id: "ig3",
      type: "Post & Reel",
      date: "26 ABR 2026",
      title: {
        pt: "Concerto de 17 Anos da OCRJ — Realengo",
        en: "17th Anniversary Concert — Realengo",
        es: "Concierto 17 Años de la OCRJ — Realengo"
      },
      desc: {
        pt: "Igreja lotada na Paróquia N. Sra. da Conceição (Realengo) com entrada franca, arrecadação de alimentos e participação do tenor Filipp Neves em \"O Sole Mio\".",
        en: "Packed sanctuary at N. Sra. da Conceição Parish (Realengo) with free admission and guest tenor Filipp Neves.",
        es: "Iglesia colmada en Realengo con entrada libre y el tenor Filipp Neves interpretando \"O Sole Mio\"."
      },
      thumb: "assets/official/insta/realengo-vitrais.webp",
      thumbPos: "center 52%",
      credits: "Fotos @patrick_lcmt · @orquestracatolicarj",
      url: "https://www.instagram.com/orquestracatolicarj/reel/DXnLbMnEU7W/"
    },
    {
      id: "ig4",
      type: "Reel",
      date: "25 ABR 2026",
      title: {
        pt: "OCRJ em Destaque no Bom Dia Rio (TV Globo)",
        en: "OCRJ Featured on Bom Dia Rio (TV Globo)",
        es: "OCRJ Destacada en Bom Dia Rio (TV Globo)"
      },
      desc: {
        pt: "Reportagem exibida ao vivo na TV Globo (24/04/2026) celebrando os 17 anos da Orquestra Católica do Rio de Janeiro e divulgando o concerto gratuito.",
        en: "TV Globo live news feature celebrating 17 years of the Catholic Orchestra of Rio de Janeiro.",
        es: "Reportaje en TV Globo celebrando los 17 años de la Orquesta Católica de Río de Janeiro."
      },
      thumb: "assets/official/insta/bom-dia-rio.jpg",
      thumbPos: "center top",
      credits: "TV Globo · Bom Dia Rio · @orquestracatolicarj",
      url: "https://www.instagram.com/orquestracatolicarj/reel/DXkjTdKkQVK/"
    },
    {
      id: "ig6",
      type: "Reel",
      date: "26 AGO 2026",
      title: {
        pt: "Concerto pela Paz e pela Educação (Notre Dame Ipanema)",
        en: "Concert for Peace & Education (Notre Dame Ipanema)",
        es: "Concierto por la Paz y la Educación (Notre Dame Ipanema)"
      },
      desc: {
        pt: "Noite especial no Colégio Notre Dame Ipanema (entrada franca) reunindo OCRJ, Joanna, Karen Keldani, Ministério Karysma e cantores católicos.",
        en: "Special evening at Colégio Notre Dame Ipanema uniting OCRJ, Joanna, Karen Keldani, and Catholic artists.",
        es: "Velada especial en Notre Dame Ipanema reuniendo a la OCRJ, Joanna, Karen Keldani y artistas católicos."
      },
      thumb: "assets/official/insta/notre-dame-paz.jpg",
      thumbPos: "center 22%",
      credits: "Colégio Notre Dame Ipanema · @orquestracatolicarj",
      url: "https://www.instagram.com/colegionotredameipanema/reel/DcgZxchurOH/"
    },
    {
      id: "ig7",
      type: "Post & Reel",
      date: "14 DEZ 2025",
      title: {
        pt: "Concerto de Natal 2025 — São Sebastião e Santa Cecília",
        en: "Christmas Concert 2025 — São Sebastião & Santa Cecília",
        es: "Concierto de Navidad 2025 — Bangu"
      },
      desc: {
        pt: "Grande concerto natalino em Bangu com a OCRJ, Coro Lírico, cantora Marcelle Rocha, tenor Filippe Neves e participação especial das crianças do Acordes & Vida.",
        en: "Grand Christmas concert in Bangu featuring OCRJ, Lyric Choir, Marcelle Rocha, Filippe Neves, and Acordes & Vida children.",
        es: "Gran concierto navideño en Bangu con coro lírico, solistas invitados y niños de Acordes & Vida."
      },
      thumb: "assets/official/insta/natal25-altar-coro.webp",
      thumbPos: "center 62%",
      credits: "Paróquia São Sebastião e Santa Cecília · Bangu",
      url: "https://www.instagram.com/ssebastiaoscecilia/reel/DSVdmZTjsvd/"
    },
    {
      id: "ig8",
      type: "Reel",
      date: "01 OUT 2025",
      title: {
        pt: "68 Anos da Paróquia Salesiana Santa Bárbara",
        en: "68th Anniversary — Santa Bárbara Salesian Parish",
        es: "68 Años — Parroquia Salesiana Santa Bárbara"
      },
      desc: {
        pt: "Concerto sinfônico em Ação de Graças pelos 68 anos da Matriz em Rocha Miranda, interpretando \"Terra Seca\" ao lado do Coro Lírico Acrópolis.",
        en: "Thanksgiving symphonic concert celebrating 68 years of Santa Bárbara Parish with the Acrópolis Lyric Choir.",
        es: "Concierto sinfónico por los 68 años de la Parroquia Santa Bárbara junto al Coro Lírico Acrópolis."
      },
      thumb: "assets/official/insta/santa-barbara-68anos.webp",
      thumbPos: "center 42%",
      credits: "Paróquia Salesiana Santa Bárbara · Rocha Miranda",
      url: "https://www.instagram.com/orquestracatolicarj/reel/DPRULWojcGN/"
    },
    {
      id: "ig9",
      type: "Reel",
      date: "20 JAN 2026",
      title: {
        pt: "Homenagem a São Sebastião (Padroeiro do Rio)",
        en: "Tribute to Saint Sebastian (Patron of Rio)",
        es: "Homenaje a San Sebastián (Patrono de Río)"
      },
      desc: {
        pt: "Solenidade musical dedicada ao padroeiro da Cidade Maravilhosa, reunindo a Orquestra Católica do RJ, Eric Guimarães e o Coro Lírico Acrópolis.",
        en: "Musical tribute dedicated to Rio de Janeiro's patron saint featuring OCRJ, Eric Guimarães, and Acrópolis Lyric Choir.",
        es: "Homenaje musical dedicado al patrono de Río junto a Eric Guimarães y el Coro Lírico Acrópolis."
      },
      thumb: "assets/official/orq-completa.jpeg",
      thumbPos: "center 58%",
      credits: "Dia de São Sebastião · @orquestracatolicarj",
      url: "https://www.instagram.com/orquestracatolicarj/reel/DTu4E5CkSQU/"
    }
  ];

  /* ---------------- 3. Evergreen Annual Cycles Data (Zero-Maintenance) ---------------- */
  const NOW = new Date();

  const MONTHS_SHORT = {
    pt: ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"],
    en: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
    es: ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"]
  };

  const ANNUAL_CYCLES = [
    {
      id: "c1",
      periodMain: { pt: "ABR", en: "APR", es: "ABR" },
      periodSub: { pt: "ANUAL", en: "ANNUAL", es: "ANUAL" },
      periodTag: { pt: "Aniversário", en: "Anniversary", es: "Aniversario" },
      series: "sacro",
      isFree: true,
      title: {
        pt: "Concerto de Aniversário da OCRJ",
        en: "OCRJ Annual Anniversary Concert",
        es: "Concierto Anual de Aniversario de la OCRJ"
      },
      conductor: "Maestro Carlos Pimenta Junior",
      soloist: {
        pt: "Solistas convidados, Coro & Orquestra Completa",
        en: "Guest Soloists, Choir & Full Orchestra",
        es: "Solistas Invitados, Coro y Orquesta Completa"
      },
      venue: {
        pt: "Grandes paróquias do Rio de Janeiro (ex.: Realengo e Bangu)",
        en: "Major parishes in Rio de Janeiro (e.g., Realengo & Bangu)",
        es: "Grandes parroquias de Río de Janeiro (ej.: Realengo y Bangu)"
      },
      price: { pt: "Entrada franca (+ 1 kg alimento)", en: "Free (+ 1 kg food)", es: "Entrada libre (+ 1 kg alimento)" },
      repertoire: [
        "Jeremiah Clarke — Trumpet Voluntary",
        "Franz Schubert / Charles Gounod — Ave Maria",
        "Clássicos sacros e árias com solistas convidados",
        "G. F. Händel — Hallelujah (O Messias)"
      ],
      a11y: {
        pt: ["Ciclo Anual · Abril", "Entrada Franca", "Ação Solidária (1 kg alimento)", "Para toda a família"],
        en: ["Annual Cycle · April", "Free Admission", "Food Drive (1 kg)", "Family-friendly"],
        es: ["Ciclo Anual · Abril", "Entrada Libre", "Colecta Solidaria (1 kg)", "Para toda la familia"]
      }
    },
    {
      id: "c2",
      periodMain: { pt: "AGO", en: "AUG", es: "AGO" },
      periodSub: { pt: "DIA 10", en: "AUG 10", es: "DÍA 10" },
      periodTag: { pt: "Solenidade", en: "Feast Day", es: "Solemnidad" },
      series: "missa",
      isFree: true,
      title: {
        pt: "Santa Missa Solene de São Lourenço (Padroeiro da OCRJ)",
        en: "Solemn Mass of Saint Lawrence (OCRJ Patron Saint)",
        es: "Santa Misa Solemne de San Lorenzo (Patrono de la OCRJ)"
      },
      conductor: "Maestro Carlos Pimenta Junior",
      soloist: {
        pt: "Celebração na Igreja-Berço · Pe. Sidnei Junior & Músicos da OCRJ",
        en: "Celebration at Home Parish · Fr. Sidnei Junior & OCRJ Musicians",
        es: "Celebración en la Parroquia Origen · P. Sidnei Junior y OCRJ"
      },
      venue: {
        pt: "Paróquia São Lourenço · Bangu, Rio de Janeiro",
        en: "São Lourenço Parish · Bangu, Rio de Janeiro",
        es: "Parroquia San Lorenzo · Bangu, Río de Janeiro"
      },
      price: { pt: "Entrada Franca", en: "Free Admission", es: "Entrada Libre" },
      repertoire: [
        "A Barca (Arranjo Orquestral OCRJ)",
        "Como és Lindo — Canto de Comunhão",
        "Força e Vitória — Ação de Graças",
        "Marcha Triunfal (Encerramento)"
      ],
      a11y: {
        pt: ["Todo dia 10 de Agosto", "Celebração Litúrgica", "Igreja-Berço da OCRJ"],
        en: ["Every August 10", "Solemn Liturgy", "OCRJ Home Parish"],
        es: ["Cada 10 de Agosto", "Celebración Litúrgica", "Parroquia Origen de la OCRJ"]
      }
    },
    {
      id: "c3",
      periodMain: { pt: "AGO", en: "AUG", es: "AGO" },
      periodSub: { pt: "ANUAL", en: "ANNUAL", es: "ANUAL" },
      periodTag: { pt: "Paz & Educação", en: "Peace & Edu", es: "Paz y Educ." },
      series: "social",
      isFree: true,
      title: {
        pt: "Concerto pela Paz e pela Educação",
        en: "Concert for Peace and Education",
        es: "Concierto por la Paz y la Educación"
      },
      conductor: "Maestro Carlos Pimenta Junior",
      soloist: {
        pt: "OCRJ, Projeto Acordes & Vida e Artistas Católicos Convidados",
        en: "OCRJ, Projeto Acordes & Vida & Guest Catholic Artists",
        es: "OCRJ, Proyecto Acordes & Vida y Artistas Católicos Invitados"
      },
      venue: {
        pt: "Colégios, teatros e espaços culturais parceiros no RJ",
        en: "Partner schools, theaters & cultural venues across Rio",
        es: "Colegios, teatros y espacios culturales socios en Río"
      },
      price: { pt: "Entrada Franca", en: "Free Admission", es: "Entrada Libre" },
      repertoire: [
        "Ressuscita-me (Arranjo Sinfônico)",
        "Sonda-me — Participação Projeto Acordes & Vida",
        "Deus é Maior — Homenagem à Educação",
        "Hallelujah (Arranjo Orquestral e Vocal)"
      ],
      a11y: {
        pt: ["Ciclo Anual · Agosto", "Entrada Franca", "Projeto Acordes & Vida"],
        en: ["Annual Cycle · August", "Free Admission", "Projeto Acordes & Vida"],
        es: ["Ciclo Anual · Agosto", "Entrada Libre", "Proyecto Acordes & Vida"]
      }
    },
    {
      id: "c4",
      periodMain: { pt: "DEZ", en: "DEC", es: "DIC" },
      periodSub: { pt: "NATAL", en: "CHRISTMAS", es: "NAVIDAD" },
      periodTag: { pt: "Grandes Salas", en: "Concert Halls", es: "Grandes Salas" },
      series: "sacro",
      isFree: false,
      title: {
        pt: "Grande Concerto de Natal (Salas de Concerto)",
        en: "Grand Christmas Concert (Landmark Halls)",
        es: "Gran Concierto de Navidad (Salas Históricas)"
      },
      conductor: "Maestro Carlos Pimenta Junior",
      soloist: {
        pt: "Cantores convidados, Coro & Orquestra Católica do Rio de Janeiro",
        en: "Guest Vocalists, Choir & Catholic Orchestra of Rio de Janeiro",
        es: "Cantantes invitados, Coro y Orquesta Católica de Río"
      },
      venue: {
        pt: "Palcos históricos do Rio de Janeiro (como a Sala Cecília Meireles)",
        en: "Historic stages in Rio de Janeiro (such as Sala Cecília Meireles)",
        es: "Escenarios históricos de Río (como la Sala Cecília Meireles)"
      },
      price: { pt: "Conforme bilheteria do local", en: "Venue box office", es: "Según taquilla del lugar" },
      repertoire: [
        "Suíte de Natal — Clássicos Natalinos Orquestrais",
        "Ave Maria & Adeste Fideles",
        "Noite Feliz (Arranjo Especial OCRJ)",
        "Grande Final Natalino com Solistas Convidados"
      ],
      a11y: {
        pt: ["Ciclo Anual · Dezembro", "Palcos Históricos", "Datas anunciadas no Instagram"],
        en: ["Annual Cycle · December", "Historic Venues", "Dates announced on Instagram"],
        es: ["Ciclo Anual · Diciembre", "Escenarios Históricos", "Fechas anunciadas en Instagram"]
      }
    },
    {
      id: "c5",
      periodMain: { pt: "DEZ", en: "DEC", es: "DIC" },
      periodSub: { pt: "NATAL", en: "CHRISTMAS", es: "NAVIDAD" },
      periodTag: { pt: "Paróquias", en: "Parishes", es: "Parroquias" },
      series: "missa",
      isFree: true,
      title: {
        pt: "Concertos de Natal Paroquiais: \"Jesus é o Melhor Presente!\"",
        en: "Parish Christmas Concerts: \"Jesus is the Greatest Gift!\"",
        es: "Conciertos de Navidad Parroquiales: \"¡Jesús es el Mejor Regalo!\""
      },
      conductor: "Maestro Carlos Pimenta Junior",
      soloist: {
        pt: "OCRJ, Coro Lírico & Jovens do Projeto Acordes & Vida",
        en: "OCRJ, Lyric Choir & Projeto Acordes & Vida Youth Ensemble",
        es: "OCRJ, Coro Lírico y Jóvenes del Proyecto Acordes & Vida"
      },
      venue: {
        pt: "Paróquias de Bangu e Região Metropolitana do Rio de Janeiro",
        en: "Parishes in Bangu and Greater Rio de Janeiro",
        es: "Parroquias de Bangu y Región Metropolitana de Río"
      },
      price: { pt: "Entrada Franca", en: "Free Admission", es: "Entrada Libre" },
      repertoire: [
        "Abertura Natalina — Orquestra Acordes & Vida",
        "Tudo é do Pai & A Barca",
        "Noite Feliz & Canto dos Sinos",
        "Bênção de Natal com a Comunidade"
      ],
      a11y: {
        pt: ["Ciclo Anual · Dezembro", "Entrada Franca", "Famílias e Crianças"],
        en: ["Annual Cycle · December", "Free Admission", "Families & Children"],
        es: ["Ciclo Anual · Diciembre", "Entrada Libre", "Familias y Niños"]
      }
    }
  ];

  const BIOS = {
    carlos: {
      name: "Maestro Carlos Pimenta Junior",
      role: {
        pt: "Maestro Fundador & Regente Titular da OCRJ",
        en: "Founding Maestro & Chief Conductor of OCRJ",
        es: "Maestro Fundador y Director Titular de la OCRJ"
      },
      paragraphs: {
        pt: [
          "Músico católico da Paróquia São Lourenço (Bangu), Carlos Pimenta Junior iniciou na música ainda criança e, aos 11 anos, integrou a banda da Escola Municipal Rubens Berta. Estudou com bolsa na Escola de Música Villa-Lobos e na Escola Nacional de Música da UFRJ, além de graduar-se em Matemática e cursar Regência na UFRJ.",
          "Ingressou na Polícia Militar do Estado do Rio de Janeiro (PMERJ) em 1985, destacando-se em 1º lugar nos concursos para Sargento Músico (1989) e Oficial Músico (2001). Atuou como Maestro Adjunto da Banda Sinfônica da PMERJ, Subcomandante da Companhia Independente de Músicos e regente de bandas militares.",
          "Em março de 2009, ao lado do Padre Marcelo Batista, fundou a Orquestra Católica São Lourenço — hoje Orquestra Católica do Rio de Janeiro (OCRJ) — além de idealizar projetos sociais de inclusão musical como a Orquestra Bela Oeste e a escola de música Projeto Acordes & Vida."
        ],
        en: [
          "A Catholic musician from São Lourenço Parish (Bangu), Carlos Pimenta Junior studied at the Villa-Lobos Music School and the National School of Music at UFRJ, also earning a degree in Mathematics and studying Conducting at UFRJ.",
          "He joined the Rio de Janeiro State Military Police (PMERJ) in 1985, ranking 1st in both Sergeant Musician (1989) and Officer Musician (2001) exams, and served as Associate Conductor of the PMERJ Symphonic Band.",
          "In March 2009, alongside Fr. Marcelo Batista, he co-founded the Catholic Orchestra of Rio de Janeiro (OCRJ) and leads the free youth music school Projeto Acordes & Vida."
        ],
        es: [
          "Músico católico de la Parroquia San Lorenzo (Bangu), estudió en la Escuela de Música Villa-Lobos y en la UFRJ, graduándose también en Matemáticas y estudiando Dirección en la UFRJ.",
          "Ingresó en la PMERJ en 1985, obteniendo el 1.er puesto para Sargento Músico (1989) y Oficial Músico (2001), actuando como Director Adjunto de la Banda Sinfónica de la PMERJ.",
          "En marzo de 2009 fundó junto al P. Marcelo Batista la Orquesta Católica de Río de Janeiro (OCRJ) e impulsa la escuela gratuita Proyecto Acordes & Vida."
        ]
      }
    },
    naipes: {
      name: "Diretoria & Formação Orquestral",
      role: {
        pt: "Presidência: Joyce Figueiredo · ~40 Músicos",
        en: "President: Joyce Figueiredo · ~40 Musicians",
        es: "Presidenta: Joyce Figueiredo · ~40 Músicos"
      },
      paragraphs: {
        pt: [
          "A Orquestra Católica do Rio de Janeiro é uma associação sem fins lucrativos presidida por Joyce Figueiredo, mantendo seu vínculo histórico com a igreja-berço Paróquia São Lourenço (Bangu), hoje conduzida pelo pároco Pe. Sidnei Junior.",
          "Em junho de 2026, Joyce Figueiredo e onze jovens da Orquestra Acordes & Vida receberam na Assembleia Legislativa do Estado do Rio de Janeiro (ALERJ) o Prêmio Construtores da Paz pelo impacto cultural e social da instituição.",
          "A formação reúne aproximadamente 40 instrumentistas voluntários e convidados vindos de diversas paróquias do Rio de Janeiro — além de irmãos evangélicos acolhidos em espírito ecumênico — nos naipes de Cordas, Madeiras, Metais, Percussão e Teclados."
        ],
        en: [
          "OCRJ is a non-profit association chaired by Joyce Figueiredo, maintaining its historic bond with São Lourenço Parish in Bangu (pastor Fr. Sidnei Junior).",
          "In June 2026, Joyce Figueiredo and eleven teens from Orquestra Acordes & Vida received the Builders of Peace Award at the Rio de Janeiro State Assembly (ALERJ).",
          "The ensemble gathers around 40 musicians across parishes in Rio de Janeiro — along with evangelical Christian musicians in an ecumenical spirit — spanning Strings, Woodwinds, Brass, Percussion, and Keyboards."
        ],
        es: [
          "La OCRJ es una asociación sin fines de lucro presidida por Joyce Figueiredo, con vínculo histórico con la Parroquia San Lorenzo en Bangu (P. Sidnei Junior).",
          "En junio de 2026 recibió en la ALERJ el Premio Constructores de la Paz junto a once jóvenes de la Orquesta Acordes & Vida.",
          "Reúne cerca de 40 músicos de diversas parroquias de Río de Janeiro en Cuerdas, Maderas, Metales, Percusión y Teclados."
        ]
      }
    }
  };

  const GALLERY_ITEMS = [
    { src: "assets/official/insta/realengo-vitrais.webp", cat: "concertos", pos: "center 50%", cap: { pt: "Concerto de 17 Anos — Paróquia N. Sra. da Conceição (Realengo, 2026)", en: "17th Anniversary Concert — Realengo (2026)", es: "Concierto 17 Años — Realengo (2026)" } },
    { src: "assets/official/insta/sala-cecilia-palco.jpg", cat: "concertos", pos: "center 52%", cap: { pt: "Sala Cecília Meireles — Concerto de Natal com Joanna (Dez/2026)", en: "Sala Cecília Meireles — Christmas Concert with Joanna (Dec 2026)", es: "Sala Cecília Meireles — Concierto de Navidad con Joanna (2026)" } },
    { src: "assets/official/insta/natal25-altar-coro.webp", cat: "natal", pos: "center 55%", cap: { pt: "Concerto de Natal 2025 — OCRJ e Coro Lírico diante do Altar (Bangu)", en: "Christmas Concert 2025 — OCRJ & Lyric Choir at the Altar", es: "Concierto de Navidad 2025 — OCRJ y Coro Lírico en el Altar" } },
    { src: "assets/official/insta/acordes-alerj-sax.webp", cat: "acordes", pos: "center 58%", cap: { pt: "Orquestra Jovem Acordes & Vida na ALERJ — Prêmio Construtores da Paz (2026)", en: "Acordes & Vida Youth Musicians at ALERJ — Builders of Peace Award (2026)", es: "Jóvenes de Acordes & Vida en la ALERJ — Premio Constructores de la Paz (2026)" } },
    { src: "assets/official/insta/natal25-violinos.webp", cat: "musicos", pos: "center 24%", cap: { pt: "Naipe de Cordas em Concerto — Violinos da OCRJ (Dez/2025)", en: "String Section in Concert — OCRJ Violins (Dec 2025)", es: "Sección de Cuerdas — Violines de la OCRJ (2025)" } },
    { src: "assets/official/orq-completa.jpeg", cat: "concertos", pos: "center 48%", cap: { pt: "Orquestra Completa em Concerto Solene sob Regência do Maestro Carlos Pimenta", en: "Full Orchestra in Solemn Concert conducted by Maestro Carlos Pimenta", es: "Orquesta Completa en Concierto Solemne" } },
    { src: "assets/official/insta/natal25-flauta.webp", cat: "natal", pos: "center 45%", cap: { pt: "Solista Marcelle Rocha, Coro Lírico e OCRJ — Concerto de Natal 2025", en: "Guest Soloist Marcelle Rocha, Choir & OCRJ — Christmas 2025", es: "Solista Marcelle Rocha, Coro y OCRJ — Navidad 2025" } },
    { src: "assets/official/insta/natal25-coro-cordas.webp", cat: "musicos", pos: "center 24%", cap: { pt: "Naipe de Saxofones da OCRJ — Concerto de Natal (Bangu, 2025)", en: "OCRJ Saxophone Section — Christmas Concert (2025)", es: "Sección de Saxofones de la OCRJ — Navidad 2025" } },
    { src: "assets/official/insta/realengo-17anos-1.webp", cat: "musicos", pos: "center 14%", cap: { pt: "Maestro Carlos Pimenta Junior Regendo — 17 Anos da OCRJ (Abr/2026)", en: "Maestro Carlos Pimenta Junior Conducting — 17th Anniversary (2026)", es: "Maestro Carlos Pimenta Junior Dirigiendo — 17 Años (2026)" } },
    { src: "assets/official/insta/alerj-premio-1.webp", cat: "acordes", pos: "center 0%", cap: { pt: "Presidente Joyce Figueiredo Recebendo o Prêmio Construtores da Paz (ALERJ, 2026)", en: "President Joyce Figueiredo Receiving Builders of Peace Award (ALERJ, 2026)", es: "Presidenta Joyce Figueiredo Recibiendo el Premio en la ALERJ (2026)" } },
    { src: "assets/official/insta/realengo-naipes.webp", cat: "concertos", pos: "center 42%", cap: { pt: "Naipes de Metais, Cordas e Igreja Lotada — 17 Anos em Realengo (2026)", en: "Brass, Strings & Full Sanctuary — 17th Anniversary Realengo (2026)", es: "Metales, Cuerdas e Iglesia Llena — 17 Años Realengo (2026)" } },
    { src: "assets/official/insta/acordes-alerj-meninas.webp", cat: "acordes", pos: "center 32%", cap: { pt: "Jovem Musicista do Projeto Acordes & Vida com Saxofone na ALERJ (2026)", en: "Young Acordes & Vida Saxophonist at ALERJ Ceremony (2026)", es: "Joven Saxofonista de Acordes & Vida en la ALERJ (2026)" } },
    { src: "assets/official/insta/natal25-maestro.webp", cat: "natal", pos: "center 38%", cap: { pt: "Maestro Carlos Pimenta Cumprimentando a Solista Marcelle Rocha (Natal 2025)", en: "Maestro Carlos Pimenta Greeting Soloist Marcelle Rocha (2025)", es: "Maestro Carlos Pimenta Saludando a la Solista Marcelle Rocha (2025)" } },
    { src: "assets/official/orq-solistas.jpeg", cat: "concertos", pos: "center 22%", cap: { pt: "Concertos Especiais com Cantores Convidados (Joanna, Karen Keldani e Solistas)", en: "Special Concerts with Guest Vocalists (Joanna, Karen Keldani & Soloists)", es: "Conciertos Especiales con Cantores Invitados" } },
    { src: "assets/official/insta/natal25-aplausos.webp", cat: "musicos", pos: "center 22%", cap: { pt: "Agradecimento Emocionado do Maestro Carlos Pimenta ao Público (Natal 2025)", en: "Maestro Carlos Pimenta Thanking the Audience (Christmas 2025)", es: "Agradecimiento del Maestro Carlos Pimenta al Público (Navidad 2025)" } }
  ];

  /* ---------------- 4. State ---------------- */
  const state = {
    lang: "pt",
    series: "all",
    galleryFilter: "all",
    mediaTab: "videos",
    instaExpanded: false,
    galleryExpanded: false,
    currentVideoIdx: 0,
    currentSchoolVideo: "todos",
    lightboxIdx: 0,
    donationMode: "preset",
    donationAmount: 40,
    activeConcertId: null
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.pt[key] || key;

  /* ---------------- 5. Banco Central EMV PIX BR Code + Offline ISO QR Generator ---------------- */
  function tlv(id, val) {
    return `${id}${String(val.length).padStart(2, "0")}${val}`;
  }

  function crc16ccitt(str) {
    let crc = 0xffff;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
        crc &= 0xffff;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }

  function buildPixBrCode(amount) {
    const merchantAccount = tlv("00", "br.gov.bcb.pix") + tlv("01", "+5521995880289");
    const hasAmount = Number.isFinite(amount) && amount > 0;
    const amountField = hasAmount ? tlv("54", Number(amount).toFixed(2)) : "";
    const additionalData = tlv("05", "AMIGOSOCRJ");
    const payload =
      tlv("00", "01") +
      tlv("26", merchantAccount) +
      tlv("52", "0000") +
      tlv("53", "986") +
      amountField +
      tlv("58", "BR") +
      tlv("59", "ORQUESTRA CATOLICA RJ") +
      tlv("60", "RIO DE JANEIRO") +
      tlv("62", additionalData) +
      "6304";
    return payload + crc16ccitt(payload);
  }

  // Zero-dependency ISO/IEC 18004 QR Code encoder (ECC Level M, Versions 1..15)
  const QR_M_SPECS = [
    null,
    [26, 10, 1, 16, 0, 0], [44, 16, 1, 28, 0, 0], [70, 26, 1, 44, 0, 0],
    [100, 18, 2, 32, 0, 0], [134, 24, 2, 43, 0, 0], [172, 16, 4, 27, 0, 0],
    [196, 18, 4, 31, 0, 0], [242, 22, 2, 38, 2, 39], [292, 22, 3, 36, 2, 37],
    [346, 26, 4, 43, 1, 44], [404, 30, 1, 50, 4, 51], [466, 22, 6, 36, 2, 37],
    [532, 22, 8, 37, 1, 38], [581, 24, 4, 40, 5, 41], [655, 24, 5, 41, 5, 42]
  ];

  const QR_ALIGNMENT_POS = [
    null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38],
    [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58],
    [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70]
  ];

  function qrGfMul(x, y) {
    let z = 0;
    for (let i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11d);
      z ^= ((y >>> i) & 1) * x;
    }
    return z;
  }

  function qrRsDivisor(degree) {
    const res = new Uint8Array(degree);
    res[degree - 1] = 1;
    let root = 1;
    for (let i = 0; i < degree; i++) {
      for (let j = 0; j < degree; j++) {
        res[j] = qrGfMul(res[j], root);
        if (j + 1 < degree) res[j] ^= res[j + 1];
      }
      root = qrGfMul(root, 0x02);
    }
    return res;
  }

  function qrRsRemainder(data, divisor) {
    const res = new Uint8Array(divisor.length);
    for (let k = 0; k < data.length; k++) {
      const factor = data[k] ^ res[0];
      res.copyWithin(0, 1);
      res[res.length - 1] = 0;
      for (let i = 0; i < divisor.length; i++) {
        res[i] ^= qrGfMul(divisor[i], factor);
      }
    }
    return res;
  }

  function generateQrSvg(text) {
    const bytes = new TextEncoder().encode(text);
    let version = 0;
    let spec = null;
    for (let v = 1; v < QR_M_SPECS.length; v++) {
      const s = QR_M_SPECS[v];
      const dataCap = s[2] * s[3] + s[4] * s[5];
      const totalBits = 4 + (v <= 9 ? 8 : 16) + bytes.length * 8;
      if (totalBits <= dataCap * 8) {
        version = v;
        spec = s;
        break;
      }
    }
    if (!version) return "";

    const [, ecLen, g1Blocks, g1Data, g2Blocks, g2Data] = spec;
    const dataCap = g1Blocks * g1Data + g2Blocks * g2Data;
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    pushBits(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let val = 0;
      for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
      dataBytes.push(val);
    }
    for (let pad = 0; dataBytes.length < dataCap; pad++) {
      dataBytes.push(pad % 2 === 0 ? 0xec : 0x11);
    }

    const divisor = qrRsDivisor(ecLen);
    const blocks = [];
    let offset = 0;
    for (let i = 0; i < g1Blocks + g2Blocks; i++) {
      const len = i < g1Blocks ? g1Data : g2Data;
      const d = dataBytes.slice(offset, offset + len);
      offset += len;
      blocks.push({ d, ec: Array.from(qrRsRemainder(d, divisor)) });
    }

    const codewords = [];
    const maxDataLen = Math.max(g1Data, g2Data);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < blocks.length; b++) {
        if (i < blocks[b].d.length) codewords.push(blocks[b].d[i]);
      }
    }
    for (let i = 0; i < ecLen; i++) {
      for (let b = 0; b < blocks.length; b++) codewords.push(blocks[b].ec[i]);
    }

    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
    const setFunc = (r, c, dark) => {
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    for (let i = 0; i < size; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    const drawFinder = (r0, c0) => {
      for (let dy = -1; dy <= 7; dy++) {
        for (let dx = -1; dx <= 7; dx++) {
          const r = r0 + dy;
          const c = c0 + dx;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const dist = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
          setFunc(r, c, dist !== 2 && dist !== 4);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    const align = QR_ALIGNMENT_POS[version];
    for (let i = 0; i < align.length; i++) {
      for (let j = 0; j < align.length; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === align.length - 1) || (i === align.length - 1 && j === 0)) continue;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            setFunc(align[i] + dy, align[j] + dx, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
          }
        }
      }
    }

    for (let i = 0; i <= 5; i++) setFunc(i, 8, false);
    setFunc(7, 8, false);
    setFunc(8, 8, false);
    setFunc(8, 7, false);
    for (let i = 0; i <= 5; i++) setFunc(8, i, false);
    for (let i = 0; i < 8; i++) setFunc(8, size - 1 - i, false);
    for (let i = 8; i < 15; i++) setFunc(size - 15 + i, 8, false);
    setFunc(size - 8, 8, true);

    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const vBits = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >>> i) & 1) !== 0;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    let bitIdx = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        for (let j = 0; j < 2; j++) {
          const x = right - j;
          const upward = ((right + 1) & 2) === 0;
          const y = upward ? size - 1 - vert : vert;
          if (!isFunc[y][x] && bitIdx < codewords.length * 8) {
            modules[y][x] = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
        }
      }
    }

    const writeFormat = (mat, mask) => {
      const data = mask; // ECC M = 00
      let rem = data;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const fBits = ((data << 10) | rem) ^ 0x5412;
      for (let i = 0; i <= 5; i++) mat[i][8] = (fBits >>> i) & 1;
      mat[7][8] = (fBits >>> 6) & 1;
      mat[8][8] = (fBits >>> 7) & 1;
      mat[8][7] = (fBits >>> 8) & 1;
      for (let i = 9; i < 15; i++) mat[8][14 - i] = (fBits >>> i) & 1;
      for (let i = 0; i < 8; i++) mat[8][size - 1 - i] = (fBits >>> i) & 1;
      for (let i = 8; i < 15; i++) mat[size - 15 + i][8] = (fBits >>> i) & 1;
      mat[size - 8][8] = 1;
    };

    const scoreMatrix = (mat) => {
      let score = 0;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (mat[r][c] === mat[r][c - 1]) {
            run++;
            if (run === 5) score += 3;
            else if (run > 5) score += 1;
          } else run = 1;
        }
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (mat[r][c] === mat[r - 1][c]) {
            run++;
            if (run === 5) score += 3;
            else if (run > 5) score += 1;
          } else run = 1;
        }
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = mat[r][c];
          if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) score += 3;
        }
      }
      let dark = 0;
      for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) dark += mat[r][c];
      score += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return score;
    };

    let bestMat = null;
    let bestScore = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      const mat = modules.map((row) => new Uint8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (isFunc[r][c]) continue;
          let inv = false;
          switch (mask) {
            case 0: inv = (r + c) % 2 === 0; break;
            case 1: inv = r % 2 === 0; break;
            case 2: inv = c % 3 === 0; break;
            case 3: inv = (r + c) % 3 === 0; break;
            case 4: inv = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; break;
            case 5: inv = ((r * c) % 2) + ((r * c) % 3) === 0; break;
            case 6: inv = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; break;
            case 7: inv = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; break;
          }
          if (inv) mat[r][c] ^= 1;
        }
      }
      writeFormat(mat, mask);
      const sc = scoreMatrix(mat);
      if (sc < bestScore) {
        bestScore = sc;
        bestMat = mat;
      }
    }

    const quiet = 4;
    const total = size + quiet * 2;
    const parts = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (bestMat[r][c]) parts.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" aria-hidden="true"><rect width="100%" height="100%" fill="#ffffff"/><path d="${parts.join("")}" fill="#000000"/></svg>`;
  }

  /* ---------------- 6. Toast Helper ---------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3400);
  }

  /* ---------------- 7. Accessibility Controls ---------------- */
  const htmlEl = document.documentElement;
  const contrastBtn = document.getElementById("contrast-toggle");
  const fontBtns = document.querySelectorAll("[data-font-action]");
  const langBtns = document.querySelectorAll("[data-lang]");

  function applyContrast(high) {
    htmlEl.setAttribute("data-contrast", high ? "high" : "default");
    contrastBtn.setAttribute("aria-pressed", String(high));
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (colorSchemeMeta) colorSchemeMeta.setAttribute("content", high ? "dark" : "only light");
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) themeColorMeta.setAttribute("content", high ? "#000000" : "#faf8f3");
    try { localStorage.setItem("ocrj_contrast", high ? "high" : "default"); } catch (_) {}
  }

  contrastBtn.addEventListener("click", () => {
    const isHigh = htmlEl.getAttribute("data-contrast") === "high";
    applyContrast(!isHigh);
  });

  fontBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const scale = btn.dataset.fontAction;
      htmlEl.setAttribute("data-font-scale", scale);
      fontBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      try { localStorage.setItem("ocrj_font_scale", scale); } catch (_) {}
    });
  });

  try {
    if (localStorage.getItem("ocrj_contrast") === "high") applyContrast(true);
    const savedScale = localStorage.getItem("ocrj_font_scale");
    if (savedScale && ["sm", "md", "lg"].includes(savedScale)) {
      htmlEl.setAttribute("data-font-scale", savedScale);
      fontBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.fontAction === savedScale));
    }
  } catch (_) {}

  /* ---------------- 8. i18n Engine ---------------- */
  function applyLanguage(lang) {
    state.lang = lang;
    htmlEl.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = t("meta.title");
    langBtns.forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    const richHtmlKeys = new Set(["footer.address", "orchestra.p2", "parish.desc", "parish.hq", "seasonHub.desc"]);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (key === "footer.address") {
        el.innerHTML = val.replace(/\n/g, "<br />");
      } else if (key === "footer.copy") {
        el.textContent = val.replace("{year}", String(NOW.getFullYear()));
      } else if (richHtmlKeys.has(key)) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });

    updateDonationNote();
    updateSchoolVideoCaption();
    selectOfficialVideo(state.currentVideoIdx, false);
    renderConcerts();
    renderInstagramGrid();
    renderGallery();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* ---------------- 9. Annual Cycles List & Category Filters ---------------- */
  const concertsList = document.getElementById("concerts-list");

  const scheduleFilterPills = document.querySelectorAll("[data-series]");
  scheduleFilterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      state.series = pill.dataset.series;
      scheduleFilterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-pressed", String(active));
      });
      renderConcerts();
    });
  });

  function seriesLabel(series) {
    const map = { sacro: "filter.sacred", missa: "filter.mass", social: "filter.social" };
    return t(map[series] || "filter.sacred");
  }

  function renderConcerts() {
    const filtered = ANNUAL_CYCLES.filter((c) => {
      if (state.series === "all") return true;
      if (state.series === "gratuito") return c.isFree;
      return c.series === state.series;
    });

    if (filtered.length === 0) {
      concertsList.innerHTML = `<div class="empty-state">${t("concert.empty")}</div>`;
      return;
    }

    concertsList.innerHTML = filtered.map((c) => `
      <article class="concert-card">
        <div class="concert-card__datebox">
          <span class="concert-card__day">${c.periodMain[state.lang] || c.periodMain.pt}</span>
          <span class="concert-card__month">${c.periodSub[state.lang] || c.periodSub.pt}</span>
          <span class="concert-card__time">${c.periodTag[state.lang] || c.periodTag.pt}</span>
        </div>
        <div class="concert-card__body">
          <div class="concert-card__tags">
            <span class="badge">${seriesLabel(c.series)}</span>
            ${c.isFree ? `<span class="badge badge--free">${t("filter.free")}</span>` : ""}
          </div>
          <h3 class="concert-card__title">${c.title[state.lang]}</h3>
          <p class="concert-card__meta">${c.conductor} · ${c.soloist[state.lang] || c.soloist.pt}</p>
          <p class="concert-card__venue">${c.venue[state.lang] || c.venue.pt}</p>
        </div>
        <div class="concert-card__cta">
          <span class="concert-card__price">${c.price[state.lang]}</span>
          <button type="button" class="btn btn--outline btn--sm" data-open-concert="${c.id}">
            ${t("concert.detailsBtn")}
          </button>
        </div>
      </article>
    `).join("");

    concertsList.querySelectorAll("[data-open-concert]").forEach((btn) => {
      btn.addEventListener("click", () => openConcertModal(btn.dataset.openConcert));
    });
  }

  /* ---------------- 10. Official Concert Video Playlist (14 MP4s) ---------------- */
  const concertVideoPlayer = document.getElementById("concert-video-player");
  const concertVideoTitle = document.getElementById("concert-video-title");
  const concertVideoSub = document.getElementById("concert-video-sub");
  const concertVideoCounter = document.getElementById("concert-video-counter");
  const concertVideoDirect = document.getElementById("concert-video-direct");
  const concertVideoFallback = document.getElementById("concert-video-fallback");
  const concertVideoFallbackLink = document.getElementById("concert-video-fallback-link");
  const videoPlaylistEl = document.getElementById("video-playlist");

  function bindVideoFallback(videoEl, fallbackEl) {
    const show = () => { if (fallbackEl) fallbackEl.hidden = false; };
    const hide = () => { if (fallbackEl) fallbackEl.hidden = true; };
    videoEl.addEventListener("error", show);
    const sourceEl = videoEl.querySelector("source");
    if (sourceEl) sourceEl.addEventListener("error", show);
    videoEl.addEventListener("loadeddata", hide);
    videoEl.addEventListener("canplay", hide);
  }

  bindVideoFallback(concertVideoPlayer, concertVideoFallback);

  function renderVideoPlaylist() {
    videoPlaylistEl.innerHTML = OFFICIAL_VIDEOS.map((vid, idx) => {
      const subText = vid.sub[state.lang] || vid.sub.pt;
      const tagText = (VIDEO_TAGS[vid.tag] && VIDEO_TAGS[vid.tag][state.lang]) || vid.tag;
      return `
      <li>
        <button type="button" class="track-btn ${idx === state.currentVideoIdx ? "is-active" : ""}" data-video-idx="${idx}" role="option" aria-selected="${idx === state.currentVideoIdx}">
          <span class="track-btn__num">${String(idx + 1).padStart(2, "0")}</span>
          <span>
            <span class="track-btn__name">${vid.title}</span>
            <span class="track-btn__sub">${subText}</span>
          </span>
          <span class="track-btn__dur">${tagText}</span>
        </button>
      </li>
    `;
    }).join("");

    videoPlaylistEl.querySelectorAll("[data-video-idx]").forEach((btn) => {
      btn.addEventListener("click", () => selectOfficialVideo(Number(btn.dataset.videoIdx), true));
    });
  }

  function selectOfficialVideo(idx, autoPlay = false) {
    state.currentVideoIdx = idx;
    const vid = OFFICIAL_VIDEOS[idx];
    concertVideoTitle.textContent = vid.title;
    concertVideoSub.textContent = vid.sub[state.lang] || vid.sub.pt;
    concertVideoCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${OFFICIAL_VIDEOS.length}`;
    concertVideoDirect.href = vid.src;
    if (concertVideoFallbackLink) concertVideoFallbackLink.href = vid.src;
    if (concertVideoFallback) concertVideoFallback.hidden = true;
    concertVideoPlayer.poster = vid.poster;

    const sourceEl = concertVideoPlayer.querySelector("source");
    if (sourceEl.src !== vid.src) {
      sourceEl.src = vid.src;
      concertVideoPlayer.load();
    }
    if (autoPlay) {
      concertVideoPlayer.play().catch(() => {});
    }
    renderVideoPlaylist();
  }

  /* ---------------- 11. Official Acordes & Vida School Video Tabs ---------------- */
  const schoolVideoPlayer = document.getElementById("school-video-player");
  const schoolVideoCaption = document.getElementById("school-video-caption");
  const schoolVideoFallback = document.getElementById("school-video-fallback");
  const schoolVideoFallbackLink = document.getElementById("school-video-fallback-link");
  const schoolTabs = document.querySelectorAll("[data-school-video]");

  bindVideoFallback(schoolVideoPlayer, schoolVideoFallback);

  function updateSchoolVideoCaption() {
    const item = SCHOOL_VIDEOS[state.currentSchoolVideo];
    if (item) {
      schoolVideoCaption.textContent = item.caption[state.lang] || item.caption.pt;
    }
  }

  schoolTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.schoolVideo;
      const item = SCHOOL_VIDEOS[key];
      if (!item) return;
      state.currentSchoolVideo = key;
      schoolTabs.forEach((b) => {
        const active = b === tab;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      const srcEl = schoolVideoPlayer.querySelector("source");
      srcEl.src = item.src;
      if (schoolVideoFallbackLink) schoolVideoFallbackLink.href = item.src;
      if (schoolVideoFallback) schoolVideoFallback.hidden = true;
      schoolVideoPlayer.load();
      schoolVideoPlayer.play().catch(() => {});
      updateSchoolVideoCaption();
    });
  });

  /* ---------------- 12. Official Instagram Grid & Zero-Iframe Preview Modal ---------------- */
  const instaGrid = document.getElementById("insta-grid");
  const instaDialog = document.getElementById("insta-dialog");
  const instaToggleBtn = document.getElementById("insta-toggle-btn");

  function formatInstaDate(dateStr) {
    const parts = String(dateStr || "").split(" ");
    if (parts.length !== 3) return dateStr;
    const ptIdx = MONTHS_SHORT.pt.indexOf(parts[1]);
    if (ptIdx === -1) return dateStr;
    return `${parts[0]} ${MONTHS_SHORT[state.lang][ptIdx]} ${parts[2]}`;
  }

  function renderInstagramGrid() {
    const visibleItems = state.instaExpanded ? INSTAGRAM_HIGHLIGHTS : INSTAGRAM_HIGHLIGHTS.slice(0, 6);
    instaGrid.innerHTML = visibleItems.map((item) => `
      <article class="insta-card">
        <div class="insta-card__media ${item.containThumb ? "insta-card__media--contain" : ""}">
          <img src="${item.thumb}" alt="${item.title[state.lang]}" style="object-position: ${item.thumbPos || "center center"}" loading="lazy" decoding="async" />
          <span class="insta-card__type">${item.type} · Instagram</span>
        </div>
        <div class="insta-card__body">
          <span class="insta-card__date">${formatInstaDate(item.date)}</span>
          <h4 class="insta-card__title">${item.title[state.lang]}</h4>
          <p class="insta-card__desc">${item.desc[state.lang]}</p>
          <div class="insta-card__actions">
            <button type="button" class="text-link text-link--sm" data-open-insta="${item.id}">
              ${t("insta.watchModal")} →
            </button>
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="text-link text-link--sm">
              Instagram ↗
            </a>
          </div>
        </div>
      </article>
    `).join("");

    if (instaToggleBtn) {
      instaToggleBtn.textContent = t(state.instaExpanded ? "insta.showLess" : "insta.showAll");
      instaToggleBtn.setAttribute("aria-expanded", String(state.instaExpanded));
    }

    instaGrid.querySelectorAll("[data-open-insta]").forEach((btn) => {
      btn.addEventListener("click", () => openInstagramModal(btn.dataset.openInsta));
    });
  }

  if (instaToggleBtn) {
    instaToggleBtn.addEventListener("click", () => {
      state.instaExpanded = !state.instaExpanded;
      renderInstagramGrid();
    });
  }

  function openInstagramModal(id) {
    const item = INSTAGRAM_HIGHLIGHTS.find((x) => x.id === id);
    if (!item) return;
    document.getElementById("insta-modal-date").textContent = `${item.type} · ${formatInstaDate(item.date)}`;
    const imgEl = document.getElementById("insta-modal-img");
    imgEl.src = item.thumb;
    imgEl.alt = item.title[state.lang];
    document.getElementById("insta-modal-title").textContent = item.title[state.lang];
    document.getElementById("insta-modal-caption").textContent = item.desc[state.lang];
    document.getElementById("insta-modal-credits").textContent = item.credits;
    document.getElementById("insta-modal-link").href = item.url;
    instaDialog.showModal();
  }

  /* ---------------- 13. Native <dialog> Modals ---------------- */
  function setupDialogDismiss(dialog) {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.querySelectorAll("[data-close-dialog]").forEach((el) => {
      el.addEventListener("click", () => dialog.close());
    });
  }

  const menuDialog = document.getElementById("menu-dialog");
  const concertDialog = document.getElementById("concert-dialog");
  const bioDialog = document.getElementById("bio-dialog");
  const lightboxDialog = document.getElementById("lightbox-dialog");

  [menuDialog, concertDialog, bioDialog, instaDialog, lightboxDialog].forEach(setupDialogDismiss);

  document.getElementById("open-menu-btn").addEventListener("click", () => menuDialog.showModal());

  document.querySelectorAll("[data-open-concert]").forEach((btn) => {
    btn.addEventListener("click", () => openConcertModal(btn.dataset.openConcert));
  });

  function openConcertModal(id) {
    const c = ANNUAL_CYCLES.find((item) => item.id === id);
    if (!c) return;
    state.activeConcertId = id;
    const periodText = `${c.periodMain[state.lang] || c.periodMain.pt} ${c.periodSub[state.lang] || c.periodSub.pt} · ${c.periodTag[state.lang] || c.periodTag.pt}`;
    document.getElementById("concert-modal-series").textContent = seriesLabel(c.series);
    document.getElementById("concert-modal-title").textContent = c.title[state.lang];
    document.getElementById("concert-modal-meta").textContent =
      `${periodText} · ${c.venue[state.lang] || c.venue.pt} — ${c.conductor}`;
    document.getElementById("concert-modal-repertoire").innerHTML =
      c.repertoire.map((r) => `<li>${r}</li>`).join("");
    const badges = c.a11y[state.lang] || c.a11y.pt;
    document.getElementById("concert-modal-badges").innerHTML =
      badges.map((b) => `<span class="badge">${b}</span>`).join("");
    document.getElementById("concert-modal-price").textContent = c.price[state.lang];
    concertDialog.showModal();
  }

  document.getElementById("btn-reserve-ticket").addEventListener("click", () => {
    const c = ANNUAL_CYCLES.find((item) => item.id === state.activeConcertId);
    if (!c) return;
    const waText = state.lang === "en"
      ? `Hello Maestro Carlos Pimenta! I would like information about "${c.title.en}" or inviting OCRJ for a performance.`
      : state.lang === "es"
        ? `¡Hola Maestro Carlos Pimenta! Quisiera información sobre "${c.title.es}" o invitar a la OCRJ para una presentación.`
        : `Olá Maestro Carlos Pimenta! Gostaria de informações sobre o ciclo "${c.title.pt}" ou convidar a OCRJ para uma apresentação.`;
    window.open(`https://wa.me/5521995880289?text=${encodeURIComponent(waText)}`, "_blank", "noopener,noreferrer");
    concertDialog.close();
  });

  document.querySelectorAll("[data-open-bio]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const bio = BIOS[btn.dataset.openBio];
      if (!bio) return;
      document.getElementById("bio-modal-role").textContent = bio.role[state.lang];
      document.getElementById("bio-modal-title").textContent = bio.name;
      document.getElementById("bio-modal-body").innerHTML =
        bio.paragraphs[state.lang].map((p) => `<p>${p}</p>`).join("");
      bioDialog.showModal();
    });
  });

  /* ---------------- 14. Animated Impact Counters ---------------- */
  const metricYearsEl = document.getElementById("metric-years");
  if (metricYearsEl) {
    const ocrjYears = NOW.getFullYear() - 2009 - ((NOW.getMonth() < 2 || (NOW.getMonth() === 2 && NOW.getDate() < 29)) ? 1 : 0);
    metricYearsEl.dataset.counter = String(ocrjYears);
    metricYearsEl.textContent = String(ocrjYears);
  }
  const counterEls = document.querySelectorAll("[data-counter]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatMetric(value, prefix = "", suffix = "") {
    return `${prefix}${value}${suffix}`;
  }

  function animateCounter(el) {
    const target = Number(el.dataset.counter);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    if (reducedMotion || target === 2026) {
      el.textContent = formatMetric(target, prefix, suffix);
      return;
    }
    const duration = 950;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = formatMetric(current, prefix, suffix);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counterEls.forEach((el) => observer.observe(el));
  }

  /* ---------------- 15. Official 15-Photo Curated Gallery & Lightbox ---------------- */
  const galleryGridEl = document.getElementById("gallery-grid");
  const galleryExpandBar = document.getElementById("gallery-expand-bar");
  const galleryToggleBtn = document.getElementById("gallery-toggle-btn");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");

  function getFilteredGallery() {
    if (state.galleryFilter === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.cat === state.galleryFilter);
  }

  function renderGallery() {
    const items = getFilteredGallery();
    const shouldCollapse = state.galleryFilter === "all" && !state.galleryExpanded && items.length > 6;
    const visibleItems = shouldCollapse ? items.slice(0, 6) : items;

    galleryGridEl.innerHTML = visibleItems.map((item) => {
      const globalIdx = GALLERY_ITEMS.indexOf(item);
      const caption = item.cap[state.lang] || item.cap.pt;
      const objPos = item.pos || "center center";
      return `
        <button type="button" class="gallery-item" data-gallery-idx="${globalIdx}">
          <img src="${item.src}" alt="${caption}" style="object-position: ${objPos}" loading="lazy" decoding="async" />
          <span class="gallery-item__cap">${caption}</span>
        </button>
      `;
    }).join("");

    if (galleryExpandBar && galleryToggleBtn) {
      const showBtn = state.galleryFilter === "all" && items.length > 6;
      galleryExpandBar.hidden = !showBtn;
      galleryToggleBtn.textContent = t(state.galleryExpanded ? "gallery.showLess" : "gallery.showAll");
      galleryToggleBtn.setAttribute("aria-expanded", String(state.galleryExpanded));
    }

    galleryGridEl.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showLightboxImage(Number(btn.dataset.galleryIdx));
        lightboxDialog.showModal();
      });
    });
  }

  if (galleryToggleBtn) {
    galleryToggleBtn.addEventListener("click", () => {
      state.galleryExpanded = !state.galleryExpanded;
      renderGallery();
    });
  }

  document.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.galleryFilter = btn.dataset.galleryFilter;
      document.querySelectorAll("[data-gallery-filter]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderGallery();
    });
  });

  function showLightboxImage(idx) {
    state.lightboxIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[state.lightboxIdx];
    const caption = item.cap[state.lang] || item.cap.pt;
    lightboxImg.src = item.src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightboxCounter.textContent = `${state.lightboxIdx + 1} / ${GALLERY_ITEMS.length}`;
  }

  document.getElementById("lightbox-prev").addEventListener("click", () => showLightboxImage(state.lightboxIdx - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => showLightboxImage(state.lightboxIdx + 1));

  lightboxDialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") showLightboxImage(state.lightboxIdx - 1);
    if (e.key === "ArrowRight") showLightboxImage(state.lightboxIdx + 1);
  });

  /* ---------------- 16. Support Tabs, Dynamic PIX QR Code & Copy ---------------- */
  const supportTabs = document.querySelectorAll("[data-support-tab]");
  const panelPf = document.getElementById("support-panel-pf");
  const panelPj = document.getElementById("support-panel-pj");

  supportTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.supportTab;
      supportTabs.forEach((tBtn) => {
        const active = tBtn === tab;
        tBtn.classList.toggle("is-active", active);
        tBtn.setAttribute("aria-selected", String(active));
      });
      panelPf.hidden = target !== "pf";
      panelPj.hidden = target !== "pj";
    });
  });

  const amountBtns = document.querySelectorAll("[data-amount]");
  const customAmountRow = document.getElementById("custom-amount-row");
  const customAmountInput = document.getElementById("custom-amount-input");
  const impactNote = document.getElementById("support-impact-note");
  const pixQrSvgEl = document.getElementById("pix-qr-svg");
  const pixQrAmountLabel = document.getElementById("pix-qr-amount-label");

  function parseCustomAmount(raw) {
    const cleaned = String(raw || "").trim().replace(/[^\d.,]/g, "").replace(",", ".");
    if (!cleaned) return null;
    const parsed = Number.parseFloat(cleaned);
    if (!Number.isFinite(parsed) || parsed <= 0) return null;
    return Math.min(Math.round(parsed * 100) / 100, 999999.99);
  }

  function formatBrl(amount) {
    return Number(amount).toFixed(2).replace(".", ",");
  }

  function updatePixQr() {
    const activeAmount = state.donationMode === "custom" ? state.donationAmount : state.donationAmount;
    const brCode = buildPixBrCode(activeAmount);
    pixQrSvgEl.innerHTML = generateQrSvg(brCode);
    if (Number.isFinite(activeAmount) && activeAmount > 0) {
      const formatted = formatBrl(activeAmount);
      pixQrAmountLabel.textContent =
        state.lang === "en" ? `QR Code amount: R$ ${formatted}`
        : state.lang === "es" ? `Valor en QR Code: R$ ${formatted}`
        : `Valor no QR Code: R$ ${formatted}`;
    } else {
      pixQrAmountLabel.textContent =
        state.lang === "en" ? "QR Code amount: Open (choose in banking app)"
        : state.lang === "es" ? "Valor en QR Code: Libre (eliges en tu banco)"
        : "Valor no QR Code: Livre (você define no app do banco)";
    }
  }

  function updateDonationNote() {
    const amt = state.donationAmount;
    const isCustom = state.donationMode === "custom";
    const notes = {
      pt: {
        30: "R$ 30/mês garante material de teoria musical e partituras para crianças do Projeto Acordes & Vida.",
        40: "R$ 40/mês colabora com cordas, palhetas e manutenção de instrumentos para os alunos da escola de música.",
        50: "R$ 50/mês apoia o acolhimento contínuo de crianças e adolescentes nas turmas gratuitas em Bangu.",
        100: "R$ 100/mês impulsiona a realização de concertos gratuitos e a manutenção dos naipes da OCRJ.",
        custom: "Qualquer valor ajuda a manter vivas as aulas gratuitas do Projeto Acordes & Vida e os concertos da OCRJ."
      },
      en: {
        30: "R$ 30/mo provides theory booklets and sheet music for Projeto Acordes & Vida children.",
        40: "R$ 40/mo helps cover strings, reeds, and instrument upkeep for students.",
        50: "R$ 50/mo supports free music classes for children and teens in Bangu.",
        100: "R$ 100/mo helps sustain free sacred concerts and orchestra instrument maintenance.",
        custom: "Any contribution helps sustain free Projeto Acordes & Vida classes and OCRJ sacred concerts."
      },
      es: {
        30: "R$ 30/mes asegura partituras y material didáctico para los niños de Acordes & Vida.",
        40: "R$ 40/mes colabora con cuerdas y mantenimiento de instrumentos de la escuela.",
        50: "R$ 50/mes apoya la formación gratuita de niños y adolescentes en Bangu.",
        100: "R$ 100/mes impulsa conciertos gratuitos y el mantenimiento de la orquesta.",
        custom: "Cualquier aporte ayuda a sostener las clases gratuitas de Acordes & Vida y los conciertos de la OCRJ."
      }
    };
    const langNotes = notes[state.lang] || notes.pt;
    impactNote.textContent = isCustom ? langNotes.custom : (langNotes[amt] || langNotes[40]);
    updatePixQr();
  }

  amountBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.amount;
      amountBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      if (val === "custom") {
        state.donationMode = "custom";
        customAmountRow.hidden = false;
        state.donationAmount = parseCustomAmount(customAmountInput.value);
        customAmountInput.focus();
      } else {
        state.donationMode = "preset";
        customAmountRow.hidden = true;
        state.donationAmount = Number(val);
      }
      updateDonationNote();
    });
  });

  customAmountInput.addEventListener("input", () => {
    if (state.donationMode !== "custom") return;
    state.donationAmount = parseCustomAmount(customAmountInput.value);
    updatePixQr();
  });

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
    } catch (_) {}
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    ta.remove();
  }

  document.getElementById("btn-copy-brcode").addEventListener("click", async () => {
    const brCode = buildPixBrCode(state.donationAmount);
    await copyToClipboard(brCode);
    const hasAmt = Number.isFinite(state.donationAmount) && state.donationAmount > 0;
    const labelPt = hasAmt ? `R$ ${formatBrl(state.donationAmount)}` : "valor livre";
    const labelEn = hasAmt ? `R$ ${formatBrl(state.donationAmount)}` : "open amount";
    const labelEs = hasAmt ? `R$ ${formatBrl(state.donationAmount)}` : "valor libre";
    showToast(
      state.lang === "en"
        ? `PIX Copy & Paste code copied (${labelEn}).`
        : state.lang === "es"
          ? `Código PIX Copia y Pega copiado (${labelEs}).`
          : `PIX Copia e Cola (${labelPt}) copiado! Cole no app do seu banco.`
    );
  });

  document.getElementById("btn-copy-pix").addEventListener("click", async (e) => {
    const pixKey = e.currentTarget.dataset.pix;
    await copyToClipboard(pixKey);
    showToast(
      state.lang === "en"
        ? "OCRJ PIX phone key copied: (21) 99588-0289"
        : state.lang === "es"
          ? "Clave PIX de la OCRJ copiada: (21) 99588-0289"
          : "Chave PIX celular copiada: (21) 99588-0289"
    );
  });

  /* ---------------- 17. Media Archive Tabs, Scroll Spy & Back-to-Top ---------------- */
  const mediaTabs = document.querySelectorAll("[data-media-tab]");
  const mediaPanels = {
    videos: document.getElementById("media-panel-videos"),
    instagram: document.getElementById("media-panel-instagram"),
    gallery: document.getElementById("media-panel-gallery")
  };

  function switchMediaTab(tabName) {
    if (!mediaPanels[tabName]) return;
    if (state.mediaTab === "videos" && tabName !== "videos" && concertVideoPlayer) {
      concertVideoPlayer.pause();
    }
    state.mediaTab = tabName;
    mediaTabs.forEach((btn) => {
      const active = btn.dataset.mediaTab === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    Object.entries(mediaPanels).forEach(([key, panel]) => {
      if (panel) panel.hidden = key !== tabName;
    });
    handleScrollUi();
  }

  mediaTabs.forEach((btn) => {
    btn.addEventListener("click", () => switchMediaTab(btn.dataset.mediaTab));
  });

  document.querySelectorAll("[data-media-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetTab = link.dataset.mediaLink;
      e.preventDefault();
      switchMediaTab(targetTab);
      const midiaEl = document.getElementById("midia");
      if (midiaEl) {
        midiaEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      }
      if (history.replaceState) {
        history.replaceState(null, "", targetTab === "gallery" ? "#galeria" : "#midia");
      }
    });
  });

  const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link[href^='#']"));
  const spySections = ["orquestra", "educativo", "programacao", "midia", "participe", "apoie"]
    .map((id) => ({ id, el: document.getElementById(id) }))
    .filter((item) => item.el);
  const backToTopBtn = document.getElementById("back-to-top");

  let scrollTicking = false;
  function handleScrollUi() {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    if (backToTopBtn) {
      backToTopBtn.hidden = scrollY < 650;
    }

    const offset = 150;
    let activeSection = null;
    for (let i = 0; i < spySections.length; i++) {
      const rect = spySections[i].el.getBoundingClientRect();
      if (rect.top <= offset) {
        activeSection = spySections[i].id;
      }
    }

    const activeHref = activeSection === "midia"
      ? (state.mediaTab === "gallery" ? "#galeria" : "#midia")
      : (activeSection ? `#${activeSection}` : null);

    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === activeHref;
      link.classList.toggle("is-current", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(handleScrollUi);
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------- 18. Init ---------------- */
  selectOfficialVideo(0, false);
  applyLanguage("pt");
  if (window.location.hash === "#galeria") {
    switchMediaTab("gallery");
  }
  handleScrollUi();
})();
