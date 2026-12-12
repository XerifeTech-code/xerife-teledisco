// Interface do Xerife TeleDisco (sem Node: só window.api via preload)
import { t, dict, setLang, applyI18n } from './i18n.js';

const $ = (id) => document.getElementById(id);
const api = window.api;
let estado = null;
let telaAtual = 'unidade';
let aba = 'qr';
let qrPedido = false;

applyI18n();
const optLang = $('optLang');
if (optLang) {
  optLang.addEventListener('change', () => {
    setLang(optLang.value);
    if (estado) render(estado);
    if (conversas) desenharConversas();
  });
}

const fmt = (b) => {
  const u = dict().units;
  if (!b) return '0 ' + u[0];
  const i = Math.min(Math.floor(Math.log(b) / Math.log(1024)), u.length - 1);
  return (b / 1024 ** i).toFixed(i ? 1 : 0).replace('.', ',') + ' ' + u[i];
};

function toast(msg, erro) {
  const tEl = $('toast');
  tEl.textContent = msg; tEl.className = 'toast' + (erro ? ' erro' : '');
  clearTimeout(toast.t); toast.t = setTimeout(() => tEl.classList.add('oculto'), erro ? 7000 : 3500);
}

async function chamar(botao, fn, ...args) {
  if (botao) botao.disabled = true;
  const erroEl = botao && botao.closest('.cartao') ? botao.closest('.cartao').querySelector('.erro-inline') : null;
  if (erroEl) erroEl.classList.add('oculto');
  try {
    const r = await api[fn](...args);
    if (!r.ok) { toast(r.error, true); if (erroEl) { erroEl.textContent = r.error; erroEl.classList.remove('oculto'); } return null; }
    return r.data === undefined ? true : r.data;
  } finally { if (botao) botao.disabled = false; }
}

function mostrar(id) {
  for (const s of document.querySelectorAll('.tela')) s.classList.toggle('oculto', s.id !== id);
}

function render(s) {
  estado = s;
  const loc = dict().locale;
  const logado = s.status === 'conectado' || s.status === 'montado';
  document.querySelector('nav').classList.toggle('oculto', !logado);
  $('usuario').innerHTML = s.user ? `${t('connected_as')}<br><b></b>` : '';
  if (s.user) $('usuario').querySelector('b').textContent = s.user.name || s.user.phone;

  $('semChave').classList.toggle('oculto', !!s.hasApi);
  if (!logado) {
    mostrar('telaLogin');
    const reconectando = s.status === 'reconectando';
    $('passoReconectando').classList.toggle('oculto', !reconectando);
    $('dicaReconectando').textContent = s.semRede ? t('reconnecting_offline') : t('reconnecting_hint');
    const inicio = s.status === 'desconectado' || s.status === 'aguardando-qr';
    $('abas').classList.toggle('oculto', !inicio);
    $('passoQr').classList.toggle('oculto', !(inicio && aba === 'qr'));
    $('passoTel').classList.toggle('oculto', !(inicio && aba === 'tel'));
    $('passoCod').classList.toggle('oculto', s.status !== 'aguardando-codigo');
    $('passoSenha').classList.toggle('oculto', s.status !== 'aguardando-senha');
    document.querySelectorAll('.aba').forEach((x) => x.classList.toggle('ativo', x.dataset.aba === aba));
    if (s.qr) { $('qrImg').src = s.qr.dataUrl; $('qrCarregando').classList.add('oculto'); }
    else { $('qrImg').removeAttribute('src'); $('qrCarregando').classList.remove('oculto'); }
    if (s.hasApi && aba === 'qr' && s.status === 'desconectado' && !qrPedido) { qrPedido = true; api.qrIniciar(); }
    if (s.status === 'aguardando-qr') qrPedido = true;
  } else {
    qrPedido = false;
    mostrar({ unidade: 'telaUnidade', sync: 'telaSync', opcoes: 'telaOpcoes', registro: 'telaRegistro' }[telaAtual]);
    renderSync(s.sync);
  }

  // painel da unidade
  const m = s.mounted;
  $('disco').classList.toggle('montado', !!m);
  $('discoTitulo').textContent = m ? `TeleDisco (${m.letter}:)` : 'TeleDisco';
  $('discoSub').textContent = m ? t('mounted_sub') : (logado ? t('ready_to_mount') : t('disconnected'));
  $('discoUso').textContent = t('used_unlimited', { used: fmt(s.stats.bytes) });
  $('btMontar').classList.toggle('oculto', !!m);
  $('btAbrir').classList.toggle('oculto', !m);
  $('btDesmontar').classList.toggle('oculto', !m);
  $('letra').disabled = !!m;
  const sel = $('letra');
  const letras = [...new Set([...(m ? [m.letter] : []), ...s.freeLetters])].sort();
  const atual = m ? m.letter : (sel.value || s.letter);
  if (sel.dataset.l !== letras.join()) {
    sel.innerHTML = letras.map((L) => `<option value="${L}">${L}:</option>`).join('');
    sel.dataset.l = letras.join();
  }
  sel.value = letras.includes(atual) ? atual : (letras.includes(s.letter) ? s.letter : letras[letras.length - 1] || '');
  $('nArq').textContent = s.stats.files.toLocaleString(loc);
  $('nPastas').textContent = s.stats.dirs.toLocaleString(loc);
  $('nUso').textContent = fmt(s.stats.bytes);
  $('nModo').textContent = m ? (m.mode === 'rclone' ? t('mode_full') : t('mode_native')) : '—';
  $('avisoWinfsp').classList.toggle('oculto', s.winfsp);
  const nomeCanal = $('nomeCanal');
  if (s.channel && nomeCanal) nomeCanal.textContent = s.channel.title;
  const mi = s.miniaturas;
  $('infoMiniaturas').textContent = !mi || !mi.ligado ? t('thumbs_off') : !s.mounted ? t('thumbs_wait_mount')
    : mi.total ? t('thumbs_progress', { done: mi.feitos.toLocaleString(loc), total: mi.total.toLocaleString(loc), suffix: mi.rodando ? t('thumbs_preparing') : mi.feitos >= mi.total ? ' ✓' : '' }) : (mi.ativo ? t('thumbs_starting') : '');
  $('infoPrevias').textContent = s.previas ? t('previews_usage', { used: fmt(s.previas.bytes), max: fmt(s.previas.limite), count: s.previas.arquivos.toLocaleString(loc) }) : (s.cachePreviasMB === 0 ? t('previews_off') : '');
  $('infoPastaCache').textContent = s.pastaCache || '';
  renderCifra(s.cifra);

  const at = $('atividade');
  if (!s.activity.length) at.innerHTML = `<p class="vazio">${t('no_transfers')}</p>`;
  else {
    at.innerHTML = '';
    for (const a of s.activity) {
      const pct = a.total ? Math.min(100, (a.done / a.total) * 100) : 0;
      const el = document.createElement('div');
      el.className = 'item';
      el.innerHTML = `<span class="tipo"></span><span class="nome"></span><span></span><div class="barra"><i style="width:${pct.toFixed(1)}%"></i></div>`;
      el.children[0].textContent = a.type === 'enviando' ? t('type_upload') : (a.type === 'baixando' || a.type === 'recebendo') ? t('type_download') : a.type;
      el.children[1].textContent = a.name;
      el.children[2].textContent = a.total ? `${fmt(a.done)} / ${fmt(a.total)}` : fmt(a.done);
      at.appendChild(el);
    }
  }
  const log = $('log');
  const fim = log.scrollTop + log.clientHeight >= log.scrollHeight - 10;
  log.textContent = s.log.join('\n');
  if (fim) log.scrollTop = log.scrollHeight;
}

// ---------- eventos ----------
document.querySelectorAll('.nav').forEach((b) => b.addEventListener('click', async () => {
  document.querySelectorAll('.nav').forEach((x) => x.classList.toggle('ativo', x === b));
  telaAtual = b.dataset.tela;
  if (telaAtual === 'opcoes') carregarOpcoes();
  if (telaAtual === 'sync' && !conversas) carregarConversas();
  if (estado) render(estado);
}));

$('lnkYt').onclick = (e) => { e.preventDefault(); api.abrirLink('yt'); };
$('lnkTg').onclick = (e) => { e.preventDefault(); api.abrirLink('tg'); };
function normalizaTelefone(p) {
  let s = String(p || '').trim();
  const temMais = s.startsWith('+') || s.startsWith('00');
  let d = s.replace(/[^0-9]/g, '');
  if (s.startsWith('00')) d = d.slice(2);
  if (!temMais) { d = d.replace(/^0+/, ''); if (d.length === 10 || d.length === 11) d = '55' + d; }
  if (d.startsWith('55')) {
    d = '55' + d.slice(2).replace(/^0+/, '');
    const resto = d.slice(2);
    if (resto.length !== 10 && resto.length !== 11) return null;
  }
  if (d.length < 8) return null;
  return '+' + d;
}

const previa = () => { const v = $('tel').value.trim(); const n = normalizaTelefone(v); $('telPrevia').textContent = v ? (n ? t('phone_preview_ok') + n : t('phone_preview_bad')) : ''; };
$('tel').addEventListener('input', previa);
document.querySelectorAll('.aba').forEach((b) => b.addEventListener('click', () => {
  aba = b.dataset.aba;
  document.querySelectorAll('.aba').forEach((x) => x.classList.toggle('ativo', x === b));
  if (aba === 'tel') { api.qrCancelar(); setTimeout(() => $('tel').focus(), 50); }
  else qrPedido = false;
  if (estado) render(estado);
}));
api.aoErro((m) => { toast(m, true); qrPedido = aba === 'qr'; setTimeout(() => { qrPedido = false; if (estado) render(estado); }, 5000); });
$('btCodigo').onclick = async () => {
  const r = await chamar($('btCodigo'), 'enviarCodigo', $('tel').value);
  if (r) { $('dicaCod').textContent = r.viaApp ? t('code_via_app') : t('code_via_sms'); setTimeout(() => $('cod').focus(), 50); }
};
$('btVoltarTel').onclick = () => { aba = 'tel'; render({ ...estado, status: 'desconectado' }); };
$('btEntrar').onclick = async () => {
  const r = await chamar($('btEntrar'), 'entrar', $('cod').value);
  if (r && !r.needPassword) toast(t('toast_connected'));
  if (r && r.needPassword) setTimeout(() => $('senha').focus(), 50);
};
$('btSenha').onclick = async () => {
  const r = await chamar($('btSenha'), 'senha', $('senha').value);
  $('senha').value = '';
  if (r) toast(t('toast_connected'));
};
for (const [inp, bt] of [['tel', 'btCodigo'], ['cod', 'btEntrar'], ['senha', 'btSenha']]) {
  $(inp).addEventListener('keydown', (e) => { if (e.key === 'Enter') $(bt).click(); });
}

$('btMontar').onclick = async () => {
  toast(t('toast_mounting'));
  if (await chamar($('btMontar'), 'montar', $('letra').value)) toast(t('toast_mounted'));
};
$('btAbrir').onclick = () => api.abrirUnidade();
$('btOutraConta').onclick = () => { qrPedido = false; api.pararReconexao(); };
$('btWinfsp').onclick = async () => { toast(t('toast_winfsp_installing')); if (await chamar($('btWinfsp'), 'instalarWinfsp')) toast(t('toast_winfsp_done')); };
$('btDesmontar').onclick = () => chamar($('btDesmontar'), 'desmontar');
$('letra').addEventListener('focus', () => api.letras());

let pastaCacheEscolhida;
const modoEscolhido = () => (document.querySelector('input[name=modoEnvio]:checked') || {}).value || 'direto';
const atualizaModo = () => $('lblCache').classList.toggle('oculto', modoEscolhido() !== 'cache');
document.querySelectorAll('input[name=modoEnvio]').forEach((r) => r.addEventListener('change', atualizaModo));
async function carregarOpcoes() {
  const o = await chamar(null, 'opcoes');
  if (!o) return;
  $('optAutoMount').checked = o.autoMount;
  $('optAutoStart').checked = o.autoStart;
  $('optCache').value = o.cacheSizeGB;
  $('optMiniaturas').checked = o.miniaturas;
  document.querySelectorAll('input[name=modoEnvio]').forEach((r) => { r.checked = r.value === o.modoEnvio; });
  const sel = $('optPrevias');
  if (![...sel.options].some((x) => Number(x.value) === o.cachePreviasMB)) sel.add(new Option(`${o.cachePreviasMB} MB`, String(o.cachePreviasMB)));
  sel.value = String(o.cachePreviasMB);
  pastaCacheEscolhida = undefined;
  $('infoPastaCache').textContent = o.pastaCache;
  atualizaModo();
}
$('btPastaCache').onclick = async () => {
  const p = await chamar($('btPastaCache'), 'escolherPastaCache');
  if (p) { pastaCacheEscolhida = p; $('infoPastaCache').textContent = p + '  ' + t('click_save'); }
};
$('btPastaPadrao').onclick = () => { pastaCacheEscolhida = ''; $('infoPastaCache').textContent = t('default_folder_save'); };
$('btSalvarOpc').onclick = async () => {
  const o = { autoMount: $('optAutoMount').checked, autoStart: $('optAutoStart').checked, cacheSizeGB: Number($('optCache').value), miniaturas: $('optMiniaturas').checked, modoEnvio: modoEscolhido(), cachePreviasMB: Number($('optPrevias').value) };
  if (pastaCacheEscolhida !== undefined) o.pastaCache = pastaCacheEscolhida;
  const r = await chamar($('btSalvarOpc'), 'salvarOpcoes', o);
  if (!r) return;
  pastaCacheEscolhida = undefined;
  toast(r.remontar === 'feito' ? t('toast_saved_remounted') : r.remontar === 'depois' ? t('toast_saved_later') : t('toast_saved'));
  carregarOpcoes();
};

// ---------- criptografia opcional ----------
function renderCifra(c) {
  if (!c) return;
  $('cifraNova').classList.toggle('oculto', c.existe);
  $('cifraDesbloq').classList.toggle('oculto', !c.precisaSenha);
  $('cifraAtiva').classList.toggle('oculto', !(c.existe && c.desbloqueada));
  if (document.activeElement !== $('optCifrar')) $('optCifrar').checked = c.ligado;
  $('cifraStatus').textContent = !c.existe ? t('crypto_status_off')
    : c.precisaSenha ? t('crypto_status_locked')
    : c.ligado ? t('crypto_status_on') : t('crypto_status_paused');
}
const limpaSenhas = () => ['cifraSenha1', 'cifraSenha2', 'cifraSenhaDesbloq', 'cifraAtual', 'cifraNova1', 'cifraNova2'].forEach((id) => { $(id).value = ''; });
$('btCifraLigar').onclick = async () => {
  if ($('cifraSenha1').value.length < 6) return toast(t('toast_crypto_short'), true);
  if ($('cifraSenha1').value !== $('cifraSenha2').value) return toast(t('toast_crypto_mismatch'), true);
  if (!confirm(t('confirm_crypto_enable'))) return;
  if (await chamar($('btCifraLigar'), 'cifraLigar', $('cifraSenha1').value)) { limpaSenhas(); toast(t('toast_crypto_enabled')); }
};
$('btCifraDesbloq').onclick = async () => {
  if (await chamar($('btCifraDesbloq'), 'cifraDesbloquear', $('cifraSenhaDesbloq').value)) { limpaSenhas(); toast(t('toast_crypto_unlocked')); }
};
$('optCifrar').onchange = async () => {
  const r = await chamar(null, $('optCifrar').checked ? 'cifraLigar' : 'cifraDesligar', '');
  if (r) toast($('optCifrar').checked ? t('toast_crypto_on') : t('toast_crypto_off'));
};
$('btCifraTrocar').onclick = async () => {
  if ($('cifraNova1').value !== $('cifraNova2').value) return toast(t('toast_crypto_mismatch'), true);
  if (await chamar($('btCifraTrocar'), 'cifraTrocar', $('cifraAtual').value, $('cifraNova1').value)) { limpaSenhas(); toast(t('toast_crypto_changed')); }
};
$('btBackup').onclick = async () => { if (await chamar($('btBackup'), 'backup')) toast(t('toast_backup_ok')); };
$('btDados').onclick = () => api.abrirDados();
$('btLimparPrevias').onclick = async () => { if (await chamar($('btLimparPrevias'), 'limparPrevias')) toast(t('toast_previews_cleared')); };
$('btSair').onclick = async () => {
  if (!confirm(t('confirm_logout'))) return;
  await chamar($('btSair'), 'sair');
};

// ---------- sincronização ----------
let conversas = null;
const quando = (ts) => (ts ? new Date(ts).toLocaleString(dict().locale, { dateStyle: 'short', timeStyle: 'short' }) : '');
function renderSync(sy) {
  if (!sy) return;
  const st = $('syncStatus');
  if (sy.rodando) {
    const p = sy.progresso;
    st.textContent = p ? t('sync_running', { chat: p.conversa, seen: p.vistos, added: p.novos }) : t('sync_running_generic');
  } else if (sy.ultimo) st.textContent = t('sync_last', { when: quando(sy.ultimo), count: sy.marcadas });
  else st.textContent = sy.marcadas ? t('sync_ready', { count: sy.marcadas }) : t('sync_empty_hint');
  $('syncBarra').classList.toggle('oculto', !sy.rodando);
  $('btSincronizar').disabled = !!sy.rodando;
  if (document.activeElement !== $('optSyncAuto')) $('optSyncAuto').checked = sy.auto;
  if (!agendaMexida) {
    $('syncModo').value = sy.modo;
    const si = $('syncIntervalo');
    if (![...si.options].some((x) => Number(x.value) === sy.intervaloMin)) si.add(new Option(`${sy.intervaloMin} min`, String(sy.intervaloMin)));
    si.value = String(sy.intervaloMin);
    $('syncHorario').value = sy.horario;
    atualizaAgenda();
  }
  $('syncProxima').textContent = !sy.auto ? t('sync_auto_off') : !sy.marcadas ? t('sync_auto_none') : sy.proxima ? t('sync_next', { when: quando(Math.max(sy.proxima, Date.now())) }) : '';
  desenharPastas(sy.pastas || []);
}
let pastasAssin = '';
function desenharPastas(lista) {
  const assin = JSON.stringify(lista) + ':' + dict().locale;
  if (assin === pastasAssin) return;
  pastasAssin = assin;
  const el = $('listaPastas');
  if (!lista.length) { el.innerHTML = `<p class="vazio">${t('sync_no_folders')}</p>`; return; }
  el.innerHTML = '';
  for (const p of lista) {
    const row = document.createElement('div');
    row.className = 'conv';
    row.innerHTML = '<span class="t"></span><span class="tag"></span>';
    row.querySelector('.t').textContent = p.path.slice(1) + (p.title && p.title !== p.path.slice(1) ? `  (${p.title})` : '');
    row.querySelector('.tag').textContent = p.apagado ? t('folder_deleted_tg') : p.off ? t('folder_off') : t('folder_synced', { count: p.arquivos });
    if (p.off && !p.apagado) {
      const b = document.createElement('button');
      b.className = 'sec'; b.textContent = t('folder_restore');
      b.onclick = async () => { if (await chamar(b, 'reativarPasta', p.chave)) toast(t('folder_restored')); };
      row.appendChild(b);
    }
    el.appendChild(row);
  }
}
function desenharConversas() {
  const lista = $('listaConv');
  const f = $('filtroConv').value.trim().toLowerCase();
  lista.innerHTML = '';
  const rotulo = { salvas: t('chat_saved'), canal: t('chat_channel'), grupo: t('chat_group') };
  const mostrarLista = conversas.filter((c) => !f || c.title.toLowerCase().includes(f));
  if (!mostrarLista.length) { lista.innerHTML = `<p class="vazio">${t('chats_none')}</p>`; return; }
  for (const c of mostrarLista) {
    const el = document.createElement('label');
    el.className = 'conv';
    el.innerHTML = '<input type="checkbox"><span class="t"></span><span class="tag"></span>';
    el.querySelector('input').checked = c.on;
    el.querySelector('input').onchange = (e) => { c.on = e.target.checked; };
    el.querySelector('.t').textContent = c.title;
    el.querySelector('.tag').textContent = [rotulo[c.kind], c.kind !== 'salvas' && c.criador ? t('chat_yours') : '', c.jaSincronizada ? t('chat_synced') : ''].filter(Boolean).join(' · ');
    lista.appendChild(el);
  }
}
async function carregarConversas() {
  $('listaConv').innerHTML = `<p class="vazio">${t('chats_loading')}</p>`;
  const r = await chamar(null, 'conversas');
  if (!r) { $('listaConv').innerHTML = `<p class="vazio">${t('chats_error')}</p>`; return; }
  conversas = r;
  desenharConversas();
}
const escolha = () => (conversas || []).map(({ key, title, kind, ref, on }) => ({ key, title, kind, ref, on }));
$('filtroConv').addEventListener('input', () => conversas && desenharConversas());
$('btMarcarMeus').onclick = () => { if (!conversas) return; conversas.forEach((c) => { c.on = c.kind === 'salvas' || c.criador; }); desenharConversas(); };
$('btDesmarcar').onclick = () => { if (!conversas) return; conversas.forEach((c) => { c.on = false; }); desenharConversas(); };
$('btSalvarConv').onclick = async () => { if (conversas && await chamar($('btSalvarConv'), 'salvarSync', { conversas: escolha() })) toast(t('toast_choice_saved')); };
$('optSyncAuto').onchange = () => chamar(null, 'salvarSync', { conversas: [], auto: $('optSyncAuto').checked });
let agendaMexida = false;
function atualizaAgenda() {
  $('lblIntervalo').classList.toggle('oculto', $('syncModo').value !== 'intervalo');
  $('lblHorario').classList.toggle('oculto', $('syncModo').value !== 'horario');
}
for (const id of ['syncModo', 'syncIntervalo', 'syncHorario']) $(id).addEventListener('input', () => { agendaMexida = true; atualizaAgenda(); });
$('btSalvarAgenda').onclick = async () => {
  const r = await chamar($('btSalvarAgenda'), 'salvarSync', { conversas: [], auto: $('optSyncAuto').checked, modo: $('syncModo').value, intervaloMin: Number($('syncIntervalo').value), horario: $('syncHorario').value });
  if (r) { agendaMexida = false; toast($('syncModo').value === 'horario' ? t('toast_schedule_daily', { time: $('syncHorario').value }) : t('toast_schedule_saved')); }
};
$('btSincronizar').onclick = async () => {
  if (conversas && !(await chamar($('btSincronizar'), 'salvarSync', { conversas: escolha() }))) return;
  if (conversas && !conversas.some((c) => c.on)) return toast(t('toast_pick_one_chat'), true);
  if (await chamar($('btSincronizar'), 'sincronizar')) toast(t('toast_syncing'));
};
$('btBuscar').onclick = async () => {
  const r = await chamar($('btBuscar'), 'buscarMudancas');
  if (r !== null) toast(r === true ? t('toast_changes_applied') : t('toast_up_to_date'));
};

api.aoMudarEstado(render);
chamar(null, 'estado').then((s) => s && render(s));
