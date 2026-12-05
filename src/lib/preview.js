import { parseCheck } from './checker'

const BOOTSTRAP_CSS = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css'
const BOOTSTRAP_JS = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js'

function safeScript(code) {
  return String(code ?? '').replace(/<\/script/gi, '<\\/script')
}

function safeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
}

const BASE_CSS = `
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; }
  body {
    font-family: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
    color: #111827; background: #ffffff; min-height: 100vh; padding: 18px;
    line-height: 1.55;
  }
  h1,h2,h3,h4 { font-family: Sora, Inter, sans-serif; line-height: 1.2; margin-top: 0; }
  img { max-width: 100%; }
  a { color: #2563eb; }
  .preview-note { font: 12px/1.4 "JetBrains Mono", monospace; color: #64748b; }
  #dev-console {
    position: fixed; left: 0; right: 0; bottom: 0; max-height: 38%; overflow: auto;
    background: #0b1120; color: #d9f99d; border-top: 1px solid #1e293b;
    font: 12px/1.55 "JetBrains Mono", monospace; padding: 10px 12px; margin: 0;
    z-index: 9999; white-space: pre-wrap;
  }
  .preview-empty {
    display: grid; place-items: center; min-height: 45vh; color: #64748b;
    font: 13px "JetBrains Mono", monospace; text-align: center;
  }
`

const CONSOLE_SCRIPT = `
  (function () {
    var out = document.getElementById('dev-console');
    if (!out) return;
    var write = function (kind, args) {
      var line = Array.prototype.map.call(args, function (a) {
        try { return typeof a === 'object' ? JSON.stringify(a) : String(a); } catch (e) { return String(a); }
      }).join(' ');
      out.textContent += (kind ? '[' + kind + '] ' : '') + line + '\\n';
      out.scrollTop = out.scrollHeight;
    };
    ['log','info','warn','error'].forEach(function (m) {
      var original = console[m];
      console[m] = function () { write(m === 'log' ? '' : m, arguments); original && original.apply(console, arguments); };
    });
    window.addEventListener('error', function (e) { write('error', [e.message]); });
    window.addEventListener('unhandledrejection', function (e) { write('promise', [e.reason]); });
  })();
`

/**
 * Construit le document complet affiché dans l'iframe de prévisualisation.
 */
export function buildPreviewDocument({
  code = '',
  language = 'html',
  previewHTML = '',
  previewCSS = '',
  framework = null,
  title = 'Aperçu',
  showConsole = false,
}) {
  const isCss = language === 'css'
  const isJs = language === 'javascript' || language === 'js'
  const body =
    isCss
      ? previewHTML
      : isJs
        ? `${previewHTML || '<div id="app"></div>'}`
        : code || '<div class="preview-empty">Ton code apparaîtra ici…</div>'
  const style = [BASE_CSS, isCss ? previewCSS : '', isCss ? code : ''].filter(Boolean).join('\n')
  const headCdn =
    framework === 'bootstrap'
      ? `<link rel="stylesheet" href="${BOOTSTRAP_CSS}">`
      : framework === 'tailwind'
        ? `<script src="https://cdn.tailwindcss.com"></script>
           <script>window.tailwind && (tailwind.config = { darkMode: 'class', theme: { extend: { fontFamily: { sans: ['Inter','sans-serif'], display: ['Sora','sans-serif'] } } } })</script>`
        : ''

  const js = isJs ? `<script>${safeScript(code)}</script>` : ''
  const bootstrapJs = framework === 'bootstrap' ? `<script src="${BOOTSTRAP_JS}"></script>` : ''
  const consoleEl = isJs || showConsole ? '<pre id="dev-console" aria-label="Console"></pre>' : ''
  const consoleScript = isJs || showConsole ? `<script>${CONSOLE_SCRIPT}</script>` : ''

  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${headCdn}
<style>${style}</style>
</head>
<body>
${body}
${consoleEl}
${bootstrapJs}
${consoleScript}
${js}
</body>
</html>`
}

const HARNESS = (runId, checks, userCode) => `
<script>
(function () {
  var RUN_ID = ${safeJson(runId)};
  var CHECKS = ${safeJson(checks)};
  var USER_CODE = ${safeJson(userCode)};
  var logs = [];

  function hexToRgb(hex) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) return String(hex);
    return 'rgb(' + parseInt(h.slice(0,2),16) + ', ' + parseInt(h.slice(2,4),16) + ', ' + parseInt(h.slice(4,6),16) + ')';
  }
  function normalize(value) {
    var v = String(value == null ? '' : value).trim().toLowerCase().replace(/\\s+/g, ' ');
    if (/^#[0-9a-f]{3,6}$/i.test(v)) return hexToRgb(v);
    return v;
  }
  function code() { return String(USER_CODE).toLowerCase(); }
  function all(selector) { try { return Array.from(document.querySelectorAll(selector)); } catch (e) { return []; } }
  function pageText() {
    var clone = document.body.cloneNode(true);
    Array.from(clone.querySelectorAll('script, style')).forEach(function (node) { node.remove(); });
    return String(clone.textContent || '').toLowerCase().replace(/\\s+/g, ' ');
  }
  var BOOLEAN_ATTRIBUTES = ['required','disabled','checked','selected','readonly','multiple','autofocus','hidden','controls','autoplay','loop','muted','playsinline','novalidate','open','default','defer','async','allowfullscreen'];

  async function runOne(c) {
    try {
      switch (c.type) {
        case 'sel': {
          var el = all(c.selector)[0];
          return { ok: !!el, detail: el ? 'Élément trouvé' : 'Aucun élément ' + c.selector + ' trouvé' };
        }
        case 'count': {
          var n = all(c.selector).length;
          return { ok: n >= c.min, detail: n + ' élément(s) trouvé(s), ' + c.min + ' attendu(s)' };
        }
        case 'text': {
          var txt = pageText();
          var okText = txt.includes(String(c.value).toLowerCase().replace(/\\s+/g, ' '));
          return { ok: okText, detail: okText ? 'Texte trouvé' : 'Texte « ' + c.value + ' » introuvable' };
        }
        case 'code': {
          var okCode = code().includes(String(c.value).toLowerCase());
          return { ok: okCode, detail: okCode ? 'Présent dans le code' : '« ' + c.value + ' » absent du code' };
        }
        case 'notcode': {
          var okNot = !code().includes(String(c.value).toLowerCase());
          return { ok: okNot, detail: okNot ? 'Absent, parfait' : '« ' + c.value + ' » est encore présent' };
        }
        case 'attr': {
          var elA = all(c.selector)[0];
          var rawA = elA ? elA.getAttribute(c.attr) : null;
          var isBoolean = BOOLEAN_ATTRIBUTES.indexOf(String(c.attr).toLowerCase()) !== -1;
          var okA = !!elA && rawA !== null && (isBoolean || !!String(rawA).trim());
          return { ok: okA, detail: okA ? 'Attribut rempli' : 'Attribut ' + c.attr + ' manquant ou vide' };
        }
        case 'attrval': {
          var elV = all(c.selector)[0];
          var okV = !!elV && String(elV.getAttribute(c.attr) || '') === String(c.value);
          return { ok: okV, detail: okV ? 'Valeur correcte' : 'Valeur attendue : ' + c.value };
        }
        case 'css': {
          var elC = all(c.selector)[0];
          if (!elC) return { ok: false, detail: 'Élément ' + c.selector + ' introuvable' };
          var actual = getComputedStyle(elC).getPropertyValue(c.prop);
          var okC = normalize(actual) === normalize(c.expected);
          return { ok: okC, detail: 'Valeur calculée : ' + (actual || '(vide)') + ' — attendu : ' + c.expected };
        }
        case 'csscontains': {
          var elCC = all(c.selector)[0];
          if (!elCC) return { ok: false, detail: 'Élément ' + c.selector + ' introuvable' };
          var actualCC = getComputedStyle(elCC).getPropertyValue(c.prop);
          var okCC = normalize(actualCC).includes(normalize(c.expected));
          return { ok: okCC, detail: 'Valeur calculée : ' + (actualCC || '(vide)') + ' — doit contenir : ' + c.expected };
        }
        case 'class': {
          var okClass = all('*').some(function (el) { return el.classList && el.classList.contains(c.value); });
          return { ok: okClass, detail: okClass ? 'Classe utilisée' : 'Classe ' + c.value + ' absente' };
        }
        case 'output': {
          var okOut = logs.join('\\n').toLowerCase().includes(String(c.value).toLowerCase());
          return { ok: okOut, detail: okOut ? 'Sortie trouvée' : 'La console ne contient pas « ' + c.value + ' »' };
        }
        case 'js': {
          var value = (0, eval)(c.expr);
          if (value && typeof value.then === 'function') value = await value;
          var okJs = JSON.stringify(value) === JSON.stringify(c.expected);
          return { ok: okJs, detail: 'Résultat : ' + JSON.stringify(value) + ' — attendu : ' + JSON.stringify(c.expected) };
        }
        default:
          return { ok: false, detail: 'Règle inconnue' };
      }
    } catch (e) {
      return { ok: false, detail: 'Erreur : ' + (e && e.message ? e.message : String(e)) };
    }
  }

  var originalLog = console.log;
  console.log = function () {
    try { logs.push(Array.prototype.map.call(arguments, function (a) { return typeof a === 'object' ? JSON.stringify(a) : String(a); }).join(' ')); } catch (e) {}
    originalLog && originalLog.apply(console, arguments);
  };

  setTimeout(async function () {
    var results = [];
    for (var i = 0; i < CHECKS.length; i++) results.push(await runOne(CHECKS[i]));
    parent.postMessage({ source: 'initiadev', type: 'CHECK_RESULT', runId: RUN_ID, results: results }, '*');
  }, 380);
})();
</script>
`

/**
 * Document isolé qui exécute le code de l'apprenant et renvoie le résultat
 * de chaque règle à la fenêtre principale via postMessage.
 */
export function buildCheckDocument({
  code,
  language = 'html',
  previewHTML = '',
  previewCSS = '',
  framework = null,
  checks = [],
  runId,
}) {
  const userChecks = checks.map(parseCheck)
  const isCss = language === 'css'
  const isJs = language === 'javascript' || language === 'js'
  const body = isCss ? previewHTML : isJs ? previewHTML || '<div id="app"></div>' : code
  const style = [BASE_CSS, isCss ? previewCSS : '', isCss ? code : ''].filter(Boolean).join('\n')
  const headCdn =
    framework === 'bootstrap'
      ? `<link rel="stylesheet" href="${BOOTSTRAP_CSS}">`
      : framework === 'tailwind'
        ? `<script src="https://cdn.tailwindcss.com"></script>
           <script>window.tailwind && (tailwind.config = { darkMode: 'class' })</script>`
        : ''
  const js = isJs ? `<script>${safeScript(code)}</script>` : ''
  const bootstrapJs = framework === 'bootstrap' ? `<script src="${BOOTSTRAP_JS}"></script>` : ''

  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${headCdn}<style>${style}</style></head>
<body>${body}${bootstrapJs}${js}${HARNESS(runId, userChecks, code)}</body></html>`
}

function projectCdn(framework) {
  if (framework === 'bootstrap') return `<link rel="stylesheet" href="${BOOTSTRAP_CSS}">`
  if (framework === 'tailwind') {
    return `<script src="https://cdn.tailwindcss.com"></script>
      <script>window.tailwind && (tailwind.config = { darkMode: 'class' })</script>`
  }
  return ''
}

/**
 * Aperçu d'un projet multi-fichiers (HTML + CSS + JS).
 */
export function buildProjectDocument({
  html = '',
  css = '',
  js = '',
  framework = null,
  title = 'Aperçu',
  showConsole = false,
}) {
  const bootstrapJs = framework === 'bootstrap' ? `<script src="${BOOTSTRAP_JS}"></script>` : ''
  const consoleEl = showConsole ? '<pre id="dev-console" aria-label="Console"></pre>' : ''
  const consoleScript = showConsole ? `<script>${CONSOLE_SCRIPT}</script>` : ''
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${projectCdn(framework)}
<style>${[BASE_CSS, css].filter(Boolean).join('\n')}</style>
</head>
<body>
${html || '<div class="preview-empty">Ton projet apparaîtra ici…</div>'}
${bootstrapJs}
${consoleEl}
${consoleScript}
<script>${safeScript(js)}</script>
</body>
</html>`
}

/**
 * Document isolé pour vérifier un projet multi-fichiers.
 * Les règles portent sur le DOM rendu, le CSS calculé et le code combiné.
 */
export function buildProjectCheckDocument({
  html = '',
  css = '',
  js = '',
  framework = null,
  checks = [],
  runId,
}) {
  const userChecks = checks.map(parseCheck)
  const combined = `<!-- HTML -->\n${html}\n/* CSS */\n${css}\n// JS\n${js}`
  const bootstrapJs = framework === 'bootstrap' ? `<script src="${BOOTSTRAP_JS}"></script>` : ''
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${projectCdn(framework)}<style>${[BASE_CSS, css].filter(Boolean).join('\n')}</style></head>
<body>${html}${bootstrapJs}<script>${safeScript(js)}</script>${HARNESS(runId, userChecks, combined)}</body></html>`
}
