/*
 * EN lab — portfólio estático (HTML, CSS e JS puros).
 * As rotas usam "#/" (ex.: #/projetos/comerciais), o que funciona no GitHub Pages sem configuração.
 * O conteúdo vem de js/dados.js.
 */
(function () {
  'use strict';

  var pref = window.ENLAB_PREF;
  var dados = window.ENLAB; // conteúdo no idioma atual (ver usarIdioma)
  var main = document.getElementById('conteudo');
  var trilho = document.querySelector('.trilho');
  var alternar = document.querySelector('.alternar');
  var listaMenu = document.querySelector('#menu-principal ul');
  var reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------ */
  /* Utilidades                                                          */
  /* ------------------------------------------------------------------ */

  function esc(valor) {
    return String(valor == null ? '' : valor)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function porAno(a, b) { return b.ano - a.ano; }

  function semProtocolo(url) { return url.replace(/^https?:\/\/(www\.)?/, ''); }

  /* ------------------------------------------------------------------ */
  /* Idioma: textos da interface e tradução do conteúdo                  */
  /* ------------------------------------------------------------------ */

  var TEXTOS = {
    pt: {
      pular: 'Pular para o conteúdo',
      menu: 'Menu',
      fechar: 'Fechar',
      identidade: 'Identidade visual',
      rotaInicio: 'Quem sou eu',
      tituloInicio: 'EN lab | Efraim Negreiros',
      rotaComerciais: 'Projetos comerciais',
      descComerciais: 'Sistemas construídos para clientes e em uso no dia a dia de empresas e equipes.',
      rotaAcademicos: 'Projetos acadêmicos',
      descAcademicos: 'Trabalhos de disciplina e estudos práticos desenvolvidos durante a graduação.',
      rotaExtensao: 'Projetos de extensão',
      descExtensao: 'Ações com a comunidade: tecnologia e conhecimento aplicados fora da universidade.',
      rotaPesquisa: 'Pesquisa',
      descPesquisa: 'Iniciação científica, artigos e estudos em andamento, com as perguntas que cada um tenta responder.',
      rotaCertificados: 'Certificados',
      descCertificados: 'Cursos concluídos, olimpíadas e premiações.',
      rotaContatos: 'Contatos',
      descContatos: 'Para propostas de projeto, parcerias de pesquisa ou convites para extensão, escreva por aqui ou pelos canais ao lado.',
      atual: 'atual',
      verDeclaracao: 'Ver declaração',
      verProjetos: 'Ver projetos',
      entrarContato: 'Entrar em contato',
      formacao: 'Formação acadêmica',
      experiencia: 'Experiência',
      ferramentas: 'Ferramentas que uso',
      projeto: 'projeto',
      projetos: 'projetos',
      nenhumProjeto: 'Nenhum projeto nesta categoria ainda.',
      abrirProjeto: 'Abrir projeto',
      verCodigo: 'Ver código',
      papel: 'Papel',
      parceiro: 'Parceiro',
      tecnologias: 'Tecnologias',
      minhaParticipacao: 'Minha participação',
      creditos: 'Créditos',
      galeria: 'Telas do projeto',
      abrirImagem: 'Abrir imagem em tamanho real: ',
      orientacao: 'Orientação: ',
      palavrasChave: 'Palavras-chave',
      lerTrabalho: 'Ler o trabalho completo',
      verCertificado: 'Ver certificado',
      outrosCanais: 'Outros canais',
      email: 'E-mail',
      lattes: 'Currículo Lattes',
      abrirCurriculo: 'Abrir currículo',
      nome: 'Nome',
      assunto: 'Assunto',
      mensagem: 'Mensagem',
      erroNome: 'Informe seu nome.',
      erroEmail: 'Informe um e-mail válido, como nome@exemplo.com.',
      erroAssunto: 'Informe o assunto.',
      erroMensagem: 'Escreva pelo menos 10 caracteres.',
      enviar: 'Enviar mensagem',
      enviando: 'Enviando…',
      prontaEmail: 'Mensagem pronta no seu e-mail',
      enviada: 'Mensagem enviada',
      textoEmail: 'Seu aplicativo de e-mail foi aberto com a mensagem preenchida. É só enviar por lá.',
      textoEnviada: 'Obrigado pelo contato. A resposta chega no e-mail que você informou.',
      outraMensagem: 'Escrever outra mensagem',
      erroEnvio: 'A mensagem não foi enviada porque o servidor não respondeu. Tente de novo em alguns minutos ou escreva direto para ',
      // Situações e categorias: os valores em dados.js continuam em português; aqui só muda o que aparece.
      situacoes: {},
      categorias: { premiacao: 'Premiação', evento: 'Olimpíada', curso: 'Curso' },
    },
    en: {
      pular: 'Skip to content',
      menu: 'Menu',
      fechar: 'Close',
      identidade: 'Visual identity',
      rotaInicio: 'About me',
      tituloInicio: 'EN lab | Efraim Negreiros',
      rotaComerciais: 'Commercial projects',
      descComerciais: 'Systems built for clients and used every day by companies and teams.',
      rotaAcademicos: 'Academic projects',
      descAcademicos: 'Coursework and hands-on studies developed during my degrees.',
      rotaExtensao: 'Outreach projects',
      descExtensao: 'Work with the community: technology and knowledge applied outside the university.',
      rotaPesquisa: 'Research',
      descPesquisa: 'Undergraduate research, papers and ongoing studies, with the questions each one tries to answer.',
      rotaCertificados: 'Certificates',
      descCertificados: 'Completed courses, olympiads and awards.',
      rotaContatos: 'Contact',
      descContatos: 'For project proposals, research partnerships or outreach invitations, write here or use the channels alongside.',
      atual: 'present',
      verDeclaracao: 'View statement',
      verProjetos: 'See projects',
      entrarContato: 'Get in touch',
      formacao: 'Education',
      experiencia: 'Experience',
      ferramentas: 'Tools I use',
      projeto: 'project',
      projetos: 'projects',
      nenhumProjeto: 'No projects in this category yet.',
      abrirProjeto: 'Open project',
      verCodigo: 'View code',
      papel: 'Role',
      parceiro: 'Partner',
      tecnologias: 'Technologies',
      minhaParticipacao: 'My contribution',
      creditos: 'Credits',
      galeria: 'Project screens',
      abrirImagem: 'Open full-size image: ',
      orientacao: 'Advisor: ',
      palavrasChave: 'Keywords',
      lerTrabalho: 'Read the full paper',
      verCertificado: 'View certificate',
      outrosCanais: 'Other channels',
      email: 'Email',
      lattes: 'Lattes CV',
      abrirCurriculo: 'Open CV',
      nome: 'Name',
      assunto: 'Subject',
      mensagem: 'Message',
      erroNome: 'Enter your name.',
      erroEmail: 'Enter a valid email, like name@example.com.',
      erroAssunto: 'Enter a subject.',
      erroMensagem: 'Write at least 10 characters.',
      enviar: 'Send message',
      enviando: 'Sending…',
      prontaEmail: 'Your message is ready in your email app',
      enviada: 'Message sent',
      textoEmail: 'Your email app opened with the message filled in. Just send it from there.',
      textoEnviada: 'Thanks for reaching out. The reply will go to the email you entered.',
      outraMensagem: 'Write another message',
      erroEnvio: 'The message was not sent because the server did not respond. Try again in a few minutes or write directly to ',
      situacoes: {
        'Em andamento': 'In progress',
        'Em produção': 'In production',
        'Concluído': 'Completed',
        'Concluída': 'Completed',
        'Publicada': 'Published',
      },
      categorias: { premiacao: 'Award', evento: 'Olympiad', curso: 'Course' },
    },
  };

  var idioma = 'pt';
  function t(chave) { return TEXTOS[idioma][chave]; }
  function situacao(valor) { return TEXTOS[idioma].situacoes[valor] || valor; }

  // Junta o conteúdo em português com a tradução de js/dados.en.js.
  // Listas de objetos são casadas pela posição, ou pelo slug/arquivo quando a tradução é um objeto.
  // O que não tiver tradução continua em português.
  function mesclar(base, trad) {
    if (trad == null) return base;
    if (Array.isArray(base)) {
      if (Array.isArray(trad)) {
        if (!base.length || typeof base[0] !== 'object') return trad;
        return base.map(function (item, i) { return mesclar(item, trad[i]); });
      }
      return base.map(function (item) { return mesclar(item, trad[item.slug || item.arquivo]); });
    }
    if (typeof base === 'object' && typeof trad === 'object') {
      var r = {};
      Object.keys(base).forEach(function (k) { r[k] = mesclar(base[k], trad[k]); });
      return r;
    }
    return trad;
  }

  var traduzido = null;
  function usarIdioma(novo) {
    idioma = novo === 'en' ? 'en' : 'pt';
    if (idioma === 'en') {
      traduzido = traduzido || mesclar(window.ENLAB, window.ENLAB_EN || {});
      dados = traduzido;
    } else {
      dados = window.ENLAB;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Logo Órbita (SVG). Com "animar", o elétron percorre a órbita.       */
  /* ------------------------------------------------------------------ */

  var contadorLogo = 0;
  var CAMINHO_ORBITA = 'M112,60 a52,20 0 1,1 -104,0 a52,20 0 1,1 104,0';

  function logoOrbita(opcoes) {
    var tamanho = opcoes.tamanho || 44;
    var animar = !!opcoes.animar;
    var rotulo = opcoes.rotulo || '';
    var espessura = tamanho < 80 ? 6 : 4;
    var id = ++contadorLogo;
    var grad = 'orbita-' + id;
    var mascara = 'mascara-' + id;
    var acessivel = rotulo ? 'role="img" aria-label="' + esc(rotulo) + '"' : 'aria-hidden="true" focusable="false"';

    var eletron = animar
      ? '<circle r="11" fill="#00D1E0" fill-opacity="0.22"><animateMotion dur="14s" repeatCount="indefinite" path="' + CAMINHO_ORBITA + '"/></circle>' +
        '<circle r="5.5" fill="#7DF4FF"><animateMotion dur="14s" repeatCount="indefinite" path="' + CAMINHO_ORBITA + '"/></circle>'
      : '';
    var eletronFixo = animar
      ? ''
      : '<circle cx="107" cy="38" r="11" fill="#00D1E0" fill-opacity="0.22"/><circle cx="107" cy="38" r="6" fill="#7DF4FF"/>';

    return '<span class="logo-orbita">' +
      '<svg width="' + tamanho + '" height="' + tamanho + '" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" ' + acessivel + '>' +
        '<defs>' +
          '<linearGradient id="' + grad + '" x1="0" y1="0" x2="1" y2="0">' +
            '<stop offset="0" stop-color="#1F4FA8"/><stop offset="1" stop-color="#00D1E0"/>' +
          '</linearGradient>' +
          // Recorta a órbita em volta do "en" para ela passar por trás das letras, em qualquer fundo.
          '<mask id="' + mascara + '" maskUnits="userSpaceOnUse" x="-10" y="-10" width="140" height="140">' +
            '<rect x="-10" y="-10" width="140" height="140" fill="#fff"/>' +
            '<text x="60" y="73" text-anchor="middle" font-family="Sora, system-ui, sans-serif" font-size="38" font-weight="700" fill="#000" stroke="#000" stroke-width="8" stroke-linejoin="round">en</text>' +
          '</mask>' +
        '</defs>' +
        '<g mask="url(#' + mascara + ')">' +
          '<ellipse cx="60" cy="60" rx="52" ry="20" transform="rotate(25 60 60)" stroke="#1F4FA8" stroke-opacity="0.45" stroke-width="' + (espessura * 0.75) + '"/>' +
          '<g transform="rotate(-25 60 60)">' +
            '<ellipse cx="60" cy="60" rx="52" ry="20" stroke="url(#' + grad + ')" stroke-width="' + espessura + '"/>' +
            eletron +
          '</g>' +
          eletronFixo +
        '</g>' +
        '<text x="60" y="73" text-anchor="middle" font-family="Sora, system-ui, sans-serif" font-size="38" font-weight="700" style="fill: var(--nevoa)">en</text>' +
      '</svg></span>';
  }

  /* ------------------------------------------------------------------ */
  /* Rotas                                                               */
  /* ------------------------------------------------------------------ */

  var ROTAS = {
    '/': {
      rotulo: 'rotaInicio',
      titulo: function () { return t('tituloInicio'); },
      render: paginaQuemSouEu,
    },
    '/projetos/comerciais': {
      rotulo: 'rotaComerciais',
      render: function () { return paginaProjetos('comercial', t('rotaComerciais'), t('descComerciais')); },
    },
    '/projetos/academicos': {
      rotulo: 'rotaAcademicos',
      render: function () { return paginaProjetos('academico', t('rotaAcademicos'), t('descAcademicos')); },
    },
    '/projetos/extensao': {
      rotulo: 'rotaExtensao',
      render: function () { return paginaProjetos('extensao', t('rotaExtensao'), t('descExtensao')); },
    },
    '/pesquisa': {
      rotulo: 'rotaPesquisa',
      render: paginaPesquisa,
    },
    '/certificados': {
      rotulo: 'rotaCertificados',
      render: paginaCertificados,
    },
    '/contatos': {
      rotulo: 'rotaContatos',
      render: paginaContatos,
      depois: ligarFormulario,
    },
  };

  function tituloDaRota(rota) {
    return rota.titulo ? rota.titulo() : t(rota.rotulo) + ' | EN lab';
  }

  function caminhoAtual() {
    var hash = location.hash || '';
    if (hash.indexOf('#/') !== 0) return '/';
    var caminho = hash.slice(1).replace(/\/+$/, '') || '/';
    return ROTAS[caminho] ? caminho : '/';
  }

  function montarMenu() {
    listaMenu.innerHTML = Object.keys(ROTAS).map(function (caminho) {
      return '<li><a href="#' + caminho + '" data-caminho="' + caminho + '">' +
        '<span class="marcador" aria-hidden="true"></span>' + esc(t(ROTAS[caminho].rotulo)) + '</a></li>';
    }).join('');
  }

  function marcarAtivo(caminho) {
    listaMenu.querySelectorAll('a').forEach(function (a) {
      var ativo = a.getAttribute('data-caminho') === caminho;
      a.classList.toggle('ativo', ativo);
      if (ativo) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  var primeiraCarga = true;

  function navegar(manterPosicao) {
    // Um hash que não é rota (ex.: "#conteudo") não troca a página.
    if (location.hash && location.hash.indexOf('#/') !== 0 && manterPosicao !== true) return;

    var caminho = caminhoAtual();
    var rota = ROTAS[caminho];
    main.innerHTML = rota.render();
    if (rota.depois) rota.depois();
    document.title = tituloDaRota(rota);
    marcarAtivo(caminho);
    fecharMenu();

    if (!primeiraCarga && manterPosicao !== true) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
    primeiraCarga = false;
  }

  /* ------------------------------------------------------------------ */
  /* Menu móvel                                                          */
  /* ------------------------------------------------------------------ */

  function abrirMenu(aberto) {
    trilho.classList.toggle('aberto', aberto);
    alternar.setAttribute('aria-expanded', String(aberto));
    alternar.textContent = aberto ? t('fechar') : t('menu');
  }
  function fecharMenu() { abrirMenu(false); }

  alternar.addEventListener('click', function () {
    abrirMenu(!trilho.classList.contains('aberto'));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && trilho.classList.contains('aberto')) {
      fecharMenu();
      alternar.focus();
    }
  });

  // Clicar de novo no item da página atual também fecha o menu.
  listaMenu.addEventListener('click', fecharMenu);
  document.querySelectorAll('.marca').forEach(function (m) { m.addEventListener('click', fecharMenu); });

  document.querySelector('[data-pular]').addEventListener('click', function (e) {
    e.preventDefault();
    main.focus();
  });

  /* ------------------------------------------------------------------ */
  /* Página: Quem sou eu                                                 */
  /* ------------------------------------------------------------------ */

  function paginaQuemSouEu() {
    var p = dados.perfil;

    var formacao = p.formacao.map(function (f) {
      var emAndamento = f.situacao === 'Em andamento' || f.fim == null;
      return '<li>' +
        '<span class="no' + (emAndamento ? ' atual' : '') + '" aria-hidden="true"></span>' +
        '<p class="periodo">' + f.inicio + '–' + (f.fim == null ? t('atual') : f.fim) + '</p>' +
        '<h3>' + esc(f.curso) + '</h3>' +
        '<p class="instituicao">' + esc(f.instituicao) + '</p>' +
        '<p class="descricao">' + esc(f.descricao) + '</p>' +
        '<span class="situacao" data-viva="' + emAndamento + '">' + esc(situacao(f.situacao)) + '</span>' +
      '</li>';
    }).join('');

    var experiencias = (p.experiencias || []).map(function (x) {
      return '<li>' +
        '<span class="no" aria-hidden="true"></span>' +
        '<p class="periodo">' + esc(x.periodo) + '</p>' +
        '<h3>' + esc(x.cargo) + '</h3>' +
        '<p class="instituicao">' + esc(x.instituicao) + '</p>' +
        '<p class="descricao">' + esc(x.descricao) + '</p>' +
        (x.arquivo ? '<a class="ler" href="' + esc(x.arquivo) + '" target="_blank" rel="noopener">' + t('verDeclaracao') + '</a>' : '') +
      '</li>';
    }).join('');

    var competencias = p.competencias.map(function (c) {
      return '<div><dt>' + esc(c.grupo) + '</dt><dd><ul class="etiquetas">' +
        c.itens.map(function (i) { return '<li class="etiqueta">' + esc(i) + '</li>'; }).join('') +
        '</ul></dd></div>';
    }).join('');

    return '' +
      '<section class="heroi">' +
        '<div class="heroi-texto">' +
          '<p class="local">' + esc(p.localizacao) + '</p>' +
          '<h1>' + esc(p.nome) + '</h1>' +
          '<p class="titulo">' + esc(p.titulo) + '</p>' +
          '<div class="resumo">' + p.resumo.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
          '<div class="acoes">' +
            '<a class="botao botao-principal" href="#/projetos/comerciais">' + t('verProjetos') + '</a>' +
            '<a class="botao botao-contorno" href="#/contatos">' + t('entrarContato') + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="heroi-orbita" aria-hidden="true">' +
          logoOrbita({ tamanho: 380, animar: !reduzirMovimento.matches }) +
        '</div>' +
      '</section>' +

      '<section class="bloco" aria-labelledby="titulo-formacao">' +
        '<h2 id="titulo-formacao">' + t('formacao') + '</h2>' +
        '<ol class="linha-tempo">' + formacao + '</ol>' +
      '</section>' +

      (experiencias
        ? '<section class="bloco" aria-labelledby="titulo-experiencia">' +
            '<h2 id="titulo-experiencia">' + t('experiencia') + '</h2>' +
            '<ol class="linha-tempo">' + experiencias + '</ol>' +
          '</section>'
        : '') +

      '<section class="bloco" aria-labelledby="titulo-competencias">' +
        '<h2 id="titulo-competencias">' + t('ferramentas') + '</h2>' +
        '<dl class="competencias">' + competencias + '</dl>' +
      '</section>';
  }

  /* ------------------------------------------------------------------ */
  /* Página: Projetos                                                    */
  /* ------------------------------------------------------------------ */

  function paginaProjetos(tipo, titulo, descricao) {
    var lista = dados.projetos.filter(function (p) { return p.tipo === tipo; }).sort(porAno);

    var cabecalho = '<header class="pagina-cabecalho">' +
      '<h1>' + esc(titulo) + '</h1>' +
      '<p>' + esc(descricao) + '</p>' +
      '<span class="contagem">' + lista.length + ' ' + (lista.length === 1 ? t('projeto') : t('projetos')) + '</span>' +
    '</header>';

    if (lista.length === 0) {
      return '<div class="pagina">' + cabecalho + '<div class="aviso"><p>' + t('nenhumProjeto') + '</p></div></div>';
    }

    var itens = lista.map(function (p) {
      var det = 'det-' + p.slug;
      var links = '';
      if (p.links && (p.links.demo || p.links.repositorio)) {
        links = '<p class="links">' +
          (p.links.demo ? '<a href="' + esc(p.links.demo) + '" target="_blank" rel="noopener" tabindex="-1">' + t('abrirProjeto') + '</a>' : '') +
          (p.links.repositorio ? '<a href="' + esc(p.links.repositorio) + '" target="_blank" rel="noopener" tabindex="-1">' + t('verCodigo') + '</a>' : '') +
        '</p>';
      }
      var m = p.midia || {};
      var video = m.video
        ? '<video class="projeto-video" controls muted playsinline preload="none"' +
            (m.capa ? ' poster="' + esc(m.capa) + '"' : '') +
            ' aria-label="' + esc(m.descricaoVideo || p.titulo) + '" tabindex="-1">' +
            '<source src="' + esc(m.video) + '" type="video/mp4"></video>'
        : '';
      var participacao = (p.participacao && p.participacao.length)
        ? '<div class="projeto-bloco"><h3>' + t('minhaParticipacao') + '</h3><ul class="participacao">' +
            p.participacao.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') +
          '</ul></div>'
        : '';
      var galeria = (m.galeria && m.galeria.length)
        ? '<div class="projeto-bloco"><h3>' + t('galeria') + '</h3><ul class="galeria">' +
            m.galeria.map(function (g) {
              return '<li><a href="' + esc(g.src) + '" target="_blank" rel="noopener" tabindex="-1" aria-label="' + esc(t('abrirImagem') + g.alt) + '">' +
                '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy"></a></li>';
            }).join('') +
          '</ul></div>'
        : '';
      var creditos = p.creditos
        ? '<p class="creditos"><strong>' + t('creditos') + '.</strong> ' + esc(p.creditos) + '</p>'
        : '';
      return '<li class="projeto">' +
        '<button type="button" class="cabeca" aria-expanded="false" aria-controls="' + det + '">' +
          '<span class="ano">' + p.ano + '</span>' +
          '<span class="principal">' +
            '<span class="nome">' + esc(p.titulo) + '</span>' +
            '<span class="resumo">' + esc(p.resumo) + '</span>' +
          '</span>' +
          '<span class="lado">' +
            '<span class="situacao" data-viva="' + (p.situacao !== 'Concluído') + '">' + esc(situacao(p.situacao)) + '</span>' +
            '<span class="sinal" aria-hidden="true"></span>' +
          '</span>' +
        '</button>' +
        '<div class="detalhes" id="' + det + '" aria-hidden="true">' +
          '<div class="detalhes-interno">' +
            video +
            '<p class="descricao">' + esc(p.descricao) + '</p>' +
            participacao +
            '<dl class="ficha">' +
              '<div><dt>' + t('papel') + '</dt><dd>' + esc(p.papel) + '</dd></div>' +
              (p.parceiro ? '<div><dt>' + t('parceiro') + '</dt><dd>' + esc(p.parceiro) + '</dd></div>' : '') +
            '</dl>' +
            '<ul class="etiquetas" aria-label="' + t('tecnologias') + '">' +
              p.stack.map(function (t) { return '<li class="etiqueta">' + esc(t) + '</li>'; }).join('') +
            '</ul>' +
            galeria +
            creditos +
            links +
          '</div>' +
        '</div>' +
      '</li>';
    }).join('');

    return '<div class="pagina">' + cabecalho + '<ul class="projetos-lista">' + itens + '</ul></div>';
  }

  // Abre um projeto e fecha o que estava aberto (mesmo comportamento do Angular).
  main.addEventListener('click', function (e) {
    var botao = e.target.closest('.projeto .cabeca');
    if (!botao) return;
    var item = botao.parentElement;
    var abrir = !item.classList.contains('aberto');

    main.querySelectorAll('.projeto.aberto').forEach(function (outro) {
      if (outro !== item) definirAberto(outro, false);
    });
    definirAberto(item, abrir);
  });

  function definirAberto(item, aberto) {
    item.classList.toggle('aberto', aberto);
    item.querySelector('.cabeca').setAttribute('aria-expanded', String(aberto));
    item.querySelector('.detalhes').setAttribute('aria-hidden', String(!aberto));
    item.querySelectorAll('.links a, .galeria a, video').forEach(function (a) { a.tabIndex = aberto ? 0 : -1; });
    var video = item.querySelector('video');
    if (video && !aberto) video.pause();
  }

  /* ------------------------------------------------------------------ */
  /* Página: Pesquisa                                                    */
  /* ------------------------------------------------------------------ */

  function paginaPesquisa() {
    var lista = dados.pesquisas.slice().sort(porAno);

    var itens = lista.map(function (p) {
      return '<article class="pesquisa">' +
        '<div class="meta">' +
          '<span class="ano">' + p.ano + '</span>' +
          '<span class="modalidade">' + esc(p.modalidade) + '</span>' +
        '</div>' +
        '<div class="corpo">' +
          '<h2>' + esc(p.titulo) + '</h2>' +
          '<p class="resumo">' + esc(p.resumo) + '</p>' +
          '<p class="orientacao">' + t('orientacao') + esc(p.orientacao) + '</p>' +
          '<div class="rodape">' +
            '<ul class="etiquetas" aria-label="' + t('palavrasChave') + '">' +
              p.palavrasChave.map(function (k) { return '<li class="etiqueta">' + esc(k) + '</li>'; }).join('') +
            '</ul>' +
            '<span class="situacao" data-viva="' + (p.situacao === 'Em andamento') + '">' + esc(situacao(p.situacao)) + '</span>' +
          '</div>' +
          (p.link ? '<a class="ler" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + t('lerTrabalho') + '</a>' : '') +
        '</div>' +
      '</article>';
    }).join('');

    return '<div class="pagina">' +
      '<header class="pagina-cabecalho">' +
        '<h1>' + t('rotaPesquisa') + '</h1>' +
        '<p>' + t('descPesquisa') + '</p>' +
      '</header>' +
      '<div class="pesquisas-lista">' + itens + '</div>' +
    '</div>';
  }

  /* ------------------------------------------------------------------ */
  /* Página: Certificados                                                */
  /* ------------------------------------------------------------------ */

  function porData(a, b) { return a.dataISO < b.dataISO ? 1 : -1; }

  function paginaCertificados() {
    var lista = dados.certificados.slice().sort(porData);

    var itens = lista.map(function (c) {
      return '<article class="certificado" data-categoria="' + esc(c.categoria) + '">' +
        '<div class="meta">' +
          '<span class="ano">' + esc(c.dataExibicao) + '</span>' +
          '<span class="modalidade">' + esc(t('categorias')[c.categoria] || c.categoria) + '</span>' +
        '</div>' +
        '<div class="corpo">' +
          '<h2>' + esc(c.titulo) + '</h2>' +
          '<p class="orientacao">' + esc(c.instituicao) + '</p>' +
          (c.descricao ? '<p class="resumo">' + esc(c.descricao) + '</p>' : '') +
          (c.arquivo ? '<a class="ler" href="' + esc(c.arquivo) + '" target="_blank" rel="noopener">' + t('verCertificado') + '</a>' : '') +
        '</div>' +
      '</article>';
    }).join('');

    return '<div class="pagina">' +
      '<header class="pagina-cabecalho">' +
        '<h1>' + t('rotaCertificados') + '</h1>' +
        '<p>' + t('descCertificados') + '</p>' +
      '</header>' +
      '<div class="pesquisas-lista">' + itens + '</div>' +
    '</div>';
  }

  /* ------------------------------------------------------------------ */
  /* Página: Contatos                                                    */
  /* ------------------------------------------------------------------ */

  var CAMPOS = {
    nome: { validar: function (v) { return v.trim().length > 0 && v.length <= 120; } },
    email: { validar: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } },
    assunto: { validar: function (v) { return v.trim().length > 0 && v.length <= 150; } },
    mensagem: { validar: function (v) { return v.trim().length >= 10 && v.length <= 3000; } },
  };

  function campo(id, rotulo, tipo, extra, erro) {
    var controle = tipo === 'textarea'
      ? '<textarea id="' + id + '" name="' + id + '" rows="6" aria-describedby="erro-' + id + '"></textarea>'
      : '<input id="' + id + '" name="' + id + '" type="' + tipo + '" ' + (extra || '') + ' aria-describedby="erro-' + id + '">';
    return '<div class="campo">' +
      '<label for="' + id + '">' + rotulo + '</label>' + controle +
      '<p class="erro" id="erro-' + id + '" hidden>' + erro + '</p>' +
    '</div>';
  }

  function paginaContatos() {
    var c = dados.perfil.contatos;
    return '<div class="pagina">' +
      '<header class="pagina-cabecalho">' +
        '<h1>' + t('rotaContatos') + '</h1>' +
        '<p>' + t('descContatos') + '</p>' +
      '</header>' +
      '<div class="contato-grade">' +
        '<div class="contato-area">' + formularioHtml() + '</div>' +
        '<aside aria-labelledby="titulo-canais">' +
          '<h2 id="titulo-canais" class="canais-titulo">' + t('outrosCanais') + '</h2>' +
          '<dl class="canais">' +
            '<div><dt>' + t('email') + '</dt><dd><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></dd></div>' +
            '<div><dt>GitHub</dt><dd><a href="' + esc(c.github) + '" target="_blank" rel="noopener">' + esc(semProtocolo(c.github)) + '</a></dd></div>' +
            '<div><dt>LinkedIn</dt><dd><a href="' + esc(c.linkedin) + '" target="_blank" rel="noopener">' + esc(semProtocolo(c.linkedin)) + '</a></dd></div>' +
            '<div><dt>' + t('lattes') + '</dt><dd><a href="' + esc(c.lattes) + '" target="_blank" rel="noopener">' + t('abrirCurriculo') + '</a></dd></div>' +
          '</dl>' +
        '</aside>' +
      '</div>' +
    '</div>';
  }

  function formularioHtml() {
    return '<form class="contato-form" novalidate>' +
      campo('nome', t('nome'), 'text', 'autocomplete="name"', t('erroNome')) +
      campo('email', t('email'), 'email', 'autocomplete="email"', t('erroEmail')) +
      campo('assunto', t('assunto'), 'text', '', t('erroAssunto')) +
      campo('mensagem', t('mensagem'), 'textarea', '', t('erroMensagem')) +
      '<p class="erro geral" role="alert" hidden></p>' +
      '<button type="submit" class="botao botao-principal">' + t('enviar') + '</button>' +
    '</form>';
  }

  function sucessoHtml(viaEmail) {
    return '<div class="aviso sucesso" role="status">' +
      '<h2>' + (viaEmail ? t('prontaEmail') : t('enviada')) + '</h2>' +
      '<p>' + (viaEmail ? t('textoEmail') : t('textoEnviada')) + '</p>' +
      '<button type="button" class="botao botao-contorno" data-nova>' + t('outraMensagem') + '</button>' +
    '</div>';
  }

  function ligarFormulario() {
    var area = main.querySelector('.contato-area');
    var form = area.querySelector('form');
    var tocados = {};

    function valores() {
      var v = {};
      Object.keys(CAMPOS).forEach(function (k) { v[k] = form.elements[k].value; });
      return v;
    }

    function atualizarCampo(nome, mostrar) {
      var el = form.elements[nome];
      var invalido = !CAMPOS[nome].validar(el.value);
      var exibir = invalido && (mostrar || tocados[nome]);
      el.setAttribute('aria-invalid', String(exibir));
      form.querySelector('#erro-' + nome).hidden = !exibir;
      return !invalido;
    }

    Object.keys(CAMPOS).forEach(function (nome) {
      var el = form.elements[nome];
      el.addEventListener('blur', function () { tocados[nome] = true; atualizarCampo(nome); });
      el.addEventListener('input', function () { tocados[nome] = true; atualizarCampo(nome); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var erroGeral = form.querySelector('.erro.geral');
      erroGeral.hidden = true;

      var primeiroInvalido = null;
      Object.keys(CAMPOS).forEach(function (nome) {
        tocados[nome] = true;
        if (!atualizarCampo(nome, true) && !primeiroInvalido) primeiroInvalido = form.elements[nome];
      });
      if (primeiroInvalido) { primeiroInvalido.focus(); return; }

      var v = valores();
      var endpoint = dados.config && dados.config.formularioEndpoint;

      if (!endpoint) {
        var corpo = v.mensagem + '\n\n— ' + v.nome + ' <' + v.email + '>';
        location.href = 'mailto:' + dados.perfil.contatos.email +
          '?subject=' + encodeURIComponent(v.assunto) +
          '&body=' + encodeURIComponent(corpo);
        mostrarSucesso(true);
        return;
      }

      var botao = form.querySelector('button[type="submit"]');
      botao.disabled = true;
      botao.textContent = t('enviando');

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(v),
      }).then(function (r) {
        if (!r.ok) throw new Error('status ' + r.status);
        mostrarSucesso(false);
      }).catch(function () {
        erroGeral.textContent = t('erroEnvio') + dados.perfil.contatos.email + '.';
        erroGeral.hidden = false;
        botao.disabled = false;
        botao.textContent = t('enviar');
      });
    });

    function mostrarSucesso(viaEmail) {
      area.innerHTML = sucessoHtml(viaEmail);
      area.querySelector('[data-nova]').addEventListener('click', function () {
        area.innerHTML = formularioHtml();
        ligarFormulario();
        area.querySelector('#nome').focus();
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Início                                                              */
  /* ------------------------------------------------------------------ */

  document.querySelectorAll('[data-logo]').forEach(function (el) {
    el.insertAdjacentHTML('afterbegin', logoOrbita({ tamanho: Number(el.getAttribute('data-logo')) }));
  });

  // Textos fixos da moldura (link de pular, menu, rodapé do trilho).
  function montarMoldura() {
    document.querySelector('[data-pular]').textContent = t('pular');
    alternar.textContent = trilho.classList.contains('aberto') ? t('fechar') : t('menu');
    document.querySelector('.trilho-rodape').innerHTML =
      esc(dados.perfil.nome) + '<br>' + esc(dados.perfil.localizacao) +
      '<br><a class="link-identidade" href="identidade.html">' + t('identidade') + '</a>';
    montarMenu();
  }

  usarIdioma(pref ? pref.idioma() : 'pt');
  montarMoldura();
  window.addEventListener('hashchange', navegar);
  navegar();

  if (pref) {
    pref.aoMudarIdioma(function (novo) {
      usarIdioma(novo);
      montarMoldura();
      navegar(true);
    });
  }
})();
