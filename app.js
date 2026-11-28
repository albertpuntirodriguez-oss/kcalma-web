'use strict';
/* Kcalma (versió web). Tot es guarda al mòbil (localStorage); no s'envia cap dada enlloc. */

// ---------- Textos (ca, en, es) ----------
const I = {
  today: ['Principal', 'Today', 'Principal'], food: ['Menjar', 'Food', 'Comida'], profile: ['Perfil', 'Profile', 'Perfil'],
  foods: ['Aliments', 'Foods', 'Alimentos'], recipes: ['Receptes', 'Recipes', 'Recetas'],
  Esmorzar: ['Esmorzar', 'Breakfast', 'Desayuno'], Dinar: ['Dinar', 'Lunch', 'Comida'], Berenar: ['Berenar', 'Snack', 'Merienda'],
  Sopar: ['Sopar', 'Dinner', 'Cena'], Altres: ['Altres', 'Other', 'Otros'],
  of: ['de %s kcal', 'of %s kcal', 'de %s kcal'], tapadd: ['Toca per afegir', 'Tap to add', 'Toca para añadir'],
  left: ['Et queden %s kcal per menjar', '%s kcal left to eat', 'Te quedan %s kcal por comer'],
  over: ["T'has passat %s kcal", '%s kcal over', 'Te has pasado %s kcal'],
  hello: ['Hola, %s', 'Hi, %s', 'Hola, %s'],
  protein: ['Proteïna', 'Protein', 'Proteína'], carbs: ['Hidrats', 'Carbs', 'Hidratos'], fat: ['Greixos', 'Fat', 'Grasas'],
  water: ['Aigua', 'Water', 'Agua'],
  addfood: ['Afegeix aliment', 'Add food', 'Añadir alimento'], addrecipe: ['Afegeix recepta', 'Add recipe', 'Añadir receta'],
  quick: ['Afegeix kcal estimades', 'Add estimated kcal', 'Añadir kcal estimadas'], detail: ['Veure el detall', 'View details', 'Ver el detalle'],
  copymeal: ["Copia el d'ahir", "Copy yesterday's", 'Copiar lo de ayer'], copyday: ["Copia tot el dia d'ahir", 'Copy all of yesterday', 'Copiar todo el día de ayer'],
  copytoday: ['Copia aquest dia a avui', 'Copy this day to today', 'Copiar este día a hoy'],
  cancel: ['Cancel·la', 'Cancel', 'Cancelar'], close: ['Tanca', 'Close', 'Cerrar'], done: ['Fet', 'Done', 'Hecho'], save: ['Desa', 'Save', 'Guardar'],
  delete: ['Esborra', 'Delete', 'Borrar'], deleted: ['Esborrat', 'Deleted', 'Borrado'], undo: ['Desfés', 'Undo', 'Deshacer'],
  copied: ['Copiat', 'Copied', 'Copiado'], saved: ['Desat', 'Saved', 'Guardado'],
  search: ['Busca per nom…', 'Search by name…', 'Busca por nombre…'], all: ['Tot', 'All', 'Todo'], favs: ['Favorits', 'Favorites', 'Favoritos'],
  recents: ['Recents', 'Recent', 'Recientes'], table: ['La meva taula', 'My table', 'Mi tabla'], none: ['Cap resultat.', 'No results.', 'Sin resultados.'],
  nofav: ['Encara no tens favorits. Toca l’estrella dins un aliment.', 'No favorites yet. Tap the star inside a food.', 'Aún no tienes favoritos. Toca la estrella dentro de un alimento.'],
  'cat.Carn': ['Carn', 'Meat', 'Carne'], 'cat.Peix': ['Peix', 'Fish', 'Pescado'], 'cat.Embotits': ['Embotits', 'Cold cuts', 'Embutidos'],
  'cat.Ous i làctics': ['Ous i làctics', 'Eggs & dairy', 'Huevos y lácteos'], 'cat.Llegums': ['Llegums', 'Legumes', 'Legumbres'],
  'cat.Cereals i tubercles': ['Cereals i tubercles', 'Cereals & tubers', 'Cereales y tubérculos'], 'cat.Verdures': ['Verdures', 'Vegetables', 'Verduras'],
  'cat.Fruita': ['Fruita', 'Fruit', 'Fruta'], 'cat.Fruits secs i olis': ['Fruits secs i olis', 'Nuts & oils', 'Frutos secos y aceites'], 'cat.Altres': ['Altres', 'Other', 'Otros'],
  mfprotein: ['Molta proteïna', 'High protein', 'Mucha proteína'], mflowkcal: ['Poques kcal', 'Low kcal', 'Pocas kcal'],
  mflowcarb: ['Pocs hidrats', 'Low carbs', 'Pocos hidratos'], mflowfat: ['Poc greix', 'Low fat', 'Poca grasa'],
  custom: ['Afegeix un aliment propi', 'Add your own food', 'Añade un alimento propio'], per100: ['Per cada 100 g', 'Per 100 g', 'Por cada 100 g'],
  name: ['Nom', 'Name', 'Nombre'], grams: ['Grams', 'Grams', 'Gramos'], meal: ['Àpat', 'Meal', 'Comida'], addday: ['Afegeix al dia', 'Add to day', 'Añadir al día'],
  perhundred: ['Per 100 g: %s kcal · P %s · H %s · G %s', 'Per 100 g: %s kcal · P %s · C %s · F %s', 'Por 100 g: %s kcal · P %s · H %s · G %s'],
  descr: ['Descripció (opcional)', 'Description (optional)', 'Descripción (opcional)'], kcal: ['kcal', 'kcal', 'kcal'],
  macrosopt: ['Macros (opcional, en g)', 'Macros (optional, in g)', 'Macros (opcional, en g)'],
  quickhint: ['Per a coses com “he dinat fora”: no es crea cap aliment.', 'For things like “I ate out”: no food is created.', 'Para cosas como “he comido fuera”: no se crea ningún alimento.'],
  editgrams: ['Canvia els grams', 'Change grams', 'Cambiar los gramos'], moveto: ['Mou a…', 'Move to…', 'Mover a…'],
  saverecipe: ['Desa com a recepta', 'Save as recipe', 'Guardar como receta'], recipename: ['Nom de la recepta', 'Recipe name', 'Nombre de la receta'],
  newrecipe: ['Crea una recepta', 'Create a recipe', 'Crea una receta'], addingr: ['Afegeix ingredient', 'Add ingredient', 'Añadir ingrediente'],
  ingredients: ['Ingredients', 'Ingredients', 'Ingredientes'], steps: ['Elaboració', 'Steps', 'Elaboración'], mine: ['Les meves receptes', 'My recipes', 'Mis recetas'],
  builtin: ['Receptes predeterminades', 'Default recipes', 'Recetas predeterminadas'],
  calendar: ['Calendari', 'Calendar', 'Calendario'], goals: ['Objectius', 'Goals', 'Objetivos'], evolution: ['Evolució', 'Progress', 'Evolución'],
  eaten: ['Menjat', 'Eaten', 'Comido'], available: ['Disponible', 'Available', 'Disponible'], noeaten: ['Res registrat.', 'Nothing logged.', 'Nada registrado.'],
  weight: ['Pes', 'Weight', 'Peso'], weightday: ["Pes d'aquest dia", 'Weight this day', 'Peso de este día'], weighttoday: ["Pes d'avui", "Today's weight", 'Peso de hoy'],
  goalweight: ['Pes objectiu', 'Goal weight', 'Peso objetivo'], goal: ['Objectiu', 'Goal', 'Objetivo'],
  noweights: ['Apunta el teu pes i aquí veuràs com evoluciona.', 'Log your weight and see your progress here.', 'Apunta tu peso y aquí verás cómo evoluciona.'],
  history: ['Historial', 'History', 'Historial'], margin: ['Marge verd (± kcal)', 'Green margin (± kcal)', 'Margen verde (± kcal)'],
  goalshint: ['Els colors del calendari: verd si ets dins del marge, vermell si et passes, ambre si menges menys.', 'Calendar colors: green within the margin, red if over, amber if under.', 'Colores del calendario: verde dentro del margen, rojo si te pasas, ámbar si comes menos.'],
  settings: ['Configuració', 'Settings', 'Configuración'], yourname: ['El teu nom', 'Your name', 'Tu nombre'], language: ['Idioma', 'Language', 'Idioma'],
  showwater: ["Mostra l'aigua a Principal", 'Show water on Today', 'Mostrar el agua en Principal'],
  backup: ['Còpia de seguretat', 'Backup', 'Copia de seguridad'], export: ['Exporta la còpia', 'Export backup', 'Exportar copia'], import: ['Restaura una còpia', 'Restore a backup', 'Restaurar una copia'],
  restored: ['Còpia restaurada.', 'Backup restored.', 'Copia restaurada.'], badfile: ['Fitxer no vàlid.', 'Invalid file.', 'Archivo no válido.'],
  csvt: ['Exporta a Excel (CSV)', 'Export to Excel (CSV)', 'Exportar a Excel (CSV)'], csvmeals: ['Àpats', 'Meals', 'Comidas'], csvweights: ['Pes', 'Weight', 'Peso'],
  clearall: ['Esborra totes les dades', 'Delete all data', 'Borrar todos los datos'], clearask: ['Esborrar totes les dades d’aquest mòbil? No es pot desfer.', 'Delete all data on this phone? This cannot be undone.', '¿Borrar todos los datos de este móvil? No se puede deshacer.'],
  legal: ['Avís i privacitat', 'Notice and privacy', 'Aviso y privacidad'],
  legalmed: ['Kcalma dona estimacions orientatives de calories i macros. No és un consell mèdic ni nutricional i no substitueix un professional. Els valors dels aliments són aproximats. Si tens una malaltia, estàs embarassada o tens un trastorn de l’alimentació, consulta un professional.', 'Kcalma gives approximate estimates of calories and macros. It is not medical or nutritional advice and does not replace a professional. Food values are approximate. If you have a medical condition, are pregnant or have an eating disorder, consult a professional.', 'Kcalma ofrece estimaciones orientativas de calorías y macros. No es consejo médico ni nutricional y no sustituye a un profesional. Los valores de los alimentos son aproximados. Si tienes una enfermedad, estás embarazada o tienes un trastorno alimentario, consulta a un profesional.'],
  legalpriv: ['Les teves dades es guarden només en aquest navegador del teu mòbil. No hi ha compte, ni publicitat, ni seguiment. Si esborres les dades del navegador es perden: fes còpies de seguretat de tant en tant.', 'Your data stays only in this browser on your phone. No account, no ads, no tracking. If you clear browser data it is lost: make backups now and then.', 'Tus datos se guardan solo en este navegador de tu móvil. Sin cuenta, sin publicidad, sin seguimiento. Si borras los datos del navegador se pierden: haz copias de seguridad de vez en cuando.'],
  install: ['Per tenir-la com una app: a Safari, toca Compartir i “Afegeix a la pantalla d’inici”.', 'To have it like an app: in Safari, tap Share and “Add to Home Screen”.', 'Para tenerla como una app: en Safari, toca Compartir y “Añadir a pantalla de inicio”.'],
  watergoal: ['Aigua', 'Water', 'Agua'], remove: ['Treu', 'Remove', 'Quitar'], emptyday: ['Encara no hi ha res.', 'Nothing yet.', 'Todavía no hay nada.'],
  savedrecipe: ['Desat a Receptes', 'Saved to Recipes', 'Guardado en Recetas'], unit: ['Racions', 'Servings', 'Raciones'],
  wtitle: ['Benvingut/da a Kcalma', 'Welcome to Kcalma', 'Bienvenido/a a Kcalma'],
  wsub: ['No cal cap compte ni correu: les teves dades es queden només en aquest mòbil.', 'No account or email needed: your data stays only on this phone.', 'No hace falta cuenta ni correo: tus datos se quedan solo en este móvil.'],
  sex: ['Sexe', 'Sex', 'Sexo'], male: ['Home', 'Male', 'Hombre'], female: ['Dona', 'Female', 'Mujer'],
  age: ['Edat', 'Age', 'Edad'], height: ['Alçada (cm)', 'Height (cm)', 'Altura (cm)'], weightkg: ['Pes (kg)', 'Weight (kg)', 'Peso (kg)'],
  activity: ['La teva activitat', 'Your activity', 'Tu actividad'],
  act0: ['Poca', 'Low', 'Poca'], act1: ['Moderada', 'Moderate', 'Moderada'], act2: ['Molta', 'High', 'Mucha'],
  actd: ['Poca: feina asseguda i poc exercici. Moderada: uns 3–4 entrenaments o feina de peu. Molta: entrenes cada dia o feina física.', 'Low: desk job, little exercise. Moderate: about 3–4 workouts or a job on your feet. High: you train daily or have a physical job.', 'Poca: trabajo sentado y poco ejercicio. Moderada: unos 3–4 entrenos o trabajo de pie. Mucha: entrenas cada día o trabajo físico.'],
  yourgoal: ['El teu objectiu', 'Your goal', 'Tu objetivo'], glose: ['Baixar de pes', 'Lose weight', 'Bajar de peso'], gkeep: ['Mantenir', 'Maintain', 'Mantener'], ggain: ['Pujar múscul', 'Build muscle', 'Ganar músculo'],
  calc: ['Calcula els meus objectius', 'Calculate my goals', 'Calcula mis objetivos'], later: ['Ho configuraré després', "I'll set it up later", 'Lo configuraré después'],
  result: ['Els teus objectius', 'Your goals', 'Tus objetivos'], start: ['Comença', 'Start', 'Empieza'], resulthint: ['Són una estimació. Els pots canviar quan vulguis a Perfil > Objectius.', 'This is an estimate. You can change it anytime in Profile > Goals.', 'Es una estimación. Puedes cambiarlo cuando quieras en Perfil > Objetivos.'],
  needdata: ['Escriu edat, alçada i pes.', 'Enter age, height and weight.', 'Escribe edad, altura y peso.'],
  mealsof: ['Àpats', 'Meals', 'Comidas'], from: ['Amb', 'With', 'Con'], min: ['min', 'min', 'min']
};
const LANGS = { ca: 'Català', es: 'Español', en: 'English' };
const LI = { ca: 0, en: 1, es: 2 };
const MEALS = ['Esmorzar', 'Dinar', 'Berenar', 'Sopar', 'Altres'];
const MCOL = { Esmorzar: '#ffb84d', Dinar: '#66cc85', Berenar: '#c294fa', Sopar: '#73a3ff', Altres: '#c7c7c7' };
const CATS = ['Carn', 'Peix', 'Embotits', 'Ous i làctics', 'Llegums', 'Cereals i tubercles', 'Verdures', 'Fruita', 'Fruits secs i olis', 'Altres'];
const MACROS = {
  mfprotein: { keep: f => f.protein >= 15, order: (a, b) => b.protein - a.protein },
  mflowkcal: { keep: f => f.kcal <= 80, order: (a, b) => a.kcal - b.kcal },
  mflowcarb: { keep: f => f.carbs <= 5, order: (a, b) => a.carbs - b.carbs },
  mflowfat: { keep: f => f.fat <= 3, order: (a, b) => a.fat - b.fat }
};

// ---------- Estat ----------
const KEY = 'kcalma.web.v1';
const DEFAULT = () => ({ lang: 'ca', name: '', goals: { kcal: 2250, protein: 140, carbs: 250, fat: 70 }, margin: 100, meals: [], weights: [],
  weightGoal: 0, favs: [], recents: [], custom: [], recipes: [], water: {}, showWater: true, onboarded: false, profile: null });
let S;
try { S = Object.assign(DEFAULT(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = DEFAULT(); }
if (S.onboarded === undefined || S.onboarded === false) { if (S.meals.length || S.weights.length || S.name) S.onboarded = true; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('No s’ha pogut desar (memòria plena?)'); } }

const t = (k, ...a) => {
  const v = I[k]; let s = v ? v[LI[S.lang]] : k; let i = 0;
  return s.replace(/%s/g, () => (a[i++] ?? ''));
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; };
const r0 = n => Math.round(n);
const fmt1 = n => (Math.round(n * 10) / 10).toString().replace('.', S.lang === 'en' ? '.' : ',');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseDay = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); };
const today = () => dayKey();
const locale = () => ({ ca: 'ca-ES', en: 'en-GB', es: 'es-ES' }[S.lang]);

// ---------- Dades d'aliments ----------
let FOODS = [], RECIPES = [], SERV = {};
const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const allFoods = () => FOODS.concat(S.custom);
const foodById = id => allFoods().find(f => f.id === id);
const fname = f => (S.lang === 'ca' ? f.nameCA : S.lang === 'en' ? f.nameEN : null) || f.name;
const hay = f => norm([f.name, f.nameCA, f.nameEN, f.alias].join(' '));

// ---------- Càlculs ----------
const tot = m => ({ k: m.kcal, p: m.protein, c: m.carbs, f: m.fat });
function mealsOn(day) { return S.meals.filter(m => m.day === day).sort((a, b) => a.ts - b.ts); }
function sums(day) { return mealsOn(day).reduce((a, m) => ({ k: a.k + m.kcal, p: a.p + m.protein, c: a.c + m.carbs, f: a.f + m.fat }), { k: 0, p: 0, c: 0, f: 0 }); }
function eatenType(day, type) { return mealsOn(day).filter(m => m.type === type).reduce((a, m) => a + m.kcal, 0); }
function mkItem(f, g) { return { id: uid(), fid: f.id, n: fname(f), g, k: f.kcal, p: f.protein, c: f.carbs, f: f.fat }; }
function fromItems(items, extra) {
  const s = items.reduce((a, i) => ({ kcal: a.kcal + i.k * i.g / 100, protein: a.protein + i.p * i.g / 100, carbs: a.carbs + i.c * i.g / 100, fat: a.fat + i.f * i.g / 100 }), { kcal: 0, protein: 0, carbs: 0, fat: 0 });
  return Object.assign(s, extra, { items });
}
function addMealEntry(e) { S.meals.push(Object.assign({ id: uid(), ts: Date.now() }, e)); }
function addFoodMeal(f, g, type, day) {
  const it = mkItem(f, g);
  const base = fromItems([it], { day, type, title: it.n, grams: g, recipe: false });
  if (day !== today()) base.ts = parseDay(day).getTime() + 12 * 3600e3;
  addMealEntry(base);
  S.recents = [f.id].concat(S.recents.filter(x => x !== f.id)).slice(0, 12);
}
function addRecipeMeal(r, type, day) {
  const items = r.items.map(i => { const f = foodById(i.f); return f ? mkItem(f, i.g) : null; }).filter(Boolean);
  const e = fromItems(items, { day, type, title: r.name, recipe: true });
  if (day !== today()) e.ts = parseDay(day).getTime() + 12 * 3600e3;
  addMealEntry(e);
}
function currentType() { const h = new Date().getHours(); return h >= 5 && h < 11 ? 'Esmorzar' : h >= 11 && h < 16 ? 'Dinar' : h >= 16 && h < 19 ? 'Berenar' : h >= 19 ? 'Sopar' : 'Altres'; }
function latestWeight() { return S.weights.length ? [...S.weights].sort((a, b) => a.day < b.day ? -1 : 1).slice(-1)[0].kg : null; }
function waterGoal() { const w = latestWeight() || 70; return Math.max(1000, Math.round(w * 35 / 250) * 250); }
const liters = ml => (ml / 1000).toFixed(2).replace(/\.?0+$/, '').replace('.', S.lang === 'en' ? '.' : ',') || '0';

// ---------- Desfer i avisos ----------
let undoSnap = null, toastTimer = null;
function toast(msg, withUndo) {
  const el = document.getElementById('toast');
  el.innerHTML = `<span>${esc(msg)}</span>${withUndo ? `<button id="undoBtn">${t('undo')}</button>` : ''}`;
  el.classList.remove('hidden');
  if (withUndo) document.getElementById('undoBtn').onclick = () => { S = JSON.parse(undoSnap); save(); el.classList.add('hidden'); undoSnap = null; renderAll(); };
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add('hidden'), 6000);
}
function mutate(label, fn) { undoSnap = JSON.stringify(S); fn(); save(); renderAll(); if (label) toast(label, true); }

// ---------- Fulls (sheets) ----------
const sheetsEl = document.getElementById('sheets');
let sheetStack = [];
function openSheet(title, html, opts = {}) {
  const bg = document.createElement('div'); bg.className = 'sheetbg';
  const head = opts.full ? '' : `<div class="sheethead"><button class="btn" data-x>${t('close')}</button><div class="t">${esc(title)}</div><span style="width:78px"></span></div>`;
  bg.innerHTML = `<div class="sheet ${opts.tall ? 'tall' : ''} ${opts.full ? 'full' : ''}">${head}<div class="body">${html}</div></div>`;
  const api = { el: bg, body: bg.querySelector('.body'), close() { bg.remove(); sheetStack = sheetStack.filter(s => s !== api); if (opts.onClose) opts.onClose(); } };
  bg.addEventListener('click', e => { if (opts.full) return; if (e.target === bg || e.target.closest('[data-x]')) api.close(); });
  sheetsEl.appendChild(bg); sheetStack.push(api);
  return api;
}
function actionSheet(title, actions) {
  const sh = openSheet(title, `<div class="actions">${actions.map((a, i) => `<button class="btn ${a.danger ? 'danger' : ''}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div>`);
  sh.body.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { sh.close(); actions[+b.dataset.i].run(); } });
}
// botó "Fet" per tancar el teclat
const doneBtn = document.createElement('button');
doneBtn.className = 'btn'; doneBtn.style.cssText = 'position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:99;background:var(--card2);display:none';
document.body.appendChild(doneBtn);
doneBtn.onclick = () => document.activeElement && document.activeElement.blur();
document.addEventListener('focusin', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) { doneBtn.textContent = t('done'); doneBtn.style.display = 'block'; } });
document.addEventListener('focusout', () => { setTimeout(() => { if (!/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '')) doneBtn.style.display = 'none'; }, 50); });

// ---------- Selector d'aliments ----------
class Picker {
  constructor(el, opts) { this.el = el; this.o = opts; this.q = ''; this.cat = 'Tot'; this.macro = null; this.mount(); }
  mount() {
    this.el.innerHTML = `<input type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('search'))}">
      <div class="chips" id="cats"></div><div id="res"></div>`;
    this.inp = this.el.querySelector('input'); this.inp.oninput = () => { this.q = this.inp.value; this.results(); };
    this.chips(); this.results();
  }
  chips() {
    const cats = ['Tot', 'Favorits'].concat(CATS);
    this.el.querySelector('#cats').innerHTML = cats.map(c => `<button class="chip ${this.cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(c === 'Tot' ? t('all') : c === 'Favorits' ? t('favs') : t('cat.' + c))}</button>`).join('');
    this.el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { this.cat = b.dataset.c; this.chips(); this.results(); });
  }
  row(f) {
    return `<div class="row" data-f="${esc(f.id)}" style="cursor:pointer"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow">${esc(fname(f))}${S.favs.includes(f.id) ? ' <span class="amber">★</span>' : ''}</div><div class="muted small">${r0(f.kcal)} kcal/100 g</div></div>`;
  }
  results() {
    const q = norm(this.q).trim(), words = q.split(/\s+/).filter(Boolean);
    let list, html = '';
    const base = allFoods();
    const shortcuts = !q && this.cat === 'Tot' && !this.macro;
    if (this.cat === 'Favorits') {
      list = S.favs.map(foodById).filter(Boolean);
      html += list.length ? `<div class="card">${list.map(f => this.row(f)).join('')}</div>` : `<p class="muted center">${t('nofav')}</p>`;
    } else {
      list = base.filter(f => (this.cat === 'Tot' || f.category === this.cat) && words.every(w => hay(f).includes(w)));
      // si la cerca és el nom d'una categoria, surt tota la categoria
      if (q.length >= 3 && this.cat === 'Tot') {
        const cats = CATS.filter(c => [c, t('cat.' + c)].some(x => norm(x).includes(q)));
        const extra = base.filter(f => cats.includes(f.category) && !list.includes(f));
        list = extra.concat(list);
      }
      if (shortcuts) {
        const fav = S.favs.map(foodById).filter(Boolean), rec = S.recents.map(foodById).filter(Boolean);
        if (fav.length) html += `<h2>${t('favs')}</h2><div class="card">${fav.map(f => this.row(f)).join('')}</div>`;
        if (rec.length) html += `<h2>${t('recents')}</h2><div class="card">${rec.slice(0, 8).map(f => this.row(f)).join('')}</div>`;
        html += `<h2>${t('table')}</h2>`;
      }
      html += `<div class="card">${list.length ? list.slice(0, 120).map(f => this.row(f)).join('') : `<p class="muted center">${t('none')}</p>`}</div>`;
      if (shortcuts) html = `<div class="card"><button class="row" style="width:100%" data-custom><span class="thumb">＋</span><span class="grow">${t('custom')}</span></button></div>` + html;
    }
    const res = this.el.querySelector('#res'); res.innerHTML = html;
    res.querySelectorAll('[data-f]').forEach(r => r.onclick = () => this.o.onPick(foodById(r.dataset.f)));
    const c = res.querySelector('[data-custom]'); if (c) c.onclick = () => customFoodSheet(f => this.o.onPick(f));
  }
}

function customFoodSheet(done) {
  const sh = openSheet(t('custom'), `<div class="card"><input type="text" id="n" placeholder="${t('name')}" autocorrect="off" spellcheck="false">
    <p class="muted small">${t('per100')}</p>
    <div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="k" placeholder="kcal"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="p" placeholder="${t('protein')}"></div>
    <div class="field" style="margin-top:8px"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="c" placeholder="${t('carbs')}"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="f" placeholder="${t('fat')}"></div></div>
    <button class="btn primary" id="ok">${t('save')}</button>`);
  sh.body.querySelector('#ok').onclick = () => {
    const n = sh.body.querySelector('#n').value.trim(), k = num(sh.body.querySelector('#k').value);
    if (!n || k <= 0) return;
    const f = { id: 'c-' + uid(), name: n, nameCA: n, nameEN: n, kcal: k, protein: num(sh.body.querySelector('#p').value), carbs: num(sh.body.querySelector('#c').value), fat: num(sh.body.querySelector('#f').value), emoji: '🍽️', category: 'Altres' };
    S.custom.push(f); save(); sh.close(); done(f);
  };
}

// grams + àpat
function gramsSheet(f, o) {
  const sv = SERV[f.id];
  const sh = openSheet(fname(f), `
    <div class="row" style="border:0"><div class="thumb" style="width:56px;height:56px;font-size:32px">${f.emoji || '🍽️'}</div><div class="grow bold">${esc(fname(f))}</div><button id="fav" style="font-size:28px" class="amber">${S.favs.includes(f.id) ? '★' : '☆'}</button></div>
    <div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="g" value="100"><span>g</span></div>
    <div class="grams">${[50, 100, 150, 200].map(g => `<button class="chip" data-g="${g}">${g}</button>`).join('')}</div>
    ${sv ? `<div class="grams"><span class="muted small" style="align-self:center">${esc(sv[LI[S.lang]])} · ${sv[3]} g</span>${[1, 2, 3, 4].map(n => `<button class="chip" data-g="${sv[3] * n}">${n}×</button>`).join('')}</div>` : ''}
    <div class="stats" id="st"></div>
    <p class="muted small">${t('perhundred', r0(f.kcal), fmt1(f.protein), fmt1(f.carbs), fmt1(f.fat))}</p>
    ${o.askMeal ? `<div class="seg" id="mseg">${MEALS.map(m => `<button data-m="${m}">${t(m)}</button>`).join('')}</div>` : ''}
    <button class="btn primary" id="ok">${t(o.okLabel || 'addday')}</button>`);
  let meal = o.meal || currentType();
  const g = sh.body.querySelector('#g');
  const upd = () => {
    const x = num(g.value);
    sh.body.querySelector('#st').innerHTML = `<div>${r0(f.kcal * x / 100)}<span>kcal</span></div><div>${fmt1(f.protein * x / 100)} g<span>${t('protein')}</span></div><div>${fmt1(f.carbs * x / 100)} g<span>${t('carbs')}</span></div><div>${fmt1(f.fat * x / 100)} g<span>${t('fat')}</span></div>`;
    sh.body.querySelector('#ok').disabled = x <= 0;
  };
  const segUpd = () => sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === meal));
  g.oninput = upd; upd(); segUpd();
  sh.body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { g.value = b.dataset.g; upd(); });
  sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.onclick = () => { meal = b.dataset.m; segUpd(); });
  sh.body.querySelector('#fav').onclick = e => { S.favs = S.favs.includes(f.id) ? S.favs.filter(x => x !== f.id) : S.favs.concat(f.id); save(); e.target.textContent = S.favs.includes(f.id) ? '★' : '☆'; };
  sh.body.querySelector('#ok').onclick = () => { const x = num(g.value); if (x > 0) { sh.close(); o.onDone(x, meal); } };
}

// afegir un aliment a un àpat d'un dia
function addFoodFlow(day, meal) {
  const sh = openSheet(t('foods'), '<div id="pk"></div>', { tall: true });
  new Picker(sh.body.querySelector('#pk'), { onPick: f => gramsSheet(f, { askMeal: true, meal, onDone: (g, m) => { sh.close(); mutate(null, () => addFoodMeal(f, g, m, day)); } }) });
}
function addRecipeFlow(day, meal) {
  const sh = openSheet(t('recipes'), '<div id="rl"></div>', { tall: true });
  const all = () => S.recipes.concat(RECIPES);
  sh.body.querySelector('#rl').innerHTML = `<div class="card">${all().map(r => `<div class="row" data-r="${esc(r.id)}" style="cursor:pointer"><div class="thumb">🍽️</div><div class="grow">${esc(r.name)}</div><div class="muted small">${r0(recipeKcal(r))} kcal</div></div>`).join('') || `<p class="muted center">${t('none')}</p>`}</div>`;
  sh.body.querySelectorAll('[data-r]').forEach(el => el.onclick = () => {
    const r = all().find(x => x.id === el.dataset.r);
    actionSheet(r.name, MEALS.map(m => ({ label: t(m), run: () => { sh.close(); mutate(null, () => addRecipeMeal(r, m, day)); } })));
  });
}
function quickFlow(day, meal, editing) {
  const e = editing;
  const sh = openSheet(t('quick'), `<p class="muted small">${t('quickhint')}</p>
    <div class="card"><input type="text" id="d" placeholder="${t('descr')}" value="${esc(e ? e.title : '')}" autocorrect="off" spellcheck="false"><div style="height:8px"></div>
    <input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="k" placeholder="kcal" value="${e ? r0(e.kcal) : ''}">
    <p class="muted small">${t('macrosopt')}</p>
    <div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="p" placeholder="${t('protein')}" value="${e && e.protein ? r0(e.protein) : ''}"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="c" placeholder="${t('carbs')}" value="${e && e.carbs ? r0(e.carbs) : ''}"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="f" placeholder="${t('fat')}" value="${e && e.fat ? r0(e.fat) : ''}"></div></div>
    <div class="seg" id="mseg">${MEALS.map(m => `<button data-m="${m}">${t(m)}</button>`).join('')}</div>
    <button class="btn primary" id="ok">${t('save')}</button>`);
  let m = meal || (e && e.type) || currentType();
  const upd = () => sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); upd();
  sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.onclick = () => { m = b.dataset.m; upd(); });
  sh.body.querySelector('#ok').onclick = () => {
    const k = num(sh.body.querySelector('#k').value); if (k <= 0) return;
    const entry = { day, type: m, title: sh.body.querySelector('#d').value.trim() || t('quick'), kcal: k, protein: num(sh.body.querySelector('#p').value), carbs: num(sh.body.querySelector('#c').value), fat: num(sh.body.querySelector('#f').value), items: [], recipe: false };
    sh.close();
    mutate(null, () => { if (e) { Object.assign(S.meals.find(x => x.id === e.id), entry); } else { if (day !== today()) entry.ts = parseDay(day).getTime() + 12 * 3600e3; addMealEntry(entry); } });
  };
}
function recipeKcal(r) { return r.items.reduce((a, i) => { const f = foodById(i.f); return a + (f ? f.kcal * i.g / 100 : 0); }, 0); }

function copyMeals(from, to, type) {
  const list = mealsOn(from).filter(m => !type || m.type === type); if (!list.length) return;
  mutate(t('copied'), () => list.forEach(m => { const c = JSON.parse(JSON.stringify(m)); c.id = uid(); c.day = to; c.ts = to === today() ? Date.now() : parseDay(to).getTime() + 12 * 3600e3; S.meals.push(c); }));
}

// detall d'un àpat d'un dia
function mealDetail(day, type) {
  const sh = openSheet(t(type), '', {});
  const draw = () => {
    const list = mealsOn(day).filter(m => m.type === type);
    if (!list.length) { sh.close(); return; }
    sh.body.innerHTML = list.map(m => `<div class="card"><div class="row" style="border:0"><div class="grow"><div class="bold">${esc(m.title)}</div><div class="muted small">P ${r0(m.protein)} · ${t('carbs')} ${r0(m.carbs)} · ${t('fat')} ${r0(m.fat)} g</div></div><div class="bold">${r0(m.kcal)} kcal</div></div>
      ${(m.items || []).map(i => `<div class="row small"><div class="grow">${esc(i.n)}</div><div class="muted">${r0(i.g)} g · ${r0(i.k * i.g / 100)} kcal</div></div>`).join('')}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        ${!m.recipe && m.items && m.items.length === 1 ? `<button class="btn" data-a="g" data-id="${m.id}">${t('editgrams')}</button>` : ''}
        ${!m.items || !m.items.length ? `<button class="btn" data-a="q" data-id="${m.id}">✎</button>` : ''}
        ${m.items && m.items.length ? `<button class="btn" data-a="r" data-id="${m.id}">${t('saverecipe')}</button>` : ''}
        <button class="btn" data-a="m" data-id="${m.id}">${t('moveto')}</button>
        <button class="btn danger" data-a="d" data-id="${m.id}">${t('delete')}</button></div></div>`).join('');
    sh.body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const m = S.meals.find(x => x.id === b.dataset.id), a = b.dataset.a;
      if (a === 'd') { mutate(t('deleted'), () => { S.meals = S.meals.filter(x => x.id !== m.id); }); draw(); }
      if (a === 'm') actionSheet(t('moveto'), MEALS.filter(x => x !== type).map(x => ({ label: t(x), run: () => { mutate(null, () => { m.type = x; }); draw(); } })));
      if (a === 'g') { const f = m.items[0]; const g = prompt(t('grams'), r0(f.g)); if (g && num(g) > 0) { mutate(null, () => { f.g = num(g); Object.assign(m, fromItems(m.items, {})); m.grams = f.g; }); draw(); } }
      if (a === 'q') { quickFlow(day, type, m); }
      if (a === 'r') { const n = prompt(t('recipename'), m.title); if (n && n.trim()) { mutate(t('savedrecipe'), () => S.recipes.push({ id: 'r' + uid(), name: n.trim(), steps: [], items: m.items.map(i => ({ f: i.fid, g: i.g })).filter(i => i.f && foodById(i.f)) })); } }
    });
  };
  sh.refresh = draw; draw();
}

// ---------- Vistes ----------
let TAB = 'today', FOODTAB = 'foods', PTAB = 'calendar', MONTH = today().slice(0, 7);
const app = document.getElementById('app');
const ICONS = {
  today: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 12V3M12 12l6 4"/></svg>',
  food: '<svg viewBox="0 0 24 24"><path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7M6 3v7M18 3c-2 1-3 4-3 7h3v11"/></svg>',
  profile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2-1.2L14.2 3h-4l-.4 2.6a7 7 0 0 0-2 1.2l-2.3-.9-2 3.4 2 1.5a7 7 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-.9a7 7 0 0 0 2 1.2l.4 2.6h4l.4-2.6a7 7 0 0 0 2-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"/></svg>'
};
function tabbar() {
  return `<nav class="tabbar">${['today', 'food', 'profile'].map(k => `<button data-tab="${k}" class="${TAB === k ? 'on' : ''}">${ICONS[k]}<span>${t(k)}</span></button>`).join('')}</nav>`;
}
function renderAll() { render(); sheetStack.slice().forEach(s => s.refresh && s.refresh()); }
function render() {
  const scroll = window.scrollY;
  let body = '';
  if (TAB === 'today') body = viewToday(); else if (TAB === 'food') body = viewFood(); else body = viewProfile();
  app.innerHTML = body + tabbar() + (TAB === 'profile' ? `<button class="topbtn" data-gear aria-label="${t('settings')}">${ICONS.gear}</button>` : '');
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { TAB = b.dataset.tab; render(); window.scrollTo(0, 0); });
  const gear = app.querySelector('[data-gear]'); if (gear) gear.onclick = settingsSheet;
  if (TAB === 'today') bindToday(); else if (TAB === 'food') bindFood(); else bindProfile();
  window.scrollTo(0, scroll);
}

// --- Principal ---
function ringSVG(day) {
  const target = Math.max(S.goals.kcal, 1), n = Math.max(r0(target / 50), 10), per = target / n;
  const cols = []; let cum = 0;
  MEALS.forEach(m => { cum += eatenType(day, m); const end = Math.min(r0(cum / per), n); while (cols.length < end) cols.push(MCOL[m]); });
  while (cols.length < n) cols.push('var(--unlit)');
  let s = '<svg viewBox="-115 -115 230 230">';
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + i / n * 2 * Math.PI, c = Math.cos(a), si = Math.sin(a);
    s += `<line x1="${(92 * c).toFixed(1)}" y1="${(92 * si).toFixed(1)}" x2="${(115 * c).toFixed(1)}" y2="${(115 * si).toFixed(1)}" style="stroke:${cols[i]}" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  return s + '</svg>';
}
function macroBar(name, v, goal) { return `<div class="macro"><div class="top"><span>${name}</span><span class="muted">${r0(v)} / ${goal} g</span></div><div class="bar"><i style="width:${Math.min(v / Math.max(goal, 1), 1) * 100}%"></i></div></div>`; }
function viewToday() {
  const d = today(), s = sums(d), left = S.goals.kcal - r0(s.k);
  const tile = (m, full) => { const k = eatenType(d, m); return `<div class="tile ${full ? 'full' : ''}" data-meal="${m}"><div class="muted small">${t(m)}</div><div class="n">${r0(k)}</div><div class="bar"><i style="width:${s.k > 0 ? k / s.k * 100 : 0}%;background:${MCOL[m]}"></i></div></div>`; };
  const wg = waterGoal(), w = S.water[d] || 0;
  return `<h1>${t('today')}</h1><div class="card">
    ${S.name ? `<div class="bold" style="margin-bottom:6px">${t('hello', esc(S.name))}</div>` : ''}
    <div class="ringwrap"><div class="ring" data-ring>${ringSVG(d)}<div class="mid"><div class="big">${r0(s.k)}</div><div class="muted small">${t('of', S.goals.kcal)}</div><div class="muted small" style="opacity:.6;margin-top:4px">${t('tapadd')}</div></div></div></div>
    <div class="center bold ${left >= 0 ? 'brand' : 'amber'}" style="margin:10px 0">${left >= 0 ? t('left', left) : t('over', -left)}</div>
    <div class="tiles">${MEALS.slice(0, 4).map(m => tile(m)).join('')}${tile('Altres', true)}</div>
    ${macroBar(t('protein'), s.p, S.goals.protein)}${macroBar(t('carbs'), s.c, S.goals.carbs)}${macroBar(t('fat'), s.f, S.goals.fat)}
    ${S.showWater ? `<div class="row" style="border:0;margin-top:6px"><span style="font-size:22px">💧</span><div class="grow"><div style="display:flex;justify-content:space-between"><span>${t('water')}</span><span class="muted">${liters(w)} / ${liters(wg)} L</span></div><div class="bar"><i style="width:${Math.min(w / wg, 1) * 100}%;background:#73a3ff"></i></div></div><button class="btn" data-water="-250">−</button><button class="btn" data-water="250">+</button></div>` : ''}
  </div>`;
}
function dayMenu(day, meal) {
  const acts = [{ label: t('addfood'), run: () => addFoodFlow(day, meal) }, { label: t('addrecipe'), run: () => addRecipeFlow(day, meal) }, { label: t('quick'), run: () => quickFlow(day, meal) }];
  return acts;
}
function bindToday() {
  const d = today(), y = addDays(d, -1);
  app.querySelector('[data-ring]').onclick = () => {
    const acts = dayMenu(d, null); if (mealsOn(y).length) acts.push({ label: t('copyday'), run: () => copyMeals(y, d) });
    actionSheet(t('addfood'), acts);
  };
  app.querySelectorAll('[data-meal]').forEach(el => el.onclick = () => {
    const m = el.dataset.meal, acts = dayMenu(d, m);
    if (mealsOn(y).some(x => x.type === m)) acts.push({ label: t('copymeal'), run: () => copyMeals(y, d, m) });
    if (eatenType(d, m) > 0 || mealsOn(d).some(x => x.type === m)) acts.push({ label: t('detail'), run: () => mealDetail(d, m) });
    actionSheet(t(m), acts);
  });
  app.querySelectorAll('[data-water]').forEach(b => b.onclick = () => { S.water[d] = Math.max((S.water[d] || 0) + +b.dataset.water, 0); save(); render(); });
}

// --- Menjar ---
let picker = null;
function viewFood() {
  return `<h1>${t('food')}</h1><div class="seg"><button data-ft="foods" class="${FOODTAB === 'foods' ? 'on' : ''}">${t('foods')}</button><button data-ft="recipes" class="${FOODTAB === 'recipes' ? 'on' : ''}">${t('recipes')}</button></div><div id="ft"></div>`;
}
function bindFood() {
  app.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { FOODTAB = b.dataset.ft; render(); });
  const host = app.querySelector('#ft');
  if (FOODTAB === 'foods') {
    picker = new Picker(host, { onPick: f => gramsSheet(f, { askMeal: true, onDone: (g, m) => mutate(null, () => addFoodMeal(f, g, m, today())) }) });
  } else {
    const row = r => `<div class="row" data-r="${esc(r.id)}" style="cursor:pointer"><div class="thumb">🍽️</div><div class="grow">${esc(r.name)}</div><div class="muted small">${r0(recipeKcal(r))} kcal</div></div>`;
    host.innerHTML = `<h2>${t('mine')}</h2><div class="card"><button class="row" style="width:100%" data-new><span class="thumb">＋</span><span class="grow">${t('newrecipe')}</span></button>${S.recipes.map(row).join('')}</div><h2>${t('builtin')}</h2><div class="card">${RECIPES.map(row).join('')}</div>`;
    host.querySelector('[data-new]').onclick = () => recipeEditor();
    host.querySelectorAll('[data-r]').forEach(el => el.onclick = () => recipeSheet(S.recipes.concat(RECIPES).find(r => r.id === el.dataset.r)));
  }
}
function recipeSheet(r) {
  const own = S.recipes.some(x => x.id === r.id);
  const sh = openSheet(r.name, `<div class="card"><div class="stats"><div>${r0(recipeKcal(r))}<span>kcal</span></div>${r.minutes ? `<div>${r.minutes}<span>${t('min')}</span></div>` : ''}</div>
    <h2 style="margin-left:0">${t('ingredients')}</h2>${r.items.map(i => { const f = foodById(i.f); return f ? `<div class="row small"><div class="grow">${esc(fname(f))}</div><div class="muted">${i.g} g</div></div>` : ''; }).join('')}
    ${r.steps && r.steps.length ? `<h2 style="margin-left:0">${t('steps')}</h2><ol class="small" style="padding-left:20px">${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}</div>
    <div class="seg" id="mseg">${MEALS.map(m => `<button data-m="${m}">${t(m)}</button>`).join('')}</div>
    <button class="btn primary" id="ok">${t('addday')}</button>${own ? `<p></p><button class="btn danger" id="del" style="width:100%">${t('delete')}</button>` : ''}`);
  let m = currentType(); const upd = () => sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); upd();
  sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.onclick = () => { m = b.dataset.m; upd(); });
  sh.body.querySelector('#ok').onclick = () => { sh.close(); mutate(null, () => addRecipeMeal(r, m, today())); };
  if (own) sh.body.querySelector('#del').onclick = () => { sh.close(); mutate(t('deleted'), () => { S.recipes = S.recipes.filter(x => x.id !== r.id); }); };
}
function recipeEditor() {
  const items = [];
  const sh = openSheet(t('newrecipe'), '');
  const draw = () => {
    sh.body.innerHTML = `<div class="card"><input type="text" id="n" placeholder="${t('recipename')}" autocorrect="off" spellcheck="false" value="${esc(sh.name || '')}"></div>
      <div class="card">${items.map((i, ix) => `<div class="row small"><div class="grow">${esc(fname(foodById(i.f)))}</div><div class="muted">${i.g} g</div><button data-rm="${ix}" class="red">✕</button></div>`).join('')}
      <button class="row" style="width:100%" id="addi"><span class="thumb">＋</span><span class="grow">${t('addingr')}</span></button></div>
      <button class="btn primary" id="ok" ${items.length ? '' : 'disabled'}>${t('save')}</button>`;
    sh.body.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { sh.name = sh.body.querySelector('#n').value; items.splice(+b.dataset.rm, 1); draw(); });
    sh.body.querySelector('#addi').onclick = () => {
      sh.name = sh.body.querySelector('#n').value;
      const ps = openSheet(t('foods'), '<div id="pk"></div>', { tall: true });
      new Picker(ps.body.querySelector('#pk'), { onPick: f => gramsSheet(f, { okLabel: 'addingr', onDone: g => { ps.close(); items.push({ f: f.id, g }); draw(); } }) });
    };
    sh.body.querySelector('#ok').onclick = () => {
      const n = sh.body.querySelector('#n').value.trim(); if (!n || !items.length) return;
      sh.close(); mutate(null, () => S.recipes.push({ id: 'r' + uid(), name: n, steps: [], items }));
    };
  };
  draw();
}

// --- Perfil ---
function viewProfile() {
  return `<h1>${t('profile')}</h1><div class="seg">${['calendar', 'goals', 'evolution'].map(k => `<button data-pt="${k}" class="${PTAB === k ? 'on' : ''}">${t(k)}</button>`).join('')}</div><div id="pt"></div>`;
}
function bindProfile() {
  app.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { PTAB = b.dataset.pt; render(); });
  const host = app.querySelector('#pt');
  if (PTAB === 'calendar') calendarView(host); else if (PTAB === 'goals') goalsView(host); else evolutionView(host);
}
function dayStatus(k) {
  const td = today(), s = sums(k).k, target = S.goals.kcal;
  if (k > td) return { c: 'var(--unlit)', pct: 0 };
  if (k === td) return { c: 'var(--accent)', pct: Math.min(s / target, 1) };
  if (s <= 0) return { c: 'var(--unlit)', pct: 0 };
  const pct = Math.min(s / target, 1);
  if (Math.abs(s - target) <= S.margin) return { c: '#66cc85', pct };
  return { c: s > target ? '#ff6b6b' : '#ffb84d', pct };
}
function calendarView(host) {
  const [Y, M] = MONTH.split('-').map(Number), first = new Date(Y, M - 1, 1), n = new Date(Y, M, 0).getDate();
  const off = (first.getDay() + 6) % 7;
  const dows = [...Array(7)].map((_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale(), { weekday: 'short' }).slice(0, 2));
  let cells = dows.map(d => `<div class="dow">${esc(d)}</div>`).join('') + '<div></div>'.repeat(off);
  for (let d = 1; d <= n; d++) {
    const k = `${Y}-${pad(M)}-${pad(d)}`, st = dayStatus(k), C = 2 * Math.PI * 44;
    cells += `<button class="day ${k === today() ? 'today' : ''}" data-day="${k}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" style="stroke:var(--line)" stroke-width="7"/>${st.pct > 0 ? `<circle cx="50" cy="50" r="44" fill="none" style="stroke:${st.c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C * st.pct).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/>` : (k > today() ? '' : `<circle cx="50" cy="50" r="44" fill="none" style="stroke:${st.c}" stroke-width="7" opacity=".5"/>`)}</svg><span>${d}</span></button>`;
  }
  host.innerHTML = `<div class="monthnav"><button data-mn="-1">‹</button><span>${esc(first.toLocaleDateString(locale(), { month: 'long', year: 'numeric' }).replace(/^./, c => c.toUpperCase()))}</span><button data-mn="1">›</button></div><div class="cal">${cells}</div><p class="muted small center" style="margin-top:16px">${t('goalshint')}</p>`;
  host.querySelectorAll('[data-mn]').forEach(b => b.onclick = () => { const d = new Date(Y, M - 1 + +b.dataset.mn, 1); MONTH = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; render(); });
  host.querySelectorAll('[data-day]').forEach(b => b.onclick = () => daySheet(b.dataset.day));
}
function daySheet(day) {
  const fut = day > today();
  const sh = openSheet(parseDay(day).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, c => c.toUpperCase()), '', { onClose: render });
  const draw = () => {
    const s = sums(day), list = mealsOn(day), dw = S.weights.find(w => w.day === day);
    sh.body.innerHTML = `<div class="card"><div class="row"><div class="grow">${t('eaten')}</div><div>${r0(s.k)} kcal</div></div><div class="row"><div class="grow">${t('goal')}</div><div>${S.goals.kcal} kcal</div></div><div class="row"><div class="grow">${t('available')}</div><div>${r0(S.goals.kcal - s.k)} kcal</div></div></div>
      <h2>${t('eaten')}</h2><div class="card">${list.map(m => `<div class="row"><div class="grow">${esc(m.title)}<div class="muted small">${t(m.type)}</div></div><div class="bold">${r0(m.kcal)} kcal</div><button class="red" data-del="${m.id}">✕</button></div>`).join('') || `<p class="muted center">${t('noeaten')}</p>`}
      ${fut ? '' : `<button class="row" style="width:100%" data-a="food"><span class="thumb">＋</span><span class="grow">${t('addfood')}</span></button><button class="row" style="width:100%" data-a="quick"><span class="thumb">⚡</span><span class="grow">${t('quick')}</span></button>`}
      ${!fut && day !== today() && list.length ? `<button class="row" style="width:100%" data-a="copy"><span class="thumb">⧉</span><span class="grow">${t('copytoday')}</span></button>` : ''}</div>
      ${fut ? '' : `<h2>${t('weight')}</h2><div class="card"><div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="w" placeholder="${t('weightday')}" value="${dw ? dw.kg : ''}"><span>kg</span><button class="btn" id="wsave">${t('save')}</button></div></div>`}`;
    sh.body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { mutate(t('deleted'), () => { S.meals = S.meals.filter(x => x.id !== b.dataset.del); }); draw(); });
    sh.body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const a = b.dataset.a; if (a === 'food') addFoodFlow(day, null); if (a === 'quick') quickFlow(day, null); if (a === 'copy') { copyMeals(day, today()); } });
    const ws = sh.body.querySelector('#wsave');
    if (ws) ws.onclick = () => { const v = num(sh.body.querySelector('#w').value); if (v > 20 && v < 400) { mutate(null, () => setWeight(day, v)); draw(); } };
  };
  draw();
  sh.refresh = draw;
}
function setWeight(day, kg) { S.weights = S.weights.filter(w => w.day !== day).concat({ day, kg }); S.weights.sort((a, b) => a.day < b.day ? -1 : 1); }
function goalsView(host) {
  host.innerHTML = `<div class="card">${[['kcal', 'kcal', 'kcal'], ['protein', t('protein') + ' (g)', 'protein'], ['carbs', t('carbs') + ' (g)', 'carbs'], ['fat', t('fat') + ' (g)', 'fat']].map(([k, label]) =>
    `<div class="row"><div class="grow">${label}</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="numeric" data-g="${k}" value="${S.goals[k]}" class="numbox"></div>`).join('')}
    <div class="row"><div class="grow">${t('margin')}</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="numeric" data-margin value="${S.margin}" class="numbox"></div></div><p class="muted small">${t('goalshint')}</p><button class="btn" id="redo" style="width:100%;padding:14px">${t('calc')}</button>`;
  host.querySelector('#redo').onclick = () => onboarding(true);
  host.querySelectorAll('[data-g]').forEach(i => i.onchange = () => { const v = r0(num(i.value)); if (v > 0) { S.goals[i.dataset.g] = v; save(); } });
  host.querySelector('[data-margin]').onchange = e => { S.margin = Math.max(0, r0(num(e.target.value))); save(); };
}
function chartSVG() {
  const ws = [...S.weights].sort((a, b) => a.day < b.day ? -1 : 1);
  const W = 340, H = 230, L = 10, R = 40, T = 22, B = 28;
  const vals = ws.map(w => w.kg).concat(S.weightGoal > 0 ? [S.weightGoal] : []);
  let lo = (vals.length ? Math.min(...vals) : 65) - 2, hi = (vals.length ? Math.max(...vals) : 85) + 2;
  const x0 = ws.length ? parseDay(ws[0].day).getTime() : Date.now() - 864e5, x1 = ws.length > 1 ? parseDay(ws[ws.length - 1].day).getTime() : x0 + 864e5;
  const X = ms => L + (ws.length > 1 ? (ms - x0) / (x1 - x0) : .5) * (W - L - R), Y = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}">`;
  const step = Math.max(1, Math.ceil((hi - lo) / 4 / 5) * 5 / 5);
  for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4, y = Y(v); s += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="gl"/><text x="${W - R + 5}" y="${y + 4}" class="gt" font-size="11">${Math.round(v)}</text>`; }
  if (ws.length > 1) {
    const ticks = Math.min(4, ws.length - 1);
    for (let i = 0; i <= ticks; i++) { const ms = x0 + (x1 - x0) * i / ticks; s += `<text x="${X(ms)}" y="${H - 8}" class="gt" font-size="11" text-anchor="${i === 0 ? 'start' : i === ticks ? 'end' : 'middle'}">${new Date(ms).toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}</text>`; }
    s += `<polyline fill="none" class="pl" stroke-width="2.5" stroke-linejoin="round" points="${ws.map(w => X(parseDay(w.day).getTime()).toFixed(1) + ',' + Y(w.kg).toFixed(1)).join(' ')}"/>`;
  }
  ws.forEach(w => { s += `<circle cx="${X(parseDay(w.day).getTime()).toFixed(1)}" cy="${Y(w.kg).toFixed(1)}" r="4" class="pt"/>`; });
  if (S.weightGoal > 0) { const y = Y(S.weightGoal); s += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="gg" stroke-width="2.5" stroke-dasharray="8 5"/><text x="${W - R}" y="${y - 6}" text-anchor="end" class="ga" font-size="12" font-weight="600">${t('goal')} ${fmt1(S.weightGoal)} kg</text>`; }
  if (!ws.length) s += `<text x="${W / 2}" y="${H / 2}" class="gt" font-size="13" text-anchor="middle">${esc(t('noweights'))}</text>`;
  return s + '</svg>';
}
function evolutionView(host) {
  const hist = [...S.weights].sort((a, b) => a.day < b.day ? 1 : -1).slice(0, 12);
  host.innerHTML = `<div class="card">${chartSVG()}</div>
    <div class="card"><div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="nw" placeholder="${t('weighttoday')}"><span>kg</span><button class="btn" id="nws">${t('save')}</button></div>
    <div class="field" style="margin-top:10px"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="gw" placeholder="${t('goalweight')}" value="${S.weightGoal > 0 ? S.weightGoal : ''}"><span>kg</span></div></div>
    ${hist.length ? `<h2>${t('history')}</h2><div class="card">${hist.map(w => `<div class="row"><div class="grow">${parseDay(w.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' })}</div><div>${fmt1(w.kg)} kg</div><button class="red" data-dw="${w.day}">✕</button></div>`).join('')}</div>` : ''}`;
  host.querySelector('#nws').onclick = () => { const v = num(host.querySelector('#nw').value); if (v > 20 && v < 400) mutate(null, () => setWeight(today(), v)); };
  host.querySelector('#gw').onchange = e => { S.weightGoal = Math.min(Math.max(num(e.target.value), 0), 250); save(); render(); };
  host.querySelectorAll('[data-dw]').forEach(b => b.onclick = () => mutate(t('deleted'), () => { S.weights = S.weights.filter(w => w.day !== b.dataset.dw); }));
}

// --- Configuració ---
function download(name, text, type) {
  const blob = new Blob([text], { type });
  const file = new File([blob], name, { type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(() => {}); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
}
const csvN = n => String(Math.round(n * 10) / 10).replace('.', ',');
function settingsSheet() {
  const sh = openSheet(t('settings'), `
    <div class="tip">${t('install')}</div>
    <div class="card"><input type="text" id="nm" placeholder="${t('yourname')}" value="${esc(S.name)}" autocorrect="off" spellcheck="false"><div style="height:10px"></div>
      <select id="lg">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}" ${S.lang === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <div class="row" style="border:0;margin-top:6px"><div class="grow">${t('showwater')}</div><input type="checkbox" id="wt" ${S.showWater ? 'checked' : ''} style="width:26px;height:26px"></div></div>
    <h2>${t('backup')}</h2><div class="card"><button class="row" style="width:100%" id="ex"><span class="grow">${t('export')}</span></button><label class="row" style="width:100%;cursor:pointer"><span class="grow">${t('import')}</span><input type="file" id="im" accept=".json,application/json" style="display:none"></label></div>
    <h2>${t('csvt')}</h2><div class="card"><button class="row" style="width:100%" id="c1"><span class="grow">${t('csvmeals')}</span></button><button class="row" style="width:100%" id="c2"><span class="grow">${t('csvweights')}</span></button></div>
    <h2>${t('legal')}</h2><div class="card small"><p>${t('legalmed')}</p><p>${t('legalpriv')}</p></div>
    <button class="btn danger" id="clr" style="width:100%;margin-top:10px">${t('clearall')}</button>`, { onClose: render });
  const b = sh.body;
  b.querySelector('#nm').onchange = e => { S.name = e.target.value.trim(); save(); };
  b.querySelector('#lg').onchange = e => { S.lang = e.target.value; document.documentElement.lang = S.lang; save(); sh.close(); render(); };
  b.querySelector('#wt').onchange = e => { S.showWater = e.target.checked; save(); };
  b.querySelector('#ex').onclick = () => download(`Kcalma-${today()}.json`, JSON.stringify({ app: 'Kcalma-web', version: 1, data: S }), 'application/json');
  b.querySelector('#im').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(x => { const o = JSON.parse(x); if (o.app !== 'Kcalma-web' || !o.data) throw 0; S = Object.assign(DEFAULT(), o.data); save(); sh.close(); render(); toast(t('restored')); }).catch(() => alert(t('badfile')));
  };
  b.querySelector('#c1').onclick = () => download('Kcalma-apats.csv', '﻿Data;Apat;Nom;Kcal;Proteina;Hidrats;Greixos\n' + [...S.meals].sort((a, c) => a.ts - c.ts).map(m => [m.day, m.type, '"' + m.title.replace(/"/g, '""') + '"', csvN(m.kcal), csvN(m.protein), csvN(m.carbs), csvN(m.fat)].join(';')).join('\n'), 'text/csv');
  b.querySelector('#c2').onclick = () => download('Kcalma-pes.csv', '﻿Data;Pes (kg)\n' + S.weights.map(w => `${w.day};${csvN(w.kg)}`).join('\n'), 'text/csv');
  b.querySelector('#clr').onclick = () => { if (confirm(t('clearask'))) { S = DEFAULT(); save(); sh.close(); render(); } };
}


// ---------- Benvinguda / càlcul d'objectius ----------
function calcGoals(p) {
  const bmr = 10 * p.w + 6.25 * p.h - 5 * p.a + (p.sex === 'm' ? 5 : -161);
  const tdee = bmr * [1.3, 1.5, 1.7][p.act];
  const kcal = Math.max(1200, Math.round((tdee + { lose: -450, keep: 0, gain: 300 }[p.goal]) / 50) * 50);
  const protein = Math.round(p.w * (p.goal === 'lose' ? 2 : 1.8)), fat = Math.round(p.w * 0.9);
  const carbs = Math.max(50, Math.round((kcal - protein * 4 - fat * 9) / 4));
  return { kcal, protein, carbs, fat };
}
function onboarding(redo) {
  const P = Object.assign({ sex: 'm', act: 1, goal: 'keep', a: '', h: '', w: '' }, S.profile || {});
  const sh = openSheet('', '', { full: true });
  const seg = (id, opts, cur) => `<div class="seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const draw = () => {
    sh.body.innerHTML = `<div class="welcome">${redo ? '' : `<img class="logo" src="icon-192.png" alt="">`}<h1>${redo ? t('calc') : t('wtitle')}</h1><p class="muted">${t('wsub')}</p></div>
      <div class="lbl">${t('yourname')}</div><input type="text" id="nm" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(S.name)}" placeholder="${t('yourname')}">
      <div class="lbl">${t('sex')}</div>${seg('sx', [['m', t('male')], ['f', t('female')]], P.sex)}
      <div class="field" style="gap:8px"><div style="flex:1"><div class="lbl" style="margin-top:0">${t('age')}</div><input class="numbox" style="width:100%!important" type="text" inputmode="numeric" autocomplete="off" id="ag" value="${esc(P.a)}"></div>
        <div style="flex:1"><div class="lbl" style="margin-top:0">${t('height')}</div><input class="numbox" style="width:100%!important" type="text" inputmode="numeric" autocomplete="off" id="hg" value="${esc(P.h)}"></div>
        <div style="flex:1"><div class="lbl" style="margin-top:0">${t('weightkg')}</div><input class="numbox" style="width:100%!important" type="text" inputmode="decimal" autocomplete="off" id="wg" value="${esc(P.w)}"></div></div>
      <div class="lbl">${t('activity')}</div>${seg('ac', [[0, t('act0')], [1, t('act1')], [2, t('act2')]], P.act)}<p class="muted small" style="margin-top:-4px">${t('actd')}</p>
      <div class="lbl">${t('yourgoal')}</div>${seg('gl', [['lose', t('glose')], ['keep', t('gkeep')], ['gain', t('ggain')]], P.goal)}
      <p id="err" class="red small center"></p>
      <button class="btn primary" id="go">${t('calc')}</button>
      ${redo ? `<p></p><button class="btn" id="skip" style="width:100%;padding:14px">${t('cancel')}</button>` : `<p></p><button class="btn" id="skip" style="width:100%;padding:14px">${t('later')}</button>`}`;
    const grab = () => { S.name = sh.body.querySelector('#nm').value.trim(); P.a = sh.body.querySelector('#ag').value; P.h = sh.body.querySelector('#hg').value; P.w = sh.body.querySelector('#wg').value; };
    [['sx', 'sex'], ['ac', 'act'], ['gl', 'goal']].forEach(([id, k]) => sh.body.querySelectorAll(`#${id} [data-v]`).forEach(b => b.onclick = () => { grab(); P[k] = (k === 'act' ? +b.dataset.v : b.dataset.v); draw(); }));
    sh.body.querySelector('#skip').onclick = () => { grab(); S.onboarded = true; save(); sh.close(); render(); };
    sh.body.querySelector('#go').onclick = () => {
      grab();
      const p = { sex: P.sex, act: P.act, goal: P.goal, a: num(P.a), h: num(P.h), w: num(P.w) };
      if (p.a < 10 || p.a > 110 || p.h < 100 || p.h > 250 || p.w < 25 || p.w > 400) { sh.body.querySelector('#err').textContent = t('needdata'); return; }
      const g = calcGoals(p);
      sh.body.innerHTML = `<div class="welcome"><h1>${t('result')}</h1></div><div class="card center"><div class="big" style="font-size:44px;font-weight:800">${g.kcal} <span style="font-size:18px">kcal</span></div>
        <div class="stats" style="justify-content:center"><div>${g.protein} g<span>${t('protein')}</span></div><div>${g.carbs} g<span>${t('carbs')}</span></div><div>${g.fat} g<span>${t('fat')}</span></div></div></div>
        <p class="muted small center">${t('resulthint')}</p><button class="btn primary" id="ok">${t('start')}</button>`;
      sh.body.querySelector('#ok').onclick = () => {
        S.goals = g; S.profile = { sex: p.sex, act: p.act, goal: p.goal, a: p.a, h: p.h, w: p.w }; S.onboarded = true;
        if (!S.weights.some(x => x.day === today())) setWeight(today(), p.w);
        save(); sh.close(); render();
      };
    };
  };
  draw();
}

// ---------- Arrencada ----------
Promise.all([fetch('foods.json').then(r => r.json()), fetch('recipes.json').then(r => r.json()), fetch('servings.json').then(r => r.json())])
  .then(([f, r, s]) => { FOODS = f; RECIPES = r; SERV = s; document.documentElement.lang = S.lang; render(); if (!S.onboarded) onboarding(false); })
  .catch(() => { app.innerHTML = '<p class="center" style="margin-top:40vh">No s’han pogut carregar les dades.</p>'; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
