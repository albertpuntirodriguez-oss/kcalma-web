'use strict';
// --- Exercici ---
function viewExercise() {
  const from = addDays(today(), -6), list = S.workouts.filter(w => w.day >= from).sort((a, b) => a.day < b.day ? 1 : a.ts < b.ts ? 1 : -1);
  const last = sessionsDesc().slice(0, 5);
  return `<h1>${t('exercise')}</h1>
    ${S.draft ? `<div class="card" style="border:1.5px solid var(--accent)"><div class="row" style="border:0"><div class="grow"><b>${t('resume')}</b><div class="muted small">${esc(S.draft.name)}</div></div><button class="btn" data-resume>${t('resumebtn')}</button></div></div>` : ''}
    ${!S.routines.length && !(S.rtCats || []).length ? `<div class="card center" style="padding:24px 16px"><div style="font-size:42px">🏋️</div><p class="bold" style="margin:8px 0">${t('exempty')}</p><p class="muted small" style="margin:0">${t('exemptyh')}</p></div>` : ''}
    <div class="card"><button class="row" style="width:100%" data-newroutine><span class="thumb">＋</span><span class="grow">${t('newroutine')}</span></button>
      <button class="row" style="width:100%" data-saved><span class="thumb">🗂️</span><span class="grow" style="text-align:left">${t('savedroutines')}</span><span class="muted">${S.routines.length} ›</span></button>
      <button class="row" style="width:100%" data-templ><span class="thumb">📋</span><span class="grow">${t('templ')}</span></button>
      <button class="row" style="width:100%" data-wplan><span class="thumb">📅</span><span class="grow">${t('weekplan')}</span></button></div>
    <details class="fold"><summary>${t('more')}</summary><div class="card"><button class="row" style="width:100%" data-exlib><span class="thumb">📖</span><span class="grow" style="text-align:left">${t('exlibrary')}</span><span class="muted">›</span></button>
      <button class="row" style="width:100%" data-evol><span class="thumb">📈</span><span class="grow" style="text-align:left">${t('exevol')}</span><span class="muted">›</span></button>
      <button class="row" style="width:100%" data-impr><span class="thumb">📥</span><span class="grow">${t('importR')}</span></button>
      <button class="row" style="width:100%" data-newcat><span class="thumb">📁</span><span class="grow">${t('rtnewcat')}</span></button>
      ${(S.rtCats || []).map(c => { const rs = S.routines.filter(r => r.cat === c.id); return `<div class="row" data-cat="${c.id}" style="cursor:pointer"><div class="thumb">📁</div><div class="grow bold">${esc(c.name)}<div class="muted small">${rs.length} 🏋️</div></div><button class="muted" data-catmenu="${c.id}" style="font-size:22px;padding:4px 10px">⋯</button></div>`; }).join('')}</div></details>
    ${last.length ? `<h2>${t('lastsessions')}</h2><div class="card">${last.map(x => `<div class="row" data-session="${x.id}" style="cursor:pointer"><div class="grow">${esc(x.name)}<div class="muted small">${parseDay(x.day).toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short' })} · ${x.items.reduce((a, i) => a + i.sets.length, 0)} ${t('setsdone')} · ${r0(sessionVolume(x))} kg</div></div>${x.items.some(i => i.pr) ? '<span>🏆</span>' : ''}<span class="muted">›</span></div>`).join('')}</div>` : ''}
    ${weeklyVolHTML()}
    <details class="fold"><summary>${t('exweek')}</summary><div class="card">${list.length ? list.map(w => `<div class="row"><div class="grow">${esc(w.name) || t('wp_t' + w.type)}<div class="muted small">${fmtMin(w.min)} · ${t('wp_i' + w.int)} · ${parseDay(w.day).toLocaleDateString(locale(), { weekday: 'short', day: 'numeric' })}</div></div><div class="muted">${r0(w.kcal)} kcal</div><button class="red" data-exdel="${w.id}">✕</button></div>`).join('') : `<p class="muted center">${t('exnone')}</p>`}</div></details>
    <div class="card"><div class="row"><div class="grow">${t('exaddburned')}<div class="muted small">${t('exaddburnedd')}</div></div><input type="checkbox" id="ab" ${S.addBurned ? 'checked' : ''} style="width:26px;height:26px"></div></div>`;
}
const rtRow = (r, grip) => `<div class="row" data-routine="${r.id}" data-sid="${r.id}" style="cursor:pointer"><div class="thumb">🏋️</div><div class="grow">${esc(r.name)}<div class="muted small">${(S.rtCats || []).find(c => c.id === r.cat) ? esc((S.rtCats.find(c => c.id === r.cat)).name) + ' · ' : ''}${r.items.length} ${t('exercises')}</div></div>${grip ? `<button class="muted" data-rfav="${r.id}" style="font-size:22px;padding:4px 8px">${r.fav ? '★' : '☆'}</button>` : ''}</div>`;
function bindExercise() {
  const q = x => app.querySelector(x);
  q('#ab').onchange = e => { S.addBurned = e.target.checked; save(); };
  app.querySelectorAll('[data-exdel]').forEach(b => b.onclick = () => { S.workouts = S.workouts.filter(w => w.id !== b.dataset.exdel); save(); render(); });
  q('[data-exlib]').onclick = () => exPicker(() => {}, true);
  q('[data-newroutine]').onclick = () => askText(t('newroutine'), t('addname'), '', n => { const r = { id: 'rt' + uid(), name: n.trim(), items: [] }; S.routines.push(r); save(); render(); routineSheet(r.id); });
  q('[data-newcat]').onclick = () => askText(t('rtnewcat'), t('rtcatname'), '', n => { if (!n.trim()) return; S.rtCats = S.rtCats || []; const c = { id: 'rc' + uid(), name: n.trim() }; S.rtCats.push(c); save(); render(); });
  app.querySelectorAll('[data-cat]').forEach(r => r.onclick = e => { if (e.target.closest('[data-catmenu]')) return; categorySheet(r.dataset.cat); });
  app.querySelectorAll('[data-catmenu]').forEach(b => b.onclick = e => { e.stopPropagation(); const c = S.rtCats.find(x => x.id === b.dataset.catmenu); actionSheet(c.name, [
    { label: t('rtrename'), run: () => setTimeout(() => askText(t('rtrename'), t('rtcatname'), c.name, n => { if (n.trim()) { c.name = n.trim(); save(); render(); } }), 250) },
    { label: t('moveup'), run: () => { const i = S.rtCats.indexOf(c); if (i > 0) { [S.rtCats[i - 1], S.rtCats[i]] = [S.rtCats[i], S.rtCats[i - 1]]; save(); render(); } } },
    { label: t('movedn'), run: () => { const i = S.rtCats.indexOf(c); if (i < S.rtCats.length - 1) { [S.rtCats[i + 1], S.rtCats[i]] = [S.rtCats[i], S.rtCats[i + 1]]; save(); render(); } } },
    { label: t('rtdelcat'), run: () => { S.routines.forEach(r => { if (r.cat === c.id) r.cat = ''; }); S.rtCats = S.rtCats.filter(x => x.id !== c.id); save(); render(); } }]); });
  q('[data-templ]').onclick = templatesSheet;
  q('[data-wplan]').onclick = weekPlanSheet;
  q('[data-impr]').onclick = importRoutine;
  q('[data-saved]').onclick = savedRoutinesSheet;
  app.querySelectorAll('[data-routine]').forEach(r => r.onclick = e => { if (e.target.closest('[data-grip]')) return; routineSheet(r.dataset.routine); });
  makeSwipeDelete([...app.querySelectorAll('[data-routine]')], row => { askConfirm(t('delroutine') + '?', () => { const id = row.dataset.routine; S.routines = S.routines.filter(x => x.id !== id); planDropRoutine(id); save(); render(); }); });
  app.querySelectorAll('[data-session]').forEach(r => r.onclick = () => sessionDetail(r.dataset.session));
  q('[data-evol]').onclick = () => exEvolSheet();
}

// ---------- Gimnàs: biblioteca d'exercicis ----------
const MUS = ['chest', 'back', 'shoulders', 'traps', 'biceps', 'triceps', 'forearms', 'legs', 'calves', 'glutes', 'abs', 'full'];
const MNAME = { chest: ['Pit', 'Chest', 'Pecho'], back: ['Esquena', 'Back', 'Espalda'], shoulders: ['Espatlles', 'Shoulders', 'Hombros'], biceps: ['Bíceps', 'Biceps', 'Bíceps'],
  triceps: ['Tríceps', 'Triceps', 'Tríceps'], legs: ['Cames', 'Legs', 'Piernas'], glutes: ['Glutis', 'Glutes', 'Glúteos'], abs: ['Abdominals', 'Abs', 'Abdominales'], traps: ['Trapezis', 'Traps', 'Trapecios'], forearms: ['Avantbraços', 'Forearms', 'Antebrazos'], calves: ['Bessons', 'Calves', 'Gemelos'], full: ['Cos sencer', 'Full body', 'Cuerpo completo'] };
const mname = m => MNAME[m] ? MNAME[m][LI[S.lang]] : m;
const EXLIB = [
  ['bench', 'chest', 'Press banca', 'Bench press', 'Press banca'], ['incbench', 'chest', 'Press banca inclinat', 'Incline bench press', 'Press banca inclinado'],
  ['dbpress', 'chest', 'Press amb manxetes', 'Dumbbell press', 'Press con mancuernas'], ['fly', 'chest', 'Obertures amb manxetes', 'Dumbbell fly', 'Aperturas con mancuernas'],
  ['cablefly', 'chest', 'Creuaments a la politja', 'Cable crossover', 'Cruces en polea'], ['pecdeck', 'chest', 'Pec deck', 'Pec deck', 'Pec deck'],
  ['dips', 'chest', 'Fons (paral·leles)', 'Dips', 'Fondos (paralelas)'], ['pushup', 'chest', 'Flexions', 'Push-ups', 'Flexiones'],
  ['pullup', 'back', 'Dominades', 'Pull-ups', 'Dominadas'], ['latpull', 'back', 'Estirada al pit (politja)', 'Lat pulldown', 'Jalón al pecho'],
  ['barrow', 'back', 'Remada amb barra', 'Barbell row', 'Remo con barra'], ['dbrow', 'back', 'Remada amb manxeta', 'Dumbbell row', 'Remo con mancuerna'],
  ['cablerow', 'back', 'Remada a la politja baixa', 'Seated cable row', 'Remo en polea baja'], ['tbar', 'back', 'Remada en T', 'T-bar row', 'Remo en T'],
  ['deadlift', 'back', 'Pes mort', 'Deadlift', 'Peso muerto'], ['hyperext', 'back', 'Hiperextensions', 'Back extension', 'Hiperextensiones'], ['pullover', 'back', 'Pullover', 'Pullover', 'Pullover'],
  ['ohp', 'shoulders', 'Press militar', 'Overhead press', 'Press militar'], ['dbshoulder', 'shoulders', 'Press d’espatlles amb manxetes', 'Dumbbell shoulder press', 'Press de hombros con mancuernas'],
  ['latraise', 'shoulders', 'Elevacions laterals', 'Lateral raises', 'Elevaciones laterales'], ['frontraise', 'shoulders', 'Elevacions frontals', 'Front raises', 'Elevaciones frontales'],
  ['reardelt', 'shoulders', 'Ocell (deltoide posterior)', 'Rear delt fly', 'Pájaros (deltoide posterior)'], ['shrug', 'shoulders', 'Encongiments', 'Shrugs', 'Encogimientos'], ['facepull', 'shoulders', 'Face pull', 'Face pull', 'Face pull'],
  ['bbcurl', 'biceps', 'Curl de bíceps amb barra', 'Barbell curl', 'Curl de bíceps con barra'], ['dbcurl', 'biceps', 'Curl amb manxetes', 'Dumbbell curl', 'Curl con mancuernas'],
  ['hammer', 'biceps', 'Curl martell', 'Hammer curl', 'Curl martillo'], ['preacher', 'biceps', 'Curl predicador', 'Preacher curl', 'Curl predicador'], ['cablecurl', 'biceps', 'Curl a la politja', 'Cable curl', 'Curl en polea'],
  ['pushdown', 'triceps', 'Extensió de tríceps a la politja', 'Triceps pushdown', 'Extensión de tríceps en polea'], ['skull', 'triceps', 'Press francès', 'Skull crusher', 'Press francés'],
  ['benchdip', 'triceps', 'Fons en banc', 'Bench dips', 'Fondos en banco'], ['ohext', 'triceps', 'Extensió per sobre del cap', 'Overhead triceps extension', 'Extensión sobre la cabeza'], ['kickback', 'triceps', 'Patada de tríceps', 'Triceps kickback', 'Patada de tríceps'],
  ['squat', 'legs', 'Esquat', 'Squat', 'Sentadilla'], ['frontsquat', 'legs', 'Esquat frontal', 'Front squat', 'Sentadilla frontal'], ['legpress', 'legs', 'Premsa de cames', 'Leg press', 'Prensa de piernas'],
  ['legext', 'legs', 'Extensió de quàdriceps', 'Leg extension', 'Extensión de cuádriceps'], ['legcurl', 'legs', 'Curl femoral', 'Leg curl', 'Curl femoral'], ['lunge', 'legs', 'Gambades', 'Lunges', 'Zancadas'],
  ['bulgarian', 'legs', 'Esquat búlgar', 'Bulgarian split squat', 'Sentadilla búlgara'], ['rdl', 'legs', 'Pes mort romanès', 'Romanian deadlift', 'Peso muerto rumano'], ['calf', 'legs', 'Elevació de bessons', 'Calf raise', 'Elevación de gemelos'], ['hack', 'legs', 'Hack squat', 'Hack squat', 'Hack squat'],
  ['hipthrust', 'glutes', 'Hip thrust', 'Hip thrust', 'Hip thrust'], ['glutekick', 'glutes', 'Patada de glutis', 'Glute kickback', 'Patada de glúteo'], ['abduct', 'glutes', 'Abductors', 'Hip abduction', 'Abductores'], ['adduct', 'glutes', 'Adductors', 'Hip adduction', 'Aductores'],
  ['crunch', 'abs', 'Abdominals (crunch)', 'Crunch', 'Abdominales (crunch)'], ['plank', 'abs', 'Plancha', 'Plank', 'Plancha'], ['legraise', 'abs', 'Elevació de cames', 'Leg raise', 'Elevación de piernas'],
  ['abwheel', 'abs', 'Roda abdominal', 'Ab wheel', 'Rueda abdominal'], ['russian', 'abs', 'Gir rus', 'Russian twist', 'Giro ruso'], ['cableab', 'abs', 'Abdominals a la politja', 'Cable crunch', 'Abdominales en polea'],
  ['burpee', 'full', 'Burpees', 'Burpees', 'Burpees'], ['kbswing', 'full', 'Kettlebell swing', 'Kettlebell swing', 'Kettlebell swing'], ['thruster', 'full', 'Thruster', 'Thruster', 'Thruster'], ['clean', 'full', 'Clean (arrencada)', 'Power clean', 'Cargada'],
  ['dbincpress','chest','Press inclinat amb manxetes','Incline dumbbell press','Press inclinado con mancuernas'],['declpress','chest','Press banca declinat','Decline bench press','Press banca declinado'],
  ['machinechest','chest','Press de pit a màquina','Machine chest press','Press de pecho en máquina'],['smithbench','chest','Press banca a la multipower','Smith machine bench press','Press banca en multipower'],
  ['inclfly','chest','Obertures inclinades','Incline dumbbell fly','Aperturas inclinadas'],['lowcable','chest','Creuaments de baix a dalt','Low-to-high cable fly','Cruces de abajo a arriba'],
  ['highcable','chest','Creuaments de dalt a baix','High-to-low cable fly','Cruces de arriba a abajo'],['declpush','chest','Flexions amb peus elevats','Decline push-ups','Flexiones con pies elevados'],
  ['diamondpush','chest','Flexions diamant','Diamond push-ups','Flexiones diamante'],['landmine','chest','Press landmine','Landmine press','Press landmine'],['svend','chest','Svend press','Svend press','Svend press'],
  ['weightedpush','chest','Flexions amb llast','Weighted push-ups','Flexiones con lastre'],['chestdip','chest','Fons inclinat','Chest dips','Fondos inclinados'],
  ['chinup','back','Dominades supines','Chin-ups','Dominadas supinas'],['neutralpull','back','Dominades agafada neutra','Neutral-grip pull-ups','Dominadas agarre neutro'],['widepull','back','Dominades obertes','Wide-grip pull-ups','Dominadas agarre ancho'],
  ['assistpull','back','Dominades assistides','Assisted pull-ups','Dominadas asistidas'],['closelat','back','Estirada al pit agafada tancada','Close-grip lat pulldown','Jalón al pecho agarre cerrado'],
  ['widelat','back','Estirada al pit agafada ampla','Wide-grip lat pulldown','Jalón al pecho agarre ancho'],['revlat','back','Estirada al pit agafada supina','Reverse-grip lat pulldown','Jalón al pecho agarre supino'],
  ['pendlay','back','Remada Pendlay','Pendlay row','Remo Pendlay'],['machinerow','back','Remada a màquina','Machine row','Remo en máquina'],['chestsupp','back','Remada amb suport al pit','Chest-supported row','Remo con apoyo en el pecho'],
  ['invertedrow','back','Remada inversa','Inverted row','Remo invertido'],['singlecable','back','Remada a una mà a la politja','Single-arm cable row','Remo a una mano en polea'],['straightpull','back','Pullover a la politja','Straight-arm pulldown','Pullover en polea'],
  ['goodmorning','back','Bon dia (good morning)','Good morning','Buenos días (good morning)'],['sumodead','back','Pes mort sumo','Sumo deadlift','Peso muerto sumo'],['rackpull','back','Rack pull','Rack pull','Rack pull'],
  ['trapbar','back','Pes mort amb barra hexagonal','Trap bar deadlift','Peso muerto con barra hexagonal'],['reversehyper','back','Hiperextensió inversa','Reverse hyperextension','Hiperextensión inversa'],
  ['arnold','shoulders','Press Arnold','Arnold press','Press Arnold'],['machineshoulder','shoulders','Press d’espatlles a màquina','Machine shoulder press','Press de hombros en máquina'],['seatedohp','shoulders','Press militar assegut','Seated overhead press','Press militar sentado'],
  ['pushpress','shoulders','Push press','Push press','Push press'],['cablelat','shoulders','Elevacions laterals a la politja','Cable lateral raise','Elevaciones laterales en polea'],['machinelat','shoulders','Elevacions laterals a màquina','Machine lateral raise','Elevaciones laterales en máquina'],
  ['reversepec','shoulders','Ocell a màquina (pec deck invers)','Reverse pec deck','Pájaros en máquina (pec deck inverso)'],['bentlat','shoulders','Ocell amb manxetes','Bent-over rear delt raise','Pájaros con mancuernas'],
  ['uprightrow','shoulders','Remada al mentó','Upright row','Remo al mentón'],['plateraise','shoulders','Elevació frontal amb disc','Plate front raise','Elevación frontal con disco'],
  ['dbshrug','traps','Encongiments amb manxetes','Dumbbell shrugs','Encogimientos con mancuernas'],['bbshrug','traps','Encongiments amb barra','Barbell shrugs','Encogimientos con barra'],['farmer','traps','Passeig del pagès','Farmer’s walk','Paseo del granjero'],
  ['inccurl','biceps','Curl inclinat amb manxetes','Incline dumbbell curl','Curl inclinado con mancuernas'],['concentration','biceps','Curl de concentració','Concentration curl','Curl de concentración'],['ezcurl','biceps','Curl amb barra EZ','EZ-bar curl','Curl con barra EZ'],
  ['spider','biceps','Curl aranya','Spider curl','Curl araña'],['zottman','biceps','Curl Zottman','Zottman curl','Curl Zottman'],['machinecurl','biceps','Curl a màquina','Machine curl','Curl en máquina'],
  ['cablehammer','biceps','Curl martell a la politja','Cable hammer curl','Curl martillo en polea'],['dragcurl','biceps','Drag curl','Drag curl','Drag curl'],
  ['closebench','triceps','Press banca agafada tancada','Close-grip bench press','Press banca agarre cerrado'],['ropepush','triceps','Extensió amb corda','Rope pushdown','Extensión con cuerda'],['vbarpush','triceps','Extensió amb barra V','V-bar pushdown','Extensión con barra V'],
  ['ohcable','triceps','Extensió sobre el cap a la politja','Overhead cable extension','Extensión sobre la cabeza en polea'],['dbskull','triceps','Press francès amb manxetes','Dumbbell skull crusher','Press francés con mancuernas'],
  ['tdips','triceps','Fons de tríceps (paral·leles)','Triceps dips','Fondos de tríceps (paralelas)'],['machinedip','triceps','Fons a màquina','Machine dip','Fondos en máquina'],['jmpress','triceps','JM press','JM press','JM press'],
  ['wristcurl','forearms','Curl de canell','Wrist curl','Curl de muñeca'],['revwrist','forearms','Curl de canell invers','Reverse wrist curl','Curl de muñeca inverso'],['reversecurl','forearms','Curl invers','Reverse curl','Curl inverso'],
  ['deadhang','forearms','Penjar de la barra','Dead hang','Colgarse de la barra'],['platepinch','forearms','Pinça amb discos','Plate pinch','Pinza con discos'],
  ['smithsquat','legs','Esquat a la multipower','Smith machine squat','Sentadilla en multipower'],['gobletsquat','legs','Esquat goblet','Goblet squat','Sentadilla goblet'],['boxsquat','legs','Esquat al cofre','Box squat','Sentadilla al cajón'],
  ['pausesquat','legs','Esquat amb pausa','Pause squat','Sentadilla con pausa'],['zercher','legs','Esquat Zercher','Zercher squat','Sentadilla Zercher'],['stepup','legs','Pujades al banc','Step-ups','Subidas al banco'],
  ['walkinglunge','legs','Gambades caminant','Walking lunges','Zancadas caminando'],['revlunge','legs','Gambades enrere','Reverse lunges','Zancadas hacia atrás'],['sidelunge','legs','Gambades laterals','Lateral lunges','Zancadas laterales'],
  ['seatedcurl','legs','Curl femoral assegut','Seated leg curl','Curl femoral sentado'],['lyingcurl','legs','Curl femoral estirat','Lying leg curl','Curl femoral tumbado'],['nordic','legs','Curl nòrdic','Nordic curl','Curl nórdico'],
  ['sldl','legs','Pes mort a una cama','Single-leg deadlift','Peso muerto a una pierna'],['stiffdead','legs','Pes mort amb cames rígides','Stiff-leg deadlift','Peso muerto piernas rígidas'],['sissy','legs','Sissy squat','Sissy squat','Sissy squat'],
  ['pistol','legs','Esquat a una cama (pistol)','Pistol squat','Sentadilla a una pierna (pistol)'],['wallsit','legs','Cadira a la paret','Wall sit','Sentadilla isométrica en pared'],['jumpsquat','legs','Esquat amb salt','Jump squat','Sentadilla con salto'],
  ['boxjump','legs','Salts al cofre','Box jumps','Saltos al cajón'],
  ['standcalf','calves','Bessons dempeus a màquina','Standing calf raise','Gemelos de pie en máquina'],['seatedcalf','calves','Bessons asseguts','Seated calf raise','Gemelos sentado'],['presscalf','calves','Bessons a la premsa','Calf press on leg press','Gemelos en prensa'],
  ['donkeycalf','calves','Bessons burro','Donkey calf raise','Gemelos en burro'],['singlecalf','calves','Bessons a una cama','Single-leg calf raise','Gemelos a una pierna'],
  ['bbhip','glutes','Hip thrust amb barra','Barbell hip thrust','Hip thrust con barra'],['glutebridge','glutes','Pont de glutis','Glute bridge','Puente de glúteos'],['cablekick','glutes','Patada de glutis a la politja','Cable glute kickback','Patada de glúteo en polea'],
  ['machinekick','glutes','Patada de glutis a màquina','Machine glute kickback','Patada de glúteo en máquina'],['sumosquat','glutes','Esquat sumo','Sumo squat','Sentadilla sumo'],['frogpump','glutes','Frog pump','Frog pump','Frog pump'],
  ['pullthrough','glutes','Pull-through a la politja','Cable pull-through','Pull-through en polea'],['bandwalk','glutes','Caminada lateral amb goma','Banded lateral walk','Caminata lateral con banda'],['glutehyper','glutes','Hiperextensió per a glutis','Glute hyperextension','Hiperextensión para glúteos'],
  ['hangleg','abs','Elevació de cames penjat','Hanging leg raise','Elevación de piernas colgado'],['hangknee','abs','Elevació de genolls penjat','Hanging knee raise','Elevación de rodillas colgado'],['sideplank','abs','Plancha lateral','Side plank','Plancha lateral'],
  ['bicycle','abs','Abdominals bicicleta','Bicycle crunch','Abdominales bicicleta'],['situp','abs','Abdominals complets (sit-up)','Sit-up','Abdominales completos (sit-up)'],['machinecrunch','abs','Abdominals a màquina','Machine crunch','Abdominales en máquina'],
  ['deadbug','abs','Dead bug','Dead bug','Dead bug'],['mountain','abs','Escaladors','Mountain climbers','Escaladores'],['vup','abs','V-ups','V-ups','V-ups'],['woodchop','abs','Woodchop a la politja','Cable woodchop','Woodchop en polea'],
  ['pallof','abs','Pallof press','Pallof press','Pallof press'],['hollow','abs','Hollow hold','Hollow hold','Hollow hold'],['toestobar','abs','Peus a la barra','Toes to bar','Pies a la barra'],['declinesitup','abs','Abdominals en banc declinat','Decline sit-up','Abdominales en banco declinado'],
  ['snatch','full','Arrencada (snatch)','Snatch','Arrancada (snatch)'],['cleanjerk','full','Dos temps (clean & jerk)','Clean and jerk','Dos tiempos (clean & jerk)'],['turkish','full','Turkish get-up','Turkish get-up','Turkish get-up'],
  ['medball','full','Llançament de pilota medicinal','Medicine ball slam','Lanzamiento de balón medicinal'],['ropes','full','Cordes de batalla','Battle ropes','Cuerdas de batalla'],['sledpush','full','Empenta de trineu','Sled push','Empuje de trineo'],
  ['bearcrawl','full','Bear crawl','Bear crawl','Bear crawl'],['manmaker','full','Man maker','Man maker','Man maker'],['wallball','full','Wall ball','Wall ball','Wall ball'],['ropeclimb','full','Pujar a la corda','Rope climb','Trepa de cuerda'],
  ['muscleup','full','Muscle-up','Muscle-up','Muscle-up'],['handstandpush','full','Flexions en handstand','Handstand push-up','Flexiones en pino']
];
const LIBMAP = Object.fromEntries(EXLIB.map(r => [r[0], r]));
const exLabel = e => (LIBMAP[e.k] ? LIBMAP[e.k][2 + LI[S.lang]] : e.n) + (e.v === 'multipower' ? ' · Multipower' : '');
const isBar = k => !!(EXINFO && EXINFO[k] && EXINFO[k].e === 'barbell');
const varSeg = (attr, ix, v) => `<div class="seg" style="margin:6px 0">${[['barra', t('varbar')], ['multipower', 'Multipower']].map(([k, l]) => `<button ${attr}="${ix}.${k}" class="${(v || 'barra') === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
const exKeyLabel = k => LIBMAP[k] ? LIBMAP[k][2 + LI[S.lang]] : k;
function exSimilar(k) {
  const me = (EXINFO || {})[k] || {}, p = (me.p || [])[0], same = [], alt = []; if (!p) return { same, alt };
  Object.keys(EXINFO).forEach(o => { if (o === k || !LIBMAP[o]) return; const v = EXINFO[o]; if ((v.p || [])[0] !== p) return; if (v.e === me.e && LIBMAP[o][1] === LIBMAP[k][1]) same.push(o); else if (v.e !== me.e) alt.push(o); });
  const pref = ['dumbbell', 'body only', 'cable', 'barbell', 'machine']; alt.sort((a, b) => pref.indexOf(EXINFO[a].e) - pref.indexOf(EXINFO[b].e));
  return { same: same.slice(0, 5), alt: alt.slice(0, 6) };
}
const libEx = r => ({ k: r[0], m: r[1], n: r[2 + LI[S.lang]] });
const sessionsDesc = () => [...S.sessions].sort((a, b) => b.ts - a.ts);
const setsDone = it => it.sets.filter(x => x.done);
const sessionVolume = x => x.items.reduce((a, i) => a + i.sets.reduce((b, z) => b + (z.r || 0) * (z.kg || 0), 0), 0);
const e1rm = (kg, r) => kg * (1 + r / 30);
const fmtSet = z => `${z.r}×${fmt1(z.kg)} kg${z.rir !== undefined && z.rir !== '' && z.rir !== null ? ' · RIR ' + z.rir : ''}`;
const rtLabel = r => { const c = (S.rtCats || []).find(x => x.id === r.cat); return c ? `${c.name} › ${r.name}` : r.name; };
let RTOPEN = {};
function normItems(items) { (items || []).forEach(it => { if (typeof it.sets === 'number') { it.sets = Array.from({ length: it.sets }, () => ({ r: it.r || 10, kg: it.kg || 0, rir: '' })); delete it.r; delete it.kg; } }); }
function normAll() { RS.end = S.restEnd || 0; RS.over = 0; if (RS.end && Date.now() - RS.end > 10 * 60e3) { RS.end = 0; S.restEnd = 0; } S.trainPlan = S.trainPlan || {}; Object.keys(S.trainPlan).forEach(k => { S.trainPlan[k] = planOf(k); }); S.rtCats = S.rtCats || []; S.favRecipes = S.favRecipes || []; (S.routines || []).forEach(r => normItems(r.items)); }
function lastSets(k) { for (const x of sessionsDesc()) { const it = x.items.find(i => i.k === k); if (it && it.sets.length) return it.sets; } return null; }
function bestKg(k, skipId) { let b = 0; S.sessions.forEach(x => { if (x.id === skipId) return; x.items.forEach(i => { if (i.k === k) i.sets.forEach(z => { if (z.kg > b) b = z.kg; }); }); }); return b; }

// ---------- Fitxa d'un exercici: fotos, equip i com es fa ----------
let EXINFO = null;
async function loadExInfo() { if (!EXINFO) { try { EXINFO = await (await fetch('exinfo.json')).json(); } catch (e) { EXINFO = {}; } } return EXINFO; }
const EQ = { machine: ['Màquina', 'Machine', 'Máquina'], cable: ['Politja', 'Cable', 'Polea'], barbell: ['Barra', 'Barbell', 'Barra'], dumbbell: ['Manxetes', 'Dumbbells', 'Mancuernas'], 'body only': ['Pes corporal', 'Bodyweight', 'Peso corporal'],
  kettlebells: ['Kettlebell', 'Kettlebell', 'Kettlebell'], bands: ['Gomes elàstiques', 'Bands', 'Bandas'], 'e-z curl bar': ['Barra EZ', 'EZ bar', 'Barra EZ'], 'medicine ball': ['Pilota medicinal', 'Medicine ball', 'Balón medicinal'],
  'exercise ball': ['Fitball', 'Exercise ball', 'Fitball'], 'foam roll': ['Rodet', 'Foam roll', 'Rodillo'], other: ['Altres', 'Other', 'Otros'] };
const PMU = { abdominals: ['Abdominals', 'Abs', 'Abdominales'], abductors: ['Abductors', 'Abductors', 'Abductores'], adductors: ['Adductors', 'Adductors', 'Aductores'], biceps: ['Bíceps', 'Biceps', 'Bíceps'], calves: ['Bessons', 'Calves', 'Gemelos'],
  chest: ['Pit', 'Chest', 'Pecho'], forearms: ['Avantbraços', 'Forearms', 'Antebrazos'], glutes: ['Glutis', 'Glutes', 'Glúteos'], hamstrings: ['Isquiotibials', 'Hamstrings', 'Isquiotibiales'], lats: ['Dorsals', 'Lats', 'Dorsales'],
  'lower back': ['Lumbars', 'Lower back', 'Lumbares'], 'middle back': ['Esquena mitjana', 'Middle back', 'Espalda media'], neck: ['Coll', 'Neck', 'Cuello'], quadriceps: ['Quàdriceps', 'Quadriceps', 'Cuádriceps'],
  shoulders: ['Espatlles', 'Shoulders', 'Hombros'], traps: ['Trapezis', 'Traps', 'Trapecios'], triceps: ['Tríceps', 'Triceps', 'Tríceps'] };
const eqLabel = e => e && EQ[e] ? EQ[e][LI[S.lang]] : '';
async function exInfoSheet(k) {
  const lib = LIBMAP[k]; if (!lib) return;
  const sh = openSheet(lib[2 + LI[S.lang]], `<p class="muted center">…</p>`, { tall: true });
  const inf = (await loadExInfo())[k] || {};
  const steps = inf.h ? inf.h[S.lang] : null;
  sh.body.innerHTML = `${inf.i || inf.s ? `<div style="display:flex;gap:8px">${[0, 1].map(n => `<img src="ex-${k}-${n}.${inf.i ? 'jpg' : 'svg'}" alt="" onerror="this.style.display='none'" style="flex:1;min-width:0;width:50%;border-radius:12px;background:#fff;object-fit:cover">`).join('')}</div>` : `<p class="muted center">${t('nophoto')}</p>`}
    <div class="card" style="margin-top:12px"><div class="row"><div class="grow">${t('equip')}</div><div class="bold">${esc(eqLabel(inf.e) || '—')}</div></div>
      <div class="row"><div class="grow">${t('musclesl')}</div><div class="bold" style="text-align:right">${esc([mname(lib[1])].concat((inf.p || []).map(m => PMU[m] ? PMU[m][LI[S.lang]] : m)).filter((v, i, a) => a.indexOf(v) === i).join(', '))}</div></div></div>
    ${(inf.s || []).length ? `<div class="card" style="margin-top:8px"><div class="row" style="border:0"><div class="grow">${t('secmus')}</div><div class="bold" style="text-align:right">${esc((inf.s || []).map(m => PMU[m] ? PMU[m][LI[S.lang]] : m).join(', '))}</div></div></div>` : ''}
    ${(() => { const sm = exSimilar(k); return (sm.same.length ? `<h2>${t('similarex')}</h2><p class="muted small" style="margin:-4px 4px 8px">${t('similarh')}</p><div class="card">${sm.same.map(o => `<button class="row" style="width:100%" data-xi="${o}"><span class="grow" style="text-align:left">${esc(exKeyLabel(o))}</span><span class="muted">›</span></button>`).join('')}</div>` : '') + (sm.alt.length ? `<h2>${t('altex')}</h2><p class="muted small" style="margin:-4px 4px 8px">${t('alth')}</p><div class="card">${sm.alt.map(o => `<button class="row" style="width:100%" data-xi="${o}"><span class="grow" style="text-align:left">${esc(exKeyLabel(o))}<div class="muted small">${esc(eqLabel(EXINFO[o].e))}</div></span><span class="muted">›</span></button>`).join('')}</div>` : ''); })()}
    ${steps && steps.length ? `<h2>${t('howto')}</h2><div class="card"><ol style="padding-left:20px;margin:0">${steps.map(x => `<li style="margin:8px 0">${esc(x)}</li>`).join('')}</ol></div>` : ''}
    ${inf.i ? `<p class="muted small center">${t('photocredit')}</p>` : ''}`;
  sh.body.querySelectorAll('[data-xi]').forEach(b => b.onclick = () => exInfoSheet(b.dataset.xi));
}

// selector d'exercicis (per múscul + buscador)
function exPicker(cb, browse) {
  const sh = openSheet(t('exlib'), `<input type="search" id="q" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('search'))}"><div class="chips" id="mc" style="margin-top:8px"></div><div id="ol"></div>
    <div class="lbl">${t('customex')}</div><div class="field"><input type="text" id="own" autocomplete="off" autocorrect="off" spellcheck="false"><button class="btn" id="ownok">${t('save')}</button></div>`, { tall: true });
  let mus = null;
  const list = () => {
    const q = norm(sh.body.querySelector('#q').value).trim();
    sh.body.querySelector('#mc').innerHTML = `<button class="chip ${!mus ? 'on' : ''}" data-mu="">${t('all')}</button>` + MUS.map(m => `<button class="chip ${mus === m ? 'on' : ''}" data-mu="${m}">${esc(mname(m))}</button>`).join('');
    const items = EXLIB.filter(r => (!mus || r[1] === mus) && (!q || [r[2], r[3], r[4]].some(n => norm(n).includes(q))));
    sh.body.querySelector('#ol').innerHTML = items.length ? `<div class="card" style="padding:4px 16px">${items.map(r => `<div class="row" style="cursor:pointer" data-ex="${r[0]}"><span class="grow">${esc(r[2 + LI[S.lang]])}<div class="muted small">${esc(mname(r[1]))}${EXINFO && EXINFO[r[0]] && EXINFO[r[0]].e ? ' · ' + esc(eqLabel(EXINFO[r[0]].e)) : ''}</div></span><button data-info="${r[0]}" style="font-size:22px;padding:4px 8px" class="brand">ⓘ</button></div>`).join('')}</div>`
      : `<p class="muted center">${t('none')}</p>${q ? `<button class="btn" id="useq" style="width:100%">+ ${esc(sh.body.querySelector('#q').value.trim())}</button>` : ''}`;
    sh.body.querySelectorAll('[data-mu]').forEach(b => b.onclick = () => { mus = b.dataset.mu || null; list(); });
    sh.body.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { if (browse) { exInfoSheet(b.dataset.ex); return; } sh.close(); cb(libEx(LIBMAP[b.dataset.ex])); });
    sh.body.querySelectorAll('[data-info]').forEach(b => b.onclick = e => { e.stopPropagation(); exInfoSheet(b.dataset.info); });
    const uq = sh.body.querySelector('#useq'); if (uq) uq.onclick = () => custom(sh.body.querySelector('#q').value.trim());
  };
  const custom = n => { if (!n) return; sh.close(); cb({ k: 'x:' + norm(n), m: 'full', n }); };
  sh.body.querySelector('#q').oninput = list; sh.body.querySelector('#ownok').onclick = () => custom(sh.body.querySelector('#own').value.trim());
  list(); loadExInfo().then(list);
}

// ---------- Rutines ----------
function routineSheet(id) {
  const r = S.routines.find(x => x.id === id); if (!r) return; normItems(r.items);
  const sh = openSheet(r.name, '', { tall: true, onClose: render });
  const inp = (attr, val, w, ph) => `<input type="text" inputmode="decimal" autocomplete="off" ${attr} value="${val}" ${ph ? `placeholder="${ph}"` : ''} class="numbox" style="width:${w}px!important;padding:9px 6px!important;text-align:center">`;
  const draw = () => {
    const top = sh.body.scrollTop;
    sh.body.innerHTML = `<div class="card"><input type="text" id="rn" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(r.name)}" placeholder="${t('routinename')}"><input type="text" id="rnote" autocomplete="off" value="${esc(r.note || '')}" placeholder="📝 ${t('routinenote')}" style="margin-top:8px"></div>
      ${(S.rtCats || []).length ? `<div class="card"><button class="row" style="width:100%;border:0;gap:10px" id="rcat"><span class="grow" style="text-align:left">${t('rtcat')}</span><span class="muted" style="text-align:right;white-space:nowrap">${esc(((S.rtCats || []).find(c => c.id === r.cat) || { name: t('rtnone') }).name)} ›</span></button></div>` : ''}
      <button class="btn" id="rfav2" style="width:100%;margin-bottom:10px">${r.fav ? '★ ' + t('favrecipe1') : '☆ ' + t('favrecipe0')}</button>
      <p class="muted small" style="margin:0 4px 10px">${t('rirhint')}</p>
      ${r.items.map((it, ix) => `<div class="card" data-sid="${ix}"><div class="row" style="border:0;padding-top:0"><div class="grow bold">${esc(exLabel(it))}${LIBMAP[it.k] ? ` <button data-info="${it.k}" class="brand" style="font-size:20px">ⓘ</button>` : ''}<div class="muted small">${esc(mname(it.m))}</div></div><button data-mv="${ix}.-1" aria-label="${t('moveup')}" style="font-size:20px;padding:6px 10px;color:var(--accent);${ix === 0 ? 'opacity:.25' : ''}">▲</button><button data-mv="${ix}.1" aria-label="${t('movedn')}" style="font-size:20px;padding:6px 10px;color:var(--accent);${ix === r.items.length - 1 ? 'opacity:.25' : ''}">▼</button><button class="red" data-rm="${ix}" style="font-size:22px">✕</button></div>
        ${isBar(it.k) ? varSeg('data-var', ix, it.v) : ''}
        <input type="text" data-inote="${ix}" autocomplete="off" value="${esc(it.note || '')}" placeholder="📝 ${t('exnote2')}" style="margin:2px 0 8px;font-size:15px;padding:9px 12px">
        ${it.sets.map((z, si) => `<div class="field" style="margin:6px 0;gap:6px"><span class="muted small" style="width:20px">${si + 1}</span>${inp(`data-rv="${ix}.${si}.r"`, z.r, 58)}<span>×</span>${inp(`data-rv="${ix}.${si}.kg"`, z.kg, 76)}<span class="muted small">kg</span>${inp(`data-rv="${ix}.${si}.rir"`, z.rir === undefined || z.rir === null ? '' : z.rir, 54, t('rirl'))}</div>`).join('')}
        <div class="row" style="border:0;padding:6px 0 0"><span class="grow small muted" style="min-width:0">${t('restex')}</span><select data-rest="${ix}" style="width:auto;font-size:16px;padding:8px 10px;border-radius:12px;background:var(--card2);color:var(--text);border:0">${[0, 30, 45, 60, 90, 120, 180, 240].map(v => `<option value="${v}" ${(it.rest || 0) === v ? 'selected' : ''}>${v ? v + 's' : t('restdef')}</option>`).join('')}</select></div>
        <div style="display:flex;gap:8px;margin-top:6px"><button class="btn small" data-radd="${ix}">${t('addset')}</button><button class="btn small" data-rrm="${ix}">${t('rmset')}</button></div>
        ${ix < r.items.length - 1 ? `<label class="row" style="border:0;padding:12px 0 0"><span class="grow">${t('superset')}</span><input type="checkbox" data-ss="${ix}" ${it.ss ? 'checked' : ''} style="width:26px;height:26px"></label>` : ''}</div>`).join('')}
      <button class="btn" id="addx" style="width:100%;padding:14px;margin-bottom:10px">＋ ${t('addex')}</button>
      <button class="btn primary" id="go" ${r.items.length ? '' : 'disabled'}>${planOf(today()).some(e => e.k === 'r' && e.id === r.id) ? '✓ ' + t('addedtoday') : t('addtoday')}</button><p></p><div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn" id="dup" style="flex:1">${t('dupl')}</button><button class="btn" id="share" style="flex:1">${t('shareR')}</button></div><button class="btn danger" id="del" style="width:100%">${t('delroutine')}</button>`;
    sh.body.scrollTop = top;
    const rc = sh.body.querySelector('#rcat'); if (rc) rc.onclick = () => actionSheet(t('rtcat'), [{ label: t('rtnone'), run: () => { r.cat = ''; save(); draw(); } }].concat(S.rtCats.map(c => ({ label: c.name, run: () => { r.cat = c.id; save(); draw(); } }))));
    sh.body.querySelector('#rfav2').onclick = e => { r.fav = !r.fav; save(); e.target.textContent = r.fav ? '★ ' + t('favrecipe1') : '☆ ' + t('favrecipe0'); };
    sh.body.querySelector('#rnote').onchange = e => { r.note = e.target.value.trim(); save(); };
    sh.body.querySelectorAll('[data-var]').forEach(b => b.onclick = () => { const [i, v] = b.dataset.var.split('.'); r.items[+i].v = v; save(); draw(); });
    sh.body.querySelectorAll('[data-inote]').forEach(i => i.onchange = () => { r.items[+i.dataset.inote].note = i.value.trim(); save(); });
    sh.body.querySelector('#rn').onchange = e => { r.name = e.target.value.trim() || r.name; save(); };
    sh.body.querySelectorAll('[data-info]').forEach(b => b.onclick = () => exInfoSheet(b.dataset.info));
    sh.body.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => { const [i, d] = b.dataset.mv.split('.').map(Number), j = i + d; if (j < 0 || j >= r.items.length) return; [r.items[i], r.items[j]] = [r.items[j], r.items[i]]; save(); draw(); });
    sh.body.querySelectorAll('[data-rest]').forEach(b => b.onchange = () => { r.items[+b.dataset.rest].rest = +b.value; save(); });
    sh.body.querySelector('#dup').onclick = () => { const c = JSON.parse(JSON.stringify(r)); c.id = 'rt' + uid(); c.name = r.name + ' (2)'; S.routines.splice(S.routines.indexOf(r) + 1, 0, c); save(); sh.close(); render(); routineSheet(c.id); };
    sh.body.querySelector('#share').onclick = () => shareRoutine(r);
    sh.body.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { r.items.splice(+b.dataset.rm, 1); save(); draw(); });
    sh.body.querySelectorAll('[data-rv]').forEach(i => i.oninput = () => { const [a, c, f] = i.dataset.rv.split('.'); r.items[+a].sets[+c][f] = f === 'rir' ? (i.value.trim() === '' ? '' : num(i.value)) : num(i.value); save(); });
    sh.body.querySelectorAll('[data-radd]').forEach(b => b.onclick = () => { const it = r.items[+b.dataset.radd], l = it.sets[it.sets.length - 1] || { r: 10, kg: 0, rir: '' }; it.sets.push({ r: l.r, kg: l.kg, rir: l.rir }); save(); draw(); });
    sh.body.querySelectorAll('[data-rrm]').forEach(b => b.onclick = () => { const it = r.items[+b.dataset.rrm]; if (it.sets.length > 1) it.sets.pop(); save(); draw(); });
    sh.body.querySelectorAll('[data-ss]').forEach(b => b.onchange = () => { r.items[+b.dataset.ss].ss = b.checked; save(); });
    sh.body.querySelector('#addx').onclick = () => exPicker(ex => { loadExInfo().then(() => { const me = EXINFO[ex.k] || {}; const dup = r.items.find(o => o.k !== ex.k && EXINFO[o.k] && (EXINFO[o.k].p || [])[0] && (EXINFO[o.k].p || [])[0] === (me.p || [])[0] && EXINFO[o.k].e === me.e && LIBMAP[o.k] && LIBMAP[ex.k] && LIBMAP[o.k][1] === LIBMAP[ex.k][1]); r.items.push(Object.assign(ex, { sets: [0, 1, 2].map(() => ({ r: 10, kg: 0, rir: '' })), ss: false })); save(); draw(); if (dup) toast(t('similarwarn', exLabel(dup))); }); });
    sh.body.querySelector('#go').onclick = () => { planAddRoutine(today(), r.id); toast('✓ ' + t('addedtoday')); sh.close(); };
    sh.body.querySelector('#del').onclick = () => { askConfirm(t('delroutine') + '?', () => { S.routines = S.routines.filter(x => x.id !== id); save(); sh.close(); }); };
  };
  draw(); loadExInfo().then(() => { if (document.body.contains(sh.el)) draw(); });
}

// llisca cap a l'esquerra: apareix "Esborra" només a la fila que mous i amb la mida del que s'ha destapat
function makeSwipeDelete(rows, onDelete) {
  rows.forEach(row => {
    const wrap = document.createElement('div'); wrap.className = 'swrap'; wrap.style.cssText = 'position:relative;overflow:hidden'; if (row.dataset.sid) wrap.dataset.sid = row.dataset.sid;
    row.parentNode.insertBefore(wrap, row); wrap.appendChild(row);
    row.style.position = 'relative'; row.style.background = 'var(--card)'; row.style.touchAction = 'pan-y';
    let btn = null, sx = 0, sy = 0, dx = 0, down = false, drag = false, open = false, moved = false;
    const W = 92;
    const mkBtn = () => { if (btn) return; btn = document.createElement('button'); btn.textContent = t('delete'); btn.style.cssText = 'position:absolute;right:0;top:0;bottom:0;width:0;overflow:hidden;white-space:nowrap;background:var(--red);color:#fff;font-weight:700;font-size:16px;border-radius:0;padding:0'; wrap.appendChild(btn); btn.onclick = e => { e.stopPropagation(); onDelete(row); }; };
    const rmBtn = () => { if (btn) { btn.remove(); btn = null; } };
    const setTx = tx => { row.style.transform = tx ? `translateX(${tx}px)` : ''; if (tx) { mkBtn(); btn.style.width = Math.abs(tx) + 'px'; } };
    const close = () => { open = false; row.style.transition = 'transform .2s'; setTx(0); setTimeout(() => { if (!open && !drag) rmBtn(); }, 220); };
    row.addEventListener('pointerdown', e => { if (e.target.closest('[data-grip]') || wrap._dragging) return; down = true; drag = false; moved = false; sx = e.clientX; sy = e.clientY; dx = 0; });
    row.addEventListener('pointermove', e => {
      if (!down || wrap._dragging) return; dx = e.clientX - sx; const dy = e.clientY - sy;
      if (!drag && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.5) { drag = true; try { row.setPointerCapture(e.pointerId); } catch (x) {} row.style.transition = 'none'; if (wrap._cancelHold) wrap._cancelHold(); }
      if (drag) { moved = true; setTx(Math.min(0, Math.max(-W - 20, (open ? -W : 0) + dx))); }
    });
    const end = () => { if (drag) { open = (open ? -W : 0) + dx < -W / 2; row.style.transition = 'transform .2s'; setTx(open ? -W : 0); if (!open) setTimeout(() => { if (!open) rmBtn(); }, 220); } down = false; drag = false; };
    row.addEventListener('pointerup', end); row.addEventListener('pointercancel', end);
    row.addEventListener('click', e => { if (moved || open) { e.stopImmediatePropagation(); e.preventDefault(); if (!moved && open) close(); moved = false; } }, true);
  });
}
// reordenar arrossegant. Amb hold:true cal mantenir premut ~0,4 s sobre la fila (llisclar no l'activa); sense hold, el ≡ arrossega directament
function makeSortable(container, itemSel, gripSel, onDone, hold) {
  let active = null;
  container.addEventListener('touchmove', e => { if (active) e.preventDefault(); }, { passive: false });
  const start = (item, e, handle) => {
    if (active) return; active = item; item._dragging = true;
    try { handle.setPointerCapture(e.pointerId); } catch (x) {}
    let startY = e.clientY, tr = 0;
    Object.assign(item.style, { position: 'relative', zIndex: 5, opacity: '.92', boxShadow: '0 8px 22px rgba(0,0,0,.4)', transition: 'none' });
    if (navigator.vibrate) try { navigator.vibrate(15); } catch (x) {}
    const move = ev => {
      tr = ev.clientY - startY; item.style.transform = `translateY(${tr}px)`;
      const items = [...container.querySelectorAll(itemSel)], r = item.getBoundingClientRect(), mid = r.top + r.height / 2;
      const others = items.filter(o => o !== item), target = others.filter(o => { const ro = o.getBoundingClientRect(); return ro.top + ro.height / 2 < mid; }).length, cur = items.indexOf(item);
      if (target !== cur) {
        const topBefore = r.top; const ref = others[target] || null;
        if (ref) ref.before(item); else others[others.length - 1].after(item);
        const layoutTop = item.getBoundingClientRect().top - tr; tr = topBefore - layoutTop; startY = ev.clientY - tr; item.style.transform = `translateY(${tr}px)`;
      }
    };
    const up = () => {
      handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up);
      Object.assign(item.style, { position: '', zIndex: '', opacity: '', boxShadow: '', transform: '', transition: '' });
      setTimeout(() => { item._dragging = false; }, 50); active = null;
      onDone([...container.querySelectorAll(itemSel)].map(o => o.dataset.sid));
    };
    handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
  };
  if (hold) {
    container.querySelectorAll(itemSel).forEach(item => {
      const row = item.firstElementChild && item.firstElementChild.matches('[data-routine], .row') ? item.firstElementChild : item;
      let timer = null, sx = 0, sy = 0;
      const cancel = () => { clearTimeout(timer); timer = null; };
      item._cancelHold = cancel;
      row.addEventListener('pointerdown', e => {
        if (e.target.closest('button, input, a')) return;
        sx = e.clientX; sy = e.clientY; cancel();
        timer = setTimeout(() => { timer = null; start(item, e, row); }, 400);
      });
      row.addEventListener('pointermove', e => { if (timer && (Math.abs(e.clientX - sx) > 8 || Math.abs(e.clientY - sy) > 8)) cancel(); });
      ['pointerup', 'pointercancel'].forEach(ev => row.addEventListener(ev, cancel));
    });
    return;
  }
  container.querySelectorAll(gripSel).forEach(h => {
    h.style.touchAction = 'none';
    h.addEventListener('click', e => e.stopPropagation());
    h.addEventListener('pointerdown', e => { const item = h.closest(itemSel); if (!item) return; e.preventDefault(); e.stopPropagation(); start(item, e, h); });
  });
}
// ---------- Entrenament en curs ----------
function startSession(routine) {
  if (S.draft) { askConfirm(t('resume') + ': ' + S.draft.name + '. ' + t('discardask'), () => startSession2(routine), () => sessionSheet()); return; }
  startSession2(routine);
}
function startSession2(routine) {
  if (routine) normItems(routine.items);
  S.draft = { id: uid(), start: Date.now(), name: routine ? routine.name : t('freeworkout'), routineId: routine ? routine.id : null,
    note: routine ? (routine.note || '') : '', items: routine ? routine.items.map(it => ({ k: it.k, m: it.m, n: it.n, note: it.note || '', v: it.v || '', ss: !!it.ss, rest: it.rest || 0, sets: it.sets.map((z, i) => { const ls = lastSets(it.k), l = ls && (ls[i] || ls[ls.length - 1]); return { r: z.r || (l ? l.r : 10), kg: z.kg > 0 ? z.kg : (l ? l.kg : 0), rir: z.rir === undefined || z.rir === null ? '' : z.rir, done: false }; }) })) : [] };
  save(); sessionSheet();
}
let AUDIO = null;
function beep() { try { AUDIO = AUDIO || new (window.AudioContext || window.webkitAudioContext)(); const o = AUDIO.createOscillator(), g = AUDIO.createGain(); o.connect(g); g.connect(AUDIO.destination); o.frequency.value = 880; g.gain.value = 0.15; o.start(); o.stop(AUDIO.currentTime + 0.35); } catch (e) {} if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
// descans global: continua encara que surtis de la pantalla de l'entrenament; sona una alarma fins que l'aturis
const RS = { end: 0, over: 0 };
let alarmEl = null, alarmTimer = null;
function stopAlarm() { clearInterval(alarmTimer); alarmTimer = null; if (alarmEl) { alarmEl.remove(); alarmEl = null; } }
function stopRest() { RS.end = 0; RS.over = 0; S.restEnd = 0; stopAlarm(); save(); }
function startRest(sec) { stopAlarm(); RS.end = Date.now() + sec * 1000; RS.over = 0; S.restEnd = RS.end; save(); }
function restAlarm() {
  if (alarmEl) return;
  alarmEl = document.createElement('div'); alarmEl.style.cssText = 'position:fixed;left:16px;right:16px;top:calc(var(--safe-t) + 12px);z-index:200;background:var(--red);color:#fff;border-radius:18px;padding:12px 14px;display:flex;align-items:center;gap:12px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.4)';
  alarmEl.innerHTML = `<span style="font-size:26px">⏰</span><span style="flex:1">${t('restdone')}</span><button id="alarmstop" style="background:#fff;color:#000;border-radius:999px;padding:10px 18px;font-weight:800">${t('stoprest')}</button>`;
  document.body.appendChild(alarmEl); alarmEl.querySelector('#alarmstop').onclick = stopRest;
  const ring = () => { try { beep(); } catch (e) {} if (navigator.vibrate) try { navigator.vibrate([300, 150, 300]); } catch (e) {} }; ring(); alarmTimer = setInterval(ring, 2000);
}
setInterval(() => { if (RS.end && Date.now() > RS.end && !RS.over) { RS.over = 1; restAlarm(); } }, 500);
function sessionSheet() {
  const d = S.draft; if (!d) return;
  let iv = null, wl = null;
  let cur = Math.max(0, d.items.findIndex(it => it.sets.some(z => !z.done))); if (d.cur !== undefined && d.cur < d.items.length) cur = d.cur;
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(x => { wl = x; }).catch(() => {}); } catch (e) {}
  const relWL = () => { try { wl && wl.release(); } catch (e) {} wl = null; document.removeEventListener('visibilitychange', reWL); };
  const reWL = () => { if (document.visibilityState === 'visible' && navigator.wakeLock && document.body.contains(sh.el)) navigator.wakeLock.request('screen').then(x => { wl = x; }).catch(() => {}); };
  document.addEventListener('visibilitychange', reWL);
  const sh = openSheet(d.name, '', { tall: true, onClose: () => { clearInterval(iv); relWL(); render(); } });
  const fmtT = ms => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };
  const draw = () => {
    const top = sh.body.scrollTop;
    if (cur >= d.items.length) cur = Math.max(0, d.items.length - 1); d.cur = cur;
    const exDone = i => d.items[i] && d.items[i].sets.length && d.items[i].sets.every(z => z.done);
    const nav = d.items.length ? `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:10px">${d.items.map((it, i) => `<button data-goto="${i}" class="chip ${i === cur ? 'on' : ''}" style="min-width:38px;${exDone(i) && i !== cur ? 'border:1.5px solid var(--accent);color:var(--accent)' : ''}">${exDone(i) ? '✓' : i + 1}</button>`).join('')}</div><p class="muted small center" style="margin:0 0 8px">${t('exn', cur + 1, d.items.length)}</p>` : '';
    const last = cur >= d.items.length - 1, bar = d.items.length ? `<div style="display:flex;gap:8px;margin:4px 0 10px">${cur > 0 ? `<button class="btn" data-prev style="flex:1;padding:14px">← ${t('prevex')}</button>` : ''}${!last ? `<button class="btn ${exDone(cur) ? 'primary' : ''}" data-next style="flex:2;padding:14px">${t('nextex')} →</button>` : ''}</div>` : '';
    sh.body.innerHTML = `<div class="muted small center" id="el" style="margin-bottom:8px"></div>${d.note ? `<div class="card" style="padding:10px 14px"><div class="small">📝 ${esc(d.note)}</div></div>` : ''}${nav}
      ${d.items.map((it, ix) => { if (ix !== cur) return ''; const ls = lastSets(it.k); const linkedPrev = ix > 0 && d.items[ix - 1].ss; return `${linkedPrev ? '' : ''}<div class="card" style="${linkedPrev ? 'margin-top:-8px;border-top-left-radius:8px;border-top-right-radius:8px;' : ''}${it.ss ? 'border-bottom-left-radius:8px;border-bottom-right-radius:8px;margin-bottom:6px;' : ''}${it.ss || linkedPrev ? 'border:1.5px solid var(--accent);' : ''}">${it.ss || linkedPrev ? `<div class="small brand bold" style="margin-bottom:6px">${t('supertag')} ${it.ss && !linkedPrev ? '⌄' : linkedPrev && it.ss ? '⌃⌄' : '⌃'}</div>` : ''}<div class="row" style="border:0;padding-top:0"><div class="grow bold">${esc(exLabel(it))}${LIBMAP[it.k] ? ` <button data-info="${it.k}" class="brand" style="font-size:20px">ⓘ</button>` : ''}<div class="muted small">${esc(mname(it.m))}</div>${it.note ? `<div class="small" style="margin:2px 0 4px">📝 ${esc(it.note)}</div>` : ''}${isBar(it.k) ? varSeg('data-svar', ix, it.v) : ''}${ls ? `<div class="small brand">⏱ ${t('lasttime')}: ${ls.map(fmtSet).join(' · ')}</div>` : ''}</div><button class="btn" data-doneall="${ix}" style="margin-right:8px;min-width:46px;${it.sets.length && it.sets.every(z => z.done) ? 'background:var(--accent);color:var(--accent-text)' : ''}" title="${t('doneall')}">✓ ${t('all')}</button><button class="red" data-rmx="${ix}" style="font-size:22px">✕</button></div>
        ${it.sets.map((z, si) => `<div class="field" style="margin:6px 0;gap:6px"><span class="muted small" style="width:18px">${si + 1}</span>
          <input type="text" inputmode="decimal" autocomplete="off" data-v="${ix}.${si}.r" value="${z.r}" class="numbox" style="width:56px!important;padding:9px 6px!important;text-align:center"><span>×</span>
          <input type="text" inputmode="decimal" autocomplete="off" data-v="${ix}.${si}.kg" value="${z.kg}" class="numbox" style="width:72px!important;padding:9px 6px!important;text-align:center"><span class="muted small">kg</span>
          <input type="text" inputmode="decimal" autocomplete="off" data-v="${ix}.${si}.rir" value="${z.rir === undefined || z.rir === null ? '' : z.rir}" placeholder="${t('rirl')}" class="numbox" style="width:50px!important;padding:9px 4px!important;text-align:center">
          <button data-done="${ix}.${si}" class="btn" style="margin-left:auto;min-width:42px;padding:9px 10px;${z.done ? 'background:var(--accent);color:var(--accent-text)' : ''}">✓</button></div>`).join('')}
        <div style="display:flex;gap:8px;margin-top:6px"><button class="btn small" data-addset="${ix}">${t('addset')}</button><button class="btn small" data-rep="${ix}">${t('repset')}</button><button class="btn small" data-rmset="${ix}">${t('rmset')}</button></div></div>`; }).join('')}
      <div id="restbar" style="margin:6px 0 10px;background:var(--card2);border-radius:18px;padding:12px"><div style="display:flex;align-items:center;gap:10px"><b>${t('rest')}</b><span id="rt" class="bold" style="font-size:22px;min-width:60px">—</span><span class="grow" style="flex:1"></span><span class="muted small">${t('restsecs')}</span><input type="text" inputmode="numeric" autocomplete="off" id="rsec" value="${(d.items[cur] && d.items[cur].rest) || S.restSec}" class="numbox" style="width:76px!important;padding:9px 6px!important;text-align:center"></div>
        <button class="btn primary" id="rstart" style="width:100%;margin-top:10px;padding:18px;font-size:19px;font-weight:800;border-radius:16px">▶ ${t('startrest')}</button></div>
      ${bar}
      ${d.items.length > 1 ? `<h2 style="margin-left:0">${t('orderex')}</h2><div class="card" id="ordl">${d.items.map((it, i) => `<div class="row" data-sid="${i}" data-jump="${i}" style="cursor:pointer;${i === cur ? 'background:var(--card2);border-radius:12px;' : ''}"><div class="thumb" style="font-weight:800">${exDone(i) ? '✓' : i + 1}</div><div class="grow ${i < cur ? 'muted' : ''}">${esc(exLabel(it))}${i === cur ? ` <span class="brand small">· ${t('nowex')}</span>` : ''}</div></div>`).join('')}</div><p class="muted small center">${t('orderhint')}</p>` : ''}
      <button class="btn" id="addx" style="width:100%;padding:14px;margin-bottom:10px">＋ ${t('addex')}</button>
      <button class="btn ${last && exDone(cur) ? 'primary' : ''}" id="fin" style="width:100%;padding:14px">${t('finishw')}</button><p></p><button class="btn danger" id="disc" style="width:100%">${t('discardw')}</button>
      `;
    sh.body.scrollTop = top;
    const ol = sh.body.querySelector('#ordl'); if (ol) { ol.querySelectorAll('[data-jump]').forEach(r => r.onclick = () => { cur = +r.dataset.jump; draw(); sh.body.scrollTop = 0; }); makeSortable(ol, '[data-sid]', '', ids => { const ci = d.items[cur]; d.items = ids.map(i => d.items[+i]); cur = Math.max(0, d.items.indexOf(ci)); save(); draw(); }, true); }
    sh.body.querySelectorAll('[data-svar]').forEach(b => b.onclick = () => { const [i, v] = b.dataset.svar.split('.'); d.items[+i].v = v; save(); draw(); });
    sh.body.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => { cur = +b.dataset.goto; draw(); sh.body.scrollTop = 0; });
    const pv = sh.body.querySelector('[data-prev]'); if (pv) pv.onclick = () => { cur = Math.max(0, cur - 1); draw(); sh.body.scrollTop = 0; };
    const nx = sh.body.querySelector('[data-next]'); if (nx) nx.onclick = () => { cur = Math.min(d.items.length - 1, cur + 1); draw(); sh.body.scrollTop = 0; };
    sh.body.querySelectorAll('[data-info]').forEach(b => b.onclick = () => exInfoSheet(b.dataset.info));
    sh.body.querySelectorAll('[data-v]').forEach(i => i.oninput = () => { const [a, b, f] = i.dataset.v.split('.'); d.items[+a].sets[+b][f] = f === 'rir' ? (i.value.trim() === '' ? '' : num(i.value)) : num(i.value); save(); });
    sh.body.querySelectorAll('[data-done]').forEach(b => b.onclick = () => { const [a, c] = b.dataset.done.split('.').map(Number), z = d.items[a].sets[c]; z.done = !z.done; save(); if (z.done) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
      b.style.background = z.done ? 'var(--accent)' : ''; b.style.color = z.done ? 'var(--accent-text)' : ''; if (z.done && !d.items[a].ss) { startRest((d.items[a].rest || S.restSec)); beepPrime(); } if (d.items[a].sets.every(y => y.done)) { draw(); } });
    sh.body.querySelectorAll('[data-addset]').forEach(b => b.onclick = () => { const it = d.items[+b.dataset.addset], l = it.sets[it.sets.length - 1] || { r: 10, kg: 0 }; it.sets.push({ r: l.r, kg: l.kg, rir: '', done: false }); save(); draw(); });
    sh.body.querySelectorAll('[data-rep]').forEach(b => b.onclick = () => { const it = d.items[+b.dataset.rep], l = it.sets[it.sets.length - 1] || { r: 10, kg: 0 }; if (it.sets.length && !l.done) l.done = true; it.sets.push({ r: l.r, kg: l.kg, rir: l.rir === undefined ? '' : l.rir, done: false }); if (!it.ss) { startRest((it.rest || S.restSec)); beepPrime(); } save(); draw(); });
    sh.body.querySelectorAll('[data-rmset]').forEach(b => b.onclick = () => { const it = d.items[+b.dataset.rmset]; if (it.sets.length > 1) it.sets.pop(); save(); draw(); });
    sh.body.querySelectorAll('[data-doneall]').forEach(b => b.onclick = () => { const it = d.items[+b.dataset.doneall], all = it.sets.every(z => z.done); it.sets.forEach(z => { z.done = !all; }); save(); if (!all && !it.ss) { startRest((it.rest || S.restSec)); beepPrime(); } draw(); });
    sh.body.querySelectorAll('[data-rmx]').forEach(b => b.onclick = () => { d.items.splice(+b.dataset.rmx, 1); save(); draw(); });
    const secs = v => { v = String(v).trim(); const m = v.match(/^(\d+):(\d{1,2})$/); const n = m ? +m[1] * 60 + +m[2] : Math.round(num(v)); return Math.min(Math.max(n || 0, 5), 3600); };
    sh.body.querySelector('#rsec').onchange = e => { const v = secs(e.target.value); e.target.value = v; if (d.items[cur]) d.items[cur].rest = v; S.restSec = v; save(); };
    const rsb = sh.body.querySelector('#rstart');
    rsb.onclick = () => { if (RS.end) { stopRest(); } else { const inp = sh.body.querySelector('#rsec'); if (inp) { inp.dispatchEvent(new Event('change')); } const it = d.items[cur]; startRest(((it && it.rest) || S.restSec)); beepPrime(); } paintRB(); };
    paintRB();
    sh.body.querySelector('#addx').onclick = () => exPicker(ex => { cur = d.items.length; const l = lastSets(ex.k); d.items.push(Object.assign(ex, { sets: [0, 1, 2].map(i => { const z = l && (l[i] || l[l.length - 1]); return { r: z ? z.r : 10, kg: z ? z.kg : 0, rir: '', done: false }; }) })); save(); draw(); });
    sh.body.querySelector('#fin').onclick = finish;
    sh.body.querySelector('#disc').onclick = () => { askConfirm(t('discardask'), () => { S.draft = null; save(); sh.close(); }); };
  };
  const paintRB = () => {   // un sol botó: Inicia (verd) / Atura (vermell)
    const b = sh.body.querySelector('#rstart'); if (!b) return; const on = !!RS.end;
    const txt = on ? '■ ' + t('stoprest') : '▶ ' + t('startrest'); if (b.textContent !== txt) b.textContent = txt;
    b.classList.toggle('primary', !on); b.style.background = on ? 'var(--red)' : ''; b.style.color = on ? '#fff' : '';
  };
  const beepPrime = () => { try { AUDIO = AUDIO || new (window.AudioContext || window.webkitAudioContext)(); if (AUDIO.state === 'suspended') AUDIO.resume(); } catch (e) {} };
  const finish = () => {
    if (!d.items.length) { toast(t('nosets')); return; }
    if (!d.items.some(it => it.sets.some(z => z.done))) { askConfirm(t('marknone'), () => { d.items.forEach(it => it.sets.forEach(z => { z.done = true; })); finish2(); }); return; }
    finish2();
  };
  const finish2 = () => {
    const items = d.items.map(it => ({ k: it.k, m: it.m, n: exLabel(it), ss: !!it.ss, sets: it.sets.filter(z => z.done).map(z => { const o = { r: z.r || 0, kg: z.kg || 0 }; if (z.rir !== '' && z.rir !== undefined && z.rir !== null) o.rir = z.rir; return o; }) })).filter(it => it.sets.length);
    if (!items.length) { toast(t('nosets')); return; }
    const sid = d.id, prs = [];
    items.forEach(it => { const best = Math.max(...it.sets.map(z => z.kg)), prev = bestKg(it.k, sid); if (best > 0 && best > prev) { it.pr = true; prs.push(`${it.n}: ${fmt1(best)} kg`); } });
    const minutes = Math.max(10, Math.min(300, Math.round((Date.now() - d.start) / 60000)));
    const x = { id: sid, day: today(), ts: Date.now(), name: d.name, routineId: d.routineId, minutes, items };
    S.sessions.push(x);
    S.workouts.push({ id: uid(), day: today(), ts: Date.now(), type: 0, min: minutes, int: 1, name: d.name, sid, kcal: burnedKcal(0, minutes, 1, '') });
    const rt = d.routineId && S.routines.find(r => r.id === d.routineId);
    if (rt) { normItems(rt.items); const changed = items.some(it => { const ri = rt.items.find(z => z.k === it.k); return ri && (ri.sets.length !== it.sets.length || it.sets.some((z, i) => !ri.sets[i] || ri.sets[i].kg !== z.kg || ri.sets[i].r !== z.r)); });
      if (changed) setTimeout(() => askConfirm(t('updroutine'), () => { items.forEach(it => { const ri = rt.items.find(z => z.k === it.k); if (ri) ri.sets = it.sets.map(z => ({ r: z.r, kg: z.kg, rir: z.rir === undefined ? '' : z.rir })); }); save(); }), 450); }
    S.draft = null; save(); clearInterval(iv); relWL(); sh.close();
    const sum = openSheet(t('summary'), `<div class="card center"><div class="stats" style="justify-content:center"><div>${fmtMin(minutes)}<span>${t('duration')}</span></div><div>${items.reduce((a, i) => a + i.sets.length, 0)}<span>${t('setsdone')}</span></div><div>${r0(sessionVolume(x))} kg<span>${t('volume')}</span></div></div></div>
      ${prs.length ? `<h2>🏆 ${t('prs')}</h2><div class="card">${prs.map(p => `<div class="row">${esc(p)}</div>`).join('')}</div>` : ''}`);
  };
  draw(); loadExInfo().then(() => { if (document.body.contains(sh.el)) draw(); });
  iv = setInterval(() => {
    const el = sh.body.querySelector('#el'); if (!document.body.contains(sh.el)) { clearInterval(iv); return; }
    if (el) el.textContent = `${t('duration')}: ${fmtLong(Date.now() - d.start)}`;
    const rt = sh.body.querySelector('#rt'); if (!rt) return; paintRB();
    if (RS.end) { const left = RS.end - Date.now(); rt.textContent = left > 0 ? fmtT(left) : t('restdone'); } else rt.textContent = '—';
  }, 250);
}

// ---------- Historial, evolució, rècords, volum ----------
function sessionDetail(id) {
  const x = S.sessions.find(z => z.id === id); if (!x) return;
  const sh = openSheet(x.name, `<p class="muted center">${parseDay(x.day).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' })} · ${fmtMin(x.minutes)} · ${r0(sessionVolume(x))} kg</p>
    ${x.items.map(it => `<div class="card"><div class="bold">${esc(it.n)} ${it.pr ? '🏆' : ''}${it.ss ? ` <span class="small brand">· ${t('supertag')}</span>` : ''}</div><div class="muted small">${esc(mname(it.m))}</div>${it.sets.map((z, i) => `<div class="field" style="margin:6px 0;gap:6px"><span class="muted small" style="width:18px">${i + 1}</span><input type="text" inputmode="decimal" autocomplete="off" data-e="${x.items.indexOf(it)}.${i}.r" value="${z.r}" class="numbox" style="width:56px!important;padding:9px 6px!important;text-align:center"><span>×</span><input type="text" inputmode="decimal" autocomplete="off" data-e="${x.items.indexOf(it)}.${i}.kg" value="${z.kg}" class="numbox" style="width:72px!important;padding:9px 6px!important;text-align:center"><span class="muted small">kg</span><input type="text" inputmode="decimal" autocomplete="off" data-e="${x.items.indexOf(it)}.${i}.rir" value="${z.rir === undefined ? '' : z.rir}" placeholder="${t('rirl')}" class="numbox" style="width:50px!important;padding:9px 4px!important;text-align:center"><button class="red" data-es="${x.items.indexOf(it)}.${i}">✕</button></div>`).join('')}</div>`).join('')}
    <button class="btn danger" id="del" style="width:100%">${t('delete')}</button>`, { onClose: render });
  sh.body.querySelectorAll('[data-e]').forEach(i => i.onchange = () => { const [a, b, f] = i.dataset.e.split('.'); const z = x.items[+a].sets[+b]; if (f === 'rir') { if (i.value.trim() === '') delete z.rir; else z.rir = num(i.value); } else z[f] = num(i.value); save(); toast('✓ ' + t('saved')); });
  sh.body.querySelectorAll('[data-es]').forEach(b => b.onclick = () => { const [a, c] = b.dataset.es.split('.'); x.items[+a].sets.splice(+c, 1); if (!x.items[+a].sets.length) x.items.splice(+a, 1); save(); sh.close(); sessionDetail(id); });
  sh.body.querySelector('#del').onclick = () => { askConfirm(t('delete') + '?', () => { S.sessions = S.sessions.filter(z => z.id !== id); save(); sh.close(); }); };
}
function exEvolSheet() {
  const map = new Map();
  S.sessions.forEach(x => x.items.forEach(it => { if (!map.has(it.k)) map.set(it.k, { k: it.k, m: it.m, n: it.n, count: 0 }); map.get(it.k).count++; }));
  const items = [...map.values()].sort((a, b) => b.count - a.count);
  const sh = openSheet(t('exevol'), items.length ? `<div class="card" style="padding:4px 16px">${items.map(it => `<button class="row" style="width:100%" data-k="${esc(it.k)}"><span class="grow">${esc(exLabel(it))}<div class="muted small">${esc(mname(it.m))} · ${it.count}×</div></span><span class="muted">›</span></button>`).join('')}</div>` : `<p class="muted center">${t('nodata')}</p>`);
  sh.body.querySelectorAll('[data-k]').forEach(b => b.onclick = () => exChartSheet(b.dataset.k));
}
function exChartSheet(k) {
  const rows = [];
  S.sessions.slice().sort((a, b) => a.ts - b.ts).forEach(x => { const it = x.items.find(i => i.k === k); if (!it) return; const best = it.sets.reduce((b, z) => z.kg > b.kg || (z.kg === b.kg && z.r > b.r) ? z : b, it.sets[0]); rows.push({ ms: parseDay(x.day).getTime() + (x.ts % 1000), day: x.day, best, pr: it.pr, e: Math.max(...it.sets.map(z => e1rm(z.kg, z.r))) }); });
  const name = exLabel(LIBMAP[k] ? { k } : (S.sessions.flatMap(x => x.items).find(i => i.k === k) || { k, n: k }));
  const W = 340, H = 220, L = 10, R = 38, T = 18, B = 26, ys = rows.map(r => r.best.kg), lo = Math.min(...ys) - 2.5, hi = Math.max(...ys) + 2.5;
  const x0 = rows[0].ms, x1 = rows.length > 1 ? rows[rows.length - 1].ms : x0 + 864e5;
  const X = ms => L + (rows.length > 1 ? (ms - x0) / (x1 - x0) : .5) * (W - L - R), Y = v => T + (1 - (v - lo) / (hi - lo || 1)) * (H - T - B);
  let svg = `<svg class="chart" viewBox="0 0 ${W} ${H}">`;
  for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4, y = Y(v); svg += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="gl"/><text x="${W - R + 5}" y="${y + 4}" class="gt" font-size="11">${fmt1(v)}</text>`; }
  if (rows.length > 1) svg += `<polyline fill="none" class="pl" stroke-width="2.5" stroke-linejoin="round" points="${rows.map(r => X(r.ms).toFixed(1) + ',' + Y(r.best.kg).toFixed(1)).join(' ')}"/>`;
  rows.forEach(r => { svg += `<circle cx="${X(r.ms).toFixed(1)}" cy="${Y(r.best.kg).toFixed(1)}" r="${r.pr ? 5.5 : 4}" class="${r.pr ? 'gg' : 'pt'}" ${r.pr ? 'style="fill:var(--accent);stroke:none"' : ''}/>`; });
  svg += '</svg>';
  const best = rows.reduce((b, r) => r.best.kg > b.best.kg ? r : b, rows[0]);
  openSheet(name, `<div class="card">${svg}</div><div class="card"><div class="stats"><div>${fmt1(best.best.kg)} kg<span>${t('pr')}</span></div><div>${fmt1(Math.max(...rows.map(r => r.e)))} kg<span>${t('e1rm')}</span></div><div>${rows.length}<span>${t('sessiondetail')}</span></div></div></div>
    <div class="card">${rows.slice().reverse().map(r => `<div class="row"><div class="grow">${parseDay(r.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' })}</div><div>${fmtSet(r.best)}</div>${r.pr ? '<span>🏆</span>' : ''}</div>`).join('')}</div>`);
}
function weeklyVolHTML() {
  const from = addDays(today(), -6), acc = {};
  S.sessions.filter(x => x.day >= from).forEach(x => x.items.forEach(it => { const a = acc[it.m] = acc[it.m] || { sets: 0, vol: 0 }; it.sets.forEach(z => { a.sets++; a.vol += (z.r || 0) * (z.kg || 0); }); }));
  const keys = MUS.filter(m => acc[m]); if (!keys.length) return '';
  const max = Math.max(...keys.map(m => acc[m].sets));
  return `<details class="fold"><summary>${t('weeklyvol')}</summary><div class="card">${keys.map(m => `<div class="macro"><div class="top"><span>${esc(mname(m))}</span><span class="muted">${acc[m].sets} ${t('setsdone')} · ${r0(acc[m].vol)} kg</span></div><div class="bar" style="height:6px"><i style="width:${acc[m].sets / max * 100}%"></i></div></div>`).join('')}</div></details>`;
}

function workoutSheet(opts = {}) {
  let type = 0, min = 60, int = 1, name = '';
  const sh = openSheet(opts.plan ? t('planact') : t('exadd'), '');
  const draw = () => {
    sh.body.innerHTML = `<div class="lbl">${t('extype')}</div><div class="card" style="padding:4px 16px">${[0, 1, 2, 3, 4, 5].map(k => `<button class="row" style="width:100%" data-t="${k}"><span class="grow">${t('wp_t' + k)}${SUBS[k] && type === k && name ? `<div class="muted small">${esc(name)}</div>` : ''}</span>${type === k ? '<b class="brand">✓</b>' : ''}${SUBS[k] ? '<span class="muted">›</span>' : ''}</button>`).join('')}</div>
      <div class="lbl">${type === 5 ? t('exname5') : SUBS[type] ? t('exnameor') : t('exname')}</div><input type="text" id="exn" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t('exnameph')}" value="${esc(name)}">
      <div class="card"><div class="row" style="border:0"><div class="grow">${t('wp_minutes')}</div><div class="step"><button data-m="-5">−</button><b>${fmtMin(min)}</b><button data-m="5">＋</button></div></div>
      <div class="seg" style="margin:8px 0 6px">${[0, 1, 2].map(i => `<button data-i="${i}" class="${int === i ? 'on' : ''}">${t('wp_i' + i)}</button>`).join('')}</div>
      <p class="muted small" style="margin:0;white-space:pre-line">${t('wp_id').split('\n')[int]}</p></div>
      <div class="card"><div class="row" style="border:0"><div class="grow">${t('exestimate')}</div><b>${r0(burnedKcal(type, min, int, name))} kcal</b></div></div>
      <button class="btn primary" id="ok">${t('save')}</button>`;
    sh.body.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
      const k = +b.dataset.t; if (type !== k) name = ''; type = k; draw();
      if (SUBS[k]) {
        const ps = openSheet(t('wp_t' + k), `<input type="search" id="osq" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('search'))}"><div id="ol" style="margin-top:10px"></div>
          <div class="lbl">${t('exnameor')}</div><div class="field"><input type="text" id="own" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t('exnameph')}"><button class="btn" id="ownok">${t('save')}</button></div>`, { tall: true });
        const list = () => {
          const q = norm(ps.body.querySelector('#osq').value).trim();
          const items = SUBS[k].map((x, i) => [x, i]).filter(([x]) => !q || x.slice(0, 3).some(n => norm(n).includes(q)));
          ps.body.querySelector('#ol').innerHTML = items.length ? `<div class="card" style="padding:4px 16px">${items.map(([x, i]) => `<button class="row" style="width:100%" data-o="${i}"><span class="grow">${esc(x[LI[S.lang]])}</span>${name === x[LI[S.lang]] ? '<b class="brand">✓</b>' : ''}</button>`).join('')}</div>`
            : `<p class="muted center">${t('none')}</p>${q ? `<button class="btn" id="useq" style="width:100%">+ ${esc(ps.body.querySelector('#osq').value.trim())}</button>` : ''}`;
          ps.body.querySelectorAll('[data-o]').forEach(r => r.onclick = () => { name = SUBS[k][+r.dataset.o][LI[S.lang]]; ps.close(); draw(); });
          const uq = ps.body.querySelector('#useq'); if (uq) uq.onclick = () => { name = ps.body.querySelector('#osq').value.trim(); ps.close(); draw(); };
        };
        ps.body.querySelector('#osq').oninput = list; list();
        ps.body.querySelector('#ownok').onclick = () => { const v = ps.body.querySelector('#own').value.trim(); if (v) { name = v; ps.close(); draw(); } };
      }
    });
    sh.body.querySelector('#ok').disabled = type === 5 && !name.trim();
    sh.body.querySelector('#exn').oninput = e => { name = e.target.value; sh.body.querySelector('#ok').disabled = type === 5 && !name.trim(); };
    sh.body.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { min = Math.max(10, Math.min(300, min + +b.dataset.m)); draw(); });
    sh.body.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { int = +b.dataset.i; draw(); });
    sh.body.querySelector('#ok').onclick = () => { if (opts.plan) { sh.close(); opts.onSave({ type, min, int, name: name.trim() }); return; } S.workouts.push({ id: uid(), day: today(), ts: Date.now(), type, min, int, name: name.trim(), kcal: burnedKcal(type, min, int, name) }); save(); sh.close(); render(); };
  };
  draw();
}

