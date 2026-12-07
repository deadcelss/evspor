// ===== EvSpor — ana uygulama =====
'use strict';
const KEY = 'evspor_v1';
const $ = s => document.querySelector(s);
const GUN_AD = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
const GUN_UZUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const EKIP_AD = { dambil: 'Dambıl', bant: 'Direnç bandı', barfiks: 'Barfiks barı', bank: 'Bank / sehpa' };

// ---------- Durum ----------
let S = load();
function defState() {
  return { profil: null, levels: {}, agirlik: {}, artir: {}, zorSay: {}, hacim: 0, kolaySay: 0,
    logs: [], kilo: [], olcu: [], yemek: {}, su: {}, ozelYemek: [], aktif: null, degis: {} };
}
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) return Object.assign(defState(), d); } catch (e) {}
  return defState();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Kaydedilemedi: depolama dolu olabilir'); } }

// ---------- Yardımcılar ----------
const pad = n => String(n).padStart(2, '0');
const ds = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ds(new Date());
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const dow = d => (d.getDay() + 6) % 7; // 0 = Pazartesi
function weekStart(d = new Date()) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - dow(x)); return x; }
function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
const r0 = n => Math.round(n);
const r1 = n => Math.round(n * 10) / 10;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(m, ms = 2600) { const t = $('#toast'); t.innerHTML = m; t.classList.remove('hidden'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.add('hidden'), ms); }
function ytUrl(ex) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent((ex.yt || ex.ad) + ' nasıl yapılır'); }
function animHtml(ex, cls = '') {
  if (!ex.img) return `<div class="exanim noimg ${cls}"></div>`;
  const u = IMG_BASE + ex.img + '/';
  return `<div class="exanim ${cls}"><img class="i0" loading="lazy" src="${u}0.jpg" alt="" onerror="this.parentNode.classList.add('noimg')"><img class="i1" loading="lazy" src="${u}1.jpg" alt=""></div>`;
}
setInterval(() => document.querySelectorAll('.exanim:not(.noimg)').forEach(e => e.classList.toggle('flip')), 1000);

// ---------- Profil hesapları ----------
function hedefler() {
  const p = S.profil; if (!p) return null;
  const kilo = sonKilo() || p.kilo;
  const bmr = 10 * kilo + 6.25 * p.boy - 5 * p.yas + (p.cinsiyet === 'k' ? -161 : 5);
  const akt = { 3: 1.45, 4: 1.5, 5: 1.55, 6: 1.65 }[p.gun] || 1.5;
  const tdee = bmr * akt;
  const fark = { kas: 300, yag: -400, koru: 0 }[p.hedef] ?? 0;
  const kcal = Math.round((tdee + fark) / 50) * 50;
  const pro = Math.round(kilo * (p.hedef === 'yag' ? 2.0 : 1.8));
  const yag = Math.round(kilo * 0.9);
  const kh = Math.max(0, Math.round((kcal - pro * 4 - yag * 9) / 4));
  const su = Math.round((kilo * 35 + 500) / 250) * 250;
  return { bmr: r0(bmr), tdee: r0(tdee), kcal, pro, yag, kh, su, kilo };
}
function sonKilo() { return S.kilo.length ? S.kilo[S.kilo.length - 1].kg : null; }

// ---------- Plan üretici ----------
function hasEkip(list) { return list.every(e => S.profil.ekip[e]); }
function chainFor(pk) { return PATTERN[pk].zincir.find(z => hasEkip(z.ekip)); }
function exFor(pk) {
  const ch = chainFor(pk); const lv = Math.min(S.levels[pk] || 0, ch.list.length - 1);
  return { id: ch.list[lv], lv, max: ch.list.length - 1, ch };
}
function isWeighted(ex) { return ex.ekip.includes('dambil') && !ex.vucut; }
function rangeFor(exId) {
  const ex = EX[exId];
  if (ex.tip === 'sure') return exId === 'dag_tirmanisi' ? [20, 40] : exId === 'havlu_curl' ? [15, 30] : [20, 45];
  if (ex.aralik && isWeighted(ex) && sabitMi()) return ex.aralik;
  if (isWeighted(ex)) return sabitMi() ? [12, 20] : ex.tur === 'bilesik' ? [8, 12] : [10, 15];
  if (ex.ekip.includes('bant')) return ex.tur === 'bilesik' ? [12, 20] : [15, 25];
  if (['patlayici_sinav', 'amuda_sinav', 'yer_hamstring', 'barfiks', 'chinup', 'negatif_barfiks'].includes(exId)) return [3, 8];
  return [8, 15];
}
function restFor(exId) { const ex = EX[exId]; return ex.tur === 'bilesik' ? 90 : 60; }
function planDay(dayKey) {
  const g = GUNLER[dayKey];
  let items = g.kaliplar.map((pk, i) => {
    const sw = swapNow(dayKey, pk); const id = sw || exFor(pk).id;
    let sets = ((g.setler && g.setler[i]) || 3) + (i < 3 ? Math.max(0, S.hacim) : 0) + (i >= 3 ? Math.min(0, S.hacim) : 0);
    return { pk, id, gun: dayKey, swapped: !!sw, sets, range: rangeFor(id), rest: restFor(id) };
  });
  // aynı hareket iki kez çıkarsa ikincisini atla
  const seen = new Set(); items = items.filter(x => (seen.has(x.id) ? false : seen.add(x.id)));
  // süre sınırı
  let guard = 0;
  while (estMin(items) > S.profil.sure && guard++ < 20) {
    const big = [...items].reverse().find(x => x.sets > 2); if (!big) break; big.sets--;
  }
  return items;
}
// ---------- Hareket değiştirme (geri alınabilir) ----------
// S.degis["gun|kalıp"] = [ilk değişiklik, ikinci değişiklik, ...]; geçerli olan sonuncusu
const BOLGE = [
  { ad: 'Göğüs', k: ['yatay_itis', 'egimli_itis', 'gogus_izole', 'p6_gogus1', 'p6_gogus2', 'p6_gogus3', 'p6_fly'], ek: [] },
  { ad: 'Omuz', k: ['dikey_itis', 'yan_omuz', 'arka_omuz', 'p6_omuz', 'p6_omuz2', 'p6_yanomuz', 'p6_yanomuz2', 'p6_arkaomuz', 'p6_arkaomuz2'], ek: [] },
  { ad: 'Arka kol', k: ['triceps', 'p6_triceps', 'p6_triceps2', 'p6_triceps3'], ek: ['dar_sinav'] },
  { ad: 'Sırt', k: ['yatay_cekis', 'tek_kol_cekis', 'dikey_cekis', 'p6_kurek', 'p6_tekkurek', 'p6_lat', 'p6_pullover', 'p6_shrug'], ek: ['superman'] },
  { ad: 'Ön kol', k: ['biceps', 'biceps2', 'p6_biceps', 'p6_cekic', 'p6_biceps2', 'p6_biceps3'], ek: [] },
  { ad: 'Ön bacak', k: ['squat', 'tek_bacak', 'hamle', 'p6_bulgar', 'p6_goblet'], ek: ['ziplamali_squat'] },
  { ad: 'Arka bacak ve kalça', k: ['hinge', 'kopru', 'kalca_izole', 'p6_rdl', 'p6_hamcurl', 'p6_kopru'], ek: [] },
  { ad: 'Baldır', k: ['kalf'], ek: [] },
  { ad: 'Karın', k: ['karin_a', 'karin_b', 'karin_c'], ek: ['mekik', 'dag_tirmanisi'] },
];
const swKey = (gun, pk) => gun + '|' + pk;
function swapStack(gun, pk) { S.degis = S.degis || {}; return S.degis[swKey(gun, pk)] || []; }
function swapNow(gun, pk) { const st = swapStack(gun, pk); const id = st[st.length - 1]; return id && EX[id] && hasEkip(EX[id].ekip) ? id : null; }
function bolgeOf(pk) { return BOLGE.find(b => b.k.includes(pk)); }
function alternatifler(gun, pk) {
  const b = bolgeOf(pk); if (!b) return [];
  const ids = new Set(b.ek);
  b.k.forEach(k => PATTERN[k].zincir.forEach(z => z.list.forEach(id => ids.add(id))));
  const gunde = new Set(planDay(gun).map(x => x.id));
  return [...ids].filter(id => EX[id] && hasEkip(EX[id].ekip) && !gunde.has(id));
}
function openSwap(gun, pk) {
  const cur = planDay(gun).find(x => x.pk === pk); if (!cur) return;
  const st = swapStack(gun, pk), orig = exFor(pk).id, b = bolgeOf(pk), alts = alternatifler(gun, pk);
  const prev = st.length > 1 ? st[st.length - 2] : orig;
  modal(`<div class="mhead"><h3>Hareketi değiştir</h3><button class="x" onclick="closeModal()">✕</button></div>
   <div class="sm mut">${esc(GUNLER[gun].ad)} · Bölge: <b>${esc(b ? b.ad : '')}</b></div>
   <div class="card" style="background:var(--card2);margin-top:10px"><div class="xs mut">Şu anki hareket</div><div class="b">${esc(EX[cur.id].ad)}</div>
    ${st.length ? `<div class="xs mut" style="margin-top:8px">Değişiklik geçmişi: ${[orig, ...st].map((id, i) => `${i === st.length ? '<b style="color:var(--tx)">' : ''}${esc(EX[id]?.ad || id)}${i === st.length ? '</b>' : ''}`).join(' → ')}</div>
     <div class="row" style="margin-top:10px"><button class="btn sec small" style="flex:1" onclick="undoSwap('${gun}','${pk}')">↩ Geri al<br><span class="xs mut">${esc(EX[prev].ad)}</span></button>
     ${st.length > 1 ? `<button class="btn sec small" style="flex:1" onclick="resetSwap('${gun}','${pk}')">⟲ Orijinale dön<br><span class="xs mut">${esc(EX[orig].ad)}</span></button>` : ''}</div>` : '<div class="xs mut" style="margin-top:6px">Bu, planın orijinal hareketi.</div>'}
   </div>
   <h3>Aynı bölgeyi çalıştıran hareketler</h3>
   ${alts.length ? alts.map(id => { const ex = EX[id]; return `<div class="exitem"><div class="thumb" onclick="openEx('${id}')">${animHtml(ex).replace('class="exanim', 'style="width:56px;height:56px" class="exanim')}</div>
     <div class="info" onclick="openEx('${id}')"><div class="nm sm">${esc(ex.ad)}${id === orig ? ' <span class="chip">orijinal</span>' : ''}</div><div class="xs mut">${esc(ex.kas)} · ${ex.ekip.length ? ex.ekip.map(e => EKIP_AD[e]).join(', ') : 'Ekipmansız'}</div></div>
     <button class="btn small" onclick="doSwap('${gun}','${pk}','${id}')">Seç</button></div>`; }).join('') : '<p class="sm mut">Elindeki ekipmanla bu bölge için başka hareket yok. Ayarlar\'dan ekipman eklersen seçenek artar.</p>'}
   <div class="xs mut" style="margin-top:10px">Değişiklik bu günün planında kalıcıdır (her hafta geçerli), istediğin zaman geri alabilirsin. Hareketin adına dokunursan nasıl yapıldığını görürsün.</div>`);
}
function doSwap(gun, pk, id) {
  S.degis = S.degis || {}; const k = swKey(gun, pk);
  if (id === exFor(pk).id && !(S.degis[k] || []).length) return closeModal();
  (S.degis[k] = S.degis[k] || []).push(id); save(); applySwapToWorkout(gun, pk);
  toast('Değiştirildi: ' + esc(EX[id].ad)); openSwap(gun, pk); refreshAfterSwap();
}
function undoSwap(gun, pk) {
  const k = swKey(gun, pk); const st = S.degis[k] || []; if (!st.length) return;
  st.pop(); if (!st.length) delete S.degis[k]; save(); applySwapToWorkout(gun, pk);
  toast('Geri alındı: ' + esc(EX[planDay(gun).find(x => x.pk === pk).id].ad)); openSwap(gun, pk); refreshAfterSwap();
}
function resetSwap(gun, pk) {
  if (!confirm('Tüm değişiklikler geri alınıp orijinal harekete dönülsün mü?')) return;
  delete S.degis[swKey(gun, pk)]; save(); applySwapToWorkout(gun, pk); toast('Orijinal harekete dönüldü'); openSwap(gun, pk); refreshAfterSwap();
}
function applySwapToWorkout(gun, pk) {
  // devam eden antrenman bu günse, o hareketi de güncelle
  if (!S.aktif || S.aktif.gun !== gun) return;
  const e = S.aktif.ex.find(x => x.pk === pk); const it = planDay(gun).find(x => x.pk === pk); if (!e || !it || e.id === it.id) return;
  const ex = EX[it.id], prev = lastSets(it.id), kg = isWeighted(ex) ? varsayilanKg(it.id) : null;
  Object.assign(e, { id: it.id, range: it.range, rest: it.rest, sets: e.sets.map((_, i) => ({ r: prev[i]?.r ?? it.range[0], kg, done: false })) });
  save();
}
function refreshAfterSwap() { if (W) renderW(); else render(); }
function swapBtn(gun, pk, swapped) { return `<button class="btn sec small" style="flex:none;padding:6px 9px" title="Hareketi değiştir" onclick="event.stopPropagation();openSwap('${gun}','${pk}')">🔄${swapped ? '<span style="color:var(--warn)">•</span>' : ''}</button>`; }

function estMin(items) {
  let s = 8 * 60 + 5 * 60; // ısınma + soğuma
  items.forEach(x => { const work = EX[x.id].tip === 'sure' ? x.range[1] : x.range[1] * 3.5; s += x.sets * (work + x.rest) + 30; });
  return Math.round(s / 60);
}
function planKey(p = S.profil) { return p.program === '6b' ? '6b' : p.gun; }
function weekPlan() { return DUZEN[planKey()] || DUZEN[5]; }
const sabitMi = () => !!(S.profil && S.profil.sabit && S.profil.ekip.dambil);
const varsayilanKg = id => sabitMi() ? (S.profil.dambilKg || '') : (S.agirlik[id] || '');
function logsOn(dstr) { return S.logs.filter(l => l.tarih === dstr); }
function weekLogs(ws = weekStart()) { const a = ds(ws), b = ds(addDays(ws, 6)); return S.logs.filter(l => l.tarih >= a && l.tarih <= b); }
function nextDayKeyToday() {
  // Bugünün planı; kaçırılan gün varsa bugünün dinlenme günü yerine önerilir
  const plan = weekPlan(); const t = dow(new Date());
  return plan[t];
}
function missedThisWeek() {
  const plan = weekPlan(); const ws = weekStart(); const t = dow(new Date()); const done = weekLogs().map(l => l.gun);
  const res = []; for (let i = 0; i < t; i++) if (plan[i] && !logsOn(ds(addDays(ws, i))).length) res.push(plan[i]);
  // haftada yapılmış gün tiplerini düş
  return res.filter(k => done.filter(x => x === k).length < plan.filter(x => x === k).length);
}

// ---------- Render ----------
let TAB = 'bugun';
function go(tab) { TAB = tab; document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab)); render(); window.scrollTo(0, 0); }
function render() {
  if (!S.profil) return renderOnboard();
  const m = $('#main');
  m.innerHTML = { bugun: vBugun, plan: vPlan, beslenme: vBeslenme, ilerleme: vIlerleme, ogren: vOgren }[TAB]();
  if (TAB === 'ilerleme') drawCharts();
}
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => go(b.dataset.tab));
$('#btnSettings').onclick = () => openSettings();

// ---------- Karşılama ----------
let OB = null;
function renderOnboard() {
  $('#tabs').classList.add('hidden'); $('#btnSettings').classList.add('hidden');
  if (!OB) OB = { ad: '', yas: 23, boy: 188, kilo: 75, cinsiyet: 'e', hedef: 'kas', gun: 5, sure: 90, ekip: { dambil: false, bant: false, barfiks: false, bank: false } };
  $('#main').innerHTML = `
  <div class="card"><h2>Hoş geldin! 💪</h2><p class="mut">Seni biraz tanıyalım. Bu bilgilerle sana özel bir haftalık antrenman planı ve beslenme hedefi hazırlayacağım. Bilgileri sonra Ayarlar'dan değiştirebilirsin.</p></div>
  ${profilForm(OB)}
  <button class="btn full" id="obSave">Planımı Oluştur</button>
  <p class="xs mut" style="margin-top:12px">Bu uygulama genel bilgi verir, doktor ya da antrenör yerine geçmez.</p>`;
  bindProfilForm(OB);
  $('#obSave').onclick = () => {
    readProfilForm(OB);
    if (!OB.yas || !OB.boy || !OB.kilo) return toast('Yaş, boy ve kilo gerekli');
    S.profil = OB; S.mig13 = true; S.kilo.push({ t: today(), kg: OB.kilo }); save();
    $('#tabs').classList.remove('hidden'); $('#btnSettings').classList.remove('hidden');
    go('bugun'); toast('Planın hazır! İlk olarak "Öğren" sekmesindeki temel bilgilere göz at.', 4500);
  };
}
function profilForm(p) {
  const pk = planKey(p);
  const gunOpt = [3, 4, 5, 6, '6b'].map(g => `<label class="opt ${pk === g ? 'on' : ''}" data-gun="${g}"><b>${g === '6b' ? '6 gün · tek bacak günü' : g + ' gün'}</b>${g === 5 ? ' <span class="chip">Yeni başlayanlara</span>' : ''}<div class="xs mut">${DUZEN_ACIKLAMA[g]}</div></label>`).join('');
  return `<div class="card col">
    <h3>Kişisel bilgiler</h3>
    <label class="sm">Adın (isteğe bağlı)<input id="fAd" value="${esc(p.ad)}"></label>
    <div class="grid2">
      <label class="sm">Yaş<input id="fYas" type="number" inputmode="numeric" value="${p.yas}"></label>
      <label class="sm">Cinsiyet<select id="fCins"><option value="e" ${p.cinsiyet === 'e' ? 'selected' : ''}>Erkek</option><option value="k" ${p.cinsiyet === 'k' ? 'selected' : ''}>Kadın</option></select></label>
      <label class="sm">Boy (cm)<input id="fBoy" type="number" inputmode="numeric" value="${p.boy}"></label>
      <label class="sm">Kilo (kg)<input id="fKilo" type="number" inputmode="decimal" step="0.1" value="${p.kilo}"></label>
    </div>
    <label class="sm">Hedef<select id="fHedef">
      <option value="kas" ${p.hedef === 'kas' ? 'selected' : ''}>Kas kazanmak</option>
      <option value="yag" ${p.hedef === 'yag' ? 'selected' : ''}>Yağ yakmak / kilo vermek</option>
      <option value="koru" ${p.hedef === 'koru' ? 'selected' : ''}>Formu korumak</option></select></label>
  </div>
  <div class="card"><h3>Haftada kaç gün?</h3>${gunOpt}</div>
  <div class="card col"><h3>Antrenman başına en fazla süre: <span id="sureV">${p.sure}</span> dk</h3>
    <input id="fSure" type="range" min="30" max="90" step="5" value="${p.sure}">
    <div class="xs mut">Plan bu sürenin altında kalacak şekilde ayarlanır. Başlangıç planları genelde 45–65 dk sürer; uzun antrenman daha iyi demek değil.</div></div>
  <div class="card col"><h3>Evdeki ekipmanın</h3>
    <div class="xs mut">Hiçbiri yoksa boş bırak; plan sadece vücut ağırlığı, sandalye ve havlu ile hazırlanır.</div>
    ${Object.keys(EKIP_AD).map(k => `<label class="ck"><input type="checkbox" data-ekip="${k}" ${p.ekip[k] ? 'checked' : ''}>${EKIP_AD[k]}</label>`).join('')}
    <div class="grid2"><label class="sm">Dambıl ağırlığı (tek, kg)<input id="fDkg" type="number" inputmode="decimal" step="0.5" value="${p.dambilKg || ''}" placeholder="ör. 7"></label>
    <label class="ck" style="align-self:end"><input type="checkbox" id="fSabit" ${p.sabit ? 'checked' : ''}>Ağırlığı artıramıyorum</label></div>
    <div class="xs mut">"Ağırlığı artıramıyorum" seçiliyse uygulama ağırlık artırmanı istemez; ilerlemeyi tekrar, tempo ve tekniklerle sağlar.</div>
  </div>`;
}
function bindProfilForm(p) {
  document.querySelectorAll('[data-gun]').forEach(el => el.onclick = () => { const v = el.dataset.gun; p.gun = v === '6b' ? 6 : +v; p.program = v === '6b' ? '6b' : 'std'; document.querySelectorAll('[data-gun]').forEach(x => x.classList.toggle('on', x === el)); });
  const s = $('#fSure'); s.oninput = () => $('#sureV').textContent = s.value;
}
function readProfilForm(p) {
  p.ad = $('#fAd').value.trim(); p.yas = +$('#fYas').value; p.boy = +$('#fBoy').value; p.kilo = +$('#fKilo').value;
  p.cinsiyet = $('#fCins').value; p.hedef = $('#fHedef').value; p.sure = +$('#fSure').value;
  document.querySelectorAll('[data-ekip]').forEach(c => p.ekip[c.dataset.ekip] = c.checked);
  p.dambilKg = +$('#fDkg').value || null; p.sabit = $('#fSabit').checked;
}

// ---------- BUGÜN ----------
function vBugun() {
  const p = S.profil, h = hedefler(), t = today(), dk = nextDayKeyToday();
  const doneToday = logsOn(t);
  const saat = new Date().getHours();
  const selam = saat < 11 ? 'Günaydın' : saat < 18 ? 'İyi günler' : 'İyi akşamlar';
  let wCard = '';
  if (S.aktif) {
    wCard = `<div class="card"><h3>⏸️ Yarım kalan antrenman</h3><p class="mut sm">${esc(GUNLER[S.aktif.gun].ad)}</p><button class="btn full" onclick="resumeWorkout()">Devam Et</button></div>`;
  } else if (doneToday.length) {
    wCard = `<div class="card okbox" style="padding:14px"><h3>✅ Bugünün antrenmanı tamam!</h3><p class="sm">${esc(GUNLER[doneToday[0].gun].ad)} · ${doneToday[0].sure} dk. Şimdi iyi beslen ve dinlen.</p></div>`;
  } else if (dk) {
    const items = planDay(dk);
    wCard = `<div class="card"><div class="row between"><h3>🏋️ ${esc(GUNLER[dk].ad)}</h3><span class="chip">~${estMin(items)} dk</span></div>
      ${items.map(x => exRow(x)).join('')}
      <button class="btn full" style="margin-top:10px" onclick="startWorkout('${dk}')">Antrenmana Başla</button></div>`;
  } else {
    const missed = missedThisWeek();
    wCard = `<div class="card"><h3>😴 Bugün dinlenme günü</h3><p class="sm mut">Kaslar dinlenirken büyür. Hafif bir yürüyüş veya 10 dk esneme iyi gelir.</p>
      ${missed.length ? `<div class="warnbox" style="margin-top:8px">Bu hafta <b>${esc(GUNLER[missed[0]].ad)}</b> antrenmanını kaçırdın. İstersen bugün yapabilirsin.</div><button class="btn sec full" style="margin-top:8px" onclick="startWorkout('${missed[0]}')">Kaçırılanı Şimdi Yap</button>` : ''}</div>`;
  }
  const yt = yemekTop(t), su = S.su[t] || 0;
  return `<div class="mut sm">${GUN_UZUN[dow(new Date())]}, ${new Date().getDate()} ${AY[new Date().getMonth()]}</div>
  <h2>${selam}${p.ad ? ', ' + esc(p.ad) : ''} 👋</h2>
  ${weekStrip()}
  ${wCard}
  <div class="card" onclick="go('beslenme')"><div class="row between"><h3>🍽️ Bugünkü beslenme</h3><span class="xs mut">Detay ›</span></div>
    ${macroBar('Kalori', yt.k, h.kcal, 'kcal', '#4f8cff')}${macroBar('Protein', yt.p, h.pro, 'g', '#22c55e')}
  </div>
  <div class="card"><div class="row between"><h3>💧 Su</h3><span class="b">${(su / 1000).toFixed(2)} / ${(h.su / 1000).toFixed(1)} L</span></div>
    <div class="bar" style="margin:6px 0 10px"><i style="width:${Math.min(100, su / h.su * 100)}%;background:#38bdf8"></i></div>
    <div class="row"><button class="btn sec small" onclick="addSu(-250)">−</button><button class="btn sec small" style="flex:1" onclick="addSu(250)">+1 bardak (250 ml)</button><button class="btn sec small" style="flex:1" onclick="addSu(500)">+500 ml</button></div></div>
  ${ipucu()}`;
}
function exRow(x) {
  const ex = EX[x.id]; const amt = ex.tip === 'sure' ? `${x.range[0]}–${x.range[1]} sn` : `${x.range[0]}–${x.range[1]} tekrar`;
  return `<div class="exitem" onclick="openEx('${x.id}','${x.pk || ''}')"><div class="thumb">${animHtml(ex, '').replace('class="exanim', 'style="width:56px;height:56px" class="exanim')}</div>
    <div class="info"><div class="nm">${esc(ex.ad)}</div><div class="xs mut">${x.sets} set × ${amt}${isWeighted(ex) && S.agirlik[x.id] ? ` · ${S.agirlik[x.id]} kg` : ''}${x.swapped ? ' · <span style="color:var(--warn)">değiştirildi</span>' : ''}</div></div>${x.gun ? swapBtn(x.gun, x.pk, x.swapped) : '<span class="mut">›</span>'}</div>`;
}
function weekStrip() {
  const ws = weekStart(), plan = weekPlan(), t = dow(new Date());
  return `<div class="card"><div class="week">${plan.map((k, i) => {
    const d = ds(addDays(ws, i)); const done = logsOn(d).length > 0;
    return `<div class="wd ${i === t ? 'today' : ''} ${done ? 'done' : ''}"><div class="d">${GUN_AD[i]}</div><span class="t">${done ? '✅' : k ? GUNLER[k].kisa : '—'}</span></div>`;
  }).join('')}</div><div class="xs mut" style="margin-top:8px">Bu hafta: ${weekLogs().length} / ${plan.filter(Boolean).length} antrenman</div></div>`;
}
function macroBar(ad, v, h, u, c) {
  return `<div style="margin:8px 0"><div class="row between sm"><span>${ad}</span><span class="b">${r0(v)} / ${h} ${u}</span></div><div class="bar"><i style="width:${Math.min(100, v / h * 100)}%;background:${c}"></i></div></div>`;
}
function ipucu() { const i = new Date().getDate() % OGREN.length; const o = OGREN[i]; return `<div class="card"><h3>💡 Günün bilgisi</h3><div class="b sm">${o.b}</div><p class="sm mut" style="margin:6px 0 0">${o.t}</p></div>`; }
function addSu(ml) { const t = today(); S.su[t] = Math.max(0, (S.su[t] || 0) + ml); save(); render(); }

// ---------- PLAN ----------
function vPlan() {
  const ws = weekStart(), plan = weekPlan(), t = dow(new Date());
  const ekipler = Object.keys(EKIP_AD).filter(k => S.profil.ekip[k]).map(k => EKIP_AD[k]);
  return `<h2>Haftalık Plan</h2>
  <div class="card sm"><div><b>${S.profil.gun} gün/hafta</b> · ${DUZEN_ACIKLAMA[planKey()]}</div>${sabitMi() ? `<div class="xs" style="margin-top:6px">🏋️ Dambıl: ${S.profil.dambilKg} kg (sabit). İlerleme tekrar sayısı, tempo ve tekniklerle sağlanır.</div>` : ''}
   <div class="mut xs" style="margin-top:6px">Ekipman: ${ekipler.length ? ekipler.join(', ') : 'Yok (vücut ağırlığı)'} · Hacim ayarı: ${S.hacim > 0 ? '+1 set' : S.hacim < 0 ? '−1 set' : 'normal'}</div></div>
  ${plan.map((k, i) => {
    const d = addDays(ws, i), done = logsOn(ds(d));
    if (!k) return `<div class="card row between"><div><b>${GUN_UZUN[i]}</b> <span class="mut sm">· Dinlenme</span></div>${i === t ? '<span class="chip on">Bugün</span>' : ''}</div>`;
    const items = planDay(k);
    return `<div class="card"><details ${i === t ? 'open' : ''}><summary><span class="dot" style="background:${GUNLER[k].renk}"></span>${GUN_UZUN[i]} · ${esc(GUNLER[k].ad)} ${done.length ? '✅' : ''} ${i === t ? '<span class="chip on">Bugün</span>' : ''}<div class="xs mut" style="font-weight:400;margin-left:14px">~${estMin(items)} dk · ${items.length} hareket</div></summary>
      <div style="margin-top:8px">${items.map(exRow).join('')}</div>
      <button class="btn sec full small" style="margin-top:8px" onclick="startWorkout('${k}')">Bu antrenmanı şimdi yap</button></details></div>`;
  }).join('')}
  <div class="card"><h3>Hareket kütüphanesi</h3><p class="sm mut">Tüm hareketleri, nasıl yapıldıklarını ve videolarını görmek için:</p><button class="btn sec full" onclick="openLibrary()">Kütüphaneyi Aç</button></div>`;
}

// ---------- Hareket detayı ----------
function openEx(id, pk) {
  const ex = EX[id];
  const hist = S.logs.slice().reverse().flatMap(l => l.ex.filter(e => e.id === id).map(e => ({ t: l.tarih, sets: e.sets }))).slice(0, 4);
  let lvl = '';
  if (pk && PATTERN[pk]) {
    const e = exFor(pk);
    if (!e.ch.ayni && e.max > 0 && e.id === id) {
      lvl = `<div class="card" style="background:var(--card2)"><div class="sm b">Seviye ${e.lv + 1} / ${e.max + 1}</div>
      <div class="xs mut" style="margin:4px 0 8px">${e.ch.list.map((x, i) => `${i === e.lv ? '<b style="color:var(--tx)">' : ''}${i + 1}. ${esc(EX[x].ad)}${i === e.lv ? '</b>' : ''}`).join('<br>')}</div>
      <div class="row"><button class="btn sec small" style="flex:1" ${e.lv === 0 ? 'disabled' : ''} onclick="setLevel('${pk}',-1)">⬇ Daha kolay</button><button class="btn sec small" style="flex:1" ${e.lv === e.max ? 'disabled' : ''} onclick="setLevel('${pk}',1)">⬆ Daha zor</button></div>
      <div class="xs mut" style="margin-top:6px">Uygulama bunu otomatik yapar ama hareket çok kolay/zor geliyorsa elle de değiştirebilirsin.</div></div>`;
    }
  }
  modal(`<div class="mhead"><h3>${esc(ex.ad)}</h3><button class="x" onclick="closeModal()">✕</button></div>
   ${animHtml(ex, 'large')}
   <div class="xs mut" style="margin:6px 0 10px">Çalışan kaslar: ${esc(ex.kas)}${ex.ekip.length ? ' · Gerekli: ' + ex.ekip.map(e => EKIP_AD[e]).join(', ') : ''}</div>
   <a class="yt" href="${ytUrl(ex)}" target="_blank" rel="noopener">▶ YouTube'da nasıl yapıldığını izle</a>
   <h3 style="margin-top:14px">Nasıl yapılır?</h3><ol class="steps sm">${ex.adim.map(a => `<li>${esc(a)}</li>`).join('')}</ol>
   ${ex.hata ? `<div class="warnbox"><b>Sık hata:</b> ${esc(ex.hata)}</div>` : ''}
   ${lvl ? '<div style="height:10px"></div>' + lvl : ''}
   ${hist.length ? `<h3 style="margin-top:12px">Son yaptıkların</h3>${hist.map(h => `<div class="sm"><span class="mut">${fmtD(h.t)}:</span> ${h.sets.filter(s => s.done).map(s => s.r + (s.kg ? `×${s.kg}kg` : '') + (ex.tip === 'sure' ? 'sn' : '')).join(', ')}</div>`).join('')}` : ''}
   <div class="xs mut" style="margin-top:12px">Görseller: free-exercise-db (kamu malı)</div>`);
}
function setLevel(pk, d) { const e = exFor(pk); S.levels[pk] = Math.max(0, Math.min(e.max, e.lv + d)); save(); toast('Yeni hareket: ' + EX[exFor(pk).id].ad); closeModal(); render(); }
function openLibrary() {
  const grp = {};
  Object.entries(EX).forEach(([id, e]) => { const g = e.tur === 'isinma' ? 'Isınma' : e.tur === 'soguma' ? 'Soğuma / Esneme' : e.kas.split(',')[0]; (grp[g] = grp[g] || []).push(id); });
  modal(`<div class="mhead"><h3>Hareket Kütüphanesi</h3><button class="x" onclick="closeModal()">✕</button></div>
   ${Object.entries(grp).map(([g, ids]) => `<details><summary>${esc(g)} <span class="mut xs">(${ids.length})</span></summary>${ids.map(id => `<div class="exitem" onclick="openEx('${id}')"><div class="info"><div class="nm sm">${esc(EX[id].ad)}</div><div class="xs mut">${EX[id].ekip.length ? EX[id].ekip.map(e => EKIP_AD[e]).join(', ') : 'Ekipmansız'}</div></div><span class="mut">›</span></div>`).join('')}</details>`).join('')}`);
}
const fmtD = s => { const d = parseD(s); return `${d.getDate()} ${AY[d.getMonth()].slice(0, 3)}`; };

// ---------- Modal ----------
function modal(html) { $('#modalBox').innerHTML = html; $('#modal').classList.remove('hidden'); $('#modalBox').scrollTop = 0; }
function closeModal() { $('#modal').classList.add('hidden'); }
$('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };

// ---------- ANTRENMAN MODU ----------
let W = null, restT = null, wakeLock = null;
function startWorkout(dayKey) {
  if (S.aktif && S.aktif.gun !== dayKey && !confirm('Yarım kalan bir antrenman var. Onu silip yenisine başlansın mı?')) return;
  const items = planDay(dayKey);
  S.aktif = { gun: dayKey, start: Date.now(), adim: 0, isinma: [], soguma: [],
    ex: items.map(x => {
      const ex = EX[x.id]; const prev = lastSets(x.id); const kg = isWeighted(ex) ? (sabitMi() ? varsayilanKg(x.id) : S.agirlik[x.id] ? S.agirlik[x.id] + (S.artir[x.id] ? 2 : 0) : '') : null;
      return { id: x.id, pk: x.pk, range: x.range, rest: x.rest, sets: Array.from({ length: x.sets }, (_, i) => ({ r: prev[i]?.r ?? x.range[0], kg, done: false })) };
    }) };
  save(); closeModal(); resumeWorkout();
}
function lastSets(id) { for (let i = S.logs.length - 1; i >= 0; i--) { const e = S.logs[i].ex.find(x => x.id === id); if (e) return e.sets; } return []; }
async function resumeWorkout() {
  W = S.aktif; $('#workout').classList.remove('hidden'); document.body.style.overflow = 'hidden';
  try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) {}
  renderW();
}
function closeWorkout() { $('#workout').classList.add('hidden'); document.body.style.overflow = ''; stopRest(); try { wakeLock && wakeLock.release(); } catch (e) {} W = null; render(); }
function wSteps() { return ['isinma', ...W.ex.map((_, i) => i), 'soguma', 'bitir']; }
function renderW() {
  const steps = wSteps(), st = steps[W.adim], total = steps.length;
  const el = $('#workout');
  const head = `<div class="wtop"><button class="btn sec small" onclick="closeWorkout()">✕ Kapat</button><div class="sm mut">${esc(GUNLER[W.gun].kisa)} · ${W.adim + 1}/${total}</div><div class="sm b" id="wclock">${elapsed()}</div></div>
   <div class="bar" style="margin-bottom:14px"><i style="width:${(W.adim) / (total - 1) * 100}%"></i></div>`;
  let body = '';
  if (st === 'isinma' || st === 'soguma') {
    const list = st === 'isinma' ? ISINMA : SOGUMA, done = W[st];
    body = `<h2>${st === 'isinma' ? '🔥 Isınma (~6 dk)' : '🧘 Soğuma ve Esneme (~5 dk)'}</h2>
      <p class="sm mut">${st === 'isinma' ? 'Kaslarını hazırla. Sırayla yap, bitirdiğinde işaretle.' : 'Nabzını düşür, kaslarını esnet. Derin nefes al.'}</p>
      ${list.map((it, i) => { const ex = EX[it.id]; const amt = ex.tip === 'sure' ? it.miktar + ' sn' : it.miktar + ' tekrar'; return `<div class="exitem"><div class="thumb">${animHtml(ex).replace('class="exanim', 'style="width:56px;height:56px" class="exanim')}</div>
       <div class="info" onclick="openEx('${it.id}')"><div class="nm sm">${esc(ex.ad)}</div><div class="xs mut">${amt}${ex.adim[0] ? ' · ' + esc(ex.adim[0]) : ''}</div></div>
       ${ex.tip === 'sure' ? `<button class="btn sec small" onclick="timerFor(${it.miktar},'${st}',${i})">⏱</button>` : ''}
       <button class="btn small ${done.includes(i) ? 'ok' : 'sec'}" onclick="togW('${st}',${i})">${done.includes(i) ? '✓' : '○'}</button></div>`; }).join('')}`;
  } else if (st === 'bitir') {
    body = `<h2>🎉 Antrenman bitti!</h2><p class="mut">Süre: ${elapsed()}. Bugünkü antrenman nasıldı?</p>
     ${[['kolay', '😎 Kolaydı', 'Bir sonraki sefere biraz daha yüklenelim.'], ['iyi', '💪 Tam kıvamındaydı', 'Zorlandım ama yaptım.'], ['zor', '🥵 Çok zordu', 'Formu korumakta zorlandım / tükendim.']].map(([k, a, b]) => `<label class="opt" onclick="finishWorkout('${k}')"><b>${a}</b><div class="xs mut">${b}</div></label>`).join('')}`;
  } else {
    const e = W.ex[st], ex = EX[e.id], w = isWeighted(ex), isS = ex.tip === 'sure';
    const amt = isS ? `${e.range[0]}–${e.range[1]} saniye` : `${e.range[0]}–${e.range[1]} tekrar`;
    const sideNote = /Her (bacak|kol|taraf)|Her iki taraf|her taraf/i.test(ex.adim.join(' ')) ? '<div class="xs mut">↔ Tekrar/süre her taraf için ayrı.</div>' : '';
    body = `<h2 style="margin-bottom:4px">${esc(ex.ad)}</h2><div class="sm mut" style="margin-bottom:10px">${e.sets.length} set × ${amt} · dinlenme ${e.rest} sn</div>
     ${animHtml(ex, 'large')}
     <div class="row" style="margin:10px 0"><button class="btn sec small" style="flex:1" onclick="openEx('${e.id}','${e.pk}')">📖 Nasıl yapılır</button><button class="btn sec small" style="flex:1" onclick="openSwap('${W.gun}','${e.pk}')">🔄 Değiştir</button><a class="yt" style="flex:1;padding:7px;font-size:13px" href="${ytUrl(ex)}" target="_blank" rel="noopener">▶ Video</a></div>
     ${sideNote}
     ${(S.teknik || {})[e.id] ? `<div class="okbox" style="margin-bottom:8px">🔥 <b>İlerleme tekniği:</b> ${TEKNIK[S.teknik[e.id]]}</div>` : ''}
     ${w && sabitMi() ? `<div class="xs mut" style="margin-bottom:6px">Hedef: ${e.range[0]}–${e.range[1]} tekrar, son 1–2 tekrar çok zor olmalı. İniş 3 saniye.</div>` : ''}
     ${w && !sabitMi() && !S.agirlik[e.id] ? '<div class="infobox" style="margin-bottom:8px">İlk kez yapıyorsun: 8–12 tekrarı zorlanarak ama düzgün formla yapabileceğin bir ağırlık seç. Emin değilsen hafif başla.</div>' : ''}
     ${w && !sabitMi() && S.artir[e.id] ? '<div class="okbox" style="margin-bottom:8px">Geçen sefer tüm setleri tamamladın → ağırlığı 2 kg artırdık. Ağır gelirse düşür.</div>' : ''}
     <div class="setrow ${w ? '' : 'nokg'} xs mut"><span>Set</span><span style="text-align:center">${isS ? 'Saniye' : 'Tekrar'}</span>${w ? '<span style="text-align:center">kg</span>' : ''}<span></span></div>
     ${e.sets.map((s, i) => `<div class="setrow ${w ? '' : 'nokg'} ${s.done ? 'done' : ''}"><span class="n">${i + 1}</span>
       <input type="number" inputmode="numeric" value="${s.r}" onchange="setVal(${st},${i},'r',this.value)">
       ${w ? `<input type="number" inputmode="decimal" step="0.5" value="${s.kg ?? ''}" placeholder="kg" onchange="setVal(${st},${i},'kg',this.value)">` : ''}
       <button class="chk" onclick="${isS && !s.done ? `holdTimer(${st},${i})` : `doneSet(${st},${i})`}">${s.done ? '✓' : isS ? '⏱' : '○'}</button></div>`).join('')}
     <div class="xs mut" style="margin-top:6px">${isS ? '⏱ ile süreyi başlat; bitince set otomatik işaretlenir.' : 'Her seti bitirince yaptığın tekrar sayısını yaz ve ○ tuşuna bas. Dinlenme sayacı başlar.'}</div>
     <button class="btn sec full small" style="margin-top:10px" onclick="addSet(${st})">+ Set ekle</button>`;
  }
  const nav = st === 'bitir' ? '' : `<div class="row" style="margin-top:16px"><button class="btn sec" style="flex:1" ${W.adim === 0 ? 'disabled' : ''} onclick="wGo(-1)">‹ Geri</button><button class="btn" style="flex:2" onclick="wGo(1)">${steps[W.adim + 1] === 'bitir' ? 'Bitir ›' : 'Sonraki ›'}</button></div>`;
  el.innerHTML = head + body + nav;
}
function elapsed() { const s = Math.floor((Date.now() - W.start) / 1000); return `${Math.floor(s / 60)}:${pad(s % 60)}`; }
setInterval(() => { const c = $('#wclock'); if (c && W) c.textContent = elapsed(); }, 1000);
function wGo(d) { W.adim = Math.max(0, Math.min(wSteps().length - 1, W.adim + d)); save(); stopRest(); renderW(); $('#workout').scrollTop = 0; }
function togW(st, i) { const a = W[st]; const k = a.indexOf(i); k >= 0 ? a.splice(k, 1) : a.push(i); save(); renderW(); }
function setVal(ei, si, f, v) { W.ex[ei].sets[si][f] = v === '' ? (f === 'kg' ? '' : 0) : +v; save(); }
function addSet(ei) { const s = W.ex[ei].sets; const l = s[s.length - 1]; s.push({ r: l.r, kg: l.kg, done: false }); save(); renderW(); }
function doneSet(ei, si) {
  const s = W.ex[ei].sets[si]; s.done = !s.done; save(); renderW();
  if (s.done) {
    const allDone = W.ex[ei].sets.every(x => x.done);
    startRest(allDone ? 60 : W.ex[ei].rest, allDone ? 'Sıradaki harekete geç' : 'Sonraki set');
  }
}
function holdTimer(ei, si) {
  const e = W.ex[ei]; const target = e.sets[si].r || e.range[0];
  countdown(target, 'Tut! 💪', () => { e.sets[si].r = target; e.sets[si].done = true; save(); renderW(); startRest(e.sets.every(x => x.done) ? 60 : e.rest, 'Sonraki set'); });
}
function timerFor(sec, st, i) { countdown(sec, 'Devam!', () => { if (!W[st].includes(i)) W[st].push(i); save(); renderW(); }); }
function countdown(sec, label, done) { startRest(sec, label, done, true); }
function startRest(sec, label, onEnd, isWork) {
  stopRest(); let left = sec; let end = Date.now() + sec * 1000;
  const box = document.createElement('div'); box.className = 'rest'; box.id = 'restBox';
  const draw = () => { box.innerHTML = `<div class="sm mut">${isWork ? label : 'Dinlen · ' + label}</div><div class="big">${Math.floor(left / 60)}:${pad(left % 60)}</div>
    <div class="row" style="justify-content:center;margin-top:6px">${isWork ? '' : '<button class="btn sec small" id="rMinus">−15 sn</button><button class="btn sec small" id="rPlus">+15 sn</button>'}<button class="btn small" id="rSkip">${isWork ? 'Bitir' : 'Atla'}</button></div>`;
    if (!isWork) { box.querySelector('#rPlus').onclick = () => { end += 15000; tick(); }; box.querySelector('#rMinus').onclick = () => { end -= 15000; tick(); }; }
    box.querySelector('#rSkip').onclick = () => { stopRest(); onEnd && onEnd(); };
  };
  const tick = () => { left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); const b = box.querySelector('.big'); if (b) b.textContent = `${Math.floor(left / 60)}:${pad(left % 60)}`;
    if (left <= 3 && left > 0 && tick.last !== left) beep(600, .08); tick.last = left;
    if (left <= 0) { stopRest(); beep(900, .35); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {} onEnd && onEnd(); } };
  draw(); document.body.appendChild(box); restT = setInterval(tick, 250);
}
function stopRest() { clearInterval(restT); restT = null; const b = $('#restBox'); b && b.remove(); }
let AC = null;
function beep(f, d) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; o.connect(g); g.connect(AC.destination); g.gain.setValueAtTime(.25, AC.currentTime); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + d); o.start(); o.stop(AC.currentTime + d); } catch (e) {} }

function finishWorkout(his) {
  const msgs = [];
  const log = { tarih: today(), gun: W.gun, sure: Math.max(1, Math.round((Date.now() - W.start) / 60000)), his, ex: [] };
  W.ex.forEach(e => {
    const done = e.sets.filter(s => s.done); if (!done.length) return;
    log.ex.push({ id: e.id, pk: e.pk, sets: e.sets.map(s => ({ r: +s.r || 0, kg: s.kg === '' || s.kg == null ? null : +s.kg, done: s.done })) });
    const ex = EX[e.id], [mn, mx] = e.range;
    const allTop = e.sets.length && e.sets.every(s => s.done && +s.r >= mx);
    const allLow = done.length && done.every(s => +s.r < mn);
    const c0 = e.pk && PATTERN[e.pk] ? exFor(e.pk) : null;
    const zincirde = c0 && c0.id === e.id && !c0.ch.ayni;
    const teknikArtir = () => { S.teknik = S.teknik || {}; const t = S.teknik[e.id] || 0;
      if (t < TEKNIK.length - 1) { S.teknik[e.id] = t + 1; msgs.push(`🔥 <b>${ex.ad}</b>: Tüm setlerde ${mx} tekrar! Sonraki sefer yeni teknik: ${TEKNIK[t + 1]}`); }
      else msgs.push(`🏆 <b>${ex.ad}</b>: Tüm tekniklerle tavanı yakaladın. 🔄 ile daha zor bir hareket seçebilir ya da daha ağır dambıl düşünebilirsin.`); };
    if (isWeighted(ex)) {
      const kgs = done.map(s => +s.kg).filter(Boolean); if (kgs.length) S.agirlik[e.id] = Math.max(...kgs);
      if (sabitMi()) {
        S.artir[e.id] = false;
        if (allTop) { if (zincirde && c0.lv < c0.max) { S.levels[e.pk] = c0.lv + 1; msgs.push(`🚀 <b>${ex.ad}</b> tamam! Sonraki sefer daha zor hali: <b>${EX[c0.ch.list[c0.lv + 1]].ad}</b>`); } else teknikArtir(); }
      } else { S.artir[e.id] = !!allTop; if (allTop) msgs.push(`⬆️ <b>${ex.ad}</b>: Tüm setlerde ${mx} tekrar! Sonraki sefer ağırlığı 2 kg artıracağız.`); }
    } else if (allTop && (!zincirde || c0.lv >= c0.max) && ex.ekip.includes('bant')) {
      teknikArtir();
    } else if (e.pk && PATTERN[e.pk]) {
      const c = exFor(e.pk);
      if (c.id === e.id && !c.ch.ayni) {
        if (allTop && c.lv < c.max) { S.levels[e.pk] = c.lv + 1; S.zorSay[e.pk] = 0; msgs.push(`🚀 <b>${ex.ad}</b> ustalaştın! Sonraki sefer: <b>${EX[c.ch.list[c.lv + 1]].ad}</b>`); }
        else if (allTop && c.max > 0) msgs.push(`🏆 <b>${ex.ad}</b>: En üst seviyedesin. Tekrarları yavaşlatarak zorlaştır veya ekipman ekle.`);
        else if (allLow && c.lv > 0) { S.zorSay[e.pk] = (S.zorSay[e.pk] || 0) + 1; if (S.zorSay[e.pk] >= 2) { S.levels[e.pk] = c.lv - 1; S.zorSay[e.pk] = 0; msgs.push(`↩️ <b>${ex.ad}</b> şimdilik zor geldi, bir seviye geri aldık. Sorun değil!`); } }
        else S.zorSay[e.pk] = 0;
      }
    }
  });
  if (his === 'kolay') { S.kolaySay = (S.kolaySay || 0) + 1; if (S.kolaySay >= 2 && S.hacim < 1) { S.hacim++; S.kolaySay = 0; msgs.push('📈 Son antrenmanlar kolay geldi: ilk hareketlere 1 set ekledik.'); } }
  else if (his === 'zor') { S.kolaySay = 0; if (S.hacim > -1) { S.hacim--; msgs.push('📉 Zorlandığın için son hareketlerden 1 set azalttık. Toparlanmak da antrenmanın parçası.'); } }
  else S.kolaySay = 0;
  if (!log.ex.length) { if (!confirm('Hiç set işaretlenmedi. Yine de kaydedilsin mi?')) return; }
  S.logs.push(log); S.aktif = null; save();
  closeWorkout();
  const n = S.logs.length;
  modal(`<div class="mhead"><h3>Harika iş! 🎉</h3><button class="x" onclick="closeModal()">✕</button></div>
   <p>${n}. antrenmanını tamamladın · ${log.sure} dk · ${log.ex.reduce((a, e) => a + e.sets.filter(s => s.done).length, 0)} set</p>
   ${msgs.length ? `<div class="col">${msgs.map(m => `<div class="okbox">${m}</div>`).join('')}</div>` : '<p class="mut sm">Aynı hedeflerle devam. Tekrarlarını her seferinde 1 artırmaya çalış.</p>'}
   <div class="infobox" style="margin-top:10px">Sonraki 2 saat içinde proteinli bir öğün ye (ör. süt + muz + kuruyemiş ya da ana yemek). <a href="#" onclick="closeModal();go('beslenme');return false" style="color:var(--ac)">Öneriler ›</a></div>
   <button class="btn full" style="margin-top:12px" onclick="closeModal()">Tamam</button>`);
}

// ---------- BESLENME ----------
let BTAB = 'gunluk', BDATE = null, OKAT = 'hepsi', MENU_SEED = 0;
function yemekTop(d) { return (S.yemek[d] || []).reduce((a, y) => ({ k: a.k + y.k, p: a.p + y.p, kh: a.kh + y.kh, y: a.y + y.y }), { k: 0, p: 0, kh: 0, y: 0 }); }
function vBeslenme() {
  BDATE = BDATE || today();
  return `<h2>Beslenme</h2><div class="tabsw">${[['gunluk', 'Günlük'], ['oneri', 'Öneriler'], ['rehber', 'Rehber']].map(([k, a]) => `<button class="${BTAB === k ? 'on' : ''}" onclick="BTAB='${k}';render()">${a}</button>`).join('')}</div>
  ${BTAB === 'gunluk' ? vGunluk() : BTAB === 'oneri' ? vOneri() : vRehber()}`;
}
function vGunluk() {
  const h = hedefler(), t = yemekTop(BDATE), list = S.yemek[BDATE] || [];
  const isToday = BDATE === today(); const d = parseD(BDATE);
  const ogunler = [['kahvalti', '🍳 Kahvaltı'], ['ogle', '🥗 Öğle'], ['aksam', '🍲 Akşam'], ['ara', '🍌 Ara öğün / Diğer']];
  const kalan = h.kcal - t.k;
  return `<div class="card row between"><button class="btn sec small" onclick="shiftB(-1)">‹</button><b>${isToday ? 'Bugün' : GUN_UZUN[dow(d)] + ', ' + fmtD(BDATE)}</b><button class="btn sec small" ${isToday ? 'disabled' : ''} onclick="shiftB(1)">›</button></div>
  <div class="card">
    <div class="row between"><div><div class="big">${r0(t.k)}</div><div class="xs mut">/ ${h.kcal} kcal hedef</div></div>
      <div style="text-align:right"><div class="b" style="color:${kalan >= 0 ? 'var(--tx)' : 'var(--warn)'}">${kalan >= 0 ? r0(kalan) + ' kcal kaldı' : r0(-kalan) + ' kcal fazla'}</div><div class="xs mut">${p_kalanMetni(h, t)}</div></div></div>
    ${macroBar('Kalori', t.k, h.kcal, 'kcal', '#4f8cff')}${macroBar('Protein', t.p, h.pro, 'g', '#22c55e')}${macroBar('Karbonhidrat', t.kh, h.kh, 'g', '#f59e0b')}${macroBar('Yağ', t.y, h.yag, 'g', '#ef4444')}
  </div>
  ${ogunler.map(([k, a]) => { const it = list.map((y, i) => ({ ...y, i })).filter(y => (y.ogun || 'ara') === k); const s = it.reduce((x, y) => x + y.k, 0);
    return `<div class="card"><div class="row between"><h3>${a}</h3><span class="sm mut">${r0(s)} kcal</span></div>
     ${it.map(y => `<div class="food"><div><div class="sm">${esc(y.ad)}${y.adet && y.adet !== 1 ? ` <span class="mut">×${y.adet}</span>` : ''}</div><div class="xs mut">${r0(y.k)} kcal · P ${r1(y.p)} g</div></div><button class="x" onclick="delY(${y.i})">✕</button></div>`).join('')}
     <button class="btn sec small full" style="margin-top:6px" onclick="openAdd('${k}')">+ Ekle</button></div>`; }).join('')}
  <div class="xs mut">Değerler yaklaşıktır. Ev yemeklerinde porsiyon ve yağ miktarı değiştikçe kalori de değişir; amaç kabaca takip etmek.</div>`;
}
function p_kalanMetni(h, t) { const k = h.pro - t.p; return k > 0 ? `${r0(k)} g protein kaldı` : 'Protein hedefi tamam ✓'; }
function shiftB(n) { const d = addDays(parseD(BDATE), n); BDATE = ds(d) > today() ? today() : ds(d); render(); }
function delY(i) { S.yemek[BDATE].splice(i, 1); save(); render(); }
function addYemek(item, adet, ogun, date = BDATE || today()) {
  (S.yemek[date] = S.yemek[date] || []).push({ ad: item.ad, por: item.por, adet, ogun, k: item.k * adet, p: item.p * adet, kh: (item.kh || 0) * adet, y: (item.y || 0) * adet });
  save();
}
let ADD = { ogun: 'ara', q: '', kat: 'Hepsi' };
function allFoods() { return [...S.ozelYemek.map(f => ({ ...f, kat: 'Benim' })), ...YIYECEK]; }
function openAdd(ogun) { ADD = { ogun, q: '', kat: 'Hepsi' }; renderAdd(); }
function renderAdd() {
  const kats = ['Hepsi', ...(S.ozelYemek.length ? ['Benim'] : []), ...new Set(YIYECEK.map(y => y.kat))];
  const q = ADD.q.toLocaleLowerCase('tr');
  const list = allFoods().map((f, i) => ({ f, i })).filter(({ f }) => (ADD.kat === 'Hepsi' || f.kat === ADD.kat) && (!q || f.ad.toLocaleLowerCase('tr').includes(q)));
  modal(`<div class="mhead"><h3>Yiyecek ekle · ${OGUN_AD[ADD.ogun] || 'Ara Öğün'}</h3><button class="x" onclick="closeModal()">✕</button></div>
   <input id="fq" placeholder="Ara: yumurta, pilav, mercimek..." value="${esc(ADD.q)}" oninput="ADD.q=this.value;renderAddList()">
   <div class="pills" style="margin-top:8px">${kats.map(k => `<span class="chip ${ADD.kat === k ? 'on' : ''}" onclick="ADD.kat='${k}';renderAdd()">${k}</span>`).join('')}</div>
   <div id="addList">${addListHtml(list)}</div>
   <button class="btn sec full" style="margin-top:10px" onclick="openCustom()">✏️ Listede yok, kendim gireceğim</button>`);
  const i = $('#fq'); if (ADD.q) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
}
function renderAddList() {
  const q = ADD.q.toLocaleLowerCase('tr');
  const list = allFoods().map((f, i) => ({ f, i })).filter(({ f }) => (ADD.kat === 'Hepsi' || f.kat === ADD.kat) && (!q || f.ad.toLocaleLowerCase('tr').includes(q)));
  $('#addList').innerHTML = addListHtml(list);
}
function addListHtml(list) {
  if (!list.length) return '<p class="mut sm">Bulunamadı. Aşağıdan kendin ekleyebilirsin.</p>';
  return list.map(({ f, i }) => `<div class="food" onclick="pickFood(${i})"><div><div class="sm">${esc(f.ad)}</div><div class="xs mut">${esc(f.por)} · ${f.k} kcal · P ${f.p} g</div></div><span class="chip">+</span></div>`).join('');
}
function pickFood(i) {
  const f = allFoods()[i];
  modal(`<div class="mhead"><h3>${esc(f.ad)}</h3><button class="x" onclick="renderAdd()">‹</button></div>
   <p class="sm mut">1 porsiyon = ${esc(f.por)} · ${f.k} kcal · P ${f.p} g · K ${f.kh} g · Y ${f.y} g</p>
   <h3>Kaç porsiyon?</h3><div class="qty">${[0.5, 1, 1.5, 2, 3, 4].map(q => `<button class="btn sec" onclick="addPicked(${i},${q})">${q}</button>`).join('')}</div>`);
}
function addPicked(i, q) { const f = allFoods()[i]; addYemek(f, q, ADD.ogun); closeModal(); render(); toast('Eklendi: ' + esc(f.ad)); }
function openCustom() {
  modal(`<div class="mhead"><h3>Kendi yiyeceğin</h3><button class="x" onclick="renderAdd()">‹</button></div>
   <div class="col"><label class="sm">Adı<input id="cAd" placeholder="ör. Annemin tavuklu pilavı"></label>
   <label class="sm">Porsiyon açıklaması<input id="cPor" placeholder="ör. 1 tabak"></label>
   <div class="grid2"><label class="sm">Kalori (kcal)<input id="cK" type="number" inputmode="decimal"></label><label class="sm">Protein (g)<input id="cP" type="number" inputmode="decimal"></label>
   <label class="sm">Karbonhidrat (g)<input id="cKh" type="number" inputmode="decimal"></label><label class="sm">Yağ (g)<input id="cY" type="number" inputmode="decimal"></label></div>
   <div class="xs mut">Bilmiyorsan sadece kaloriyi yaz. Paketli ürünlerde değerler etiketin arkasında yazar.</div>
   <label class="ck"><input type="checkbox" id="cSave" checked>Listeme kaydet (sonra hızlıca seçerim)</label>
   <button class="btn full" onclick="saveCustom()">Ekle</button></div>`);
}
function saveCustom() {
  const f = { ad: $('#cAd').value.trim(), por: $('#cPor').value.trim() || '1 porsiyon', k: +$('#cK').value || 0, p: +$('#cP').value || 0, kh: +$('#cKh').value || 0, y: +$('#cY').value || 0 };
  if (!f.ad || !f.k) return toast('Ad ve kalori gerekli');
  if ($('#cSave').checked) S.ozelYemek.unshift(f);
  addYemek(f, 1, ADD.ogun); closeModal(); render(); toast('Eklendi');
}
function oneriItem(o) { const y = Math.round(o.k * 0.3 / 9), kh = Math.max(0, Math.round((o.k - o.p * 4 - y * 9) / 4)); return { ad: o.ad, por: '1 öğün', k: o.k, p: o.p, kh, y }; }
function vOneri() {
  const h = hedefler();
  const kats = ['hepsi', ...Object.keys(OGUN_AD)];
  const menu = ornekMenu(h);
  const list = ONERI.map((o, i) => ({ o, i })).filter(({ o }) => OKAT === 'hepsi' || o.ogun === OKAT);
  return `<div class="card infobox" style="padding:12px"><b>Günlük hedefin:</b> ~${h.kcal} kcal, ${h.pro} g protein.<div class="xs" style="margin-top:4px">Bunu 4–5 öğüne bölmek en kolayı. Her öğünde bir protein kaynağı olsun.</div></div>
  <div class="card"><div class="row between"><h3>📋 Örnek günlük menü</h3><button class="btn sec small" onclick="MENU_SEED++;render()">🔄 Başka</button></div>
    ${menu.items.map(o => `<div class="food"><div><div class="xs mut">${OGUN_AD[o.ogun]}</div><div class="sm b">${esc(o.ad)}</div><div class="xs mut">${esc(o.icerik)}</div></div><div class="xs" style="text-align:right;white-space:nowrap">${o.k} kcal<br>P ${o.p} g</div></div>`).join('')}
    <div class="row between sm b" style="margin-top:8px;border-top:1px solid var(--line);padding-top:8px"><span>Toplam</span><span>${menu.k} kcal · P ${menu.p} g</span></div>
    ${menu.k < h.kcal - 150 ? `<div class="xs mut" style="margin-top:4px">Hedefe ${h.kcal - menu.k} kcal kaldı: öğünlere 1–2 dilim ekmek, biraz daha pilav veya 1 avuç kuruyemiş ekleyerek kapatabilirsin.</div>` : ''}
    <button class="btn sec full small" style="margin-top:10px" onclick="menuEkle()">Bu menüyü bugünün günlüğüne ekle</button></div>
  <h3>Öğün fikirleri</h3>
  <div class="pills">${kats.map(k => `<span class="chip ${OKAT === k ? 'on' : ''}" onclick="OKAT='${k}';render()">${k === 'hepsi' ? 'Hepsi' : OGUN_AD[k]}</span>`).join('')}</div>
  ${list.map(({ o, i }) => `<div class="card"><div class="row between"><span class="chip">${OGUN_AD[o.ogun]}</span><span class="xs mut">⏱ ${esc(o.sure)}</span></div>
    <h3 style="margin-top:8px">${esc(o.ad)}</h3><p class="sm" style="margin:0 0 6px">${esc(o.icerik)}</p>${o.not ? `<div class="xs mut">💡 ${esc(o.not)}</div>` : ''}
    <div class="row between" style="margin-top:8px"><span class="sm b">~${o.k} kcal · ${o.p} g protein</span><button class="btn small" onclick="oneriEkle(${i})">+ Bugüne ekle</button></div></div>`).join('')}`;
}
function ornekMenu(h) {
  const pick = (og, n) => { const a = ONERI.filter(o => o.ogun === og); return a[(MENU_SEED * 7 + n) % a.length]; };
  const items = [pick('kahvalti', 0), pick('ara', 1), pick('ogle', 2), pick('ara', 3 + 1), pick('aksam', 4), pick('gece', 0)];
  if (items[1] === items[3]) items[3] = ONERI.filter(o => o.ogun === 'ara')[(MENU_SEED + 2) % 5];
  return { items, k: items.reduce((a, o) => a + o.k, 0), p: items.reduce((a, o) => a + o.p, 0) };
}
function oneriEkle(i) { const o = ONERI[i]; const og = ['kahvalti', 'ogle', 'aksam'].includes(o.ogun) ? o.ogun : 'ara'; addYemek(oneriItem(o), 1, og, today()); toast('Bugünün günlüğüne eklendi'); }
function menuEkle() { ornekMenu(hedefler()).items.forEach(o => addYemek(oneriItem(o), 1, ['kahvalti', 'ogle', 'aksam'].includes(o.ogun) ? o.ogun : 'ara', today())); toast('Menü eklendi. Yediğin kadarını bırak, diğerlerini silebilirsin.', 3500); }
function vRehber() {
  const h = hedefler();
  const tips = [
    ['Tabağını şöyle kur', 'Her ana öğünde: <b>avuç içi kadar protein</b> (et, tavuk, yumurta, baklagil, yoğurt) + <b>1–2 yumruk karbonhidrat</b> (pilav, bulgur, ekmek, patates) + <b>1 yumruk sebze/salata</b> + <b>1 başparmak yağ</b> (zeytinyağı, kuruyemiş).'],
    ['Ev yemeğini güçlendir', 'Masada ne varsa ye, sadece ekle: yanına <b>yoğurt/cacık/ayran</b>, kahvaltıya <b>+1 yumurta</b>, çorbanın yanına <b>ekmek + peynir</b>. Sebze yemeklerinde protein az olur, yoğurt veya yumurtayla tamamla.'],
    ['Kas yapamıyorum, yeterince yiyemiyorum', 'Sık görülen bir durum. Sıvı kaloriler kolaydır: süt, kefir, ev yapımı shake (süt+muz+yulaf+fıstık ezmesi). Kuruyemiş ve kuru meyve az hacimde çok enerji verir.'],
    ['Antrenman günü vs dinlenme günü', 'Her gün benzer miktarda ye. Dinlenme günü de kaslar onarılıyor; proteini azaltma.'],
    ['Şekerli ve paketli gıdalar', 'Tamamen yasak değil, ama günlük kalorinin küçük bir kısmı olsun (%10 civarı). Asıl kaloriyi gerçek yemeklerden al.'],
    ['Su', `Günde ~${(h.su / 1000).toFixed(1)} litre. Ana sayfadaki su takibini kullan.`],
    ['Hedefin nasıl hesaplandı?', `Bazal metabolizma (dinlenirken harcadığın): ~${h.bmr} kcal. Haftada ${S.profil.gun} gün antrenmanla günlük harcama: ~${h.tdee} kcal. ${S.profil.hedef === 'kas' ? 'Kas için +300 kcal fazla' : S.profil.hedef === 'yag' ? 'Yağ yakmak için −400 kcal açık' : 'Formu korumak için denge'} → <b>${h.kcal} kcal</b>. Protein ${h.pro} g, yağ ${h.yag} g, karbonhidrat ${h.kh} g. 2–3 hafta kilona bak: hiç değişmiyorsa +200 kcal ekle, haftada 0,5 kg'dan hızlı artıyorsa −200 azalt.`],
  ];
  return tips.map(([b, t]) => `<div class="card"><h3>${b}</h3><p class="sm" style="margin:0">${t}</p></div>`).join('');
}

// ---------- İLERLEME ----------
let ITAB = 'kilo';
function vIlerleme() {
  return `<h2>İlerleme</h2><div class="tabsw">${[['kilo', 'Kilo'], ['antrenman', 'Antrenman'], ['olcu', 'Ölçüler']].map(([k, a]) => `<button class="${ITAB === k ? 'on' : ''}" onclick="ITAB='${k}';render()">${a}</button>`).join('')}</div>
  ${ITAB === 'kilo' ? vKilo() : ITAB === 'antrenman' ? vAntIst() : vOlcu()}`;
}
function vKilo() {
  const k = S.kilo, son = sonKilo();
  const avg = (from, to) => { const a = k.filter(x => x.t >= from && x.t <= to); return a.length ? a.reduce((s, x) => s + x.kg, 0) / a.length : null; };
  const t = new Date(); const w1 = avg(ds(addDays(t, -6)), ds(t)), w0 = avg(ds(addDays(t, -13)), ds(addDays(t, -7)));
  const bmi = son / Math.pow(S.profil.boy / 100, 2);
  let yorum = '';
  if (w1 && w0) { const d = w1 - w0; yorum = `Haftalık ortalama değişim: <b>${d >= 0 ? '+' : ''}${r1(d)} kg</b>. ` + (S.profil.hedef === 'kas' ? (d < 0.1 ? 'Kilo almıyorsun, günlüğe ~200 kcal ekle.' : d > 0.6 ? 'Biraz hızlı. Fazlası yağa gidebilir, ~200 kcal azalt.' : 'Gayet iyi gidiyorsun 👍') : ''); }
  return `<div class="card"><div class="row between"><div><div class="xs mut">Son kilo</div><div class="big">${son ?? '—'} kg</div></div><div style="text-align:right"><div class="xs mut">VKİ</div><div class="b">${r1(bmi)}</div></div></div>
    <div class="row" style="margin-top:10px"><input id="kgIn" type="number" inputmode="decimal" step="0.1" placeholder="Bugünkü kilo"><button class="btn" onclick="addKilo()">Kaydet</button></div>
    <div class="xs mut" style="margin-top:6px">Haftada 2–3 kez, sabah aç karnına tartıl.</div></div>
  <div class="card"><h3>Kilo grafiği</h3><div id="kChart"></div>${yorum ? `<p class="sm" style="margin:8px 0 0">${yorum}</p>` : '<p class="xs mut">İki haftalık veri olunca değişimi yorumlayacağım.</p>'}</div>
  <div class="card"><h3>Kayıtlar</h3>${k.slice().reverse().slice(0, 15).map((x, ri) => `<div class="food"><span class="sm">${fmtD(x.t)}</span><span class="row"><b>${x.kg} kg</b><button class="x" onclick="delKilo(${k.length - 1 - ri})">✕</button></span></div>`).join('') || '<p class="mut sm">Henüz kayıt yok.</p>'}</div>`;
}
function addKilo() { const v = +$('#kgIn').value; if (!v || v < 30 || v > 250) return toast('Geçerli bir kilo gir'); const t = today(); S.kilo = S.kilo.filter(x => x.t !== t); S.kilo.push({ t, kg: v }); S.kilo.sort((a, b) => a.t < b.t ? -1 : 1); save(); render(); toast('Kaydedildi'); }
function delKilo(i) { S.kilo.splice(i, 1); save(); render(); }
function drawCharts() {
  const el = $('#kChart'); if (!el) return;
  const k = S.kilo.slice(-30); if (k.length < 2) { el.innerHTML = '<p class="xs mut">Grafik için en az 2 kayıt gerekli.</p>'; return; }
  const W_ = 320, H = 150, P = 28; const vals = k.map(x => x.kg); let mn = Math.min(...vals) - 0.5, mx = Math.max(...vals) + 0.5;
  const x = i => P + i * (W_ - P - 10) / (k.length - 1), y = v => 10 + (mx - v) / (mx - mn) * (H - 34);
  const pts = k.map((p, i) => `${x(i)},${y(p.kg)}`).join(' ');
  el.innerHTML = `<svg viewBox="0 0 ${W_} ${H}" width="100%"><line x1="${P}" x2="${W_ - 10}" y1="${y(mx - .5)}" y2="${y(mx - .5)}" stroke="#2a2f3a"/><line x1="${P}" x2="${W_ - 10}" y1="${y(mn + .5)}" y2="${y(mn + .5)}" stroke="#2a2f3a"/>
   <text x="0" y="${y(mx - .5) + 4}" font-size="10">${r1(mx - .5)}</text><text x="0" y="${y(mn + .5) + 4}" font-size="10">${r1(mn + .5)}</text>
   <polyline points="${pts}" fill="none" stroke="#4f8cff" stroke-width="2.5" stroke-linejoin="round"/>${k.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.kg)}" r="3" fill="#4f8cff"/>`).join('')}
   <text x="${P}" y="${H - 4}" font-size="10">${fmtD(k[0].t)}</text><text x="${W_ - 10}" y="${H - 4}" font-size="10" text-anchor="end">${fmtD(k[k.length - 1].t)}</text></svg>`;
}
function vAntIst() {
  const L = S.logs; const tot = L.length, dk = L.reduce((a, l) => a + l.sure, 0);
  // hafta serisi: plana göre en az (gün-1) antrenman yapılan ardışık haftalar
  let seri = 0, ws = weekStart(); const need = Math.max(1, S.profil.gun - 1);
  if (weekLogs(ws).length >= need) seri++;
  ws = addDays(ws, -7); while (weekLogs(ws).length >= need) { seri++; ws = addDays(ws, -7); }
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(); const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
  const wset = new Set(L.map(l => l.tarih));
  let cal = GUN_AD.map(g => `<div class="h">${g[0]}</div>`).join('') + '<div></div>'.repeat(dow(first));
  for (let d = 1; d <= days; d++) { const s = ds(new Date(y, m, d)); cal += `<div class="${wset.has(s) ? 'w' : ''} ${s === today() ? 't' : ''}">${d}</div>`; }
  // rekorlar
  const rek = {}; L.forEach(l => l.ex.forEach(e => e.sets.filter(s => s.done).forEach(s => { const sc = (s.kg || 0) * 1000 + s.r; if (!rek[e.id] || sc > rek[e.id].sc) rek[e.id] = { sc, r: s.r, kg: s.kg, t: l.tarih }; })));
  return `<div class="grid2" style="margin-bottom:12px"><div class="stat"><div class="xs mut">Toplam antrenman</div><div class="v">${tot}</div></div><div class="stat"><div class="xs mut">Toplam süre</div><div class="v">${Math.floor(dk / 60)}s ${dk % 60}dk</div></div>
   <div class="stat"><div class="xs mut">Bu hafta</div><div class="v">${weekLogs().length}/${weekPlan().filter(Boolean).length}</div></div><div class="stat"><div class="xs mut">Hafta serisi 🔥</div><div class="v">${seri}</div></div></div>
  <div class="card"><h3>${AY[m]} ${y}</h3><div class="cal">${cal}</div></div>
  <div class="card"><h3>🏆 Kişisel rekorlar</h3>${Object.entries(rek).map(([id, r]) => `<div class="food"><span class="sm">${esc(EX[id]?.ad || id)}</span><span class="sm b">${r.kg ? r.kg + ' kg × ' : ''}${r.r}${EX[id]?.tip === 'sure' ? ' sn' : ' tekrar'}</span></div>`).join('') || '<p class="mut sm">İlk antrenmandan sonra burada görünecek.</p>'}</div>
  <div class="card"><h3>Geçmiş</h3>${L.slice().reverse().slice(0, 30).map((l, ri) => `<details><summary class="sm">${fmtD(l.tarih)} · ${esc(GUNLER[l.gun]?.ad || l.gun)} <span class="mut">· ${l.sure} dk ${l.his === 'kolay' ? '😎' : l.his === 'zor' ? '🥵' : '💪'}</span></summary>
     ${l.ex.map(e => `<div class="xs" style="margin:4px 0"><b>${esc(EX[e.id]?.ad || e.id)}:</b> <span class="mut">${e.sets.filter(s => s.done).map(s => s.r + (s.kg ? '×' + s.kg + 'kg' : '')).join(', ')}</span></div>`).join('')}
     <button class="btn sec small" onclick="delLog(${L.length - 1 - ri})">Bu kaydı sil</button></details>`).join('') || '<p class="mut sm">Henüz antrenman yok. Hadi ilkini yapalım!</p>'}</div>`;
}
function delLog(i) { if (!confirm('Bu antrenman kaydı silinsin mi?')) return; S.logs.splice(i, 1); save(); render(); }
function vOlcu() {
  const f = [['bel', 'Bel'], ['gogus', 'Göğüs'], ['kol', 'Kol (pazı)'], ['bacak', 'Uyluk'], ['omuz', 'Omuz']];
  const son = S.olcu[S.olcu.length - 1] || {}, ilk = S.olcu[0] || {};
  return `<div class="card col"><h3>Yeni ölçüm (cm)</h3><div class="xs mut">Ayda 1–2 kez, mezura ile, aynı yerden ölç. Kas kazanırken kilo yavaş artsa da kol ve göğüs ölçüleri ilerlemeyi gösterir.</div>
    <div class="grid2">${f.map(([k, a]) => `<label class="sm">${a}<input id="o_${k}" type="number" inputmode="decimal" step="0.5" placeholder="${son[k] || ''}"></label>`).join('')}</div>
    <button class="btn" onclick="addOlcu()">Kaydet</button></div>
  ${S.olcu.length ? `<div class="card"><h3>Değişim</h3>${f.map(([k, a]) => son[k] ? `<div class="food"><span class="sm">${a}</span><span class="sm"><b>${son[k]} cm</b> ${ilk[k] && ilk !== son ? `<span class="mut">(${son[k] - ilk[k] >= 0 ? '+' : ''}${r1(son[k] - ilk[k])})</span>` : ''}</span></div>` : '').join('')}
   <div class="xs mut" style="margin-top:6px">İlk ölçüm: ${fmtD(ilk.t)} · Son: ${fmtD(son.t)}</div></div>` : ''}`;
}
function addOlcu() { const o = { t: today() }; let any = false; ['bel', 'gogus', 'kol', 'bacak', 'omuz'].forEach(k => { const v = +$('#o_' + k).value; if (v) { o[k] = v; any = true; } }); if (!any) return toast('En az bir ölçü gir'); S.olcu = S.olcu.filter(x => x.t !== o.t); S.olcu.push(o); save(); render(); toast('Kaydedildi'); }

// ---------- ÖĞREN ----------
function vOgren() {
  return `<h2>Öğren</h2><p class="mut sm">Hiç bilmeyenler için temel bilgiler. Her birini bir kez okuman yeter.</p>
  <div class="card">${OGREN.map((o, i) => `<details ${i === 0 ? 'open' : ''}><summary>${o.b}</summary><p class="sm">${o.t}</p></details>`).join('')}</div>
  <div class="card"><h3>Hareket kütüphanesi</h3><button class="btn sec full" onclick="openLibrary()">Tüm hareketler ve videolar</button></div>`;
}

// ---------- AYARLAR ----------
function openSettings() {
  const p = JSON.parse(JSON.stringify(S.profil));
  modal(`<div class="mhead"><h3>Ayarlar</h3><button class="x" onclick="closeModal()">✕</button></div>
   ${profilForm(p)}
   <button class="btn full" id="setSave">Kaydet ve Planı Güncelle</button>
   <div class="card" style="margin-top:14px"><h3>Yedekleme</h3><p class="xs mut">Tüm veriler sadece bu telefonda saklanır. Tarayıcı verisini silersen kaybolur; ara ara yedek al.</p>
    <div class="row"><button class="btn sec" style="flex:1" onclick="exportData()">⬇ Yedeği indir</button><label class="btn sec" style="flex:1;text-align:center">⬆ Yedeği yükle<input type="file" accept=".json,application/json" class="hidden" onchange="importData(this)"></label></div></div>
   <div class="card"><h3>Sıfırlama</h3><div class="col"><button class="btn sec" onclick="resetLevels()">Hareket seviyelerini ve set ayarını sıfırla</button><button class="btn bad" onclick="resetAll()">Tüm verileri sil</button></div></div>
   <p class="xs mut">EvSpor sürüm ${SURUM} · Görseller: free-exercise-db (Unlicense). Genel bilgi amaçlıdır, tıbbi tavsiye değildir.</p>`);
  bindProfilForm(p);
  $('#setSave').onclick = () => {
    readProfilForm(p); if (!p.yas || !p.boy || !p.kilo) return toast('Yaş, boy ve kilo gerekli');
    if (p.kilo !== S.profil.kilo && p.kilo !== sonKilo()) { const t = today(); S.kilo = S.kilo.filter(x => x.t !== t); S.kilo.push({ t, kg: p.kilo }); S.kilo.sort((a, b) => a.t < b.t ? -1 : 1); }
    S.profil = p; save(); closeModal(); render(); toast('Kaydedildi, plan güncellendi');
  };
}
function exportData() {
  const b = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }); const a = document.createElement('a');
  a.href = URL.createObjectURL(b); a.download = `evspor-yedek-${today()}.json`; document.body.appendChild(a); a.click(); a.remove();
}
function importData(inp) {
  const f = inp.files[0]; if (!f) return; const r = new FileReader();
  r.onload = () => { try { const d = JSON.parse(r.result); if (!d.profil) throw 0; if (!confirm('Mevcut veriler yedektekiyle değiştirilsin mi?')) return; S = Object.assign(defState(), d); save(); closeModal(); render(); toast('Yedek yüklendi'); } catch (e) { toast('Geçersiz yedek dosyası'); } };
  r.readAsText(f);
}
function resetLevels() { if (!confirm('Seviyeler başlangıca dönsün mü?')) return; S.levels = {}; S.hacim = 0; S.kolaySay = 0; S.zorSay = {}; save(); closeModal(); render(); toast('Sıfırlandı'); }
function resetAll() { if (!confirm('TÜM veriler (antrenmanlar, kilo, beslenme) kalıcı olarak silinecek. Emin misin?')) return; localStorage.removeItem(KEY); S = defState(); OB = null; closeModal(); render(); }

// ---------- Başlat ----------
// Sürüm 1.3: kullanıcının istediği 6 gün / tek bacak günü programına bir kez geçiş
if (S.profil && !S.mig13) {
  Object.assign(S.profil, { gun: 6, program: '6b', dambilKg: 7, sabit: true });
  S.profil.ekip.dambil = true; S.profil.ekip.bant = true; S.hacim = 0; S.kolaySay = 0; S.mig13 = true; save();
  setTimeout(() => toast('Yeni programın hazır: 6 gün, tek bacak günü (2×7 kg dambıl + bant). Ayarlar\'dan değiştirebilirsin.', 6000), 400);
}
render();
const SURUM = '1.3';
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  // yeni sürüm bulununca sayfayı bir kez yenile
  const hadCtrl = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtrl && !reloaded) { reloaded = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
}
