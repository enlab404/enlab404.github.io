/*
 * Tema (escuro/claro) e idioma (pt/en), usados pelas duas páginas.
 * Carregado no <head>, antes do CSS ser aplicado, para a página já abrir no tema e idioma certos.
 * A escolha fica salva no navegador do visitante.
 *
 * Em qualquer elemento com o atributo data-preferencias, monta os botões de tema e idioma.
 * Outras partes do site ouvem a troca de idioma com ENLAB_PREF.aoMudarIdioma(funcao).
 */
(function () {
  'use strict';

  var raiz = document.documentElement;
  var CHAVE_TEMA = 'enlab-tema';
  var CHAVE_IDIOMA = 'enlab-idioma';
  var COR_BARRA = { escuro: '#05070D', claro: '#F2F5FA' };

  function ler(chave) {
    try { return localStorage.getItem(chave); } catch (e) { return null; }
  }
  function gravar(chave, valor) {
    try { localStorage.setItem(chave, valor); } catch (e) { /* navegação privada: só não salva */ }
  }

  var tema = ler(CHAVE_TEMA) === 'claro' ? 'claro' : 'escuro';
  var idioma = ler(CHAVE_IDIOMA) === 'en' ? 'en' : 'pt';
  var ouvintes = [];

  var TEXTOS = {
    pt: {
      grupo: 'Preferências de exibição',
      paraClaro: 'Mudar para o tema claro',
      paraEscuro: 'Mudar para o tema escuro',
      idioma: 'Idioma',
    },
    en: {
      grupo: 'Display preferences',
      paraClaro: 'Switch to light theme',
      paraEscuro: 'Switch to dark theme',
      idioma: 'Language',
    },
  };

  var ICONE_SOL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
  var ICONE_LUA = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';

  function aplicarTema() {
    raiz.setAttribute('data-tema', tema);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', COR_BARRA[tema]);
    // Imagens com versão para fundo claro (data-claro) trocam junto com o tema.
    document.querySelectorAll('img[data-claro]').forEach(function (img) {
      if (!img.hasAttribute('data-escuro')) img.setAttribute('data-escuro', img.getAttribute('src'));
      img.setAttribute('src', img.getAttribute(tema === 'claro' ? 'data-claro' : 'data-escuro'));
    });
  }

  function aplicarIdioma() {
    raiz.setAttribute('lang', idioma === 'en' ? 'en' : 'pt-BR');
  }

  function montarControles() {
    var t = TEXTOS[idioma];
    var botaoTema = tema === 'escuro'
      ? '<button type="button" class="pref-botao" data-pref="tema" aria-label="' + t.paraClaro + '" title="' + t.paraClaro + '">' + ICONE_SOL + '</button>'
      : '<button type="button" class="pref-botao" data-pref="tema" aria-label="' + t.paraEscuro + '" title="' + t.paraEscuro + '">' + ICONE_LUA + '</button>';
    var botoesIdioma = '<span class="pref-idioma" role="group" aria-label="' + t.idioma + '">' +
      '<button type="button" data-pref="pt" lang="pt-BR" aria-label="Português" aria-pressed="' + (idioma === 'pt') + '">PT</button>' +
      '<button type="button" data-pref="en" lang="en" aria-label="English" aria-pressed="' + (idioma === 'en') + '">EN</button>' +
    '</span>';

    document.querySelectorAll('[data-preferencias]').forEach(function (caixa) {
      caixa.setAttribute('role', 'group');
      caixa.setAttribute('aria-label', t.grupo);
      caixa.innerHTML = botaoTema + botoesIdioma;
    });
  }

  function devolverFoco(pref) {
    // Os botões são recriados a cada troca; o foco volta para o equivalente que o usuário acionou.
    var ativo = document.activeElement;
    var caixa = ativo && ativo.closest && ativo.closest('[data-preferencias]');
    montarControles();
    if (caixa) {
      var novo = caixa.querySelector('[data-pref="' + pref + '"]');
      if (novo) novo.focus();
    }
  }

  function definirTema(novo) {
    tema = novo === 'claro' ? 'claro' : 'escuro';
    gravar(CHAVE_TEMA, tema);
    aplicarTema();
  }

  function definirIdioma(novo) {
    novo = novo === 'en' ? 'en' : 'pt';
    if (novo === idioma) return;
    idioma = novo;
    gravar(CHAVE_IDIOMA, idioma);
    aplicarIdioma();
    ouvintes.forEach(function (fn) { fn(idioma); });
  }

  document.addEventListener('click', function (e) {
    var botao = e.target.closest && e.target.closest('[data-preferencias] [data-pref]');
    if (!botao) return;
    var pref = botao.getAttribute('data-pref');
    if (pref === 'tema') definirTema(tema === 'escuro' ? 'claro' : 'escuro');
    else definirIdioma(pref);
    devolverFoco(pref);
  });

  aplicarTema();
  aplicarIdioma();

  document.addEventListener('DOMContentLoaded', function () {
    aplicarTema(); // agora as imagens com data-claro já existem
    montarControles();
  });

  window.ENLAB_PREF = {
    idioma: function () { return idioma; },
    tema: function () { return tema; },
    aoMudarIdioma: function (fn) { ouvintes.push(fn); },
  };
})();
