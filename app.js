'use strict';
/* Kcalma (versió web). Tot es guarda al mòbil (localStorage); no s'envia cap dada enlloc. */

// ---------- Textos (ca, en, es) ----------
const I = {
  today: ['Principal', 'Today', 'Principal'], food: ['Menjar', 'Food', 'Comida'], profile: ['Perfil', 'Profile', 'Perfil'],
  foods: ['Aliments', 'Foods', 'Alimentos'], recipes: ['Receptes', 'Recipes', 'Recetas'],
  Esmorzar: ['Esmorzar', 'Breakfast', 'Desayuno'], Dinar: ['Dinar', 'Lunch', 'Comida'], Berenar: ['Berenar', 'Snack', 'Merienda'],
  Sopar: ['Sopar', 'Dinner', 'Cena'], Altres: ['Altres', 'Other', 'Otros'],
  of: ['de %s kcal', 'of %s kcal', 'de %s kcal'], tapadd: ['Toca per afegir', 'Tap to add', 'Toca para añadir'],
  allpantry: ['Tot al teu rebost', 'All in your pantry', 'Todo en tu despensa'], somepantry: ['%s % al rebost (✗ = et falta)', '%s % in pantry (✗ = missing)', '%s % en la despensa (✗ = te falta)'],
  dupday: ['Duplica el dia a…', 'Duplicate day to…', 'Duplicar el día a…'], dupweek: ['Duplica la setmana a…', 'Duplicate week to…', 'Duplicar la semana a…'], dupgo: ['Duplica', 'Duplicate', 'Duplicar'],
  duphint: ['Copia el menjar, el menjar planificat i els entrenaments d’aquest dia. Si la data és futura, el menjar queda planificat.', 'Copies meals, planned meals and workouts of this day. If the date is in the future, meals are planned.', 'Copia la comida, la comida planificada y los entrenamientos de este día. Si la fecha es futura, la comida queda planificada.'], dupweekh: ['Tria qualsevol dia de la setmana de destí: es copien els 7 dies (menjar i entrenaments).', 'Pick any day of the target week: all 7 days are copied (meals and workouts).', 'Elige cualquier día de la semana de destino: se copian los 7 días (comida y entrenamientos).'],
  withpantry: ['Amb el que tens al rebost', 'With what you have in your pantry', 'Con lo que tienes en la despensa'], buysome: ['Si compres alguna cosa', 'If you buy a few things', 'Si compras algo'], nopantryrec: ['Cap recepta es pot fer del tot només amb el rebost per a aquest àpat.', 'No recipe can be made entirely from your pantry for this meal.', 'Ninguna receta se puede hacer del todo solo con la despensa para esta comida.'], missingf: ['Et falta: %s', 'Missing: %s', 'Te falta: %s'],
  kcalsearch: ['Busca per kcal (ex. 500)', 'Search by kcal (e.g. 500)', 'Busca por kcal (ej. 500)'], kcalrange: ['Receptes entre %s i %s kcal', 'Recipes between %s and %s kcal', 'Recetas entre %s y %s kcal'],
  shopdays: ['Dies de compra', 'Shopping days', 'Días de compra'], shopdaysh: ['Marca els dies que vas a comprar (1 a 3). T’aviso del que et falta per menjar el mateix que la setmana passada.', 'Pick the days you go shopping (1 to 3). It shows what you are missing to eat the same as last week.', 'Marca los días que vas a comprar (1 a 3). Te digo lo que te falta para comer lo mismo que la semana pasada.'],
  shoptoday: ['Avui toca fer la compra', 'Today is shopping day', 'Hoy toca hacer la compra'], shopnext: ['Propera compra: %s (d’aquí a %s dies)', 'Next shopping: %s (in %s days)', 'Próxima compra: %s (dentro de %s días)'], shopcover: ['Cobreix de %s a %s, mirant el que vas menjar els mateixos dies la setmana passada.', 'Covers %s to %s, based on what you ate on the same days last week.', 'Cubre de %s a %s, según lo que comiste los mismos días la semana pasada.'],
  lwnone: ['No hi ha menjar registrat la setmana passada per a aquests dies.', 'No meals logged last week for these days.', 'No hay comidas registradas la semana pasada para estos días.'], lwok: ['Ho tens tot al rebost per menjar el mateix.', 'You have everything in the pantry to eat the same.', 'Tienes todo en la despensa para comer lo mismo.'], lwadd: ['Afegeix-ho a la llista de la compra', 'Add to the shopping list', 'Añadir a la lista de la compra'], shopmax: ['Màxim 3 dies de compra', 'Maximum 3 shopping days', 'Máximo 3 días de compra'],
  leftlbl: ['kcal que queden', 'kcal left', 'kcal que quedan'], overlbl: ['kcal de més', 'kcal over', 'kcal de más'], eatenof: ['Has menjat %s de %s kcal', 'Eaten %s of %s kcal', 'Has comido %s de %s kcal'],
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
  history: ['Historial', 'History', 'Historial'], margin: ['Marge (± kcal)', 'Margin (± kcal)', 'Margen (± kcal)'],
  goalshint: ['Els colors del calendari: verd si ets dins del marge, vermell si et passes, ambre si menges menys.', 'Calendar colors: green within the margin, red if over, amber if under.', 'Colores del calendario: verde dentro del margen, rojo si te pasas, ámbar si comes menos.'],
  settings: ['Configuració', 'Settings', 'Configuración'], yourname: ['El teu nom', 'Your name', 'Tu nombre'], language: ['Idioma', 'Language', 'Idioma'],
  showwater: ["Mostra l'aigua a Principal", 'Show water on Today', 'Mostrar el agua en Principal'],
  backup: ['Còpia de seguretat', 'Backup', 'Copia de seguridad'], export: ['Exporta la còpia', 'Export backup', 'Exportar copia'], import: ['Restaura una còpia', 'Restore a backup', 'Restaurar una copia'],
  restored: ['Còpia restaurada.', 'Backup restored.', 'Copia restaurada.'], badfile: ['Fitxer no vàlid.', 'Invalid file.', 'Archivo no válido.'],
  csvt: ['Exporta a Excel (CSV)', 'Export to Excel (CSV)', 'Exportar a Excel (CSV)'], csvmeals: ['Àpats', 'Meals', 'Comidas'], csvweights: ['Pes', 'Weight', 'Peso'],
  wnext: ['Següent', 'Next', 'Siguiente'], wback: ['Enrere', 'Back', 'Atrás'], wnoapply: ['No aplicar el pla', 'Don’t apply the plan', 'No aplicar el plan'], wstep: ['Pas', 'Step', 'Paso'],
  wt1: ['Crea el teu compte', 'Create your account', 'Crea tu cuenta'], wt2: ['Explica’ns de tu', 'Tell us about you', 'Cuéntanos de ti'], wt3: ['El teu dia a dia', 'Your daily activity', 'Tu día a día'], wt4: ['El teu propòsit', 'Your goal', 'Tu objetivo'], wt5: ['El teu objectiu diari', 'Your daily target', 'Tu objetivo diario'],
  logout: ['Tanca la sessió', 'Log out', 'Cerrar sesión'], logoutask: ['Tancar la sessió? Les teves dades es queden en aquest mòbil i tornaràs a la pantalla de benvinguda.', 'Log out? Your data stays on this phone and you will go back to the welcome screen.', '¿Cerrar sesión? Tus datos se quedan en este móvil y volverás a la pantalla de bienvenida.'],
  clearall: ['Esborra totes les dades', 'Delete all data', 'Borrar todos los datos'], clearask: ['Esborrar totes les dades d’aquest mòbil? No es pot desfer.', 'Delete all data on this phone? This cannot be undone.', '¿Borrar todos los datos de este móvil? No se puede deshacer.'],
  legal: ['Avís i privacitat', 'Notice and privacy', 'Aviso y privacidad'],
  legalmed: ['Kcalma dona estimacions orientatives de calories i macros. No és un consell mèdic ni nutricional i no substitueix un professional. Els valors dels aliments són aproximats. Si tens una malaltia, estàs embarassada o tens un trastorn de l’alimentació, consulta un professional.', 'Kcalma gives approximate estimates of calories and macros. It is not medical or nutritional advice and does not replace a professional. Food values are approximate. If you have a medical condition, are pregnant or have an eating disorder, consult a professional.', 'Kcalma ofrece estimaciones orientativas de calorías y macros. No es consejo médico ni nutricional y no sustituye a un profesional. Los valores de los alimentos son aproximados. Si tienes una enfermedad, estás embarazada o tienes un trastorno alimentario, consulta a un profesional.'],
  legalpriv: ['Les teves dades es guarden només en aquest navegador del teu mòbil. No hi ha compte, ni publicitat, ni seguiment. Si esborres les dades del navegador es perden: fes còpies de seguretat de tant en tant.', 'Your data stays only in this browser on your phone. No account, no ads, no tracking. If you clear browser data it is lost: make backups now and then.', 'Tus datos se guardan solo en este navegador de tu móvil. Sin cuenta, sin publicidad, sin seguimiento. Si borras los datos del navegador se pierden: haz copias de seguridad de vez en cuando.'],
  install: ['Per tenir-la com una app: a Safari, toca Compartir i “Afegeix a la pantalla d’inici”.', 'To have it like an app: in Safari, tap Share and “Add to Home Screen”.', 'Para tenerla como una app: en Safari, toca Compartir y “Añadir a pantalla de inicio”.'],
  watergoal: ['Aigua', 'Water', 'Agua'], remove: ['Treu', 'Remove', 'Quitar'], emptyday: ['Encara no hi ha res.', 'Nothing yet.', 'Todavía no hay nada.'],
  savedrecipe: ['Desat a Receptes', 'Saved to Recipes', 'Guardado en Recetas'], unit: ['Racions', 'Servings', 'Raciones'],
  wtitle: ['Benvingut/da a Kcalma', 'Welcome to Kcalma', 'Bienvenido/a a Kcalma'],
  wsub: ['Crea el teu compte i explica’ns una mica de tu. Les teves dades es queden només en aquest mòbil.', 'Create your account and tell us a bit about you. Your data stays only on this phone.', 'Crea tu cuenta y cuéntanos un poco de ti. Tus datos se quedan solo en este móvil.'],
  sex: ['Sexe', 'Sex', 'Sexo'], male: ['Home', 'Male', 'Hombre'], female: ['Dona', 'Female', 'Mujer'],
  age: ['Edat', 'Age', 'Edad'], height: ['Alçada (cm)', 'Height (cm)', 'Altura (cm)'], weightkg: ['Pes (kg)', 'Weight (kg)', 'Peso (kg)'],
  activity: ['La teva activitat', 'Your activity', 'Tu actividad'],
  act0: ['Poca', 'Low', 'Poca'], act1: ['Moderada', 'Moderate', 'Moderada'], act2: ['Molta', 'High', 'Mucha'],
  actd: ['Poca: feina asseguda i poc exercici. Moderada: uns 3–4 entrenaments o feina de peu. Molta: entrenes cada dia o feina física.', 'Low: desk job, little exercise. Moderate: about 3–4 workouts or a job on your feet. High: you train daily or have a physical job.', 'Poca: trabajo sentado y poco ejercicio. Moderada: unos 3–4 entrenos o trabajo de pie. Mucha: entrenas cada día o trabajo físico.'],
  yourgoal: ['El teu objectiu', 'Your goal', 'Tu objetivo'], glose: ['Baixar de pes', 'Lose weight', 'Bajar de peso'], gkeep: ['Mantenir', 'Maintain', 'Mantener'], ggain: ['Pujar múscul', 'Build muscle', 'Ganar músculo'],
  calc: ['Calcula els meus objectius', 'Calculate my goals', 'Calcula mis objetivos'], later: ['Ho configuraré després', "I'll set it up later", 'Lo configuraré después'],
  result: ['Els teus objectius', 'Your goals', 'Tus objetivos'], start: ['Comença', 'Start', 'Empieza'], resulthint: ['Són una estimació. Els pots canviar quan vulguis a Perfil > Objectius.', 'This is an estimate. You can change it anytime in Profile > Goals.', 'Es una estimación. Puedes cambiarlo cuando quieras en Perfil > Objetivos.'],
  needdata: ['Escriu edat, alçada i pes.', 'Enter age, height and weight.', 'Escribe edad, altura y peso.'],
  wp_job: ['Activitat durant el dia (feina)', 'Daily activity (work)', 'Actividad durante el día (trabajo)'],
  wp_j0: ['Assegut (oficina, estudi)', 'Seated (office, study)', 'Sentado (oficina, estudio)'],
  wp_j1: ['Dempeus o caminant una mica', 'On my feet or walking a bit', 'De pie o caminando un poco'],
  wp_j2: ['Feina física o molt activa', 'Physical or very active job', 'Trabajo físico o muy activo'],
  wp_body: ['Com et veus ara?', 'How do you look now?', '¿Cómo te ves ahora?'],
  wp_bodynote: ['El pes sol no distingeix múscul de greix: una persona de 120 kg amb molt de múscul necessita més kcal que una del mateix pes amb més greix. Tria la silueta que més s’hi assembli; és una estimació.', 'Weight alone cannot tell muscle from fat: a 120 kg person with lots of muscle needs more kcal than one of the same weight with more fat. Pick the body that looks most like yours; it is an estimate.', 'El peso solo no distingue músculo de grasa: una persona de 120 kg con mucho músculo necesita más kcal que otra del mismo peso con más grasa. Elige la silueta que más se parezca; es una estimación.'],
  wp_bodyunknown: ['No ho sé', "I don't know", 'No lo sé'],
  wp_days: ["Quantes sessions d'entrenament fas a la setmana?", 'How many training sessions do you do per week?', '¿Cuántas sesiones de entrenamiento haces a la semana?'],
  wp_sessions: ['sessions', 'sessions', 'sesiones'],
  wp_t0: ['Força / gimnàs', 'Strength / gym', 'Fuerza / gimnasio'], wp_t1: ['Cardio', 'Cardio', 'Cardio'],
  wp_t2: ["Esports d'equip", 'Team sports', 'Deportes de equipo'], wp_t3: ['Mixt', 'Mixed', 'Mixto'], wp_t4: ['HIIT / CrossFit', 'HIIT / CrossFit', 'HIIT / CrossFit'],
  wp_minutes: ['Durada de cada sessió', 'Length of each session', 'Duración de cada sesión'],
  wp_i0: ['Suau', 'Light', 'Suave'], wp_i1: ['Moderada', 'Moderate', 'Moderada'], wp_i2: ['Alta', 'High', 'Alta'],
  wp_id: ['Suau: ritme tranquil, pots parlar sense problema.\nModerada: respires fort però encara pots dir frases.\nAlta: només pots dir paraules soltes; acabes exhaust.', 'Light: easy pace, you can talk comfortably.\nModerate: breathing hard but can still speak in sentences.\nHigh: only single words; you finish exhausted.', 'Suave: ritmo tranquilo, puedes hablar sin problema.\nModerada: respiras fuerte pero aún dices frases.\nAlta: solo palabras sueltas; acabas exhausto.'],
  wp_assigned: ['Sessions repartides', 'Sessions assigned', 'Sesiones repartidas'],
  wp_goal: ['Quin és el teu propòsit?', 'What is your goal?', '¿Cuál es tu propósito?'],
  wp_g0: ['Baixar pes', 'Lose weight', 'Bajar de peso'], wp_g1: ['Perdre greix', 'Lose fat', 'Perder grasa'], wp_g2: ['Mantenir el pes', 'Maintain weight', 'Mantener el peso'], wp_g3: ['Guanyar múscul', 'Gain muscle', 'Ganar músculo'],
  wp_pace: ['Ritme', 'Pace', 'Ritmo'], wp_p0: ['Suau', 'Gentle', 'Suave'], wp_p1: ['Normal', 'Normal', 'Normal'], wp_p2: ['Ràpid', 'Fast', 'Rápido'],
  wp_result: ['El teu objectiu diari', 'Your daily target', 'Tu objetivo diario'],
  wp_apply: ['Aplica el pla', 'Apply plan', 'Aplicar plan'],
  wp_note: ['Són estimacions per a adults sans, no un consell mèdic. Si tens dubtes, consulta un dietista o un metge.', 'These are estimates for healthy adults, not medical advice. If in doubt, ask a dietitian or doctor.', 'Son estimaciones para adultos sanos, no un consejo médico. Si tienes dudas, consulta a un dietista o médico.'],
  wp_closs: ["Al calendari: verd si t'ajustes, vermell si menges de més, ambre si menges molt de menys.", 'Calendar: green if on target, red if you eat more, amber if you eat much less.', 'En el calendario: verde si te ajustas, rojo si comes de más, ámbar si comes mucho menos.'],
  wp_cgain: ["Al calendari: verd si t'ajustes, vermell si menges de menys (no arribes al propòsit), ambre si menges de més.", 'Calendar: green if on target, red if you eat less (goal missed), amber if you eat more.', 'En el calendario: verde si te ajustas, rojo si comes de menos (no llegas al propósito), ámbar si comes de más.'],
  wp_ckeep: ["Al calendari: verd si t'ajustes, vermell si te n'allunyes.", 'Calendar: green if on target, red if you drift away.', 'En el calendario: verde si te ajustas, rojo si te alejas.'],
  bf0: ['Molt prim', 'Very thin', 'Muy delgado'], bf1: ['Prim', 'Slim', 'Delgado'], bf2: ['Atlètic', 'Athletic', 'Atlético'], bf3: ['Musculat', 'Muscular', 'Musculoso'],
  bf4: ['Robust', 'Sturdy', 'Robusto'], bf5: ['Corpulent', 'Stocky', 'Corpulento'], bf6: ['Sobrepès', 'Overweight', 'Sobrepeso'], bf7: ['Obesitat', 'Obese', 'Obesidad'],
  bf0f: ['Molt prima', 'Very thin', 'Muy delgada'], bf1f: ['Prima', 'Slim', 'Delgada'], bf2f: ['Atlètica', 'Athletic', 'Atlética'], bf3f: ['Musculada', 'Muscular', 'Musculosa'],
  bf4f: ['Robusta', 'Sturdy', 'Robusta'], bf5f: ['Corpulenta', 'Stocky', 'Corpulenta'], bf6f: ['Sobrepès', 'Overweight', 'Sobrepeso'], bf7f: ['Obesitat', 'Obese', 'Obesidad'],
  editname: ['Edita el nom', 'Edit name', 'Editar nombre'], nameq: ['Nom', 'Name', 'Nombre'], noname: ['Sense nom', 'No name', 'Sin nombre'],
  plan: ['Crea el teu pla de treball', 'Create your work plan', 'Crea tu plan de trabajo'],
  units: ['Unitats', 'Units', 'Unidades'], eq: ['1 %s = %s g', '1 %s = %s g', '1 %s = %s g'],
  shop: ['Compra', 'Shopping', 'Compra'], exercise: ['Exercici', 'Exercise', 'Ejercicio'],
  pantryclear: ['Buida el rebost', 'Empty the pantry', 'Vaciar la despensa'], pantryclearask: ['Esborrar tot el que hi ha al rebost?', 'Delete everything in the pantry?', '¿Borrar todo lo que hay en la despensa?'],
  homeitems: ['Casa i neteja', 'Home & cleaning', 'Casa y limpieza'], homeown: ['Un altre producte', 'Another item', 'Otro producto'],
  shoptitle: ['Llista de la compra', 'Shopping list', 'Lista de la compra'], pantry: ['El meu rebost', 'My pantry', 'Mi despensa'],
  cook: ['Receptes amb el que tens', 'Recipes with what you have', 'Recetas con lo que tienes'],
  shopadd: ['Afegeix un aliment', 'Add a food', 'Añade un alimento'], shopwhere: ['On ho afegeixes?', 'Where do you add it?', '¿Dónde lo añades?'],
  tolist: ['A la llista de la compra', 'To the shopping list', 'A la lista de la compra'], topantry: ['Al rebost', 'To the pantry', 'A la despensa'],
  shopempty: ['No cal comprar res. Afegeix aliments a la llista.', 'Nothing to buy. Add foods to the list.', 'No hace falta comprar nada. Añade alimentos a la lista.'],
  usepantry: ['Descompta el que ja tinc', 'Subtract what I already have', 'Descuenta lo que ya tengo'],
  usepantryd: ['La llista només mostra el que et falta, restant el rebost.', "The list only shows what you're missing, minus your pantry.", 'La lista solo muestra lo que te falta, restando la despensa.'],
  autoconsume: ['Descomptar del rebost quan menges', 'Take from pantry when I eat', 'Descontar de la despensa cuando como'],
  autoconsumed: ['Opcional: en afegir un àpat, els grams es resten del rebost.', 'Optional: when you log a meal, the grams are taken from your pantry.', 'Opcional: al añadir una comida, los gramos se restan de la despensa.'],
  share: ['Comparteix la llista', 'Share the list', 'Comparte la lista'], back: ['Compra', 'Shopping', 'Compra'],
  pantryempty: ['El rebost és buit. Afegeix el que tens a casa, amb els grams.', 'Your pantry is empty. Add what you have at home, in grams.', 'La despensa está vacía. Añade lo que tienes en casa, en gramos.'],
  cookempty: ['Afegeix aliments al rebost i et diré quines receptes pots fer.', "Add foods to your pantry and I'll show you which recipes you can make.", 'Añade alimentos a la despensa y te diré qué recetas puedes hacer.'],
  ingr: ['ingredients', 'ingredients', 'ingredientes'], missing: ['Et falta', 'Missing', 'Te falta'],
  addmissing: ['Afegeix el que falta a la compra', "Add what's missing to the list", 'Añade lo que falta a la lista'], canmake: ['Ho pots fer ara', 'You can make it now', 'Puedes hacerlo ya'],
  amount: ['Quantitat (g)', 'Amount (g)', 'Cantidad (g)'], addg: ['Afegeix grams', 'Add grams', 'Añadir gramos'], subg: ['Redueix grams', 'Reduce grams', 'Reducir gramos'],
  inpantry: ['Al rebost', 'In pantry', 'En la despensa'], removepantry: ['Treu del rebost', 'Remove from pantry', 'Quitar de la despensa'],
  exadd: ['Afegeix un entrenament', 'Add a workout', 'Añade un entrenamiento'], exweek: ['Els últims 7 dies', 'Last 7 days', 'Últimos 7 días'],
  exnone: ['Encara no has registrat cap entrenament.', 'No workouts logged yet.', 'Aún no has registrado ningún entrenamiento.'],
  exburned: ['Cremat avui (estimat)', 'Burned today (estimated)', 'Quemado hoy (estimado)'], exestimate: ['Calories cremades (estimat)', 'Calories burned (estimated)', 'Calorías quemadas (estimado)'],
  exaddburned: ["Suma les kcal cremades a l'objectiu del dia", "Add burned kcal to the day's target", 'Suma las kcal quemadas al objetivo del día'],
  exaddburnedd: ['Opcional. Si ho actives, quan entrenes pots menjar aquestes kcal extra. Són estimacions.', 'Optional. If on, when you train you can eat these extra kcal. Estimates only.', 'Opcional. Si lo activas, cuando entrenas puedes comer estas kcal extra. Son estimaciones.'],
  extype: ["Tipus d'entrenament", 'Type of training', 'Tipo de entrenamiento'],
  planned: ['Planificat', 'Planned', 'Planificado'], plannedtoday: ['Planificat per avui', 'Planned for today', 'Planificado para hoy'],
  planmeal: ['Planifica menjar', 'Plan a meal', 'Planifica comida'], markeaten: ["M'ho he menjat", 'I ate it', 'Me lo he comido'],
  plannothint: ["No compta com a menjat fins que marquis que t'ho has menjat.", "It doesn't count as eaten until you mark it as eaten.", 'No cuenta como comido hasta que marques que te lo has comido.'],
  daygoals: ['Objectius del dia', 'Goals for the day', 'Objetivos del día'], general: ['General', 'General', 'General'],
  samegen: ['Igual que el general', 'Same as general', 'Igual que el general'], reset: ['Restableix', 'Reset', 'Restablecer'],
  weekhint: ['Els dies sense objectiu propi fan servir el general. Tria un dia de la setmana per donar-li uns objectius diferents.', 'Days without their own goal use the general one. Pick a weekday to give it different goals.', 'Los días sin objetivo propio usan el general. Elige un día de la semana para darle objetivos distintos.'],
  wgdate: ['Data objectiu', 'Target date', 'Fecha objetivo'], wgwhen: ['Arribar-hi el', 'Reach it by', 'Llegar el'],
  wglose: ['Per arribar-hi has de perdre uns %s kg per setmana (≈ %s kcal menys al dia).', 'To get there you need to lose about %s kg a week (≈ %s fewer kcal a day).', 'Para llegar tienes que perder unos %s kg por semana (≈ %s kcal menos al día).'],
  wggain: ['Per arribar-hi has de guanyar uns %s kg per setmana (≈ %s kcal més al dia).', 'To get there you need to gain about %s kg a week (≈ %s more kcal a day).', 'Para llegar tienes que ganar unos %s kg por semana (≈ %s kcal más al día).'],
  wgfast: ['Ritme massa ràpid: millor allarga la data.', 'Pace too fast: better extend the date.', 'Ritmo demasiado rápido: mejor alarga la fecha.'],
  rall: ['Totes', 'All', 'Todas'], newcat: ['Nova categoria', 'New category', 'Nueva categoría'], catname: ['Nom de la categoria', 'Category name', 'Nombre de la categoría'],
  renamecat: ['Canvia el nom', 'Rename', 'Cambiar nombre'], cats: ['Categories', 'Categories', 'Categorías'],
  addphoto: ['Afegeix foto', 'Add photo', 'Añadir foto'], rmphoto: ['Treu la foto', 'Remove photo', 'Quitar la foto'], photo: ['Foto', 'Photo', 'Foto'],
  showhidden: ['Mostra els que he amagat', 'Show hidden items', 'Mostrar los ocultos'], fromplan: ['Inclou tots els menjars que has planificat (d’avui endavant).', 'Includes all the meals you planned (from today on).', 'Incluye todas las comidas que has planificado (de hoy en adelante).'],
  wp_t5: ['Un altre (posa-hi el nom)', 'Other (add a name)', 'Otro (ponle nombre)'], exname: ['Nom (opcional)', 'Name (optional)', 'Nombre (opcional)'], exnameph: ['Per exemple: pàdel, escalada…', 'For example: padel, climbing…', 'Por ejemplo: pádel, escalada…'],
  exwhich: ['Quin?', 'Which one?', '¿Cuál?'], exname5: ["Nom de l'exercici", 'Exercise name', 'Nombre del ejercicio'], exnameor: ['O escriu-ho tu', 'Or type it yourself', 'O escríbelo tú'],
  gym: ['Gimnàs', 'Gym', 'Gimnasio'], routines: ['Rutines', 'Routines', 'Rutinas'], newroutine: ['Crea una rutina', 'Create a routine', 'Crea una rutina'],
  routinename: ['Nom de la rutina', 'Routine name', 'Nombre de la rutina'], freeworkout: ['Entreno lliure', 'Free workout', 'Entreno libre'],
  resume: ['Entrenament en curs', 'Workout in progress', 'Entrenamiento en curso'], resumebtn: ['Continua', 'Resume', 'Continuar'],
  exercises: ['exercicis', 'exercises', 'ejercicios'], addex: ['Afegeix exercici', 'Add exercise', 'Añadir ejercicio'], start: ['Comença', 'Start', 'Empieza'],
  setsn: ['Sèries', 'Sets', 'Series'], repsn: ['Repeticions', 'Reps', 'Repeticiones'], kgn: ['Pes (kg)', 'Weight (kg)', 'Peso (kg)'], setn: ['Sèrie', 'Set', 'Serie'],
  addset: ['＋ Sèrie', '＋ Set', '＋ Serie'], rmset: ['− Sèrie', '− Set', '− Serie'], lasttime: ['Última vegada', 'Last time', 'Última vez'],
  finishw: ["Acaba l'entrenament", 'Finish workout', 'Terminar entrenamiento'], discardw: ["Descarta l'entrenament", 'Discard workout', 'Descartar entrenamiento'],
  discardask: ["Descartar l'entrenament en curs?", 'Discard the workout in progress?', '¿Descartar el entrenamiento en curso?'],
  nosets: ['Marca almenys una sèrie com a feta (✓).', 'Mark at least one set as done (✓).', 'Marca al menos una serie como hecha (✓).'],
  rest: ['Descans', 'Rest', 'Descanso'], restdone: ['Descans acabat', 'Rest over', 'Descanso terminado'], stoprest: ['Atura', 'Stop', 'Parar'],
  lastsessions: ['Últims entrenaments de gimnàs', 'Latest gym workouts', 'Últimos entrenamientos de gimnasio'], nosessions: ['Encara no has fet cap entrenament de gimnàs.', 'No gym workouts yet.', 'Aún no has hecho ningún entrenamiento de gimnasio.'],
  exevol: ['Evolució per exercici', 'Progress by exercise', 'Evolución por ejercicio'], weeklyvol: ['Volum setmanal (últims 7 dies)', 'Weekly volume (last 7 days)', 'Volumen semanal (últimos 7 días)'],
  setsdone: ['sèries', 'sets', 'series'], pr: ['Rècord', 'Record', 'Récord'], prs: ['Rècords nous', 'New records', 'Récords nuevos'], bestset: ['Millor sèrie', 'Best set', 'Mejor serie'],
  volume: ['Volum', 'Volume', 'Volumen'], duration: ['Durada', 'Duration', 'Duración'], summary: ['Entrenament desat', 'Workout saved', 'Entrenamiento guardado'],
  e1rm: ['1RM estimat', 'Estimated 1RM', '1RM estimado'], nodata: ['Encara no hi ha dades.', 'No data yet.', 'Aún no hay datos.'],
  customex: ['Un altre exercici (escriu-ho)', 'Another exercise (type it)', 'Otro ejercicio (escríbelo)'], delroutine: ['Esborra la rutina', 'Delete routine', 'Borrar la rutina'],
  exlib: ['Exercicis', 'Exercises', 'Ejercicios'], sessiondetail: ['Entrenament', 'Workout', 'Entrenamiento'],
  mavg: ['Línia taronja: mitjana de 7 dies', 'Orange line: 7-day average', 'Línea naranja: media de 7 días'],
  progress: ['Progrés cap a l’objectiu', 'Progress to your goal', 'Progreso hacia el objetivo'], pctdone: ['Has fet el %s % del camí (de %s a %s kg)', "You've done %s % of the way (from %s to %s kg)", 'Has hecho el %s % del camino (de %s a %s kg)'],
  mile25: ['🎉 Ja has fet el 25 %', "🎉 You're at 25 %", '🎉 Ya llevas el 25 %'], mile50: ['🎉 Ja has fet el 50 %', "🎉 You're at 50 %", '🎉 Ya llevas el 50 %'], mile75: ['🎉 Ja has fet el 75 %', "🎉 You're at 75 %", '🎉 Ya llevas el 75 %'], mile100: ['🏆 Objectiu assolit!', '🏆 Goal reached!', '🏆 ¡Objetivo conseguido!'],
  bodyfat: ['% de greix estimat', 'Estimated body fat', '% de grasa estimado'], pickbody: ['Tria la silueta d’avui', "Pick today's silhouette", 'Elige la silueta de hoy'],
  weeksum: ['Resum de la setmana', 'Weekly summary', 'Resumen de la semana'], avgkcal: ['kcal de mitjana', 'avg kcal', 'kcal de media'], daysin: ['dies dins del marge', 'days within margin', 'días dentro del margen'],
  avgprot: ['proteïna de mitjana', 'avg protein', 'proteína de media'], wchange: ['canvi de pes', 'weight change', 'cambio de peso'], trainings: ['entrenaments', 'workouts', 'entrenamientos'], logdays: ['dies amb registre', 'days logged', 'días con registro'],
  pphotos: ['Fotos de progrés', 'Progress photos', 'Fotos de progreso'], front: ['Davant', 'Front', 'Frente'], side: ['Costat', 'Side', 'Lado'], backv: ['Esquena', 'Back', 'Espalda'],
  compare: ['Compara', 'Compare', 'Compara'], pickpair: ['Tria’n dues per comparar', 'Pick two to compare', 'Elige dos para comparar'], addpp: ['Afegeix una foto', 'Add a photo', 'Añade una foto'],
  offsec: ['Productes de supermercat', 'Supermarket products', 'Productos de supermercado'], offsearch: ['Cerca “%s” a Open Food Facts', 'Search “%s” on Open Food Facts', 'Busca “%s” en Open Food Facts'],
  offfail: ["No s'ha pogut consultar. Comprova la connexió.", 'Could not connect. Check your connection.', 'No se pudo consultar. Comprueba la conexión.'], searching: ['Cercant…', 'Searching…', 'Buscando…'],
  scan: ['Codi de barres', 'Barcode', 'Código de barras'], barcodehint: ['Escriu el número que hi ha sota les barres.', 'Type the number printed under the bars.', 'Escribe el número que hay bajo las barras.'], barcodeph: ['O escriu el codi de barres', 'Or type the barcode', 'O escribe el código de barras'],
  lookup: ['Cerca', 'Search', 'Buscar'], notfound: ['Producte no trobat.', 'Product not found.', 'Producto no encontrado.'], nocam: ['No es pot obrir la càmera. Escriu el codi a mà.', 'Cannot open the camera. Type the code.', 'No se puede abrir la cámara. Escribe el código.'],
  favmeals: ['Àpats guardats', 'Saved meals', 'Comidas guardadas'], savemealhab: ["Desa l'àpat com a habitual", 'Save this meal as a habit', 'Guardar la comida como habitual'], favname: ['Nom (per exemple: el meu esmorzar)', 'Name (e.g. my breakfast)', 'Nombre (p. ej. mi desayuno)'],
  servingsn: ['Racions', 'Servings', 'Raciones'], perserv: ['kcal per ració', 'kcal per serving', 'kcal por ración'], recnote: ['Les receptes són per a 1 ració. Canvia les racions per veure quantitat i afegir-ho a la compra.', 'Recipes are for 1 serving. Change servings to see quantities and add them to your shopping list.', 'Las recetas son para 1 ración. Cambia las raciones para ver las cantidades y añadirlas a la compra.'],
  addshop: ['Afegeix els ingredients a la compra', 'Add ingredients to shopping list', 'Añade los ingredientes a la compra'],
  supps: ['Suplements', 'Supplements', 'Suplementos'], addsupp: ['Afegeix un suplement', 'Add a supplement', 'Añade un suplemento'], suppother: ['Un altre…', 'Another…', 'Otro…'], suppname: ['Nom del suplement', 'Supplement name', 'Nombre del suplemento'],
  history: ['Historial', 'History', 'Historial'], histph: ['Busca un àpat o aliment…', 'Search a meal or food…', 'Busca una comida o alimento…'], editgramsi: ['Canvia els grams', 'Change grams', 'Cambiar los gramos'],
  exception: ["Dia d'excepció", 'Exception day', 'Día de excepción'], exceptionhint: ['Dinar fora, celebració… Es marca al calendari en lila i no compta com a dia fora de l’objectiu.', 'Eating out, celebration… Marked purple on the calendar and not counted as off-target.', 'Comer fuera, celebración… Se marca en lila en el calendario y no cuenta como día fuera del objetivo.'], exnote: ['Nota (opcional)', 'Note (optional)', 'Nota (opcional)'],
  backupwarn: ['Fa %s dies que no fas còpia de seguretat.', "It's been %s days since your last backup.", 'Hace %s días que no haces copia de seguridad.'], backupnever: ['Encara no has fet cap còpia de seguretat.', "You haven't made a backup yet.", 'Aún no has hecho ninguna copia de seguridad.'],
  backupnow: ['Fes-ne una ara', 'Make one now', 'Haz una ahora'], later2: ['Més tard', 'Later', 'Más tarde'],
  addname: ['Afegeix nom', 'Add name', 'Añadir nombre'],
  equip: ['Equip', 'Equipment', 'Equipo'], musclesl: ['Músculs', 'Muscles', 'Músculos'], howto: ['Com es fa', 'How to do it', 'Cómo se hace'],
  nophoto: ['No tinc foto per a aquest exercici.', 'No photo for this exercise.', 'No tengo foto de este ejercicio.'], photocredit: ['Imatges i descripcions: Free Exercise DB (domini públic).', 'Images and descriptions: Free Exercise DB (public domain).', 'Imágenes y descripciones: Free Exercise DB (dominio público).'],
  neednet: ['Les fotos es carreguen d’internet: necessiten connexió.', 'Photos load from the internet: they need a connection.', 'Las fotos se cargan de internet: necesitan conexión.'],
  rirl: ['RIR', 'RIR', 'RIR'], rirhint: ['Repeticions × pes (kg) · RIR = repeticions que et queden abans del fallo (0 = has arribat al límit)', 'Reps × weight (kg) · RIR = reps left in reserve before failure (0 = to failure)', 'Repeticiones × peso (kg) · RIR = repeticiones que te quedan antes del fallo (0 = al límite)'],
  superset: ['Superserie amb el següent exercici', 'Superset with the next exercise', 'Superserie con el siguiente ejercicio'], supertag: ['Superserie', 'Superset', 'Superserie'],
  showmacros: ['Mostra proteïna, hidrats, greixos i marge', 'Show protein, carbs, fat and margin', 'Mostrar proteína, hidratos, grasas y margen'],
  trainday: ['Entrenament', 'Workout', 'Entrenamiento'], trainnone: ['Cap (descans)', 'None (rest day)', 'Ninguno (descanso)'], trainmk: ['Crea una rutina a la pestanya Exercici per poder-la triar aquí.', 'Create a routine in the Exercise tab to pick it here.', 'Crea una rutina en la pestaña Ejercicio para poder elegirla aquí.'],
  trainstart: ['Inicia', 'Start', 'Iniciar'], traincont: ['Continua', 'Continue', 'Continuar'], traintoday: ['Entrenament d’avui', 'Today’s workout', 'Entrenamiento de hoy'], traindone: ['Entrenament fet', 'Workout done', 'Entrenamiento hecho'], trainhint: ['Inicia i et va demanant pes i repeticions de cada sèrie, amb cronòmetre de descans.', 'Start and it asks the weight and reps of each set, with a rest timer.', 'Inicia y te pide peso y repeticiones de cada serie, con cronómetro de descanso.'],
  openmonth: ['Toca un dia per veure’l i posar-hi el que has fet. Toca el quadrat (fora dels números) per veure tot el mes', 'Tap a day to see it and add what you did. Tap the box (outside the numbers) to see the whole month', 'Toca un día para verlo y añadir lo que has hecho. Toca el recuadro (fuera de los números) para ver todo el mes'], closemonth: ['Redueix', 'Collapse', 'Reducir'],
  tapchart: ['Toca la gràfica per veure el detall', 'Tap the chart for details', 'Toca la gráfica para ver el detalle'], wdetail: ['Detall del pes', 'Weight details', 'Detalle del peso'], nowd: ['Encara no hi ha cap pes', 'No weights yet', 'Aún no hay ningún peso'],
  progtab: ['Progrés', 'Progress', 'Progreso'],
  trainfree: ['Entrenament lliure', 'Free workout', 'Entrenamiento libre'], trainother: ['Altre entrenament', 'Other workout', 'Otro entrenamiento'], trainpick: ['Quin entrenament?', 'Which workout?', '¿Qué entrenamiento?'], trainfree2: ['Encara no tens entrenament per avui. Afegeix una rutina o crea’n una.', 'No workout for today yet. Add a routine or create one.', 'Aún no tienes entrenamiento para hoy. Añade una rutina o crea una.'],
  marknone: ['No has marcat cap sèrie amb ✓. Vols desar-les totes com a fetes?', 'No set is ticked ✓. Save all of them as done?', 'No has marcado ninguna serie con ✓. ¿Guardarlas todas como hechas?'],
  newworkout: ['Nou entrenament', 'New workout', 'Nuevo entrenamiento'], savedworkouts: ['Entrenaments guardats', 'Saved workouts', 'Entrenamientos guardados'], noroutines: ['Encara no tens cap entrenament guardat. Crea’n un a Exercici.', 'No saved workouts yet. Create one in Exercise.', 'Aún no tienes ningún entrenamiento guardado. Crea uno en Ejercicio.'],
  monthbtn: ['Mes', 'Month', 'Mes'],
  lg_ok: ['Dins del marge', 'Within the margin', 'Dentro del margen'], lg_over: ['Més de l’objectiu', 'Over the target', 'Más del objetivo'], lg_under: ['Menys de l’objectiu', 'Under the target', 'Menos del objetivo'], lg_exc: ['Dia d’excepció', 'Exception day', 'Día de excepción'], lg_today: ['Avui o dia que encara no ha acabat', 'Today or a day not finished yet', 'Hoy o día que aún no ha terminado'],
  camdenied: ['La càmera està bloquejada. A l’iPhone: Ajustos › Safari › Càmera › Permet. Després tanca l’app i torna-la a obrir. Mentrestant pots escriure el codi a sota.', 'Camera is blocked. On iPhone: Settings › Safari › Camera › Allow. Then close and reopen the app. Meanwhile you can type the code below.', 'La cámara está bloqueada. En iPhone: Ajustes › Safari › Cámara › Permitir. Luego cierra y reabre la app. Mientras tanto puedes escribir el código abajo.'], camnone: ['Aquest dispositiu no té càmera. Escriu el codi a sota.', 'This device has no camera. Type the code below.', 'Este dispositivo no tiene cámara. Escribe el código abajo.'],
  rtcat: ['Categoria', 'Category', 'Categoría'], rtnone: ['Sense categoria', 'No category', 'Sin categoría'], rtnewcat: ['Crea una categoria (Esquena, Cames…)', 'Create a category (Back, Legs…)', 'Crea una categoría (Espalda, Piernas…)'], rtcatname: ['Nom de la categoria', 'Category name', 'Nombre de la categoría'], rtnewin: ['Nova rutina aquí', 'New routine here', 'Nueva rutina aquí'], rtrename: ['Canvia el nom', 'Rename', 'Cambiar el nombre'], rtdelcat: ['Esborra la categoria (les rutines es queden)', 'Delete category (routines stay)', 'Borrar la categoría (las rutinas se quedan)'], rtempty: ['Cap rutina encara', 'No routines yet', 'Ninguna rutina aún'],
  rtcats: ['Categories', 'Categories', 'Categorías'],
  showmore: ['Mostra’n més', 'Show more', 'Mostrar más'], keepawake: ['La pantalla es queda encesa mentre entrenes perquè el descans soni.', 'The screen stays on while you train so the rest timer can ring.', 'La pantalla se queda encendida mientras entrenas para que el descanso suene.'],
  acctitle: ['Crea el teu compte', 'Create your account', 'Crea tu cuenta'], email: ['Correu electrònic', 'Email', 'Correo electrónico'], password: ['Contrasenya', 'Password', 'Contraseña'], accnote: ['De moment és només per anar provant: es guarda en aquest mòbil i no s’envia enlloc.', 'For now it is just for testing: it is stored on this phone and not sent anywhere.', 'Por ahora es solo para ir probando: se guarda en este móvil y no se envía a ningún sitio.'],
  repset: ['✓ i repeteix', '✓ and repeat', '✓ y repite'], updroutine: ['Vols actualitzar la rutina amb els pesos i repeticions d’avui?', 'Update the routine with today’s weights and reps?', '¿Actualizar la rutina con los pesos y repeticiones de hoy?'], intraining: ['Entrenament en curs', 'Workout in progress', 'Entrenamiento en curso'], delday: ['Esborra tots els àpats del dia', 'Delete all meals of the day', 'Borrar todas las comidas del día'], delaskday: ['Esborrar tots els àpats d’aquest dia?', 'Delete all meals of this day?', '¿Borrar todas las comidas de este día?'],
  restex: ['Descans d’aquest exercici', 'Rest for this exercise', 'Descanso de este ejercicio'], restdef: ['Normal', 'Default', 'Normal'], dupl: ['Duplica la rutina', 'Duplicate routine', 'Duplicar la rutina'], shareR: ['Comparteix', 'Share', 'Compartir'], importR: ['Importa una rutina', 'Import a routine', 'Importar una rutina'], templ: ['Plantilles de rutina', 'Routine templates', 'Plantillas de rutina'], rsearch: ['Busca una rutina…', 'Search a routine…', 'Busca una rutina…'], moveup: ['Puja', 'Move up', 'Subir'], movedn: ['Baixa', 'Move down', 'Bajar'],
  badfile: ['Aquest fitxer no és una rutina de Kcalma.', 'This file is not a Kcalma routine.', 'Este archivo no es una rutina de Kcalma.'],
  habit: ['Àpat habitual de…', 'Usual meal for…', 'Comida habitual de…'], habhint: ['Toca ☆ per fer-lo el teu àpat habitual d’esmorzar, dinar… i et sortirà el primer en afegir.', 'Tap ☆ to make it your usual breakfast, lunch… it will appear first when adding.', 'Toca ☆ para hacerla tu comida habitual de desayuno, comida… saldrá la primera al añadir.'], copyto: ['Copia a…', 'Copy to…', 'Copiar a…'], tomorrow: ['Demà', 'Tomorrow', 'Mañana'], otherday: ['Un altre dia', 'Another day', 'Otro día'],
  todayd: ['Avui', 'Today', 'Hoy'],
  supptime: ['Hora del recordatori (HH:MM, buit per treure-la)', 'Reminder time (HH:MM, empty to remove)', 'Hora del recordatorio (HH:MM, vacío para quitarla)'], weeksumsun: ['Resum de la teva setmana', 'Your week summary', 'Resumen de tu semana'],
  shopemptyh: ['Planifica menjars al calendari o afegeix aliments amb el botó de dalt i apareixeran aquí.', 'Plan meals in the calendar or add foods with the button above and they will show here.', 'Planifica comidas en el calendario o añade alimentos con el botón de arriba y aparecerán aquí.'], exempty: ['Encara no tens cap rutina', 'You have no routines yet', 'Aún no tienes ninguna rutina'], exemptyh: ['Crea’n una de zero o fes servir una plantilla (Push, Pull, Legs…).', 'Create one from scratch or use a template (Push, Pull, Legs…).', 'Crea una desde cero o usa una plantilla (Push, Pull, Legs…).'], rtcatsh: ['Agrupa rutines: Esquena, Cames, Pit…', 'Group routines: Back, Legs, Chest…', 'Agrupa rutinas: Espalda, Piernas, Pecho…'], rtsh: ['Crea’n una, tria una plantilla o obre les teves rutines guardades.', 'Create one, pick a template or open your saved routines.', 'Crea una, elige una plantilla o abre tus rutinas guardadas.'],
  exn: ['Exercici %s de %s', 'Exercise %s of %s', 'Ejercicio %s de %s'], nextex: ['Següent exercici', 'Next exercise', 'Siguiente ejercicio'], prevex: ['Anterior', 'Previous', 'Anterior'], restbetween: ['Descans entre sèries', 'Rest between sets', 'Descanso entre series'],
  addroutine: ['Afegeix una rutina', 'Add a routine', 'Añadir una rutina'], createroutine: ['Crea una rutina', 'Create a routine', 'Crear una rutina'],
  addexercises: ['Afegeix exercicis', 'Add exercises', 'Añadir ejercicios'],
  addtoday: ['Afegeix-la a l’entrenament d’avui', 'Add it to today’s workout', 'Añádela al entrenamiento de hoy'], addedtoday: ['Afegida a avui (comença des de Principal)', 'Added to today (start it from Home)', 'Añadida a hoy (empieza desde Principal)'],
  activities: ['activitats', 'activities', 'actividades'], noburned: ['Avui encara no has fet cap activitat.', 'No activity logged today yet.', 'Hoy aún no has registrado ninguna actividad.'], burnedhow: ['És una estimació: depèn del tipus d’activitat, la durada, la intensitat i el teu pes.', 'This is an estimate: it depends on the activity type, duration, intensity and your weight.', 'Es una estimación: depende del tipo de actividad, la duración, la intensidad y tu peso.'],
  intensity: ['Intensitat', 'Intensity', 'Intensidad'],
  delboth: ['Això també esborrarà l’entrenament (exercicis, pesos i sèries). Continuar?', 'This will also delete the workout (exercises, weights and sets). Continue?', 'Esto también borrará el entrenamiento (ejercicios, pesos y series). ¿Continuar?'],
  doneall: ['Marca tot l’exercici', 'Mark the whole exercise', 'Marcar todo el ejercicio'],
  startrest: ['Inicia', 'Start', 'Iniciar'],
  back2: ['Enrere', 'Back', 'Atrás'],
  exlibrary: ['Biblioteca d’exercicis', 'Exercise library', 'Biblioteca de ejercicios'], exlibraryh: ['Mira com es fa cada exercici, amb fotos i la màquina.', 'See how each exercise is done, with photos and equipment.', 'Mira cómo se hace cada ejercicio, con fotos y la máquina.'],
  nofavh: ['Encara no tens favorits. Cerca un aliment o entra a Categories i toca l’estrella ☆ per afegir-lo aquí.', 'No favourites yet. Search a food or open Categories and tap the star ☆ to add it here.', 'Aún no tienes favoritos. Busca un alimento o entra en Categorías y toca la estrella ☆ para añadirlo aquí.'],
  impdiet: ['Importa una dieta', 'Import a diet', 'Importar una dieta'], impdieth: ['Carrega el fitxer de la dieta (.json) o enganxa’n el text. Els àpats es planifiquen al calendari i la llista de la compra s’omple sola.', 'Load the diet file (.json) or paste its text. Meals are planned in the calendar and the shopping list fills itself.', 'Carga el archivo de la dieta (.json) o pega su texto. Las comidas se planifican en el calendario y la lista de la compra se rellena sola.'], pickfile: ['Tria el fitxer', 'Choose file', 'Elegir archivo'], pastediet: ['…o enganxa aquí el text de la dieta', '…or paste the diet text here', '…o pega aquí el texto de la dieta'], dietstart: ['Comença el dia', 'Start on', 'Empieza el día'], dietweeks: ['Setmanes (es repeteix)', 'Weeks (repeats)', 'Semanas (se repite)'], dietrepl: ['Substitueix el que ja tinc planificat aquests dies', 'Replace what I already planned on those days', 'Sustituir lo que ya tengo planificado esos días'], dietbad: ['No he pogut llegir aquesta dieta. Revisa el fitxer.', 'I could not read this diet. Check the file.', 'No he podido leer esta dieta. Revisa el archivo.'], dietdone: ['àpats planificats en %s dies', 'meals planned over %s days', 'comidas planificadas en %s días'], dietmiss: ['Aliments que no he trobat (s’han saltat)', 'Foods not found (skipped)', 'Alimentos no encontrados (omitidos)'],
  savedroutines: ['Rutines guardades', 'Saved routines', 'Rutinas guardadas'], rtsh2: ['Pica una rutina per editar-la, mantén-la premuda per canviar-ne l’ordre i llisca cap a l’esquerra per eliminar-la.', 'Tap a routine to edit it, press and hold to reorder and swipe left to delete.', 'Toca una rutina para editarla, mantenla pulsada para reordenar y desliza a la izquierda para eliminarla.'],
  favrecipes: ['Receptes preferides', 'Favourite recipes', 'Recetas favoritas'], nofavrec: ['Encara no tens receptes preferides. Toca l’estrella ☆ d’una recepta per afegir-la aquí.', 'No favourite recipes yet. Tap the star ☆ of a recipe to add it here.', 'Aún no tienes recetas favoritas. Toca la estrella ☆ de una receta para añadirla aquí.'], favrecipe0: ['Preferida', 'Favourite', 'Favorita'], favrecipe1: ['Preferida', 'Favourite', 'Favorita'], searchr: ['Busca una recepta…', 'Search a recipe…', 'Busca una receta…'],
  rmtoday: ['Treu l’entrenament d’avui', 'Remove today’s workout', 'Quitar el entrenamiento de hoy'], rmtodayask: ['Treure aquest entrenament d’avui? La rutina no s’esborra, només deixa de ser l’entrenament d’avui.', 'Remove this workout from today? The routine is not deleted, it just stops being today’s workout.', '¿Quitar este entrenamiento de hoy? La rutina no se borra, solo deja de ser el entrenamiento de hoy.'],
  favshort: ['Preferides', 'Favourites', 'Favoritas'], mineshort: ['Meves', 'Mine', 'Mías'], builtshort: ['Predefinides', 'Built-in', 'Predefinidas'],
  restsecs: ['Temps (s)', 'Time (s)', 'Tiempo (s)'],
  addtrain: ['Afegeix un entrenament', 'Add a workout', 'Añadir un entrenamiento'], otheract: ['Cardio, esports d’equip, HYROX i altres', 'Cardio, team sports, HYROX and more', 'Cardio, deportes de equipo, HYROX y más'], trainfree2b: ['Exercici lliure (crea la rutina ara)', 'Free workout (build the routine now)', 'Ejercicio libre (crea la rutina ahora)'], planact: ['Planifica una activitat', 'Plan an activity', 'Planifica una actividad'], actdone: ['Fet', 'Done', 'Hecho'], actmark: ['Marca com a fet', 'Mark as done', 'Marcar como hecho'],
  templh: ['Toca un exercici per veure’n el detall (fotos, màquina i com es fa). Afegeix la plantilla a les teves rutines. Toca ☆ per fer-la preferida: les preferides surten primer.', 'Pick a template and add it to your routines. Tap ☆ to make it a favourite: favourites come first.', 'Elige una plantilla y añádela a tus rutinas. Toca ☆ para hacerla favorita: las favoritas salen primero.'], addmine: ['Afegeix', 'Add', 'Añadir'], inmine: ['A les meves', 'In mine', 'En las mías'],
  tapview: ['toca per veure-la', 'tap to view', 'toca para verla'], suppdose: ['Dosi', 'Dose', 'Dosis'], suppdoseph: ['Ex.: 5 g, 1 càpsula, 1000 UI', 'E.g. 5 g, 1 capsule, 1000 IU', 'Ej.: 5 g, 1 cápsula, 1000 UI'], meal: ['Àpat', 'Meal', 'Comida'],
  nextup: ['Següent', 'Up next', 'Siguiente'],
  rtaddexist: ['Afegeix una rutina guardada', 'Add a saved routine', 'Añadir una rutina guardada'],
  routinenote: ['Comentari de la rutina', 'Routine note', 'Comentario de la rutina'], exnote2: ['Comentari (només en aquesta rutina)', 'Note (only in this routine)', 'Comentario (solo en esta rutina)'],
  orderex: ['Ordre dels exercicis', 'Exercise order', 'Orden de los ejercicios'], nowex: ['ara', 'now', 'ahora'], orderhint: ['Toca per anar-hi. Mantén premut un exercici per canviar-ne l’ordre.', 'Tap to jump to it. Press and hold an exercise to reorder.', 'Toca para ir. Mantén pulsado un ejercicio para cambiar el orden.'],
  secmus: ['Músculs secundaris', 'Secondary muscles', 'Músculos secundarios'], similarex: ['Molt semblants', 'Very similar', 'Muy parecidos'], similarh: ['Treballen el mateix múscul de manera molt parescuda: normalment no cal fer-los tots a la mateixa rutina.', 'They hit the same muscle in a very similar way: you usually do not need all of them in the same routine.', 'Trabajan el mismo músculo de forma muy parecida: normalmente no hace falta hacerlos todos en la misma rutina.'], altex: ['Alternatives si no tens la màquina', 'Alternatives if you do not have the machine', 'Alternativas si no tienes la máquina'], alth: ['Mateix múscul principal amb un altre material.', 'Same main muscle with different equipment.', 'Mismo músculo principal con otro material.'], varbar: ['Barra', 'Barbell', 'Barra'], similarwarn: ['Ja tens «%s» a la rutina: és molt semblant.', 'You already have “%s” in the routine: it is very similar.', 'Ya tienes «%s» en la rutina: es muy parecido.'],
  whatmeal: ['Què puc menjar?', 'What can I eat?', '¿Qué puedo comer?'], remainingtoday: ['Et queden avui', 'Left for today', 'Te quedan hoy'], margintxt: ['Marge del dia: entre %s i %s kcal', 'Day margin: between %s and %s kcal', 'Margen del día: entre %s y %s kcal'], whichmeals: ['Quins àpats faràs avui?', 'Which meals will you eat today?', '¿Qué comidas harás hoy?'], alreadyate: ['ja fet', 'already eaten', 'ya hecha'], othersug: ['Altres propostes', 'Other ideas', 'Otras propuestas'], nopending: ['No queden àpats per repartir avui.', 'No meals left to plan today.', 'No quedan comidas por repartir hoy.'], sugnote: ['Les kcal es reparteixen entre els àpats que et queden (esmorzar 25 %, dinar 35 %, berenar 10 %, sopar 30 %). Desmarca un àpat si no el fas i es recalcula.', 'Kcal are split across the meals you have left (breakfast 25%, lunch 35%, snack 10%, dinner 30%). Untick a meal if you skip it and it recalculates.', 'Las kcal se reparten entre las comidas que te quedan (desayuno 25 %, comida 35 %, merienda 10 %, cena 30 %). Desmarca una comida si no la haces y se recalcula.'],
  weekplan: ['Crea el meu pla setmanal', 'Build my weekly plan', 'Crea mi plan semanal'], weekplanh: ['Digues quants dies vas al gimnàs i en què et vols centrar; et creo les rutines i les planifico al calendari.', 'Tell me how many days you train and your focus; I create the routines and schedule them in the calendar.', 'Dime cuántos días vas al gimnasio y en qué te quieres centrar; creo las rutinas y las planifico en el calendario.'], gymdays: ['Dies de gimnàs a la setmana', 'Gym days per week', 'Días de gimnasio por semana'], focus: ['Enfocament', 'Focus', 'Enfoque'], foeq: ['Equilibrat', 'Balanced', 'Equilibrado'], foup: ['Tren superior', 'Upper body', 'Tren superior'], folg: ['Cames i glutis', 'Legs and glutes', 'Piernas y glúteos'], fobw: ['Pes corporal (a casa)', 'Bodyweight (at home)', 'Peso corporal (en casa)'], plweeks: ['Setmanes a planificar', 'Weeks to plan', 'Semanas a planificar'], yourweek: ['La teva setmana', 'Your week', 'Tu semana'], plmake: ['Crea el pla i planifica’l', 'Create the plan and schedule it', 'Crea el plan y planifícalo'], weekplancat: ['Pla setmanal', 'Weekly plan', 'Plan semanal'], plmade: ['%s entrenaments planificats', '%s workouts scheduled', '%s entrenamientos planificados'],
  addfavs: ['Afegeix preferides', 'Add favourites', 'Añadir favoritas'], favpickh: ['Toca l’estrella ☆ de les receptes que vulguis tenir a Preferides.', 'Tap the star ☆ of the recipes you want in Favourites.', 'Toca la estrella ☆ de las recetas que quieras en Favoritas.'], searchrec: ['Busca una recepta o un aliment…', 'Search a recipe or a food…', 'Busca una receta o un alimento…'], mycats: ['Les meves categories', 'My categories', 'Mis categorías'],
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
  weightGoal: 0, favs: [], recents: [], custom: [], recipes: [], water: {}, showWater: true, onboarded: false, profile: null, pantry: [], extras: [], usePantry: true, autoConsume: false, workouts: [], addBurned: false, planned: [], hiddenShop: [], shopOther: [], week: null, overrides: {}, weightGoalDate: '', rcats: [], rcatMap: {}, rphotos: {}, routines: [], sessions: [], draft: null, restSec: 90, bodyfat: [], pphotos: [], favMeals: [], supps: [], suppLog: {}, exceptions: {}, lastBackup: 0, backupSnooze: 0 });
let S;
try { S = Object.assign(DEFAULT(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = DEFAULT(); }
if (S.onboarded === undefined || S.onboarded === false) { if (S.meals.length || S.weights.length || S.name) S.onboarded = true; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('No s’ha pogut desar (memòria plena?)'); } }

const HIDE_TXT = new Set(['shopemptyh', 'nofavh', 'nofavrec', 'cookempty', 'trainmk', 'trainfree2', 'noroutines', 'exemptyh', 'rtsh', 'shopcover', 'noweights', 'nosessions', 'exnone', 'pantryempty', 'shopempty', 'nofav', 'addedtoday', 'rtdelcat', 'dietmiss'].concat(['duphint', 'dupweekh', 'shopdaysh', 'quickhint', 'goalshint', 'install', 'wsub', 'actd', 'resulthint', 'wp_bodynote', 'wp_id', 'wp_note', 'wp_closs', 'wp_cgain', 'wp_ckeep', 'usepantryd', 'autoconsumed', 'exaddburnedd', 'plannothint', 'weekhint', 'fromplan', 'recnote', 'exceptionhint', 'rirhint', 'trainhint', 'openmonth', 'accnote', 'habhint', 'exlibraryh', 'impdieth', 'templh', 'orderhint', 'similarh', 'alth', 'sugnote', 'weekplanh', 'favpickh', 'rtsh2', 'keepawake', 'burnedhow', 'barcodehint']));
const t = (k, ...a) => {
  if (HIDE_TXT.has(k)) return '';
  const v = I[k]; let s = v ? v[LI[S.lang]] : k; let i = 0;
  return s.replace(/%s/g, () => (a[i++] ?? ''));
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; };
const r0 = n => Math.round(n);
const fmt1 = n => (Math.round(n * 10) / 10).toString().replace('.', S.lang === 'en' ? '.' : ',');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const fmtMin = m => { m = Math.round(m); return m >= 60 ? `${Math.floor(m / 60)} h ${pad(m % 60)} min` : `${m} min`; };
const fmtLong = ms => { const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? `${h} h ${pad(m)} min ${pad(x)} s` : `${m} min ${pad(x)} s`; };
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
function buildFood(f, g, type, day) { const it = mkItem(f, g); return fromItems([it], { day, type, title: it.n, grams: g, recipe: false }); }
function buildRecipe(r, type, day) {
  const items = r.items.map(i => { const f = foodById(i.f); return f ? mkItem(f, i.g) : null; }).filter(Boolean);
  const e = fromItems(items, { day, type, title: r.name, recipe: true, rid: r.id }); if (S.rphotos[r.id]) e.photo = S.rphotos[r.id]; return e;
}
const MEAL_ALIAS = { esmorzar: 'Esmorzar', breakfast: 'Esmorzar', desayuno: 'Esmorzar', dinar: 'Dinar', lunch: 'Dinar', comida: 'Dinar', almuerzo: 'Dinar', berenar: 'Berenar', snack: 'Berenar', merienda: 'Berenar', sopar: 'Sopar', dinner: 'Sopar', cena: 'Sopar', altres: 'Altres', other: 'Altres', otros: 'Altres' };
function findFood(x) {
  const all = allFoods();
  if (x.id) { const f = all.find(f => f.id === x.id); if (f) return f; }
  const n = norm(x.food || x.name || x.n || ''); if (!n) return null;
  let f = all.find(f => [f.name, f.nameCA, f.nameEN].some(v => norm(v) === n)); if (f) return f;
  const ws = n.split(/[\s,]+/).filter(w => w.length > 1);
  return all.find(f => ws.every(w => hay(f).includes(w))) || null;
}
// Converteix un fitxer de dieta en menjars planificats
function importDiet(j, start, weeks, replace) {
  if (!j || !Array.isArray(j.days)) throw new Error('format');
  const out = [], missing = new Set(); let n = 0;
  const maxOff = Math.max(...j.days.map((d, i) => +d.day || i + 1));
  const span = maxOff <= 7 ? 7 : maxOff;
  for (let w = 0; w < Math.max(1, weeks); w++) j.days.forEach((d, i) => {
    const off = (+d.day || i + 1) - 1 + w * span, day = d.date && w === 0 && /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : addDays(start, off);
    (d.meals || []).forEach(m => {
      const type = MEAL_ALIAS[norm(m.type)] || (MEALS.includes(m.type) ? m.type : 'Altres');
      const items = (m.items || []).map(it => { const f = findFood(it); if (!f) { missing.add(it.food || it.name || it.id || '?'); return null; } return mkItem(f, +it.g || 100); }).filter(Boolean);
      if (items.length) { out.push(fromItems(items, { day, type, title: m.title || items.map(i => i.n).slice(0, 2).join(' + '), recipe: false })); n++; }
    });
  });
  if (replace) { const days = new Set(out.map(e => e.day)); S.planned = S.planned.filter(p => !days.has(p.day)); }
  out.forEach(planEntry);
  return { meals: n, days: new Set(out.map(e => e.day)).size, missing: [...missing] };
}

// ---------- Què puc menjar: kcal per àpat i receptes que hi encaixen ----------
const MEAL_W = { Esmorzar: .25, Dinar: .35, Berenar: .10, Sopar: .30 };
const COMBOS = {
  Esmorzar: [
    ['Civada amb iogurt grec i plàtan', [['Flocs de civada', 60], ['Iogurt grec natural', 150], ['Plàtan', 100], ['Ametlles', 10]]],
    ['Truita amb torrada i alvocat', [['Ou sencer', 110], ["Clara d'ou", 100], ['Pa integral', 80], ['Alvocat', 40]]],
    ['Skyr amb muesli i maduixes', [['Skyr natural', 200], ['Muesli', 40], ['Maduixes', 100], ['Nous', 10]]],
    ['Pa integral amb tonyina i iogurt', [['Pa integral', 80], ['Tonyina al natural (llauna, escorreguda)', 80], ['Tomàquet', 80], ['Iogurt natural desnatat', 200]]],
    ['Batut de llet, plàtan i civada', [['Llet semidesnatada', 250], ['Plàtan', 100], ['Flocs de civada', 40], ['Crema de cacauet', 15]]]
  ],
  Dinar: [
    ['Pollastre amb arròs i bròquil', [['Pit de pollastre (cru)', 200], ['Arròs blanc (cru)', 70], ['Bròquil', 200], ["Oli d'oliva", 8]]],
    ['Salmó amb patata i espinacs', [['Salmó (cru)', 150], ['Patata bullida', 250], ['Espinacs', 150], ["Oli d'oliva", 5]]],
    ['Pasta amb vedella i tomàquet', [['Pasta (crua)', 80], ['Carn picada magra de vedella (crua)', 160], ['Tomàquet triturat', 150], ['Carbassó', 150]]],
    ['Llenties amb pollastre i pastanaga', [['Llenties (cuites)', 300], ['Cuixa de pollastre sense pell (crua)', 180], ['Pastanaga', 100], ['Arròs blanc (cru)', 30]]],
    ['Tofu amb arròs integral i carbassó', [['Tofu', 200], ['Arròs integral (cru)', 70], ['Carbassó', 150], ["Oli d'oliva", 8]]],
    ['Gall dindi amb quinoa i pebrot', [['Pit de gall dindi (cru)', 200], ['Quinoa (cuita)', 200], ['Pebrot vermell', 150], ['Alvocat', 40]]]
  ],
  Berenar: [
    ['Skyr amb poma i nous', [['Skyr natural', 200], ['Poma', 120], ['Nous', 10]]],
    ['Requesó amb raïm i ametlles', [['Requesó / cottage', 200], ['Raïm', 100], ['Ametlles', 15]]],
    ['Iogurt grec amb civada i maduixes', [['Iogurt grec natural', 150], ['Flocs de civada', 30], ['Maduixes', 100]]],
    ['Pa de sègol amb formatge fresc', [['Pa de sègol', 60], ['Formatge fresc batut 0 %', 150], ['Tomàquet', 80]]]
  ],
  Sopar: [
    ['Lluç amb moniato i mongetes verdes', [['Lluç (cru)', 220], ['Moniato bullit', 250], ['Mongetes verdes', 200], ["Oli d'oliva", 8]]],
    ['Truita de patata i amanida', [['Ou sencer', 165], ['Patata bullida', 200], ['Tomàquet', 150], ["Oli d'oliva", 8]]],
    ['Pollastre amb quinoa i verdures', [['Pit de pollastre (cru)', 180], ['Quinoa (cuita)', 200], ['Carbassó', 150], ["Oli d'oliva", 8]]],
    ['Salmó amb arròs i bròquil', [['Salmó (cru)', 140], ['Arròs blanc (cru)', 60], ['Bròquil', 200]]],
    ['Tonyina amb patata i enciam', [['Tonyina al natural (llauna, escorreguda)', 120], ['Patata bullida', 250], ['Tomàquet', 120], ["Oli d'oliva", 8]]]
  ]
};
function comboFor(tpl, budget) {
  const base = tpl[1].map(([n, g]) => { const f = findFood({ food: n }); return f ? { f, g } : null; }).filter(Boolean);
  const bk = base.reduce((a, x) => a + x.f.kcal * x.g / 100, 0) || 1, k = Math.min(Math.max(budget / bk, .45), 2.4);
  const items = base.map(x => ({ f: x.f, g: Math.max(5, Math.round(x.g * k / 5) * 5) }));
  const sum = items.reduce((a, x) => ({ k: a.k + x.f.kcal * x.g / 100, p: a.p + x.f.protein * x.g / 100, c: a.c + x.f.carbs * x.g / 100, f: a.f + x.f.fat * x.g / 100 }), { k: 0, p: 0, c: 0, f: 0 });
  return { name: tpl[0], items, kcal: sum.k, p: sum.p, c: sum.c, fat: sum.f };
}
// proposta ordenada per com d'equilibrada és respecte a la teva proporció de proteïna objectiu
const MEALTAG = { Esmorzar: 'esmorzar', Dinar: 'dinar', Berenar: 'berenar', Sopar: 'sopar' };
function mealPool(m) {
  const fromRec = S.recipes.concat(RECIPES).filter(r => (r.c || []).includes(MEALTAG[m]) && r.items && r.items.length).map(r => ({ name: r.name, base: r.items.map(i => ({ f: foodById(i.f), g: i.g })).filter(x => x.f) }));
  const fromCombos = COMBOS[m].map(tpl => ({ name: tpl[0], base: tpl[1].map(([n, g]) => { const f = findFood({ food: n }); return f ? { f, g } : null; }).filter(Boolean) }));
  const seen = new Set(); return fromRec.concat(fromCombos).filter(p => p.base.length && !seen.has(p.name.toLowerCase()) && seen.add(p.name.toLowerCase()));
}
function buildCombo(p, k) {
  const items = p.base.map(x => ({ f: x.f, g: Math.max(5, Math.round(x.g * k / 5) * 5) }));
  const sum = items.reduce((a, x) => ({ k: a.k + x.f.kcal * x.g / 100, p: a.p + x.f.protein * x.g / 100, c: a.c + x.f.carbs * x.g / 100, f: a.f + x.f.fat * x.g / 100 }), { k: 0, p: 0, c: 0, f: 0 });
  return { name: p.name, items, kcal: sum.k, p: sum.p, c: sum.c, fat: sum.f };
}
let SUGOFF = 0;
// retorna {have: receptes que es poden fer amb el rebost, miss: les que et falten aliments}
function suggestions(m, budget, goals) {
  const share = goals.protein * 4 / Math.max(goals.kcal, 1), usePan = S.pantry.length > 0;
  const have = [], miss = [];
  mealPool(m).forEach(p => {
    const bk = p.base.reduce((a, x) => a + x.f.kcal * x.g / 100, 0) || 1, kb = Math.min(Math.max(budget / bk, .45), 2.4);
    const key = p.base.filter(x => x.g > 15);
    let k = kb, full = false;
    if (usePan && key.length) { const kmax = Math.min(...key.map(x => pantryG(x.f.id) / x.g)); if (kmax >= .5) { full = true; k = Math.min(kb, kmax); } }
    const c = buildCombo(p, k);
    c.have = c.items.map(x => pantryG(x.f.id) >= x.g * .9);
    c.cov = key.length ? key.filter(x => pantryG(x.f.id) >= x.g * .5).length / key.length : 0;
    c.score = Math.abs(c.p * 4 / Math.max(c.kcal, 1) - share) + Math.abs(c.kcal - budget) / Math.max(budget, 1) * .6;
    (full ? have : miss).push(c);
  });
  const pick = (arr, sorter) => { arr.sort(sorter); const out = []; for (let i = 0; i < Math.min(3, arr.length); i++) out.push(arr[(i + SUGOFF * 3) % arr.length]); return out.filter((x, i, a) => a.indexOf(x) === i); };
  return { have: pick(have, (a, b) => a.score - b.score), miss: pick(miss, (a, b) => (usePan ? Math.round(b.cov * 4) - Math.round(a.cov * 4) : 0) || (a.score - b.score)) };
}
function mealPlanSheet() {
  const sh = openSheet(t('whatmeal'), '', { tall: true, onClose: render });
  const draw = () => {
    const d = today(), target = targetFor(d), eaten = sums(d).k, on = S.mealOn = S.mealOn || { Esmorzar: true, Dinar: true, Berenar: true, Sopar: true };
    const pending = ['Esmorzar', 'Dinar', 'Berenar', 'Sopar'].filter(m => on[m] && eatenType(d, m) <= 0);
    const remaining = Math.max(target - eaten, 0), W = pending.reduce((a, m) => a + MEAL_W[m], 0) || 1;
    const goals = goalFor(d), mg = S.margin || 100;
    sh.body.innerHTML = `<div class="card center"><div class="muted small">${t('remainingtoday')}</div><div class="big" style="font-size:38px;font-weight:800">${r0(remaining)} <span style="font-size:18px">kcal</span></div><div class="muted small">${t('margintxt', r0(target - mg), r0(target + mg))}</div></div>
      <div class="lbl">${t('whichmeals')}</div><div class="card">${['Esmorzar', 'Dinar', 'Berenar', 'Sopar'].map(m => `<label class="row" style="border:0"><span class="grow">${t(m)}${eatenType(d, m) > 0 ? ` <span class="muted small">· ${t('alreadyate')} (${r0(eatenType(d, m))} kcal)</span>` : ''}</span><input type="checkbox" data-mo="${m}" ${on[m] ? 'checked' : ''} style="width:26px;height:26px"></label>`).join('')}</div>
      ${pending.length ? pending.map(m => { const b = remaining * MEAL_W[m] / W; const sg = suggestions(m, b, goals), usePan = S.pantry.length > 0;
        const card = (p, sec, i) => { const miss = p.items.filter((x, j) => usePan && !p.have[j]); return `<div class="card"><div class="bold">${esc(p.name)}</div><div class="muted small">${p.items.map((x, j) => `${usePan ? (p.have[j] ? '✓ ' : '✗ ') : ''}${esc(fname(x.f))} ${x.g} g`).join(' · ')}</div>${miss.length ? `<div class="small amber">${t('missingf', miss.map(x => fname(x.f)).join(', '))}</div>` : ''}<div class="stats" style="margin:8px 0"><div>${r0(p.kcal)}<span>kcal</span></div><div>${r0(p.p)} g<span>${t('protein')}</span></div><div>${r0(p.c)} g<span>${t('carbs')}</span></div><div>${r0(p.fat)} g<span>${t('fat')}</span></div></div><div style="display:flex;gap:8px"><button class="btn primary small" data-sadd="${m}.${sec}.${i}" style="flex:1">＋ ${t('addmine')}</button></div></div>`; };
        return `<h2>${t(m)} · ~${r0(b)} kcal <span class="muted small" style="text-transform:none">(${r0(b - mg / 3)}–${r0(b + mg / 3)})</span></h2>${usePan ? `<div class="lbl">🧊 ${t('withpantry')}</div>${sg.have.length ? sg.have.map((p, i) => card(p, 'h', i)).join('') : `<p class="muted small">${t('nopantryrec')}</p>`}<div class="lbl">🛒 ${t('buysome')}</div>` : ''}${sg.miss.map((p, i) => card(p, 'x', i)).join('')}`; }).join('') + `<button class="btn" id="sugmore" style="width:100%;margin-top:6px">↻ ${t('othersug')}</button>` : `<p class="muted center">${t('nopending')}</p>`}
      <p class="muted small center">${t('sugnote')}</p>`;
    sh.body.querySelectorAll('[data-mo]').forEach(c => c.onchange = () => { on[c.dataset.mo] = c.checked; save(); draw(); });
    const mo = sh.body.querySelector('#sugmore'); if (mo) mo.onclick = () => { SUGOFF++; draw(); };
    sh.body.querySelectorAll('[data-sadd]').forEach(b => b.onclick = () => { const [m, sec, i] = b.dataset.sadd.split('.'), bud = remaining * MEAL_W[m] / W, sg = suggestions(m, bud, goals), p = (sec === 'h' ? sg.have : sg.miss)[+i]; const e = fromItems(p.items.map(x => mkItem(x.f, x.g)), { day: d, type: m, title: p.name, recipe: false }); addMealEntry(e); consumePantry(e.items); save(); toast('✓ ' + t('saved')); draw(); render(); });
  };
  sh.refresh = draw; draw();
}

// ---------- Pla setmanal d'entrenament segons els dies i l'enfocament ----------
const PLAN_SPLITS = {
  eq: { 2: ['Full body', 'Full body B'], 3: ['Push (pit, espatlles, tríceps)', 'Pull (esquena, bíceps)', 'Legs (cames)'], 4: ['Pit i tríceps', 'Esquena i bíceps', 'Cames: quàdriceps', 'Espatlles'], 5: ['Pit i tríceps', 'Esquena i bíceps', 'Cames: quàdriceps', 'Espatlles', 'Cames: femoral i glutis'], 6: ['Push (pit, espatlles, tríceps)', 'Pull (esquena, bíceps)', 'Legs (cames)', 'Pit (volum)', 'Esquena (volum)', 'Cames: femoral i glutis'] },
  up: { 2: ['Tors (superior)', 'Tors inferior (cames)'], 3: ['Pit i tríceps', 'Esquena i bíceps', 'Espatlles'], 4: ['Pit i tríceps', 'Esquena i bíceps', 'Espatlles', 'Cames: quàdriceps'], 5: ['Pit i tríceps', 'Esquena i bíceps', 'Espatlles', 'Braços (bíceps i tríceps)', 'Cames: quàdriceps'], 6: ['Pit i tríceps', 'Esquena i bíceps', 'Espatlles', 'Braços (bíceps i tríceps)', 'Pit (volum)', 'Cames: quàdriceps'] },
  lg: { 2: ['Cames i glutis', 'Full body'], 3: ['Cames: quàdriceps', 'Cames: femoral i glutis', 'Glutis'], 4: ['Cames: quàdriceps', 'Cames: femoral i glutis', 'Tors (superior)', 'Glutis'], 5: ['Cames: quàdriceps', 'Cames: femoral i glutis', 'Tors (superior)', 'Glutis', 'Abdominals i core'], 6: ['Cames: quàdriceps', 'Cames: femoral i glutis', 'Esquena i bíceps', 'Glutis', 'Pit i tríceps', 'Abdominals i core'] },
  bw: { 2: ['Pes corporal (a casa)', 'Abdominals i core'], 3: ['Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic'], 4: ['Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic', 'Pes corporal (a casa)'], 5: ['Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic', 'Pes corporal (a casa)', 'Abdominals i core'], 6: ['Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic', 'Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic'] }
};
const PLAN_DAYS = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 3, 4], 6: [0, 1, 2, 3, 4, 5] };
function weekPlanSheet() {
  let days = 3, focus = 'eq', weeks = 4;
  const sh = openSheet(t('weekplan'), '', { tall: true });
  const FO = [['eq', t('foeq')], ['up', t('foup')], ['lg', t('folg')], ['bw', t('fobw')]];
  const draw = () => {
    const names = PLAN_SPLITS[focus][days];
    sh.body.innerHTML = `<p class="muted small">${t('weekplanh')}</p>
      <div class="card"><div class="row" style="border:0"><div class="grow">${t('gymdays')}</div><div class="step"><button data-d="-1">−</button><b>${days}</b><button data-d="1">＋</button></div></div></div>
      <div class="lbl">${t('focus')}</div><div class="card">${FO.map(([k, l]) => `<button class="row" style="width:100%" data-f="${k}"><span class="grow" style="text-align:left">${l}</span>${focus === k ? '<b class="brand">✓</b>' : ''}</button>`).join('')}</div>
      <div class="card"><div class="row" style="border:0"><div class="grow">${t('plweeks')}</div><div class="step"><button data-w="-1">−</button><b>${weeks}</b><button data-w="1">＋</button></div></div></div>
      <div class="lbl">${t('yourweek')}</div><div class="card">${names.map((n, i) => `<div class="row"><div class="thumb">${['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'][PLAN_DAYS[days][i]]}</div><div class="grow">${esc(n)}</div></div>`).join('')}</div>
      <button class="btn primary" id="plgo">${t('plmake')}</button>`;
    sh.body.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { days = Math.min(6, Math.max(2, days + +b.dataset.d)); draw(); });
    sh.body.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { weeks = Math.min(12, Math.max(1, weeks + +b.dataset.w)); draw(); });
    sh.body.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { focus = b.dataset.f; draw(); });
    sh.body.querySelector('#plgo').onclick = () => {
      S.rtCats = S.rtCats || []; let cat = S.rtCats.find(c => c.name === t('weekplancat')); if (!cat) { cat = { id: 'rc' + uid(), name: t('weekplancat') }; S.rtCats.push(cat); }
      const routines = names.map(n => { const tp = RT_TEMPL.find(x => x.n === n); let r = S.routines.find(x => x.tpl === n); if (!r && tp) { r = makeTemplRoutine(tp); r.cat = cat.id; } return r; });
      const mon = (parseDay(today()).getDay() + 6) % 7, start = addDays(today(), -mon); let added = 0;
      for (let w = 0; w < weeks; w++) PLAN_DAYS[days].forEach((wd, i) => { const day = addDays(start, w * 7 + wd); if (day >= today() && routines[i]) { planAddRoutine(day, routines[i].id); added++; } });
      save(); sh.close(); render(); toast('✓ ' + t('plmade', added));
    };
  };
  draw();
}
function importDietSheet() {
  const sh = openSheet(t('impdiet'), `<p class="muted small">${t('impdieth')}</p>
    <button class="btn" id="df" style="width:100%;margin-bottom:10px">📄 ${t('pickfile')}</button>
    <textarea id="dt" rows="6" placeholder="${esc(t('pastediet'))}" style="width:100%;font-size:14px;font-family:ui-monospace,monospace" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>
    <div class="card" style="margin-top:12px"><div class="row"><div class="grow">${t('dietstart')}</div><input type="date" id="ds" value="${today()}" style="width:auto"></div>
      <div class="row"><div class="grow">${t('dietweeks')}</div><input type="text" inputmode="numeric" id="dw" value="1" class="numbox" style="width:60px!important;text-align:center"></div>
      <label class="row" style="border:0"><span class="grow">${t('dietrepl')}</span><input type="checkbox" id="dr" checked style="width:26px;height:26px"></label></div>
    <button class="btn primary" id="dgo">${t('impdiet')}</button><div id="dres" style="margin-top:12px"></div>`, { tall: true });
  const q = x => sh.body.querySelector(x);
  q('#df').onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json,text/plain'; i.onchange = async () => { q('#dt').value = await i.files[0].text(); }; i.click(); };
  q('#dgo').onclick = () => {
    let j; try { j = JSON.parse(q('#dt').value.trim()); } catch (e) { q('#dres').innerHTML = `<p class="red center">${t('dietbad')}</p>`; return; }
    try {
      const wk = Math.min(Math.max(Math.round(num(q('#dw').value)) || 1, 1), 12), start = q('#ds').value || today();
      const r = importDiet(j, start, wk, q('#dr').checked); save(); render();
      q('#dres').innerHTML = `<div class="card center"><div class="big" style="font-size:34px;font-weight:800">${r.meals}</div><div class="muted">${t('dietdone', r.days)}</div></div>${r.missing.length ? `<p class="amber small">${t('dietmiss')}: ${esc(r.missing.join(', '))}</p>` : ''}`;
    } catch (e) { q('#dres').innerHTML = `<p class="red center">${t('dietbad')}</p>`; }
  };
}
function planEntry(e) { S.planned.push(Object.assign({ id: uid(), ts: Date.now() }, e)); }
function markEaten(p) {
  const e = JSON.parse(JSON.stringify(p)); e.id = uid(); e.ts = p.day === today() ? Date.now() : parseDay(p.day).getTime() + 12 * 3600e3;
  S.meals.push(e); consumePantry(e.items); S.planned = S.planned.filter(x => x.id !== p.id);
}
function addFoodMeal(f, g, type, day) {
  const base = buildFood(f, g, type, day);
  if (day !== today()) base.ts = parseDay(day).getTime() + 12 * 3600e3;
  addMealEntry(base); consumePantry(base.items);
  S.recents = [f.id].concat(S.recents.filter(x => x !== f.id)).slice(0, 12);
}
function addRecipeMeal(r, type, day) {
  const e = buildRecipe(r, type, day);
  if (day !== today()) e.ts = parseDay(day).getTime() + 12 * 3600e3;
  addMealEntry(e); consumePantry(e.items);
}
const pantryG = id => (S.pantry.find(p => p.f === id) || { g: 0 }).g;
function setPantry(id, g) { S.pantry = S.pantry.filter(p => p.f !== id); if (g > 0.5) S.pantry.push({ f: id, g }); S.pantry.sort((a, b) => fname(foodById(a.f) || { name: a.f }).localeCompare(fname(foodById(b.f) || { name: b.f }))); }
const SHORTD = ['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'];
const longDay = d => parseDay(d).toLocaleDateString(locale(), { weekday: 'long' });
function nextShopDay(from) { const ds = S.shopDays || []; if (!ds.length) return null; for (let i = 0; i < 7; i++) { const d = addDays(from, i); if (ds.includes(dowIdx(d))) return d; } return null; }
function shopCover(d) { const ds = S.shopDays || []; for (let i = 1; i <= 7; i++) if (ds.includes(dowIdx(addDays(d, i)))) return i; return 7; }
// què has menjat la setmana passada durant els mateixos dies que cobrirà aquesta compra, menys el que ja tens al rebost
function lastWeekNeed(d) {
  const L = shopCover(d), from = addDays(d, -7), need = {};
  for (let i = 0; i < L; i++) mealsOn(addDays(from, i)).forEach(m => (m.items || []).forEach(it => { if (it.fid) need[it.fid] = (need[it.fid] || 0) + it.g; }));
  const all = Object.entries(need).map(([f, g]) => ({ f, g: g - pantryG(f), total: g })).filter(x => foodById(x.f));
  return { L, any: all.length > 0, miss: all.filter(x => x.g > 0.5).sort((a, b) => fname(foodById(a.f)).localeCompare(fname(foodById(b.f)))) };
}
function lastWeekHTML() {
  const ds = S.shopDays || [], today0 = today(), nd = nextShopDay(today0);
  const chips = `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">${SHORTD.map((n, i) => `<button class="chip ${ds.includes(i) ? 'on' : ''}" data-sday="${i}" style="padding:8px 0;text-align:center;font-size:14px;min-width:0">${n}</button>`).join('')}</div>`;
  let body = `<p class="muted small" style="margin:8px 0 0">${t('shopdaysh')}</p>`;
  if (nd) {
    const lw = lastWeekNeed(nd), isToday = nd === today0, until = addDays(nd, lw.L - 1);
    body += `<div class="bold" style="margin:14px 0 4px">${isToday ? t('shoptoday') : t('shopnext', longDay(nd), Math.round((parseDay(nd) - parseDay(today0)) / 864e5))}</div><div class="muted small" style="margin-bottom:8px">${t('shopcover', longDay(nd), longDay(until))}</div>`;
    body += !lw.any ? `<p class="muted small">${t('lwnone')}</p>` : !lw.miss.length ? `<p class="brand bold">${t('lwok')}</p>` : lw.miss.map(x => { const f = foodById(x.f); return `<div class="row"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow">${esc(fname(f))}</div><div class="muted">${r0(x.g)} g</div></div>`; }).join('') + `<button class="btn primary" data-lwadd style="width:100%;margin-top:10px">${t('lwadd')}</button>`;
  }
  return `<div class="card"><div class="bold" style="margin-bottom:8px">${t('shopdays')}</div>${chips}${body}</div>`;
}
function addExtra(id, g) { const e = S.extras.find(x => x.f === id); if (e) e.g += g; else S.extras.push({ f: id, g }); }
function consumePantry(items) { if (!S.autoConsume) return; items.forEach(i => { if (i.fid && pantryG(i.fid) > 0) setPantry(i.fid, Math.max(pantryG(i.fid) - i.g, 0)); }); }
function shopLines() {
  const need = {}, add = (id, g) => { need[id] = (need[id] || 0) + g; }, to = addDays(today(), 60);
  S.planned.filter(p => p.day >= today() && p.day <= to).forEach(p => (p.items || []).forEach(i => i.fid && add(i.fid, i.g)));
  S.extras.forEach(e => add(e.f, e.g));
  return Object.entries(need).filter(([id]) => !S.hiddenShop.includes(id) && foodById(id))
    .map(([id, g]) => ({ f: id, g: g - (S.usePantry ? pantryG(id) : 0) })).filter(l => l.g > 0.5);
}
function recipesFromPantry() {
  return S.recipes.concat(RECIPES).map(r => {
    let have = 0, covered = 0, need = 0; const missing = [];
    r.items.forEach(i => { const g = pantryG(i.f); need += i.g; covered += Math.min(g, i.g); if (g >= i.g) have++; else missing.push({ f: i.f, g: i.g - g }); });
    return { r, have, total: r.items.length, missing, ratio: covered / Math.max(need, 1), covered };
  }).filter(x => x.r.items.length && x.covered > 0).sort((a, b) => (a.have * b.total === b.have * a.total) ? b.ratio - a.ratio : (b.have * a.total) - (a.have * b.total));
}
const TMET = [5, 8, 7, 6.5, 9, 6.5];
const SUBS = {
  1: [['Córrer', 'Running', 'Correr', 9.8], ['Cinta de córrer', 'Treadmill', 'Cinta de correr', 9], ['Caminar', 'Walking', 'Caminar', 3.5], ['Caminar ràpid', 'Brisk walking', 'Caminar rápido', 4.5],
      ['Senderisme', 'Hiking', 'Senderismo', 6], ['Bici', 'Cycling', 'Bici', 7.5], ['Bici estàtica', 'Stationary bike', 'Bici estática', 7], ['Spinning', 'Spinning', 'Spinning', 8.5],
      ['El·líptica', 'Elliptical', 'Elíptica', 5], ['Natació', 'Swimming', 'Natación', 6.5], ['Aquagym', 'Aqua aerobics', 'Aquagym', 5.5], ['Màquina de rem', 'Rowing machine', 'Máquina de remo', 7],
      ['Màquina d’escales', 'Stair climber', 'Escaladora', 8.8], ['Saltar a la corda', 'Jump rope', 'Saltar la cuerda', 11], ['Aeròbic', 'Aerobics', 'Aeróbic', 6.5], ['Zumba', 'Zumba', 'Zumba', 6.5],
      ['Ball', 'Dance', 'Baile', 5], ['Patinatge', 'Skating', 'Patinaje', 7], ['Esquí de fons', 'Cross-country skiing', 'Esquí de fondo', 8], ['Boxa cardio', 'Cardio boxing', 'Boxeo cardio', 7.8]],
  3: [['Ioga', 'Yoga', 'Yoga', 3], ['Pilates', 'Pilates', 'Pilates', 3.5], ['Escalada', 'Climbing', 'Escalada', 8], ['Boxa', 'Boxing', 'Boxeo', 9], ['Arts marcials', 'Martial arts', 'Artes marciales', 10], ['Calistènia', 'Calisthenics', 'Calistenia', 6], ['Atletisme', 'Athletics', 'Atletismo', 8], ['Estiraments / mobilitat', 'Stretching / mobility', 'Estiramientos / movilidad', 2.5]],
  4: [['HYROX', 'HYROX', 'HYROX', 9.5], ['CrossFit', 'CrossFit', 'CrossFit', 8.5], ['HIIT', 'HIIT', 'HIIT', 8.5], ['Circuit training', 'Circuit training', 'Circuit training', 7.5], ['Tabata', 'Tabata', 'Tabata', 9], ['Boot camp', 'Boot camp', 'Boot camp', 8]],
  2: [['Futbol', 'Football', 'Fútbol', 7], ['Futbol sala', 'Futsal', 'Fútbol sala', 7.5], ['Bàsquet', 'Basketball', 'Baloncesto', 6.5], ['Handbol', 'Handball', 'Balonmano', 8], ['Voleibol', 'Volleyball', 'Voleibol', 4],
      ['Rugbi', 'Rugby', 'Rugby', 8.3], ['Pàdel', 'Padel', 'Pádel', 6], ['Tennis', 'Tennis', 'Tenis', 7.3], ['Hoquei', 'Hockey', 'Hockey', 8], ['Waterpolo', 'Water polo', 'Waterpolo', 10], ['Beisbol', 'Baseball', 'Béisbol', 5]]
};
const subMet = (type, name) => { const x = (SUBS[type] || []).find(o => o.slice(0, 3).some(n => n === name)); return x ? x[3] : TMET[type]; };
function burnedKcal(type, min, int, name) { return Math.max(subMet(type, name) * [0.8, 1, 1.2][int] - 1, 0) * (latestWeight() || (S.profile && S.profile.w) || 70) * min / 60; }
const burnedOn = day => S.workouts.filter(w => w.day === day).reduce((a, w) => a + w.kcal, 0);
const dowIdx = day => (parseDay(day).getDay() + 6) % 7;
function goalFor(day) { return S.overrides[day] || (S.week && S.week[dowIdx(day)]) || S.goals; }
const targetFor = day => goalFor(day).kcal + (S.addBurned ? r0(burnedOn(day)) : 0);
function scaleGoal(g, key, v) {
  const n = Object.assign({}, g);
  if (key === 'kcal' && g.kcal > 0) { const r = v / g.kcal; ['protein', 'carbs', 'fat'].forEach(m => { n[m] = Math.max(1, r0(g[m] * r)); }); }
  n[key] = v; return n;
}
const plannedOn = day => S.planned.filter(p => p.day === day);
const plannedKcal = day => plannedOn(day).reduce((a, p) => a + p.kcal, 0);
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
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add('hidden'), withUndo ? 6000 : 1800);
}
function mutate(label, fn) { fn(); save(); renderAll(); }

// ---------- Fotos (es guarden al mòbil, a IndexedDB) ----------
const PH = { db: null, urls: {} };
function phDB() { return PH.db || (PH.db = new Promise((res, rej) => { const r = indexedDB.open('kcalma-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); })); }
async function phPut(id, blob) { const db = await phDB(); return new Promise((res, rej) => { const tx = db.transaction('p', 'readwrite'); tx.objectStore('p').put(blob, id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); }
async function phGet(id) { try { const db = await phDB(); return await new Promise(res => { const r = db.transaction('p').objectStore('p').get(id); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); }); } catch (e) { return null; } }
async function phDel(id) { try { const db = await phDB(); db.transaction('p', 'readwrite').objectStore('p').delete(id); delete PH.urls[id]; } catch (e) {} }
async function phClear() { try { const db = await phDB(); db.transaction('p', 'readwrite').objectStore('p').clear(); PH.urls = {}; } catch (e) {} }
const blobToDataURL = b => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
async function phAll() {
  const out = {}; const ids = new Set(); S.meals.concat(S.planned).forEach(m => m.photo && ids.add(m.photo)); Object.values(S.rphotos).forEach(i => ids.add(i)); S.pphotos.forEach(p => ids.add(p.photo));
  for (const id of ids) { const b = await phGet(id); if (b) out[id] = await blobToDataURL(b); }
  return out;
}
async function phURL(id) { if (PH.urls[id]) return PH.urls[id]; const b = await phGet(id); if (!b) return null; return (PH.urls[id] = URL.createObjectURL(b)); }
function hydratePhotos(root) { (root || document).querySelectorAll('img[data-ph]:not([src])').forEach(async el => { const u = await phURL(el.dataset.ph); if (u) el.src = u; }); }
new MutationObserver(() => hydratePhotos(document)).observe(document.body, { childList: true, subtree: true });
const photoImg = (id, size) => `<img data-ph="${esc(id)}" alt="" style="width:${size}px;height:${size}px;object-fit:cover;border-radius:10px;flex:none;background:var(--ov)">`;
function shrinkImage(file, max = 720) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); c.toBlob(b => b ? res(b) : rej(), 'image/jpeg', 0.72); };
    img.onerror = rej; img.src = url;
  });
}
function pickPhoto(cb) {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
  i.onchange = async () => { const f = i.files[0]; if (!f) return; try { const blob = await shrinkImage(f); const id = 'p' + uid(); await phPut(id, blob); cb(id); } catch (e) { toast('No s’ha pogut desar la foto'); } };
  i.click();
}

// ---------- Pregunta un text o un número (en comptes del quadre del navegador) ----------
function askText(title, ph, def, cb, numeric) {
  const sh = openSheet(title, `<div class="card"><input type="text" id="at" autocomplete="off" autocorrect="off" spellcheck="false" ${numeric ? 'inputmode="decimal"' : ''} placeholder="${esc(ph || '')}" value="${esc(def == null ? '' : def)}"></div><button class="btn primary" id="atok">${t('save')}</button>`);
  const inp = sh.body.querySelector('#at'), ok = () => { const v = inp.value.trim(); if (!v) return; sh.close(); cb(v); };
  sh.body.querySelector('#atok').onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); ok(); } };
  setTimeout(() => { try { inp.focus(); inp.select(); } catch (e) {} }, 60);
}

// ---------- Fulls (sheets) ----------
const sheetsEl = document.getElementById('sheets');
let sheetStack = [];
function openSheet(title, html, opts = {}) {
  const bg = document.createElement('div'); bg.className = 'sheetbg';
  const head = opts.full ? '' : `<div class="sheethead"><button class="btn" data-x>${t('close')}</button><div class="t">${esc(title)}</div><span style="width:78px"></span></div>`;
  bg.innerHTML = `<div class="sheet ${opts.tall ? 'tall' : ''} ${opts.full ? 'full' : ''}">${head}<div class="body">${html}</div></div>`;
  const api = { el: bg, body: bg.querySelector('.body'), close() { bg.remove(); sheetStack = sheetStack.filter(s => s !== api); if (opts.onClose) opts.onClose(); } };
  bg.addEventListener('click', e => { if (opts.full) return; if (e.target === bg || e.target.closest('[data-x]')) api.close(); });
  api.swipeBack = !opts.full;
  sheetsEl.appendChild(bg); sheetStack.push(api);
  return api;
}
// lliscar cap a l'esquerra sobre qualsevol pantalla oberta la tanca (tornar enrere)
(() => {
  let tx = 0, ty = 0, on = false, done = false;
  document.addEventListener('touchstart', e => { const top = sheetStack[sheetStack.length - 1]; done = false; on = !!(top && top.swipeBack && top.el.contains(e.target) && !e.target.closest('.swrap, .wkscroll, input, textarea, select, [data-grip]') && e.touches.length === 1); if (on) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true, capture: true });
  document.addEventListener('touchmove', e => { if (!on || done) return; const dx = e.touches[0].clientX - tx, dy = e.touches[0].clientY - ty; if (dx < -70 && Math.abs(dx) > Math.abs(dy) * 1.2) { done = true; const top = sheetStack[sheetStack.length - 1]; if (top && top.swipeBack) top.close(); } }, { passive: true, capture: true });
})();
function actionSheet(title, actions) {
  const sh = openSheet(title, `<div class="actions">${actions.map((a, i) => `<button class="btn ${a.danger ? 'danger' : ''}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div>`);
  sh.body.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { sh.close(); actions[+b.dataset.i].run(); } });
}
// tocar fora d'un camp tanca el teclat (sense botó flotant)
document.addEventListener('touchstart', e => { const ae = document.activeElement; if (ae && /INPUT|TEXTAREA/.test(ae.tagName) && !e.target.closest('input,textarea,button,label')) ae.blur(); }, { passive: true });

// ---------- Selector d'aliments ----------
const BC_ICON = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><rect x="3" y="4" width="2.4" height="16" rx="1"/><rect x="8" y="4" width="1.6" height="16" rx=".8"/><rect x="12" y="4" width="3" height="16" rx="1"/><rect x="18" y="4" width="1.6" height="16" rx=".8"/></svg>';
class Picker {
  constructor(el, opts) { this.el = el; this.o = opts; this.q = ''; this.cat = 'Tot'; this.macro = null; this.mount(); }
  mount() {
    this.el.innerHTML = `<div class="srow"><input type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('search'))}">${this.o.noScan ? '' : `<button class="bcbtn" id="scanb" aria-label="${esc(t('scan'))}">${BC_ICON}</button>`}</div>
      <div class="chips" id="cats"></div><div id="res"></div>`;
    this.inp = this.el.querySelector('input[type=search]'); this.bc = false;
    const sb = this.el.querySelector('#scanb');
    if (sb) sb.onclick = () => { this.bc = !this.bc; sb.classList.toggle('on', this.bc); this.inp.inputMode = this.bc ? 'numeric' : 'search'; this.inp.value = ''; this.q = ''; this.results(); this.inp.blur(); setTimeout(() => this.inp.focus(), 50); };
    this.inp.oninput = () => {
      this.q = this.inp.value; this.lim = 40;
      const code = this.q.replace(/\D/g, '');
      if (sb && (this.bc || /^\d+$/.test(this.q.trim())) && code.length >= 8) { clearTimeout(this.bt); this.bt = setTimeout(() => this.barcode(code), 350); return; }
      this.results();
    };
    this.chips(); this.results();
  }
  chips() {
    this.el.querySelector('#cats').style.display = 'none'; return;   // les categories ja no es trien: es busquen escrivint-les
    const cats = ['Tot', 'Favorits'].concat(CATS);
    this.el.querySelector('#cats').innerHTML = cats.map(c => `<button class="chip ${this.cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(c === 'Tot' ? t('all') : c === 'Favorits' ? t('favs') : t('cat.' + c))}</button>`).join('');
    this.el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { this.cat = b.dataset.c; this.chips(); this.results(); });
  }
  async barcode(code) {
    const res = this.el.querySelector('#res'); res.innerHTML = `<p class="muted center">${t('searching')}</p>`;
    try { const f = await offProduct(code); if (this.inp.value.replace(/\D/g, '') !== code) return; if (f) this.o.onPick(keepFood(f)); else res.innerHTML = `<p class="muted center">${t('notfound')}</p>`; }
    catch (e) { res.innerHTML = `<p class="muted center">${t('offfail')}</p>`; }
  }
  async off(auto) {
    const box = this.el.querySelector('#off'); if (!box) return; const term = this.q.trim(); box.innerHTML = `<p class="muted center">${t('searching')}</p>`;
    try {
      const list = await offSearch(term); if (term !== this.q.trim()) return;
      box.innerHTML = list.length ? list.map((f, i) => `<div class="row" data-oi="${i}" style="cursor:pointer"><div class="thumb">🛒</div><div class="grow">${esc(f.name)}${f.brand ? `<div class="muted small">${esc(f.brand)}</div>` : ''}</div><div class="muted small">${r0(f.kcal)} kcal/100 g</div></div>`).join('') : `<p class="muted center">${t('none')}</p>`;
      box.querySelectorAll('[data-oi]').forEach(r => r.onclick = () => this.o.onPick(keepFood(list[+r.dataset.oi])));
    } catch (e) { box.innerHTML = `<p class="muted center">${t('offfail')}</p>`; }
  }
  row(f) {
    return `<div class="row" data-f="${esc(f.id)}" style="cursor:pointer"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow">${esc(fname(f))}${S.favs.includes(f.id) ? ' <span class="amber">★</span>' : ''}${f.brand ? `<div class="muted small">${esc(f.brand)}</div>` : ''}</div><div class="muted small">${r0(f.kcal)} kcal/100 g</div><button class="muted" data-star="${esc(f.id)}" style="font-size:20px;padding:4px 6px">${S.favs.includes(f.id) ? '★' : '☆'}</button></div>`;
  }
  results() {
    const q = norm(this.q).trim(), words = q.split(/\s+/).filter(Boolean);
    let list, html = '';
    const base = allFoods();
    const shortcuts = !q && this.cat === 'Tot' && !this.macro && !this.showCats;
    if (this.showCats && !q) {   // llista de categories
      const res0 = this.el.querySelector('#res');
      res0.innerHTML = `<div class="card"><button class="row" style="width:100%" data-catback><span class="grow brand" style="text-align:left">‹ ${t('back2')}</span></button>${CATS.map(c => { const fs = base.filter(f => f.category === c); return fs.length ? `<button class="row" style="width:100%" data-catpick="${esc(c)}"><span class="thumb">${fs[0].emoji || '🍽️'}</span><span class="grow" style="text-align:left">${esc(t('cat.' + c))}<div class="muted small">${fs.length}</div></span><span class="muted">›</span></button>` : ''; }).join('')}</div>`;
      res0.querySelector('[data-catback]').onclick = () => { this.showCats = false; this.results(); };
      res0.querySelectorAll('[data-catpick]').forEach(b => b.onclick = () => { this.cat = b.dataset.catpick; this.showCats = false; this.lim = 40; this.results(); });
      return;
    }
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
      if (shortcuts) {   // només els favorits (la resta es troba cercant o per categories)
        const fav = S.favs.map(foodById).filter(Boolean);
        html += `<h2>${t('favs')}</h2>` + (fav.length ? `<div class="card">${fav.map(f => this.row(f)).join('')}</div>` : `<div class="card center" style="padding:22px 16px"><div style="font-size:36px">☆</div><p class="muted small" style="margin:6px 0 0">${t('nofavh')}</p></div>`);
      } else {
        this.lim = this.lim || 40; html += `<div class="card">${list.length ? list.slice(0, this.lim).map(f => this.row(f)).join('') : `<p class="muted center">${t('none')}</p>`}${list.length > this.lim ? `<button class="row" style="width:100%" data-more><span class="grow brand center">${t('showmore')} (${list.length - this.lim})</span></button>` : ''}</div>`;
      }
      if (!q && this.cat !== 'Tot' && this.cat !== 'Favorits') html = `<div class="card"><button class="row" style="width:100%" data-catall><span class="grow brand" style="text-align:left">‹ ${t('cats')} · ${esc(t('cat.' + this.cat))}</span></button></div>` + html;
      if (shortcuts) html = `<div class="card"><button class="row" style="width:100%" data-custom><span class="thumb">＋</span><span class="grow">${t('custom')}</span></button><button class="row" style="width:100%" data-impdiet><span class="thumb">📥</span><span class="grow">${t('impdiet')}</span><span class="muted">›</span></button><button class="row" style="width:100%" data-cats><span class="thumb">📁</span><span class="grow">${t('cats')}</span><span class="muted">›</span></button></div>` + html;
    }
    if (q.length >= 3 && this.cat === 'Tot' && !this.o.noOff) html += `<h2>${t('offsec')}</h2><div id="off" class="card"><button class="row" style="width:100%;border:0" id="offb"><span class="thumb">🔍</span><span class="grow">${t('offsearch', esc(this.q.trim()))}</span></button></div>`;
    const res = this.el.querySelector('#res'); res.innerHTML = html;
    const offb = res.querySelector('#offb'); if (offb) { offb.onclick = () => this.off(); clearTimeout(this.offT); this.offT = setTimeout(() => { if (this.q.trim() === this.q.trim() && navigator.onLine) this.off(true); }, 1100); }
    res.querySelectorAll('[data-f]').forEach(r => r.onclick = e => { if (e.target.closest('[data-star]')) return; this.o.onPick(foodById(r.dataset.f)); });
    res.querySelectorAll('[data-star]').forEach(b => b.onclick = e => { e.stopPropagation(); const id = b.dataset.star, i = S.favs.indexOf(id); if (i >= 0) S.favs.splice(i, 1); else S.favs.push(id); save(); this.results(); });
    const mo = res.querySelector('[data-more]'); if (mo) mo.onclick = () => { this.lim += 60; this.results(); };
    const cb = res.querySelector('[data-catall]'); if (cb) cb.onclick = () => { this.cat = 'Tot'; this.showCats = true; this.results(); };
    const idb = res.querySelector('[data-impdiet]'); if (idb) idb.onclick = importDietSheet;
    const cs = res.querySelector('[data-cats]'); if (cs) cs.onclick = () => { this.showCats = true; this.results(); };
    const c = res.querySelector('[data-custom]'); if (c) c.onclick = () => customFoodSheet(f => this.o.onPick(f));
  }
}

const offFood = p => {
  const n = p.nutriments || {}, kcal = num(n['energy-kcal_100g'] ?? n['energy-kcal']);
  const name = p.product_name_ca || p.product_name_es || p.product_name || ''; if (!name || !(kcal >= 0) || n['energy-kcal_100g'] === undefined) return null;
  const brand = (p.brands || '').split(',')[0].trim();
  return { id: 'off-' + (p.code || uid()), name, nameCA: name, nameEN: name, brand, kcal, protein: num(n.proteins_100g), carbs: num(n.carbohydrates_100g), fat: num(n.fat_100g), emoji: '🛒', category: 'Altres' };
};
async function offSearch(term) {
  const r = await fetch('https://world.openfoodfacts.org/cgi/search.pl?search_terms=' + encodeURIComponent(term) + '&search_simple=1&action=process&json=1&page_size=20&fields=code,product_name,product_name_es,product_name_ca,brands,nutriments');
  if (!r.ok) throw new Error('http ' + r.status); const j = await r.json(); return (j.products || []).map(offFood).filter(Boolean);
}
async function offProduct(code) {
  const r = await fetch('https://world.openfoodfacts.org/api/v2/product/' + code.replace(/\D/g, '') + '.json?fields=code,product_name,product_name_es,product_name_ca,brands,nutriments');
  if (!r.ok) throw new Error('http ' + r.status); const j = await r.json(); return j.product ? offFood(j.product) : null;
}
function keepFood(f) { if (!foodById(f.id)) { S.custom.push(f); save(); } return f; }
function loadScript(src) { return new Promise((res, rej) => { const e = document.createElement('script'); e.src = src; e.onload = res; e.onerror = rej; document.head.appendChild(e); }); }
function scanSheet(onFood) {
  const sh = openSheet(t('scan'), `<p class="muted small">${t('barcodehint')}</p><div class="field"><input type="text" id="man" inputmode="numeric" autocomplete="off" placeholder="${t('barcodeph')}"><button class="btn" id="manok">${t('lookup')}</button></div><p id="sm" class="muted small center"></p>`, {});
  const msg = x => { const el = sh.body.querySelector('#sm'); if (el) el.textContent = x; };
  const go = async () => {
    const code = sh.body.querySelector('#man').value.replace(/\D/g, ''); if (code.length < 8) { msg(t('barcodeph')); return; }
    msg(t('searching'));
    try { const f = await offProduct(code); if (f) { sh.close(); onFood(keepFood(f)); } else msg(t('notfound')); } catch (e) { msg(t('offfail')); }
  };
  sh.body.querySelector('#manok').onclick = go; sh.body.querySelector('#man').onkeydown = e => { if (e.key === 'Enter') go(); };
  setTimeout(() => sh.body.querySelector('#man').focus(), 150);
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
    <div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="g" value="${o.defaultG || (sv ? sv[3] : 100)}"><span>g</span></div>
    <div class="grams">${[50, 100, 150, 200].map(g => `<button class="chip" data-g="${g}">${g}</button>`).join('')}</div>
    ${sv ? `<div class="row" style="border:0;padding:4px 0"><div class="grow"><b>${t('units')}</b><div class="muted small">${t('eq', esc(sv[LI[S.lang]]), sv[3])}</div></div><div class="step"><button data-u="-1">−</button><input type="text" id="un" inputmode="decimal" autocomplete="off" value="1" style="width:56px;text-align:center;font-weight:700"><button data-u="1">＋</button></div></div>` : ''}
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
    const un = sh.body.querySelector('#un'); if (un && sv && document.activeElement !== un) un.value = fmt1(x / sv[3]);
  };
  const segUpd = () => sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === meal));
  g.oninput = upd; upd(); segUpd();
  sh.body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { g.value = b.dataset.g; upd(); });
  const unI = sh.body.querySelector('#un'); if (unI) unI.oninput = () => { const u = num(unI.value); if (u > 0) { g.value = String(Math.round(sv[3] * u * 10) / 10); upd(); } };
  sh.body.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { const u = Math.max(.5, Math.round(num(g.value) / sv[3] * 2) / 2 + +b.dataset.u); g.value = String(Math.round(sv[3] * u * 10) / 10); upd(); });
  sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.onclick = () => { meal = b.dataset.m; segUpd(); });
  sh.body.querySelector('#fav').onclick = e => { S.favs = S.favs.includes(f.id) ? S.favs.filter(x => x !== f.id) : S.favs.concat(f.id); save(); e.target.textContent = S.favs.includes(f.id) ? '★' : '☆'; };
  sh.body.querySelector('#ok').onclick = () => { const x = num(g.value); if (x > 0) { sh.close(); o.onDone(x, meal); } };
}

// afegir un aliment a un àpat d'un dia
function addFoodFlow(day, meal, plan) {
  const sh = openSheet(t('foods'), '<div id="pk"></div>', { tall: true });
  new Picker(sh.body.querySelector('#pk'), { onPick: f => gramsSheet(f, { askMeal: true, meal, onDone: (g, m) => { sh.close(); mutate(null, () => { if (plan) planEntry(buildFood(f, g, m, day)); else addFoodMeal(f, g, m, day); }); } }) });
}
function addRecipeFlow(day, meal, plan) {
  const sh = openSheet(t('recipes'), '', { tall: true });
  const all = () => S.recipes.concat(RECIPES);
  const add = (r, m) => { sh.close(); mutate(null, () => { if (plan) planEntry(buildRecipe(r, m, day)); else addRecipeMeal(r, m, day); }); };
  const choose = r => meal ? add(r, meal) : actionSheet(r.name, MEALS.map(m => ({ label: t(m), run: () => add(r, m) })));
  const draw = () => {
    const top = sh.body.scrollTop;
    sh.body.innerHTML = recSegHTML(RSUB) + recBodyHTML(RSUB);
    bindRecBody(sh.body, { redraw: draw, pick: choose });
    sh.body.scrollTop = top;
  };
  sh.refresh = draw; draw();
}
function quickFlow(day, meal, editing) {
  const e = editing;
  const sh = openSheet(t('quick'), `<p class="muted small">${t('quickhint')}</p>
    <div class="card"><div class="lbl" style="margin-top:0">${t('descr')}</div><input type="text" id="d" placeholder="${t('descr')}" value="${esc(e ? e.title : '')}" autocorrect="off" spellcheck="false"></div>
    <div class="card"><div class="lbl" style="margin-top:0">kcal</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="k" placeholder="kcal" value="${e ? r0(e.kcal) : ''}"></div>
    <p class="muted small" style="margin:6px 4px">${t('macrosopt')}</p>
    <div style="display:flex;gap:8px;margin-bottom:12px">${[['p', 'protein', e && e.protein], ['c', 'carbs', e && e.carbs], ['f', 'fat', e && e.fat]].map(([id, k, v]) => `<div class="card" style="flex:1;margin:0;padding:10px"><div class="lbl" style="margin:0 0 6px;font-size:12px">${t(k)} (g)</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="${id}" placeholder="0" value="${v ? r0(v) : ''}" style="padding:10px 8px;text-align:center"></div>`).join('')}</div>
    <div class="card"><div class="lbl" style="margin-top:0">${t('meal')}</div><div class="seg" id="mseg">${MEALS.map(m => `<button data-m="${m}">${t(m)}</button>`).join('')}</div></div>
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
function unitText(i) {
  const sv = SERV[i.fid]; if (!sv) return '';
  const n = i.g / sv[3];
  return `${fmt1(n)} × ${sv[LI[S.lang]]} · `;
}
function mealDetail(day, type) {
  const sh = openSheet(t(type), '', {});
  const draw = () => {
    const list = mealsOn(day).filter(m => m.type === type);
    if (!list.length) { sh.close(); return; }
    sh.body.innerHTML = `<button class="btn" id="savehab" style="width:100%;margin-bottom:10px">${t('savemealhab')}</button>` + list.map(m => `<div class="card"><div class="row" style="border:0">${m.photo ? photoImg(m.photo, 56) : ''}<div class="grow"><div class="bold">${esc(m.title)}</div><div class="muted small">P ${r0(m.protein)} · ${t('carbs')} ${r0(m.carbs)} · ${t('fat')} ${r0(m.fat)} g</div></div><div class="bold">${r0(m.kcal)} kcal</div></div>
      ${(m.items || []).map(i => `<div class="row small" data-ig="${m.id}|${i.id}" style="cursor:pointer"><div class="grow">${esc(i.n)}</div><div class="muted">${unitText(i)}${r0(i.g)} g · ${r0(i.k * i.g / 100)} kcal</div></div>`).join('')}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        ${!m.recipe && m.items && m.items.length === 1 ? `<button class="btn" data-a="g" data-id="${m.id}">${t('editgrams')}</button>` : ''}
        ${!m.items || !m.items.length ? `<button class="btn" data-a="q" data-id="${m.id}">✎</button>` : ''}
        ${m.items && m.items.length ? `<button class="btn" data-a="r" data-id="${m.id}">${t('saverecipe')}</button>` : ''}
        <button class="btn" data-a="p" data-id="${m.id}">${m.photo ? t('rmphoto') : t('addphoto')}</button>
        <button class="btn" data-a="m" data-id="${m.id}">${t('moveto')}</button>
        <button class="btn danger" data-a="d" data-id="${m.id}">${t('delete')}</button></div></div>`).join('');
    sh.body.querySelectorAll('[data-ig]').forEach(r => r.onclick = () => { const [mid, iid] = r.dataset.ig.split('|'), m = S.meals.find(x => x.id === mid), it = m && m.items.find(x => x.id === iid); if (!it) return;
      askText(t('editgramsi') + ' — ' + it.n, t('grams'), r0(it.g), g => { if (num(g) > 0) { mutate(null, () => { it.g = num(g); const title = m.title, rec = m.recipe, ph = m.photo; Object.assign(m, fromItems(m.items, {})); m.title = title; m.recipe = rec; if (ph) m.photo = ph; if (m.items.length === 1) m.grams = it.g; }); draw(); } }, true); });
    sh.body.querySelector('#savehab').onclick = () => askText(t('favname'), t('favname'), t(type), n => { S.favMeals.push({ id: 'fm' + uid(), name: n.trim(), type, items: list.flatMap(m => (m.items || []).map(i => Object.assign({}, i, { id: uid() }))) }); save(); toast(t('saved')); });
    sh.body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const m = S.meals.find(x => x.id === b.dataset.id), a = b.dataset.a;
      if (a === 'd') { mutate(t('deleted'), () => { S.meals = S.meals.filter(x => x.id !== m.id); }); draw(); }
      if (a === 'm') actionSheet(t('moveto'), MEALS.filter(x => x !== type).map(x => ({ label: t(x), run: () => { mutate(null, () => { m.type = x; }); draw(); } })));
      if (a === 'g') { const f = m.items[0]; askText(t('editgrams'), t('grams'), r0(f.g), g => { if (num(g) > 0) { mutate(null, () => { f.g = num(g); Object.assign(m, fromItems(m.items, {})); m.grams = f.g; }); draw(); } }, true); }
      if (a === 'p') { if (m.photo) { mutate(null, () => { m.photo = null; }); } else pickPhoto(id => { mutate(null, () => { m.photo = id; }); }); }
      if (a === 'q') { quickFlow(day, type, m); }
      if (a === 'r') { askText(t('recipename'), t('recipename'), m.title, n => { mutate(null, () => { const rid = 'r' + uid(); S.recipes.push({ id: rid, name: n.trim(), steps: [], items: m.items.map(i => ({ f: i.fid, g: i.g })).filter(i => i.f && foodById(i.f)) }); if (m.photo) S.rphotos[rid] = m.photo; }); toast(t('savedrecipe')); }); }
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
  shop: '<svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
  exercise: '<svg viewBox="0 0 24 24"><path d="M4.5 4.5h15M3 3v3M5.2 2.5v4M18.8 2.5v4M21 3v3"/><circle cx="12" cy="9" r="1.7"/><path d="M12 11.2V16.5M12 12L8.2 5M12 12L15.8 5M12 16.5l-3 5M12 16.5l3 5"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2-1.2L14.2 3h-4l-.4 2.6a7 7 0 0 0-2 1.2l-2.3-.9-2 3.4 2 1.5a7 7 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-.9a7 7 0 0 0 2 1.2l.4 2.6h4l.4-2.6a7 7 0 0 0 2-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"/></svg>'
};
function tabbar() {
  return `<nav class="tabbar">${['today', 'food', 'shop', 'exercise', 'profile'].map(k => `<button data-tab="${k}" class="${TAB === k ? 'on' : ''}">${ICONS[k]}<span>${t(k)}</span></button>`).join('')}</nav>`;
}
function renderAll() { render(); sheetStack.slice().forEach(s => s.refresh && s.refresh()); }
function render() {
  const scroll = window.scrollY;
  let body = '';
  if (TAB === 'today') body = viewToday(); else if (TAB === 'food') body = viewFood(); else if (TAB === 'shop') body = viewShop(); else if (TAB === 'exercise') body = viewExercise(); else body = viewProfile();
  app.innerHTML = body + tabbar() + (TAB === 'profile' ? `<button class="topbtn" data-gear aria-label="${t('settings')}">${ICONS.gear}</button>` : '');
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { TAB = b.dataset.tab; render(); window.scrollTo(0, 0); });
  const gear = app.querySelector('[data-gear]'); if (gear) gear.onclick = settingsSheet;
  if (TAB === 'today') bindToday(); else if (TAB === 'food') bindFood(); else if (TAB === 'shop') bindShop(); else if (TAB === 'exercise') bindExercise(); else bindProfile();
  window.scrollTo(0, scroll);
}

// --- Principal ---
function ringSVG(day) {
  const target = Math.max(targetFor(day), 1), n = Math.max(r0(target / 50), 10), per = target / n;
  const cols = []; let cum = 0;
  MEALS.forEach(m => { cum += eatenType(day, m); const end = Math.min(r0(cum / per), n); while (cols.length < end) cols.push(MCOL[m]); });
  const pe = Math.min(r0((sums(day).k + plannedKcal(day)) / per), n); while (cols.length < pe) cols.push('var(--planned)');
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
  const d = today(), s = sums(d), left = targetFor(d) - r0(s.k);
  const tile = (m, full) => { const k = eatenType(d, m); return `<div class="tile ${full ? 'full' : ''}" data-meal="${m}"><div class="muted small">${t(m)}</div><div class="n">${r0(k)}</div><div class="bar"><i style="width:${s.k > 0 ? k / s.k * 100 : 0}%;background:${MCOL[m]}"></i></div></div>`; };
  const wg = waterGoal(), w = S.water[d] || 0;
  return `<h1>${t('today')}</h1>${S.draft ? `<div class="card" style="border:1.5px solid var(--accent)"><div class="row" style="border:0"><div class="grow"><b>🏋️ ${t('intraining')}</b><div class="muted small">${esc(S.draft.name)}</div></div><button class="btn" id="draftGo">${t('traincont')}</button><button class="red" id="draftDel" style="font-size:22px;margin-left:6px" aria-label="${t('discardw')}">✕</button></div></div>` : ''}${backupBannerHTML()}<div class="card">
    ${S.name ? `<div class="bold" style="margin-bottom:6px">${t('hello', esc(S.name))}</div>` : ''}
    <div class="ringwrap"><div class="ring" data-ring>${ringSVG(d)}<div class="mid"><div class="big ${left < 0 ? 'amber' : ''}">${r0(left)}</div><div class="muted small">${left >= 0 ? t('leftlbl') : t('overlbl')}</div><div class="muted small" style="opacity:.6;margin-top:4px">${t('tapadd')}</div></div></div></div>
    <div class="center bold" style="margin:10px 0">${t('eatenof', r0(s.k), targetFor(d))}</div>
    <div class="tiles">${MEALS.slice(0, 4).map(m => tile(m)).join('')}${tile('Altres', true)}</div>
    <button class="btn" id="mealPlanBtn" style="width:100%;margin:10px 0 4px">🍽️ ${t('whatmeal')}</button>
    ${macroBar(t('protein'), s.p, goalFor(d).protein)}${macroBar(t('carbs'), s.c, goalFor(d).carbs)}${macroBar(t('fat'), s.f, goalFor(d).fat)}
    ${S.supps.length ? `<h2 style="margin-left:0">${t('supps')}</h2><div class="chips" style="flex-wrap:wrap">${S.supps.map(x => { const taken = (S.suppLog[d] || []).includes(x.id), late = !taken && x.time && x.time <= new Date().toTimeString().slice(0, 5); return `<button class="chip ${taken ? 'on' : ''}" data-supp="${x.id}" style="${late ? 'border:1.5px solid var(--amber);color:var(--amber)' : ''}">${taken ? '✓ ' : late ? '⏰ ' : ''}${esc(x.name)}${x.dose ? ' · ' + esc(x.dose) : ''}${x.time ? ' · ' + x.time : ''}</button>`; }).join('')}</div>` : ''}
    ${plannedOn(d).length ? `<h2 style="margin-left:0">${t('plannedtoday')}</h2>${plannedOn(d).map(p => plannedRow(p)).join('')}` : ''}
    ${S.showWater ? `<div class="row" style="border:0;margin-top:6px"><span style="font-size:22px">💧</span><div class="grow"><div style="display:flex;justify-content:space-between"><span>${t('water')}</span><span class="muted">${liters(w)} / ${liters(wg)} L</span></div><div class="bar"><i style="width:${Math.min(w / wg, 1) * 100}%;background:#73a3ff"></i></div></div><button class="btn" data-water="-250">−</button><button class="btn" data-water="250">+</button></div>` : ''}
  </div>${trainToday(d)}${new Date().getDay() === 0 ? `<h2>${t('weeksumsun')}</h2>${weekSummaryHTML()}` : ''}`;
}
const RT_TEMPL = [
  { n: 'Push (pit, espatlles, tríceps)', r: 10, k: ['bench', 'incbench', 'ohp', 'latraise', 'pushdown', 'ohext'] },
  { n: 'Pull (esquena, bíceps)', r: 10, k: ['pullup', 'barrow', 'latpull', 'facepull', 'bbcurl', 'hammer'] },
  { n: 'Legs (cames)', r: 10, k: ['squat', 'rdl', 'legpress', 'legcurl', 'lunge', 'calf'] },
  { n: 'Full body', r: 10, k: ['squat', 'bench', 'barrow', 'ohp', 'rdl', 'plank'] },
  { n: 'Full body B', r: 10, k: ['legpress', 'incbench', 'latpull', 'dbshoulder', 'legcurl', 'crunch'] },
  { n: 'Full body C (principiant)', r: 12, k: ['legpress', 'pecdeck', 'cablerow', 'dbshoulder', 'legcurl', 'plank'] },
  { n: 'Tors (superior)', r: 10, k: ['bench', 'barrow', 'dbshoulder', 'latpull', 'dbcurl', 'pushdown'] },
  { n: 'Tors inferior (cames)', r: 10, k: ['squat', 'rdl', 'lunge', 'legcurl', 'calf', 'legraise'] },
  { n: 'Cames i glutis', r: 12, k: ['squat', 'hipthrust', 'rdl', 'bulgarian', 'abduct', 'calf'] },
  { n: 'Cames: quàdriceps', r: 10, k: ['squat', 'hack', 'legpress', 'legext', 'lunge', 'calf'] },
  { n: 'Cames: femoral i glutis', r: 10, k: ['rdl', 'hipthrust', 'legcurl', 'bulgarian', 'glutekick', 'calf'] },
  { n: 'Glutis', r: 12, k: ['hipthrust', 'bulgarian', 'rdl', 'glutekick', 'abduct', 'adduct'] },
  { n: 'Pit i tríceps', r: 10, k: ['bench', 'incbench', 'dbpress', 'cablefly', 'pushdown', 'skull'] },
  { n: 'Esquena i bíceps', r: 10, k: ['pullup', 'barrow', 'latpull', 'cablerow', 'bbcurl', 'hammer'] },
  { n: 'Esquena (volum)', r: 10, k: ['deadlift', 'tbar', 'latpull', 'dbrow', 'pullover', 'reardelt'] },
  { n: 'Pit (volum)', r: 10, k: ['bench', 'incbench', 'dbpress', 'fly', 'pecdeck', 'dips'] },
  { n: 'Espatlles', r: 12, k: ['ohp', 'dbshoulder', 'latraise', 'frontraise', 'reardelt', 'shrug'] },
  { n: 'Braços (bíceps i tríceps)', r: 12, k: ['bbcurl', 'skull', 'hammer', 'pushdown', 'preacher', 'ohext'] },
  { n: 'Abdominals i core', r: 15, k: ['crunch', 'plank', 'legraise', 'abwheel', 'russian', 'cableab'] },
  { n: 'Pes corporal (a casa)', r: 12, k: ['pushup', 'lunge', 'benchdip', 'plank', 'crunch', 'burpee'] },
  { n: 'Força bàsica (pes mort, esquat, banca)', r: 5, k: ['squat', 'bench', 'deadlift', 'ohp', 'barrow'] },
  { n: 'Cardio i metabòlic', r: 15, k: ['kbswing', 'burpee', 'thruster', 'lunge', 'russian', 'plank'] }
];
function shareRoutine(r) {
  const data = { app: 'Kcalma-routine', v: 1, name: r.name, items: r.items.map(it => ({ k: it.k, m: it.m, n: it.n, ss: !!it.ss, rest: it.rest || 0, sets: it.sets })) };
  download(`${r.name.replace(/[^\w]+/g, '_') || 'rutina'}.kcalma-rutina.json`, JSON.stringify(data), 'application/json');
}
function importRoutine() {
  const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
  i.onchange = async () => {
    try {
      const j = JSON.parse(await i.files[0].text()); if (j.app !== 'Kcalma-routine' || !Array.isArray(j.items)) throw 0;
      const r = { id: 'rt' + uid(), name: String(j.name || 'Rutina').slice(0, 60), cat: '', items: j.items.map(it => ({ k: String(it.k), m: String(it.m || 'full'), n: String(it.n || ''), ss: !!it.ss, rest: +it.rest || 0, sets: (it.sets || []).map(z => ({ r: +z.r || 10, kg: +z.kg || 0, rir: z.rir === undefined ? '' : z.rir })) })) };
      S.routines.push(r); save(); render(); toast('✓ ' + t('saved')); routineSheet(r.id);
    } catch (e) { toast(t('badfile')); }
  };
  i.click();
}
function categorySheet(cid) {
  const c = (S.rtCats || []).find(x => x.id === cid); if (!c) return;
  const sh = openSheet(c.name, '', { tall: true, onClose: render });
  const draw = () => {
    const rs = rtSorted().filter(r => r.cat === cid);
    sh.body.innerHTML = `<div class="card"><button class="row" style="width:100%" data-cnew><span class="thumb">＋</span><span class="grow brand" style="text-align:left">${t('rtnewin')}</span></button><button class="row" style="width:100%;border:0" data-cadd><span class="thumb">🗂️</span><span class="grow brand" style="text-align:left">${t('rtaddexist')}</span></button></div>
      ${rs.length ? `<div class="card" id="rl">${rs.map(r => rtRow(r, true)).join('')}</div><p class="muted small center">${t('rtsh2')}</p>` : `<p class="muted center">${t('rtempty')}</p>`}`;
    sh.body.querySelector('[data-cnew]').onclick = () => askText(t('newroutine'), t('addname'), '', n => { const r = { id: 'rt' + uid(), name: n.trim() || t('newroutine'), items: [], cat: cid }; S.routines.push(r); save(); draw(); routineSheet(r.id); });
    sh.body.querySelector('[data-cadd]').onclick = () => { const others = rtSorted().filter(r => r.cat !== cid); if (!others.length) { toast(t('noroutines')); return; } actionSheet(t('rtaddexist'), others.map(r => ({ label: r.name + (r.cat && (S.rtCats || []).find(x => x.id === r.cat) ? ' · ' + S.rtCats.find(x => x.id === r.cat).name : ''), run: () => { r.cat = cid; save(); draw(); } }))); };
    sh.body.querySelectorAll('[data-routine]').forEach(r => r.onclick = e => { if (e.target.closest('[data-rfav]')) return; routineSheet(r.dataset.routine); });
    sh.body.querySelectorAll('[data-rfav]').forEach(b => b.onclick = e => { e.stopPropagation(); const r = S.routines.find(x => x.id === b.dataset.rfav); if (r) { r.fav = !r.fav; save(); draw(); } });
    const card = sh.body.querySelector('#rl'); if (!card) return;
    makeSwipeDelete([...sh.body.querySelectorAll('[data-routine]')], row => { if (!confirm(t('delroutine') + '?')) return; const id = row.dataset.routine; S.routines = S.routines.filter(x => x.id !== id); planDropRoutine(id); save(); draw(); });
    makeSortable(card, '.swrap[data-sid]', '[data-grip]', ids => { S.routines.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)); save(); }, true);
  };
  sh.refresh = draw; draw();
}
function savedRoutinesSheet() {
  const sh = openSheet(t('savedroutines'), '', { tall: true, onClose: render });
  const draw = () => {
    sh.body.innerHTML = S.routines.length ? `${S.routines.length > 3 ? `<input type="search" id="rtq" placeholder="${t('rsearch')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" style="margin-bottom:12px">` : ''}<div class="card" id="rl">${rtSorted().map(r => rtRow(r, true)).join('')}</div><p class="muted small center">${t('rtsh2')}</p>` : `<p class="muted center">${t('noroutines')}</p>`;
    const qq = sh.body.querySelector('#rtq'); if (qq) qq.oninput = () => { const v = norm(qq.value).trim(); sh.body.querySelectorAll('.swrap').forEach(w => { w.style.display = !v || norm(w.textContent).includes(v) ? '' : 'none'; }); };
    sh.body.querySelectorAll('[data-routine]').forEach(r => r.onclick = e => { if (e.target.closest('[data-grip],[data-rfav]')) return; routineSheet(r.dataset.routine); });
    sh.body.querySelectorAll('[data-rfav]').forEach(b => b.onclick = e => { e.stopPropagation(); const r = S.routines.find(x => x.id === b.dataset.rfav); if (r) { r.fav = !r.fav; save(); draw(); } });
    const card = sh.body.querySelector('#rl'); if (!card) return;
    makeSwipeDelete([...sh.body.querySelectorAll('[data-routine]')], row => { if (!confirm(t('delroutine') + '?')) return; const id = row.dataset.routine; S.routines = S.routines.filter(x => x.id !== id); planDropRoutine(id); save(); draw(); });
    makeSortable(card, '.swrap[data-sid]', '[data-grip]', ids => { S.routines.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)); save(); }, true);
  };
  sh.refresh = draw; draw();
}
function savedWorkoutsSheet(pick) {
  const sh = openSheet(t('savedworkouts'), '', { tall: true });
  let open = null;
  const rrow = r => `<button class="row" style="width:100%" data-go="${r.id}"><span class="thumb">🏋️</span><span class="grow" style="text-align:left">${r.fav ? '★ ' : ''}${esc(r.name)}<div class="muted small">${r.items.length} ${t('exercises')}</div></span><span class="brand bold">${t('trainstart')}</span></button>`;
  const draw = () => {
    const cats = S.rtCats || [], loose = rtSorted().filter(r => !cats.some(c => c.id === r.cat));
    sh.body.innerHTML = !S.routines.length ? `<p class="muted center">${t('noroutines')}</p>` :
      (cats.some(c => S.routines.some(r => r.cat === c.id)) ? `<h2>${t('rtcats')}</h2><div class="card">${cats.map(c => { const rs = rtSorted().filter(r => r.cat === c.id); return rs.length ? `<button class="row" style="width:100%" data-c="${c.id}"><span class="thumb">📁</span><span class="grow bold" style="text-align:left">${esc(c.name)}<div class="muted small">${rs.length} 🏋️</div></span><span class="muted">${open === c.id ? '⌄' : '›'}</span></button>${open === c.id ? `<div style="margin-left:14px;border-left:2px solid var(--line);padding-left:8px">${rs.map(rrow).join('')}</div>` : ''}` : ''; }).join('')}</div>` : '') +
      (loose.length ? `<h2>${t('routines')}</h2><div class="card">${loose.map(rrow).join('')}</div>` : '');
    sh.body.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { open = open === b.dataset.c ? null : b.dataset.c; draw(); });
    sh.body.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const r = S.routines.find(x => x.id === b.dataset.go); sh.close(); if (pick) pick(r); else startSession(r); });
  };
  draw();
}
function trainToday(d) {
  return trainToday0(d);
}
const sesOf = w => S.sessions.find(x => x.id === w.sid) || S.sessions.find(x => x.day === w.day && x.name === w.name && Math.abs(x.ts - w.ts) < 60000);
function activityDetail(w) {
  const ses = sesOf(w);
  if (ses) { sessionDetail(ses.id); return; }
  const sh = openSheet(esc(w.name) || t('wp_t' + w.type), `<div class="card"><div class="row"><div class="grow">${t('wp_t' + w.type)}</div></div><div class="row"><div class="grow">${t('duration')}</div><div>${fmtMin(w.min)}</div></div><div class="row"><div class="grow">${t('intensity')}</div><div>${t('wp_i' + w.int)}</div></div><div class="row"><div class="grow">${t('exburned')}</div><div class="bold">${r0(w.kcal)} kcal</div></div><div class="row" style="border:0"><div class="grow">${parseDay(w.day).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' })}</div></div></div><p class="muted small center">${t('burnedhow')}</p>`);
}
function burnedSheet(day) {
  const sh = openSheet(t('exburned'), '', { onClose: render });
  const draw = () => {
    const ws = S.workouts.filter(w => w.day === day).sort((a, b) => a.ts - b.ts), tot = ws.reduce((a, w) => a + w.kcal, 0);
    sh.body.innerHTML = `<div class="card center"><div class="big" style="font-size:40px;font-weight:800">${r0(tot)} <span style="font-size:18px">kcal</span></div><div class="muted small">${ws.length} ${t('activities')}</div></div>
      ${ws.length ? `<div class="card">${ws.map(w => { const ses = sesOf(w); return `<div class="row"><button class="grow" data-bo="${w.id}" style="text-align:left">${esc(w.name) || t('wp_t' + w.type)}<div class="muted small">${t('wp_t' + w.type)} · ${fmtMin(w.min)} · ${t('wp_i' + w.int)}${ses ? ` · ${ses.items.reduce((a, i) => a + i.sets.length, 0)} ${t('setsdone')}` : ''}</div></button><div class="bold">${r0(w.kcal)} kcal</div><span class="muted">›</span><button class="red" data-bd="${w.id}">✕</button></div>`; }).join('')}</div>` : `<p class="muted center">${t('noburned')}</p>`}
      <p class="muted small center">${t('burnedhow')}</p>`;
    sh.body.querySelectorAll('[data-bo]').forEach(b => b.onclick = () => activityDetail(S.workouts.find(w => w.id === b.dataset.bo)));
    sh.body.querySelectorAll('[data-bd]').forEach(b => b.onclick = () => { const w = S.workouts.find(x => x.id === b.dataset.bd), ses = w && sesOf(w); if (ses && !confirm(t('delboth'))) return; S.workouts = S.workouts.filter(x => x.id !== b.dataset.bd); if (ses) S.sessions = S.sessions.filter(x => x.id !== ses.id); save(); draw(); });
  };
  draw();
}
// plans d'entrenament d'un dia: llista d'entrades {k:'r', id} (rutina) o {k:'a', id, type, name, min, int} (activitat)
const planOf = day => { const p = (S.trainPlan || {})[day]; return !p ? [] : Array.isArray(p) ? p : [{ k: 'r', id: p }]; };
function planSet(day, arr) { S.trainPlan = S.trainPlan || {}; if (arr.length) S.trainPlan[day] = arr; else delete S.trainPlan[day]; save(); }
function planAddRoutine(day, id) { const a = planOf(day).slice(); if (!a.some(e => e.k === 'r' && e.id === id)) { a.push({ k: 'r', id }); planSet(day, a); } }
function planAddActivity(day, act) { const a = planOf(day).slice(); a.push(Object.assign({ k: 'a', id: uid() }, act)); planSet(day, a); }
function planRemove(day, idx) { const a = planOf(day).slice(); a.splice(idx, 1); planSet(day, a); }
function planDropRoutine(id) { Object.keys(S.trainPlan || {}).forEach(k => planSet(k, planOf(k).filter(e => !(e.k === 'r' && e.id === id)))); }
const rtSorted = () => S.routines.slice().sort((a, b) => (b.fav ? 1 : 0) - (a.fav ? 1 : 0));
function templatesSheet() {
  const sh = openSheet(t('templ'), '', { tall: true, onClose: render });
  const mine = tp => S.routines.find(r => r.tpl === tp.n);
  const draw = () => {
    sh.body.innerHTML = `<p class="muted small">${t('templh')}</p><div class="card">${RT_TEMPL.map((tp, i) => { const m = mine(tp); return `<div class="row" style="align-items:flex-start"><div class="grow"><div class="bold">${esc(tp.n)}</div><div style="display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:4px">${tp.k.map(k => `<button data-tinfo="${k}" class="brand" style="font-size:14px;padding:2px 0;text-align:left">ⓘ ${esc(LIBMAP[k] ? LIBMAP[k][2 + LI[S.lang]] : k)}</button>`).join('')}</div></div><button class="muted" data-tfav="${i}" style="font-size:22px;padding:4px 8px">${m && m.fav ? '★' : '☆'}</button>${m ? `<span class="brand bold small" style="padding:10px 4px">✓ ${t('inmine')}</span>` : `<button class="btn small" data-tadd="${i}">＋ ${t('addmine')}</button>`}</div>`; }).join('')}</div>`;
    sh.body.querySelectorAll('[data-tinfo]').forEach(b => b.onclick = () => exInfoSheet(b.dataset.tinfo));
    sh.body.querySelectorAll('[data-tadd]').forEach(b => b.onclick = () => { makeTemplRoutine(RT_TEMPL[+b.dataset.tadd]); toast('✓ ' + t('inmine')); draw(); });
    sh.body.querySelectorAll('[data-tfav]').forEach(b => b.onclick = () => { const tp = RT_TEMPL[+b.dataset.tfav]; let r = mine(tp); if (!r) r = makeTemplRoutine(tp); r.fav = !r.fav; save(); draw(); });
  };
  draw();
}
function makeTemplRoutine(tp) { const r = { id: 'rt' + uid(), name: tp.n, tpl: tp.n, cat: '', items: tp.k.map(k => Object.assign(libEx(LIBMAP[k]), { sets: [0, 1, 2].map(() => ({ r: tp.r, kg: 0, rir: '' })), ss: false, rest: 0 })).filter(x => x.k) }; S.routines.push(r); save(); return r; }
function addTrainingFlow(day, after) {
  const fin = () => { render(); if (after) after(); };
  actionSheet(t('addtrain'), [
    { label: '📋 ' + t('templ'), run: () => setTimeout(() => actionSheet(t('templ'), RT_TEMPL.map(tp => ({ label: tp.n, run: () => { const r = makeTemplRoutine(tp); planAddRoutine(day, r.id); fin(); } }))), 250) },
    { label: '🗂️ ' + t('savedroutines'), run: () => setTimeout(() => S.routines.length ? savedWorkoutsSheet(r => { planAddRoutine(day, r.id); fin(); }) : toast(t('noroutines')), 250) },
    { label: '✏️ ' + t('trainfree2b'), run: () => setTimeout(() => askText(t('trainfree'), t('addname'), '', n => { const r = { id: 'rt' + uid(), name: n.trim() || t('trainfree'), items: [], cat: '' }; S.routines.push(r); planAddRoutine(day, r.id); render(); if (after) after(); routineSheet(r.id); }), 250) },
    { label: '🏃 ' + t('otheract'), run: () => setTimeout(() => workoutSheet({ plan: true, onSave: act => { planAddActivity(day, act); fin(); } }), 250) }
  ]);
}
const planRowHTML = (e, i) => { if (e.k === 'r') { const r = S.routines.find(x => x.id === e.id); return r ? `<div class="row"><div class="thumb">🏋️</div><div class="grow">${esc(r.name)}<div class="muted small">${r.items.length} ${t('exercises')}</div></div><button class="red" data-trdel="${i}">✕</button></div>` : ''; }
  return `<div class="row"><div class="thumb">🏃</div><div class="grow">${esc(e.name) || t('wp_t' + e.type)}<div class="muted small">${t('wp_t' + e.type)} · ${fmtMin(e.min)} · ${t('wp_i' + e.int)}</div></div><button class="red" data-trdel="${i}">✕</button></div>`; };
function trainToday0(d) {
  const plan = planOf(d);
  const rDone = id => S.sessions.some(x => x.day === d && x.routineId === id && S.workouts.some(w => sesOf(w) && sesOf(w).id === x.id));
  const firstPending = plan.findIndex(e => e.k === 'r' && S.routines.some(r => r.id === e.id) && !rDone(e.id));
  const cards = plan.map((e, i) => {
    if (e.k === 'r') {
      const r = S.routines.find(x => x.id === e.id); if (!r) return '';
      normItems(r.items);
      const done = rDone(r.id), cont = S.draft && S.draft.routineId === r.id;
      if (done || i !== firstPending) return `<div class="card" style="padding:10px 16px"><div class="row" style="border:0;padding:0"><div class="grow ${done ? 'muted' : ''}">${done ? '✅' : '⏭️'} ${esc(r.name)}<div class="muted small">${done ? t('actdone') : t('nextup')}</div></div><button class="red" data-trm="${i}" style="font-size:22px" aria-label="${t('rmtoday')}">✕</button></div></div>`;
      return `<div class="card"><div class="row" style="border:0;padding:0 0 6px"><div class="grow bold" style="font-size:18px">${esc(r.name)} ${done ? '✅' : ''}</div><button class="red" data-trm="${i}" style="font-size:22px" aria-label="${t('rmtoday')}">✕</button></div>
        ${r.items.map(it => `<div class="row small"><div class="grow">${esc(exLabel(it))}</div><div class="muted">${it.sets.length} × ${esc([...new Set(it.sets.map(z => z.r))].join('/'))}</div></div>`).join('')}
        ${r.items.length ? `<button class="btn primary" data-tgo="${r.id}" style="margin-top:10px">${cont ? t('traincont') : t('trainstart')}</button>` : `<button class="btn primary" data-ted="${r.id}" style="margin-top:10px">${t('addexercises')}</button>`}</div>`;
    }
    const adone = S.workouts.some(w => w.aid === e.id);
    return `<div class="card"><div class="row" style="border:0;padding:0 0 6px"><div class="grow"><div class="bold" style="font-size:18px">🏃 ${esc(e.name) || t('wp_t' + e.type)} ${adone ? '✅' : ''}</div><div class="muted small">${t('wp_t' + e.type)} · ${fmtMin(e.min)} · ${t('wp_i' + e.int)} · ~${r0(burnedKcal(e.type, e.min, e.int, e.name))} kcal</div></div><button class="red" data-trm="${i}" style="font-size:22px" aria-label="${t('rmtoday')}">✕</button></div>
      <button class="btn ${adone ? '' : 'primary'}" data-adone="${i}" style="margin-top:6px">${adone ? '✅ ' + t('actdone') : '✓ ' + t('actmark')}</button></div>`;
  }).join('');
  if (!cards) return `<h2>${t('trainday')}</h2><div class="card">${S.draft ? `<div class="bold" style="font-size:18px">${esc(S.draft.name)}</div><p></p><button class="btn primary" id="trainPick">${t('traincont')}</button>` : `<p class="muted small" style="margin:0 0 10px">${t('trainfree2')}</p><button class="btn primary" id="addTrain">＋ ${t('addtrain')}</button><p></p><button class="row" id="freeW" style="width:100%;border:0"><span class="grow brand center">${t('trainfree')}</span></button>`}</div>`;
  return `<h2>${t('traintoday')}</h2>${cards}<button class="btn" id="addTrain" style="width:100%;margin-bottom:10px">＋ ${t('addtrain')}</button>`;
}
const recipeByTitle = ti => (S.recipes.concat(RECIPES).find(r => r.name === ti) || {}).id;
function plannedRow(p) {
  const rc = p.recipe && (p.rid || recipeByTitle(p.title));
  return `<div class="row"><div class="grow" ${rc ? `data-prec="${rc.id || rc}" style="cursor:pointer"` : ''}>${rc ? '📖 ' : ''}${esc(p.title)}<div class="muted small">${t(p.type)} · ${r0(p.kcal)} kcal${rc ? ' · ' + t('tapview') : ''}</div></div><button class="btn small" data-eat="${p.id}">${t('markeaten')}</button><button class="red" data-unplan="${p.id}" style="font-size:22px">✕</button></div>`;
}
function bindPlanned(root) {
  root.querySelectorAll('[data-prec]').forEach(el => el.onclick = () => { const r = S.recipes.concat(RECIPES).find(x => x.id === el.dataset.prec); if (r) recipeSheet(r); });
  root.querySelectorAll('[data-eat]').forEach(b => b.onclick = () => mutate(null, () => markEaten(S.planned.find(x => x.id === b.dataset.eat))));
  root.querySelectorAll('[data-unplan]').forEach(b => b.onclick = () => mutate(null, () => { S.planned = S.planned.filter(x => x.id !== b.dataset.unplan); }));
}
function putFav(f, day, m) { const e = fromItems(f.items.map(i => Object.assign({}, i, { id: uid() })), { day, type: m, title: f.name, recipe: false }); if (day !== today()) e.ts = parseDay(day).getTime() + 12 * 3600e3; addMealEntry(e); consumePantry(e.items); }
function favMealsSheet(day, meal) {
  const sh = openSheet(t('favmeals'), '');
  const draw = () => {
    sh.body.innerHTML = S.favMeals.length ? `<div class="card">${S.favMeals.map(f => `<div class="row"><button class="grow" data-add="${f.id}" style="text-align:left">${esc(f.name)}<div class="muted small">${r0(f.items.reduce((a, i) => a + i.k * i.g / 100, 0))} kcal · ${f.items.length}</div></button><button class="muted" data-hab="${f.id}" style="font-size:20px;padding:4px 8px" title="${t('habit')}">${Object.values(S.habit || {}).includes(f.id) ? '⭐' : '☆'}</button><button class="red" data-del="${f.id}" style="font-size:22px">✕</button></div>`).join('')}</div><p class="muted small center">${t('habhint')}</p>` : `<p class="muted center">${t('none')}</p>`;
    sh.body.querySelectorAll('[data-hab]').forEach(b => b.onclick = () => actionSheet(t('habit'), MEALS.map(m => ({ label: t(m) + ((S.habit || {})[m] === b.dataset.hab ? ' ✓' : ''), run: () => { S.habit = S.habit || {}; if (S.habit[m] === b.dataset.hab) delete S.habit[m]; else S.habit[m] = b.dataset.hab; save(); draw(); } }))));
    sh.body.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const f = S.favMeals.find(x => x.id === b.dataset.add);
      const put = m => { sh.close(); mutate(null, () => { const e = fromItems(f.items.map(i => Object.assign({}, i, { id: uid() })), { day, type: m, title: f.name, recipe: false }); if (day !== today()) e.ts = parseDay(day).getTime() + 12 * 3600e3; addMealEntry(e); consumePantry(e.items); }); };
      if (meal) put(meal); else actionSheet(f.name, MEALS.map(m => ({ label: t(m), run: () => put(m) }))); });
    sh.body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { S.favMeals = S.favMeals.filter(x => x.id !== b.dataset.del); save(); draw(); });
  };
  draw();
}
function dayMenu(day, meal) {
  const hab = meal && (S.habit || {})[meal] && S.favMeals.find(f => f.id === S.habit[meal]);
  const acts = (hab ? [{ label: '⭐ ' + hab.name, run: () => mutate(null, () => putFav(hab, day, meal)) }] : []).concat([{ label: t('addfood'), run: () => addFoodFlow(day, meal) }, { label: t('addrecipe'), run: () => addRecipeFlow(day, meal) }, { label: t('quick'), run: () => quickFlow(day, meal) }]).concat(S.favMeals.length ? [{ label: t('favmeals'), run: () => favMealsSheet(day, meal) }] : []);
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
  app.querySelectorAll('[data-supp]').forEach(b => b.onclick = () => { const l = S.suppLog[d] = S.suppLog[d] || []; const i = l.indexOf(b.dataset.supp); if (i >= 0) l.splice(i, 1); else l.push(b.dataset.supp); save(); render(); });
  bindPlanned(app);
  app.querySelectorAll('[data-tgo]').forEach(b => b.onclick = () => { const r = S.routines.find(x => x.id === b.dataset.tgo); if (!r) return; if (S.draft && S.draft.routineId === r.id) sessionSheet(); else startSession(r); });
  app.querySelectorAll('[data-ted]').forEach(b => b.onclick = () => routineSheet(b.dataset.ted));
  app.querySelectorAll('[data-trm]').forEach(b => b.onclick = () => { if (!confirm(t('rmtodayask'))) return; planRemove(d, +b.dataset.trm); render(); });
  app.querySelectorAll('[data-adone]').forEach(b => b.onclick = () => { const e = planOf(d)[+b.dataset.adone]; if (!e) return; const ex = S.workouts.find(w => w.aid === e.id); if (ex) S.workouts = S.workouts.filter(w => w !== ex); else S.workouts.push({ id: uid(), day: d, ts: Date.now(), type: e.type, min: e.min, int: e.int, name: e.name || '', aid: e.id, kcal: burnedKcal(e.type, e.min, e.int, e.name) }); save(); render(); });
  const at = app.querySelector('#addTrain'); if (at) at.onclick = () => addTrainingFlow(d);
  const bu = app.querySelector('[data-burned]'); if (bu) bu.onclick = () => burnedSheet(d);
  const ea = app.querySelector('[data-exadd]'); if (ea) ea.onclick = () => workoutSheet();
  const fw = app.querySelector('#freeW'); if (fw) fw.onclick = () => startSession(null);
  const dd = app.querySelector('#draftDel'); if (dd) dd.onclick = () => { if (!confirm(t('discardask'))) return; S.draft = null; save(); render(); };
  const mpb = app.querySelector('#mealPlanBtn'); if (mpb) mpb.onclick = mealPlanSheet;
  const dg = app.querySelector('#draftGo'); if (dg) dg.onclick = () => sessionSheet();
  const tp = app.querySelector('#trainPick'); if (tp) tp.onclick = () => sessionSheet();
  const bk = app.querySelector('#bknow'); if (bk) { bk.onclick = () => exportBackup(); app.querySelector('#bklater').onclick = () => { S.backupSnooze = Date.now() + 3 * 864e5; save(); render(); }; }
  app.querySelectorAll('[data-water]').forEach(b => b.onclick = () => { S.water[d] = Math.max((S.water[d] || 0) + +b.dataset.water, 0); save(); render(); });
}

// --- Menjar ---
let picker = null;
function viewFood() {
  return `<h1>${t('food')}</h1><div class="seg"><button data-ft="foods" class="${FOODTAB === 'foods' ? 'on' : ''}">${t('foods')}</button><button data-ft="recipes" class="${FOODTAB === 'recipes' ? 'on' : ''}">${t('recipes')}</button></div><div id="ft"></div>`;
}
let RCAT = null, HQ = '';
const recRow = r => `<div class="row" data-r="${esc(r.id)}" style="cursor:pointer">${recThumb(r)}<div class="grow">${esc(r.name)}</div><div class="muted small">${r0(recipeKcal(r))} kcal</div><button class="muted" data-rstar="${esc(r.id)}" style="font-size:20px;padding:4px 8px">${(S.favRecipes || []).includes(r.id) ? '★' : '☆'}</button></div>`;
function toggleFavRecipe(id) { S.favRecipes = S.favRecipes || []; const i = S.favRecipes.indexOf(id); if (i >= 0) S.favRecipes.splice(i, 1); else S.favRecipes.push(id); save(); }
let RSUB = 'fav', RFAV = false, RSEC = {}, RQ = '', RK = 0, RLIM = 40, RREDRAW = null;
const RCATS = [['esmorzar', ['Esmorzars', 'Breakfasts', 'Desayunos']], ['dinar', ['Dinars', 'Lunches', 'Comidas']], ['sopar', ['Sopars', 'Dinners', 'Cenas']], ['berenar', ['Berenars', 'Snacks', 'Meriendas']], ['proteina', ['Altes en proteïna', 'High protein', 'Altas en proteína']], ['rapides', ['Ràpides (≤ 20 min)', 'Quick (≤ 20 min)', 'Rápidas (≤ 20 min)']], ['vegetarianes', ['Vegetarianes', 'Vegetarian', 'Vegetarianas']], ['carn', ['Carn', 'Meat', 'Carne']], ['peix', ['Peix i marisc', 'Fish and seafood', 'Pescado y marisco']], ['llegums', ['Llegums', 'Legumes', 'Legumbres']], ['pasta-arros', ['Pasta i arròs', 'Pasta and rice', 'Pasta y arroz']], ['amanides', ['Amanides', 'Salads', 'Ensaladas']], ['batuts', ['Batuts', 'Smoothies', 'Batidos']], ['postres', ['Postres saludables', 'Healthy desserts', 'Postres saludables']]];
const rcatName = id => { const bi = RCATS.find(x => x[0] === id); if (bi) return bi[1][LI[S.lang]]; const c = (S.rcats || []).find(x => x.id === id); return c ? c.name : ''; };
const recInCat = (r, id) => !id || (r.c || []).includes(id) || ((S.rcatMap || {})[r.id] || []).includes(id);
// la cerca troba receptes pel nom o per qualsevol ingredient
const recMatch = (r, q) => { if (!q) return true; const ws = norm(q).split(/\s+/).filter(Boolean); const hay = norm(r.name + ' ' + r.items.map(i => { const f = foodById(i.f); return f ? [f.name, f.nameCA, f.nameEN, f.alias].join(' ') : ''; }).join(' ')); return ws.every(w => hay.includes(w)); };
const recSegHTML = () => '';
function recListHTML() {
  const all = S.recipes.concat(RECIPES), isFav = r => (S.favRecipes || []).includes(r.id);
  const ok = r => recInCat(r, RCAT) && recMatch(r, RQ) && (!RK || Math.abs(recipeKcal(r) - RK) <= 150) && (!RFAV || isFav(r));
  const force = RQ || RK || RCAT || RFAV;
  const mine = S.recipes.filter(ok), list = RECIPES.filter(ok); if (RK) list.sort((a, b) => Math.abs(recipeKcal(a) - RK) - Math.abs(recipeKcal(b) - RK));
  const sec = (k, title, inner, n) => `<details class="fold" data-sec="${k}" ${force || RSEC[k] ? 'open' : ''}><summary>${title} · ${n}</summary>${inner}</details>`;
  const favadd = RFAV ? `<div class="card"><button class="row" style="width:100%" data-favadd><span class="thumb">⭐</span><span class="grow brand" style="text-align:left">${t('addfavs')}</span></button></div>` : '';
  return favadd + sec('mine', t('mineshort'), `<div class="card"><button class="row" style="width:100%" data-new><span class="thumb">＋</span><span class="grow brand" style="text-align:left">${t('newrecipe')}</span></button>${mine.map(recRow).join('')}</div>`, mine.length)
    + sec('built', t('builtshort'), `<div class="card">${list.length ? list.slice(0, RLIM).map(recRow).join('') : `<p class="muted center">${t('none')}</p>`}${list.length > RLIM ? `<button class="row" style="width:100%" data-rmore><span class="grow brand center">${t('showmore')} (${list.length - RLIM})</span></button>` : ''}</div>`, list.length);
}
function recBodyHTML(sub) {
  if (RCAT && !rcatName(RCAT)) RCAT = null;
  const bar = RCAT ? `<div class="card"><button class="row" style="width:100%;border:0" data-reccats><span class="grow brand" style="text-align:left">‹ ${t('cats')} · ${esc(rcatName(RCAT))}</span><span data-rcclear class="muted" style="font-size:20px;padding:0 6px">✕</span></button></div>` : `<div class="card"><button class="row" style="width:100%;border:0" data-reccats><span class="thumb">📁</span><span class="grow" style="text-align:left">${t('cats')}</span><span class="muted">›</span></button></div>`;
  return `${bar}<div class="srow"><input type="search" id="rq" value="${esc(RQ)}" placeholder="${t('searchrec')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><button class="bcbtn ${RFAV ? 'on' : ''}" data-rfavt aria-label="${t('favshort')}" style="font-size:24px">${RFAV ? '★' : '☆'}</button></div><div class="field" style="margin-bottom:6px"><input type="text" id="rk" inputmode="numeric" autocomplete="off" value="${RK || ''}" placeholder="${t('kcalsearch')}"><span>kcal</span></div>${RK ? `<p class="muted small" style="margin:0 4px 10px">${t('kcalrange', RK - 150, RK + 150)}</p>` : '<div style="height:6px"></div>'}<div id="reclist">${recListHTML()}</div>`;
}
function recCatsSheet() {
  const sh = openSheet(t('cats'), '', { tall: true, onClose: () => { RREDRAW && RREDRAW(); } });
  const all = S.recipes.concat(RECIPES);
  const draw = () => {
    sh.body.innerHTML = `<div class="card"><button class="row" style="width:100%" data-cp=""><span class="grow" style="text-align:left">${t('rall')}</span>${!RCAT ? '<b class="brand">✓</b>' : ''}</button>${RCATS.map(([id]) => `<button class="row" style="width:100%" data-cp="${id}"><span class="grow" style="text-align:left">${esc(rcatName(id))}<div class="muted small">${all.filter(r => recInCat(r, id)).length}</div></span>${RCAT === id ? '<b class="brand">✓</b>' : ''}</button>`).join('')}</div>
      <h2>${t('mycats')}</h2><div class="card">${(S.rcats || []).map(c => `<div class="row"><button class="grow" data-cp="${c.id}" style="text-align:left">${esc(c.name)}<div class="muted small">${all.filter(r => recInCat(r, c.id)).length}</div></button><button class="muted" data-cm="${c.id}" style="font-size:22px;padding:4px 10px">⋯</button></div>`).join('')}<button class="row" style="width:100%" data-cn><span class="thumb">＋</span><span class="grow brand" style="text-align:left">${t('newcat')}</span></button></div>`;
    sh.body.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => { RCAT = b.dataset.cp || null; sh.close(); });
    sh.body.querySelectorAll('[data-cm]').forEach(b => b.onclick = () => { const c = S.rcats.find(x => x.id === b.dataset.cm); actionSheet(c.name, [{ label: t('renamecat'), run: () => setTimeout(() => askText(t('catname'), t('catname'), c.name, n => { if (n.trim()) { c.name = n.trim(); save(); draw(); } }), 250) }, { label: t('delete'), danger: true, run: () => { S.rcats = S.rcats.filter(x => x.id !== c.id); Object.keys(S.rcatMap).forEach(k => { S.rcatMap[k] = S.rcatMap[k].filter(x => x !== c.id); }); if (RCAT === c.id) RCAT = null; save(); draw(); } }]); });
    sh.body.querySelector('[data-cn]').onclick = () => askText(t('newcat'), t('catname'), '', n => { if (n.trim()) { S.rcats.push({ id: 'c' + uid(), name: n.trim() }); save(); draw(); } });
  };
  draw();
}
function favPickerSheet() {
  const sh = openSheet(t('addfavs'), '', { tall: true, onClose: () => { RREDRAW && RREDRAW(); } });
  let q = '';
  const list = () => S.recipes.concat(RECIPES).filter(r => recMatch(r, q));
  const draw = () => {
    const host = sh.body.querySelector('#fpl'); host.innerHTML = list().map(recRow).join('') || `<p class="muted center">${t('none')}</p>`;
    host.querySelectorAll('[data-r]').forEach(el => el.onclick = e => { if (e.target.closest('[data-rstar]')) return; recipeSheet(S.recipes.concat(RECIPES).find(r => r.id === el.dataset.r)); });
    host.querySelectorAll('[data-rstar]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleFavRecipe(b.dataset.rstar); b.textContent = S.favRecipes.includes(b.dataset.rstar) ? '★' : '☆'; });
  };
  sh.body.innerHTML = `<p class="muted small">${t('favpickh')}</p><input type="search" id="fq" placeholder="${t('searchrec')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" style="margin-bottom:12px"><div class="card" id="fpl"></div>`;
  sh.body.querySelector('#fq').oninput = e => { q = e.target.value; draw(); };
  draw();
}
function bindRecList(root, o) {
  root.querySelectorAll('details[data-sec]').forEach(d => d.ontoggle = () => { RSEC[d.dataset.sec] = d.open; });
  root.querySelectorAll('[data-r]').forEach(el => el.onclick = e => { if (e.target.closest('[data-rstar]')) return; o.pick(S.recipes.concat(RECIPES).find(r => r.id === el.dataset.r)); });
  root.querySelectorAll('[data-rstar]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleFavRecipe(b.dataset.rstar); o.redraw(); });
  const nw = root.querySelector('[data-new]'); if (nw) nw.onclick = () => recipeEditor();
  const fa = root.querySelector('[data-favadd]'); if (fa) fa.onclick = favPickerSheet;
  const mo = root.querySelector('[data-rmore]'); if (mo) mo.onclick = () => { RLIM += 40; o.redraw(); };
}
function bindRecBody(root, o) {
  RREDRAW = o.redraw;
  root.querySelectorAll('[data-rsub]').forEach(b => b.onclick = () => { RSUB = b.dataset.rsub; RLIM = 40; o.redraw(); });
  const ft = root.querySelector('[data-rfavt]'); if (ft) ft.onclick = () => { RFAV = !RFAV; RLIM = 40; o.redraw(); };
  const cb = root.querySelector('[data-reccats]'); if (cb) cb.onclick = e => { if (e.target.closest('[data-rcclear]')) { RCAT = null; o.redraw(); return; } recCatsSheet(); };
  const rk = root.querySelector('#rk'); if (rk) rk.onchange = () => { RK = Math.max(0, Math.round(num(rk.value))) || 0; RLIM = 40; o.redraw(); };
  const rq = root.querySelector('#rq'); if (rq) rq.oninput = () => { RQ = rq.value; RLIM = 40; const lst = root.querySelector('#reclist'); lst.innerHTML = recListHTML(); bindRecList(lst, o); if (o.after) o.after(lst); };
  bindRecList(root, o);
}
function builtinRecipesSheet(onPick) {
  const sh = openSheet(t('builtin'), '', { tall: true, onClose: render });
  const draw = () => {
    sh.body.innerHTML = `<input type="search" id="bq" placeholder="${t('searchr')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" style="margin-bottom:12px"><div class="card" id="bl">${RECIPES.map(recRow).join('')}</div>`;
    const bq = sh.body.querySelector('#bq'); bq.oninput = () => { const v = norm(bq.value).trim(); sh.body.querySelectorAll('[data-r]').forEach(r => { r.style.display = !v || norm(r.textContent).includes(v) ? '' : 'none'; }); };
    sh.body.querySelectorAll('[data-r]').forEach(el => el.onclick = e => { if (e.target.closest('[data-rstar]')) return; { const r = RECIPES.find(x => x.id === el.dataset.r); if (onPick) { sh.close(); onPick(r); } else recipeSheet(r); } });
    sh.body.querySelectorAll('[data-rstar]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleFavRecipe(b.dataset.rstar); b.textContent = S.favRecipes.includes(b.dataset.rstar) ? '★' : '☆'; });
  };
  draw();
}
const recThumb = r => S.rphotos[r.id] ? `<div class="thumb" style="padding:0">${photoImg(S.rphotos[r.id], 40)}</div>` : '<div class="thumb">🍽️</div>';
function bindFood() {
  app.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { FOODTAB = b.dataset.ft; render(); });
  const host = app.querySelector('#ft');
  if (FOODTAB === 'history') {
    host.innerHTML = `<input type="search" id="hq" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('histph'))}" value="${esc(HQ)}"><div id="hl" style="margin-top:10px"></div>`;
    const paint = () => {
      const q = norm(HQ).trim(), words = q.split(/\s+/).filter(Boolean);
      const list = S.meals.filter(m => !words.length || words.every(w => norm(m.title + ' ' + (m.items || []).map(i => i.n).join(' ')).includes(w))).sort((a, b) => a.ts < b.ts ? 1 : -1).slice(0, 150);
      const byDay = {}; list.forEach(m => (byDay[m.day] = byDay[m.day] || []).push(m));
      host.querySelector('#hl').innerHTML = Object.keys(byDay).sort().reverse().map(d => `<h2 style="display:flex;justify-content:space-between;align-items:center"><span>${parseDay(d).toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span><button class="brand" data-hc="${d}" style="font-size:15px;font-weight:700;text-transform:none">⧉ ${t('copyto')}</button></h2><div class="card">${byDay[d].map(m => `<div class="row" data-hd="${d}" data-ht="${m.type}" style="cursor:pointer"><div class="grow">${esc(m.title)}<div class="muted small">${t(m.type)}</div></div><div class="muted">${r0(m.kcal)} kcal</div></div>`).join('')}</div>`).join('') || `<p class="muted center">${t('none')}</p>`;
      host.querySelectorAll('[data-hd]').forEach(r => r.onclick = () => mealDetail(r.dataset.hd, r.dataset.ht));
      host.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => { const from = b.dataset.hc; actionSheet(t('copyto'), [{ label: t('todayd'), run: () => copyMeals(from, today()) }, { label: t('tomorrow'), run: () => copyMeals(from, addDays(today(), 1)) }, { label: t('otherday'), run: () => setTimeout(() => askText(t('otherday'), 'AAAA-MM-DD', today(), v => { if (/^\d{4}-\d{2}-\d{2}$/.test(v.trim())) copyMeals(from, v.trim()); }), 250) }]); });
    };
    host.querySelector('#hq').oninput = e => { HQ = e.target.value; paint(); }; paint();
  } else if (FOODTAB === 'foods') {
    picker = new Picker(host, { onPick: f => gramsSheet(f, { askMeal: true, onDone: (g, m) => mutate(null, () => addFoodMeal(f, g, m, today())) }) });
  } else {
    const swipeOwn = lst => makeSwipeDelete([...lst.querySelectorAll('[data-r]')].filter(el => S.recipes.some(x => x.id === el.dataset.r)), row => { if (!confirm(t('delete') + '?')) return; const id = row.dataset.r; mutate(t('deleted'), () => { S.recipes = S.recipes.filter(x => x.id !== id); }); });
    host.innerHTML = `${recSegHTML(RSUB)}${recBodyHTML(RSUB)}`;
    bindRecBody(host, { redraw: render, pick: recipeSheet, after: swipeOwn }); swipeOwn(host);
  }
}
function recipeSheet(r) {
  const own = S.recipes.some(x => x.id === r.id), ph = S.rphotos[r.id];
  let n = 1, m = currentType();
  const sh = openSheet(r.name, `${ph ? `<div style="margin-bottom:10px">${photoImg(ph, 520).replace('width:520px;height:520px', 'width:100%;height:200px')}</div>` : ''}<div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn" id="rph">${ph ? t('rmphoto') : t('addphoto')}</button><button class="btn" id="rfav">${(S.favRecipes || []).includes(r.id) ? '★ ' + t('favrecipe1') : '☆ ' + t('favrecipe0')}</button></div>
    ${S.rcats.length ? `<div class="lbl" style="margin-top:0">${t('cats')}</div><div class="chips">${S.rcats.map(c => `<button class="chip ${(S.rcatMap[r.id] || []).includes(c.id) ? 'on' : ''}" data-cat="${c.id}">${esc(c.name)}</button>`).join('')}</div>` : ''}
    <div class="card"><div class="row" style="border:0"><div class="grow">${t('servingsn')}</div><div class="step"><button data-n="-1">−</button><b id="nn">1</b><button data-n="1">＋</button></div></div><div id="rbody"></div></div>
    <p class="muted small">${t('recnote')}</p>
    <button class="btn" id="shopb" style="width:100%;margin-bottom:10px">${t('addshop')}</button>
    <div class="seg" id="mseg">${MEALS.map(x => `<button data-m="${x}">${t(x)}</button>`).join('')}</div>
    <button class="btn primary" id="ok">${t('addday')}</button>${own ? `<p></p><button class="btn danger" id="del" style="width:100%">${t('delete')}</button>` : ''}`);
  const paint = () => {
    sh.body.querySelector('#nn').textContent = n;
    sh.body.querySelector('#rbody').innerHTML = `<div class="stats"><div>${r0(recipeKcal(r))}<span>${t('perserv')}</span></div>${r.minutes ? `<div>${r.minutes}<span>${t('min')}</span></div>` : ''}</div>
      <h2 style="margin-left:0">${t('ingredients')}</h2>${r.items.map(i => { const f = foodById(i.f); return f ? `<div class="row small"><div class="grow">${esc(fname(f))}</div><div class="muted">${fmt1(i.g * n)} g</div></div>` : ''; }).join('')}
      ${r.steps && r.steps.length ? `<h2 style="margin-left:0">${t('steps')}</h2><ol class="small" style="padding-left:20px">${r.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}`;
  };
  paint();
  const upd = () => sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); upd();
  sh.body.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = Math.max(1, Math.min(20, n + +b.dataset.n)); paint(); });
  sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.onclick = () => { m = b.dataset.m; upd(); });
  sh.body.querySelector('#shopb').onclick = () => { r.items.forEach(i => addExtra(i.f, i.g * n)); save(); toast(t('saved')); };
  sh.body.querySelector('#ok').onclick = () => { sh.close(); mutate(null, () => addRecipeMeal(r, m, today())); };
  sh.body.querySelector('#rfav').onclick = e => { toggleFavRecipe(r.id); e.target.textContent = S.favRecipes.includes(r.id) ? '★ ' + t('favrecipe1') : '☆ ' + t('favrecipe0'); };
  sh.body.querySelector('#rph').onclick = () => { if (ph) { delete S.rphotos[r.id]; save(); sh.close(); render(); recipeSheet(r); } else pickPhoto(id => { S.rphotos[r.id] = id; save(); sh.close(); render(); recipeSheet(r); }); };
  sh.body.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { const l = S.rcatMap[r.id] = S.rcatMap[r.id] || []; const i = l.indexOf(b.dataset.cat); if (i >= 0) l.splice(i, 1); else l.push(b.dataset.cat); save(); b.classList.toggle('on'); render(); });
  if (own) sh.body.querySelector('#del').onclick = () => { sh.close(); mutate(null, () => { S.recipes = S.recipes.filter(x => x.id !== r.id); }); };
}
function recipeEditor() {
  const items = []; let photoId = null;
  const sh = openSheet(t('newrecipe'), '');
  const draw = () => {
    sh.body.innerHTML = `<div class="card"><input type="text" id="n" placeholder="${t('recipename')}" autocorrect="off" spellcheck="false" value="${esc(sh.name || '')}"><div style="display:flex;align-items:center;gap:10px;margin-top:10px">${photoId ? photoImg(photoId, 56) : ''}<button class="btn" id="eph">${photoId ? t('rmphoto') : t('addphoto')}</button></div></div>
      <div class="card">${items.map((i, ix) => `<div class="row small"><div class="grow">${esc(fname(foodById(i.f)))}</div><div class="muted">${i.g} g</div><button data-rm="${ix}" class="red">✕</button></div>`).join('')}
      <button class="row" style="width:100%" id="addi"><span class="thumb">＋</span><span class="grow">${t('addingr')}</span></button></div>
      <button class="btn primary" id="ok" ${items.length ? '' : 'disabled'}>${t('save')}</button>`;
    sh.body.querySelector('#eph').onclick = () => { sh.name = sh.body.querySelector('#n').value; if (photoId) { photoId = null; draw(); } else pickPhoto(id => { photoId = id; draw(); }); };
    sh.body.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { sh.name = sh.body.querySelector('#n').value; items.splice(+b.dataset.rm, 1); draw(); });
    sh.body.querySelector('#addi').onclick = () => {
      sh.name = sh.body.querySelector('#n').value;
      const ps = openSheet(t('foods'), '<div id="pk"></div>', { tall: true });
      new Picker(ps.body.querySelector('#pk'), { onPick: f => gramsSheet(f, { okLabel: 'addingr', onDone: g => { ps.close(); items.push({ f: f.id, g }); draw(); } }) });
    };
    sh.body.querySelector('#ok').onclick = () => {
      const n = sh.body.querySelector('#n').value.trim(); if (!n || !items.length) return;
      sh.close(); mutate(null, () => { const rid = 'r' + uid(); S.recipes.push({ id: rid, name: n, steps: [], items }); if (photoId) S.rphotos[rid] = photoId; });
    };
  };
  draw();
}


// --- Compra ---
let SUB = null;
const HOME = [
  ['🧴', 'Detergent', 'Detergent', 'Detergente'], ['🧺', 'Suavitzant', 'Fabric softener', 'Suavizante'], ['🍽️', 'Rentaplats', 'Dishwasher tablets', 'Pastillas lavavajillas'], ['🧼', 'Sabó de plats', 'Dish soap', 'Jabón de platos'],
  ['🧽', 'Esponges', 'Sponges', 'Estropajos'], ['🧹', 'Fregasols', 'Floor cleaner', 'Fregasuelos'], ['🪟', 'Netejavidres', 'Glass cleaner', 'Limpiacristales'], ['🧪', 'Lleixiu', 'Bleach', 'Lejía'],
  ['🗑️', 'Bosses d’escombraries', 'Trash bags', 'Bolsas de basura'], ['🧻', 'Paper de vàter', 'Toilet paper', 'Papel higiénico'], ['🧻', 'Paper de cuina', 'Kitchen roll', 'Papel de cocina'], ['🤧', 'Mocadors', 'Tissues', 'Pañuelos'],
  ['🍽️', 'Tovallons', 'Napkins', 'Servilletas'], ['🚿', 'Gel de dutxa', 'Shower gel', 'Gel de ducha'], ['🧴', 'Xampú', 'Shampoo', 'Champú'], ['🧴', 'Condicionador', 'Conditioner', 'Acondicionador'],
  ['🧼', 'Sabó de mans', 'Hand soap', 'Jabón de manos'], ['🪥', 'Pasta de dents', 'Toothpaste', 'Pasta de dientes'], ['🪥', 'Raspall de dents', 'Toothbrush', 'Cepillo de dientes'], ['🧴', 'Desodorant', 'Deodorant', 'Desodorante'],
  ['🪒', 'Fulles d’afaitar', 'Razors', 'Cuchillas de afeitar'], ['🧴', 'Crema hidratant', 'Moisturizer', 'Crema hidratante'], ['☀️', 'Protector solar', 'Sunscreen', 'Protector solar'], ['🩹', 'Tiretes', 'Plasters', 'Tiritas'],
  ['☁️', 'Cotó', 'Cotton', 'Algodón'], ['🧷', 'Bastonets', 'Cotton buds', 'Bastoncillos'], ['🩸', 'Compreses', 'Pads', 'Compresas'], ['🧻', 'Tovalloletes', 'Wipes', 'Toallitas'],
  ['🔋', 'Piles', 'Batteries', 'Pilas'], ['💡', 'Bombetes', 'Light bulbs', 'Bombillas'], ['🥡', 'Paper d’alumini', 'Aluminium foil', 'Papel de aluminio'], ['🫙', 'Film transparent', 'Cling film', 'Film transparente'],
  ['🧊', 'Bosses de congelar', 'Freezer bags', 'Bolsas de congelar'], ['📄', 'Paper de forn', 'Baking paper', 'Papel de horno'], ['🕯️', 'Espelmes', 'Candles', 'Velas'], ['🐾', 'Menjar de mascota', 'Pet food', 'Comida de mascota']
];
const homeName = h => h[1 + LI[S.lang]];
function homeSheet() {
  const sh = openSheet(t('homeitems'), `<div class="field"><input type="text" id="hn" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t('homeown')}"><button class="btn" id="hok">＋</button></div>
    <div class="chips" id="hc"></div>`, { onClose: render });
  const draw = () => {
    sh.body.querySelector('#hc').innerHTML = HOME.map((h, i) => `<button class="chip ${S.shopOther.some(o => o.n === homeName(h)) ? 'on' : ''}" data-h="${i}">${h[0]} ${esc(homeName(h))}</button>`).join('');
    sh.body.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const h = HOME[+b.dataset.h], n = homeName(h), k = S.shopOther.findIndex(o => o.n === n); if (k >= 0) S.shopOther.splice(k, 1); else S.shopOther.push({ n, e: h[0] }); save(); draw(); });
  };
  const add = () => { const inp = sh.body.querySelector('#hn'), n = inp.value.trim(); if (!n) return; if (!S.shopOther.some(o => o.n === n)) S.shopOther.push({ n, e: '🛒' }); inp.value = ''; save(); draw(); };
  sh.body.querySelector('#hok').onclick = add; sh.body.querySelector('#hn').onkeydown = e => { if (e.key === 'Enter') add(); };
  draw();
}

function viewShop() {
  const back = `<div class="monthnav" style="justify-content:flex-start;margin-top:0"><button data-sub="">‹ ${t('back')}</button></div>`;
  if (SUB === 'list') {
    const lines = shopLines(), groups = {};
    lines.forEach(l => { const c = foodById(l.f).category || 'Altres'; (groups[c] = groups[c] || []).push(l); });
    return back + `<h1>${t('shoptitle')}</h1><div class="card"><button class="row" style="width:100%" data-addextra><span class="thumb">＋</span><span class="grow">${t('shopadd')}</span></button><button class="row" style="width:100%" data-addhome><span class="thumb">🧴</span><span class="grow">${t('homeitems')}</span></button></div>
      ${S.shopOther.length ? `<h2>${t('homeitems')}</h2><div class="card">${S.shopOther.map((o, i) => `<div class="row"><div class="thumb">${o.e}</div><div class="grow">${esc(o.n)}</div><button class="brand" data-hdone="${i}" style="font-size:26px;padding:0 6px">✓</button><button class="red" data-hdone="${i}" style="font-size:24px;padding:0 6px">✕</button></div>`).join('')}</div>` : ''}
      ${lines.length ? Object.keys(groups).map(c => `<h2>${t('cat.' + c)}</h2><div class="card">${groups[c].map(l => { const f = foodById(l.f); return `<div class="row"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow">${esc(fname(f))}</div><div class="muted">${r0(l.g)} g</div><button class="brand" data-have="${esc(l.f)}" style="font-size:26px;padding:0 6px">✓</button><button class="red" data-drop="${esc(l.f)}" style="font-size:24px;padding:0 6px">✕</button></div>`; }).join('')}</div>`).join('')
        : (S.shopOther.length ? '' : `<div class="card center" style="padding:28px 16px"><div style="font-size:42px">🛒</div></div>`)}
      <p class="muted small center">${t('fromplan')}</p>
      ${lines.length || S.shopOther.length ? `<button class="btn" id="shareList" style="width:100%;margin-top:6px">${t('share')}</button>` : ''}
      ${S.hiddenShop.length ? `<button class="btn" id="showh" style="width:100%;margin-top:8px">${t('showhidden')}</button>` : ''}`;
  }
  if (SUB === 'days') return back + `<h1>${t('shopdays')}</h1>` + lastWeekHTML();
  if (SUB === 'pantry') {
    return back + `<h1>${t('pantry')}</h1><div class="card"><button class="row" style="width:100%" data-addpantry><span class="thumb">＋</span><span class="grow">${t('shopadd')}</span></button>
      ${S.pantry.map(p => { const f = foodById(p.f); return f ? `<div class="row" data-pi="${esc(p.f)}" style="cursor:pointer"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow">${esc(fname(f))}</div><div class="muted">${r0(p.g)} g</div><button class="amber" data-pfav="${esc(p.f)}" style="font-size:24px;padding:0 6px">${S.favs.includes(p.f) ? '★' : '☆'}</button></div>` : ''; }).join('')}</div>
      ${S.pantry.length ? `<button class="btn danger" data-pclear style="width:100%;margin-top:14px">${t('pantryclear')}</button>` : `<p class="muted center">${t('pantryempty')}</p>`}`;
  }
  if (SUB === 'cook') {
    const list = recipesFromPantry();
    return back + `<h1>${t('cook')}</h1>${list.length ? list.map((x, ix) => `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(x.r.name)}</b><span class="small bold ${x.missing.length ? 'muted' : 'brand'}" style="white-space:nowrap">${x.have}/${x.total} ${t('ingr')}</span></div><div class="muted small" style="margin-top:2px">${r0(recipeKcal(x.r))} kcal</div>
      ${x.missing.length ? `<p class="muted small">${t('missing')}: ${x.missing.map(m => `${esc(fname(foodById(m.f)))} ${r0(m.g)} g`).join(', ')}</p><button class="bold small brand" data-miss="${ix}">${t('addmissing')}</button>` : `<p class="brand small bold" style="margin:6px 0 0">${t('canmake')}</p>`}</div>`).join('') : `<p class="muted center">${t('cookempty')}</p>`}`;
  }
  return `<h1>${t('shop')}</h1><div class="card">
    <button class="row" style="width:100%" data-addany><span class="thumb">＋</span><span class="grow">${t('shopadd')}</span></button>
    <button class="row" style="width:100%" data-sub="list"><span class="thumb">${ICONS.shop.replace('<svg', '<svg style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8"')}</span><span class="grow">${t('shoptitle')}</span><span class="muted">${shopLines().length} ›</span></button>
    <button class="row" style="width:100%" data-sub="days"><span class="thumb">📅</span><span class="grow">${t('shopdays')}</span><span class="muted">${(S.shopDays || []).map(i => SHORTD[i]).join(' ')} ›</span></button>
    <button class="row" style="width:100%" data-sub="pantry"><span class="thumb">🧊</span><span class="grow">${t('pantry')}</span><span class="muted">${S.pantry.length} ›</span></button>
    <button class="row" style="width:100%" data-sub="cook"><span class="thumb">🍳</span><span class="grow">${t('cook')}</span><span class="muted">›</span></button></div>
    <div class="card"><div class="row"><div class="grow">${t('usepantry')}<div class="muted small">${t('usepantryd')}</div></div><input type="checkbox" id="up" ${S.usePantry ? 'checked' : ''} style="width:26px;height:26px"></div>
    <div class="row"><div class="grow">${t('autoconsume')}<div class="muted small">${t('autoconsumed')}</div></div><input type="checkbox" id="ac" ${S.autoConsume ? 'checked' : ''} style="width:26px;height:26px"></div></div>`;
}
function pickShopFood(dest) {
  const sh = openSheet(t('foods'), '<div id="pk"></div>', { tall: true });
  new Picker(sh.body.querySelector('#pk'), { onPick: f => gramsSheet(f, { okLabel: 'save', defaultG: 100, onDone: g => {
    const put = d => { if (d === 'list') addExtra(f.id, g); else setPantry(f.id, pantryG(f.id) + g); save(); render(); toast('✓ ' + fname(f)); };
    if (dest) put(dest); else { sh.close(); actionSheet(t('shopwhere'), [{ label: t('tolist'), run: () => put('list') }, { label: t('topantry'), run: () => put('pantry') }]); }
  } }) });
}
function bindShop() {
  app.querySelectorAll('[data-sday]').forEach(b => b.onclick = () => { const i = +b.dataset.sday, ds = (S.shopDays || []).slice(); if (ds.includes(i)) ds.splice(ds.indexOf(i), 1); else if (ds.length >= 3) { toast(t('shopmax')); return; } else ds.push(i); S.shopDays = ds.sort((a, c) => a - c); save(); render(); });
  const lwb = app.querySelector('[data-lwadd]'); if (lwb) lwb.onclick = () => { const nd = nextShopDay(today()); lastWeekNeed(nd).miss.forEach(x => { const e = S.extras.find(y => y.f === x.f); if (e) e.g = Math.max(e.g, x.g); else S.extras.push({ f: x.f, g: x.g }); }); save(); toast('✓ ' + t('saved')); render(); };
  app.querySelectorAll('[data-sub]').forEach(b => b.onclick = () => { SUB = b.dataset.sub || null; render(); window.scrollTo(0, 0); });
  const q = s => app.querySelector(s);
  if (q('[data-addany]')) q('[data-addany]').onclick = () => pickShopFood(null);
  if (q('[data-addextra]')) q('[data-addextra]').onclick = () => pickShopFood('list');
  if (q('[data-addhome]')) q('[data-addhome]').onclick = homeSheet;
  app.querySelectorAll('[data-hdone]').forEach(b => b.onclick = () => { S.shopOther.splice(+b.dataset.hdone, 1); save(); render(); });
  if (q('[data-addpantry]')) q('[data-addpantry]').onclick = () => pickShopFood('pantry');
  if (q('#up')) q('#up').onchange = e => { S.usePantry = e.target.checked; save(); };
  if (q('#ac')) q('#ac').onchange = e => { S.autoConsume = e.target.checked; save(); };
  app.querySelectorAll('[data-have]').forEach(b => b.onclick = () => { const id = b.dataset.have, l = shopLines().find(x => x.f === id); if (!l) return; setPantry(id, pantryG(id) + l.g); S.extras = S.extras.filter(e => e.f !== id); if (!S.usePantry) S.hiddenShop.push(id); save(); render(); });
  app.querySelectorAll('[data-drop]').forEach(b => b.onclick = () => { S.extras = S.extras.filter(e => e.f !== b.dataset.drop); S.hiddenShop.push(b.dataset.drop); save(); render(); });
  if (q('#showh')) q('#showh').onclick = () => { S.hiddenShop = []; save(); render(); };
  if (q('#shareList')) q('#shareList').onclick = () => {
    const txt = t('shoptitle') + '\n\n' + shopLines().map(l => `• ${fname(foodById(l.f))} — ${r0(l.g)} g`).concat(S.shopOther.map(o => `• ${o.n}`)).join('\n');
    if (navigator.share) navigator.share({ text: txt }).catch(() => {}); else if (navigator.clipboard) { navigator.clipboard.writeText(txt); toast(t('copied')); }
  };
  app.querySelectorAll('[data-pi]').forEach(r => r.onclick = () => pantrySheet(r.dataset.pi));
  makeSwipeDelete([...app.querySelectorAll('[data-pi]')], row => { setPantry(row.dataset.pi, 0); save(); render(); });
  if (q('[data-pclear]')) q('[data-pclear]').onclick = () => { if (confirm(t('pantryclearask'))) { S.pantry = []; save(); render(); } };
  app.querySelectorAll('[data-pfav]').forEach(b => b.onclick = e => { e.stopPropagation(); const id = b.dataset.pfav; S.favs = S.favs.includes(id) ? S.favs.filter(x => x !== id) : S.favs.concat(id); save(); b.textContent = S.favs.includes(id) ? '★' : '☆'; });
  app.querySelectorAll('[data-miss]').forEach(b => b.onclick = () => { recipesFromPantry()[+b.dataset.miss].missing.forEach(m => addExtra(m.f, m.g)); save(); toast(t('saved')); render(); });
}
function pantrySheet(id) {
  const f = foodById(id);
  const sh = openSheet(fname(f), `<div class="row" style="border:0"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow bold">${esc(fname(f))}</div><button id="pf" class="amber" style="font-size:28px">${S.favs.includes(id) ? '★' : '☆'}</button></div><div class="muted" id="cur" style="margin:-4px 0 8px"></div>
    <div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="g" placeholder="${t('amount')}"><span>g</span></div>
    <div class="grams">${[50, 100, 250, 500].map(g => `<button class="chip" data-g="${g}">${g}</button>`).join('')}</div>
    <button class="btn primary" id="plus">${t('addg')}</button><p></p><button class="btn" id="minus" style="width:100%;padding:14px">${t('subg')}</button><p></p><button class="btn danger" id="rm" style="width:100%">${t('removepantry')}</button>`, { onClose: render });
  const g = sh.body.querySelector('#g'), cur = sh.body.querySelector('#cur');
  const upd = () => { cur.textContent = `${t('inpantry')}: ${r0(pantryG(id))} g`; };
  upd();
  sh.body.querySelector('#pf').onclick = e => { S.favs = S.favs.includes(id) ? S.favs.filter(x => x !== id) : S.favs.concat(id); save(); e.target.textContent = S.favs.includes(id) ? '★' : '☆'; };
  sh.body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { g.value = b.dataset.g; });
  sh.body.querySelector('#plus').onclick = () => { const x = num(g.value); if (x > 0) { setPantry(id, pantryG(id) + x); save(); g.value = ''; upd(); } };
  sh.body.querySelector('#minus').onclick = () => { const x = num(g.value); if (x > 0) { setPantry(id, Math.max(pantryG(id) - x, 0)); save(); g.value = ''; upd(); if (pantryG(id) <= 0) sh.close(); } };
  sh.body.querySelector('#rm').onclick = () => { setPantry(id, 0); save(); sh.close(); };
}

// --- Exercici ---
function viewExercise() {
  const from = addDays(today(), -6), list = S.workouts.filter(w => w.day >= from).sort((a, b) => a.day < b.day ? 1 : a.ts < b.ts ? 1 : -1);
  const last = sessionsDesc().slice(0, 5);
  return `<h1>${t('exercise')}</h1>
    ${S.draft ? `<div class="card" style="border:1.5px solid var(--accent)"><div class="row" style="border:0"><div class="grow"><b>${t('resume')}</b><div class="muted small">${esc(S.draft.name)}</div></div><button class="btn" data-resume>${t('resumebtn')}</button></div></div>` : ''}
    ${!S.routines.length && !(S.rtCats || []).length ? `<div class="card center" style="padding:24px 16px"><div style="font-size:42px">🏋️</div><p class="bold" style="margin:8px 0">${t('exempty')}</p><p class="muted small" style="margin:0">${t('exemptyh')}</p></div>` : ''}
    <div class="card"><button class="row" style="width:100%;border:0" data-exlib><span class="thumb">📖</span><span class="grow" style="text-align:left">${t('exlibrary')}<div class="muted small">${t('exlibraryh')}</div></span><span class="muted">›</span></button></div>
    <h2>${t('rtcats')}</h2><p class="muted small" style="margin:-4px 4px 8px">${t('rtcatsh')}</p><div class="card"><button class="row" style="width:100%" data-newcat><span class="thumb">📁</span><span class="grow">${t('rtnewcat')}</span></button>
      ${(S.rtCats || []).map(c => { const rs = S.routines.filter(r => r.cat === c.id); return `<div class="row" data-cat="${c.id}" style="cursor:pointer"><div class="thumb">📁</div><div class="grow bold">${esc(c.name)}<div class="muted small">${rs.length} 🏋️</div></div><button class="muted" data-catmenu="${c.id}" style="font-size:22px;padding:4px 10px">⋯</button></div>`; }).join('')}</div>
    <h2>${t('routines')}</h2><p class="muted small" style="margin:-4px 4px 8px">${t('rtsh')}</p><div class="card"><button class="row" style="width:100%" data-newroutine><span class="thumb">＋</span><span class="grow">${t('newroutine')}</span></button>
      <button class="row" style="width:100%" data-templ><span class="thumb">📋</span><span class="grow">${t('templ')}</span></button>
      <button class="row" style="width:100%" data-wplan><span class="thumb">📅</span><span class="grow">${t('weekplan')}</span></button>
      <button class="row" style="width:100%" data-impr><span class="thumb">📥</span><span class="grow">${t('importR')}</span></button>
      <button class="row" style="width:100%" data-saved><span class="thumb">🗂️</span><span class="grow" style="text-align:left">${t('savedroutines')}<div class="muted small">${S.routines.length}</div></span><span class="muted">›</span></button>
      </div>
    ${last.length ? `<h2>${t('lastsessions')}</h2><div class="card">${last.map(x => `<div class="row" data-session="${x.id}" style="cursor:pointer"><div class="grow">${esc(x.name)}<div class="muted small">${parseDay(x.day).toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short' })} · ${x.items.reduce((a, i) => a + i.sets.length, 0)} ${t('setsdone')} · ${r0(sessionVolume(x))} kg</div></div>${x.items.some(i => i.pr) ? '<span>🏆</span>' : ''}<span class="muted">›</span></div>`).join('')}</div>` : ''}
    <div class="card"><button class="row" style="width:100%;border:0" data-evol><span class="grow">${t('exevol')}</span><span class="muted">›</span></button></div>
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
  makeSwipeDelete([...app.querySelectorAll('[data-routine]')], row => { if (!confirm(t('delroutine') + '?')) return; const id = row.dataset.routine; S.routines = S.routines.filter(x => x.id !== id); planDropRoutine(id); save(); render(); });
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
    sh.body.querySelector('#del').onclick = () => { if (confirm(t('delroutine') + '?')) { S.routines = S.routines.filter(x => x.id !== id); save(); sh.close(); } };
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
  if (S.draft && !confirm(t('resume') + ': ' + S.draft.name + '. ' + t('discardask'))) { sessionSheet(); return; }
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
    sh.body.querySelector('#disc').onclick = () => { if (confirm(t('discardask'))) { S.draft = null; save(); sh.close(); } };
  };
  const paintRB = () => {   // un sol botó: Inicia (verd) / Atura (vermell)
    const b = sh.body.querySelector('#rstart'); if (!b) return; const on = !!RS.end;
    const txt = on ? '■ ' + t('stoprest') : '▶ ' + t('startrest'); if (b.textContent !== txt) b.textContent = txt;
    b.classList.toggle('primary', !on); b.style.background = on ? 'var(--red)' : ''; b.style.color = on ? '#fff' : '';
  };
  const beepPrime = () => { try { AUDIO = AUDIO || new (window.AudioContext || window.webkitAudioContext)(); if (AUDIO.state === 'suspended') AUDIO.resume(); } catch (e) {} };
  const finish = () => {
    if (!d.items.length) { toast(t('nosets')); return; }
    if (!d.items.some(it => it.sets.some(z => z.done))) { if (!confirm(t('marknone'))) return; d.items.forEach(it => it.sets.forEach(z => { z.done = true; })); }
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
      if (changed && confirm(t('updroutine'))) { items.forEach(it => { const ri = rt.items.find(z => z.k === it.k); if (ri) ri.sets = it.sets.map(z => ({ r: z.r, kg: z.kg, rir: z.rir === undefined ? '' : z.rir })); }); } }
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
  sh.body.querySelector('#del').onclick = () => { if (confirm(t('delete') + '?')) { S.sessions = S.sessions.filter(z => z.id !== id); save(); sh.close(); } };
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

// --- Perfil ---
function viewProfile() {
  return `<h1>${t('profile')}</h1><div class="seg">${['calendar', 'goals'].map(k => `<button data-pt="${k}" class="${PTAB === k ? 'on' : ''}">${t(k === 'calendar' ? 'progtab' : k)}</button>`).join('')}</div><div id="pt"></div>`;
}
function bindProfile() {
  app.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { PTAB = b.dataset.pt; render(); });
  const host = app.querySelector('#pt');
  if (PTAB === 'goals') goalsView(host); else { host.innerHTML = '<div id="pcal"></div><h2 style="margin-top:8px">' + t('evolution') + '</h2><div id="pevo"></div>'; calendarView(host.querySelector('#pcal')); evolutionView(host.querySelector('#pevo')); }
}
function dayStatus(k) {
  const td = today(), s = sums(k).k, target = targetFor(k);
  if (k > td) return plannedKcal(k) > 0 ? { c: 'var(--accent)', pct: Math.min(plannedKcal(k) / target, 1) } : { c: 'var(--unlit)', pct: 0 };
  if (k === td) return { c: 'var(--accent)', pct: Math.min((s + plannedKcal(k)) / target, 1) };
  if (s <= 0) return { c: 'var(--unlit)', pct: 0 };
  const pct = Math.min(s / target, 1);
  if (S.exceptions[k] !== undefined) return { c: '#c294fa', pct: Math.max(pct, .02) };
  if (Math.abs(s - target) <= S.margin) return { c: '#66cc85', pct };
  const g = S.profile ? S.profile.goal : null, over = s > target;
  // pèrdua: vermell si menges de més; guanyar múscul: vermell si menges de menys; mantenir: vermell als dos costats
  let red;
  if (g === null) red = over; else if (isLoss(g)) red = over; else if (g === 3) red = !over; else red = true;
  return { c: red ? '#ff6b6b' : '#ffb84d', pct };
}
let CALOPEN = false, WEEKOFF = 0, SWIPED = 0;
function dayCell(k) {
  const st = dayStatus(k), C = 2 * Math.PI * 44;
  return `<button class="day ${k === today() ? 'today' : ''}" data-day="${k}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" style="stroke:var(--line)" stroke-width="7"/>${st.pct > 0 ? `<circle cx="50" cy="50" r="44" fill="none" style="stroke:${st.c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C * st.pct).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/>` : (k > today() ? '' : `<circle cx="50" cy="50" r="44" fill="none" style="stroke:${st.c}" stroke-width="7" opacity=".5"/>`)}</svg><span>${+k.slice(8)}</span></button>`;
}
function calendarView(host) {
  const dows = [...Array(7)].map((_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale(), { weekday: 'short' }).slice(0, 2));
  if (!CALOPEN) {   // tira de dies que es llisca dia a dia; si piques el quadrat, s'obre tot el mes
    const mon = (parseDay(today()).getDay() + 6) % 7, base = addDays(today(), -mon), RANGE = 70;
    const days = Array.from({ length: RANGE * 2 + 7 }, (_, i) => addDays(base, i - RANGE));
    host.innerHTML = `<div class="card" id="strip" style="padding:40px 6px 18px;position:relative"><div class="bold center" id="wkmonth" style="position:absolute;left:50px;right:80px;top:10px;font-size:17px"></div><button id="calprev" class="brand" aria-label="prev" style="position:absolute;left:8px;top:6px;font-size:24px;padding:2px 10px">‹</button><button id="calnext" class="brand" aria-label="next" style="position:absolute;right:46px;top:6px;font-size:24px;padding:2px 10px">›</button><button id="calinfo" class="brand" aria-label="info" style="position:absolute;right:12px;top:6px;font-size:22px;padding:4px 8px">ⓘ</button>
      <div id="wk" class="wkscroll">${days.map(k => `<div class="wkcol"><div class="dow">${esc(parseDay(k).toLocaleDateString(locale(), { weekday: 'short' }).slice(0, 2))}</div>${dayCell(k)}</div>`).join('')}</div>
      <div class="center" style="margin-top:10px;height:24px"><button id="caltoday" class="brand bold" style="font-size:15px;visibility:hidden">${t('todayd')}</button></div></div>`;
    host.querySelector('#calinfo').onclick = e => { e.stopPropagation(); openSheet('ⓘ', `<div class="card">${[['#66cc85', t('lg_ok')], ['#ff6b6b', t('lg_over')], ['#ffb84d', t('lg_under')], ['#c294fa', t('lg_exc')], ['var(--accent)', t('lg_today')]].map(([c, l]) => `<div class="row"><span style="width:22px;height:22px;border-radius:50%;border:4px solid ${c};flex:none"></span><div class="grow">${l}</div></div>`).join('')}</div><p class="muted small center">${t('openmonth')}</p><p class="muted small center">Kcalma v91</p>`); };
    const wk = host.querySelector('#wk'), colW = () => wk.firstElementChild.getBoundingClientRect().width;
    const monthName = k => parseDay(k).toLocaleDateString(locale(), { month: 'long' }).replace(/^./, c => c.toUpperCase());
    let raf = 0, visStart = RANGE;
    const upd = () => { const i = Math.min(Math.max(0, Math.round(wk.scrollLeft / colW())), days.length - 7); visStart = i; const vis = days.slice(i, i + 7); host.querySelector('#wkmonth').textContent = [...new Set([vis[0], vis[6]].map(monthName))].join(' – '); host.querySelector('#caltoday').style.visibility = vis.includes(today()) ? 'hidden' : 'visible'; };
    wk.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(upd); }, { passive: true });
    requestAnimationFrame(() => { wk.style.scrollBehavior = 'auto'; wk.scrollLeft = RANGE * colW(); upd(); wk.style.scrollBehavior = ''; });
    host.querySelectorAll('[data-day]').forEach(b => b.onclick = e => { e.stopPropagation(); daySheet(b.dataset.day); });
    host.querySelector('#calprev').onclick = e => { e.stopPropagation(); wk.scrollBy({ left: -7 * colW(), behavior: 'smooth' }); };
    host.querySelector('#calnext').onclick = e => { e.stopPropagation(); wk.scrollBy({ left: 7 * colW(), behavior: 'smooth' }); };
    host.querySelector('#caltoday').onclick = e => { e.stopPropagation(); wk.scrollTo({ left: RANGE * colW(), behavior: 'smooth' }); };
    host.querySelector('#strip').onclick = () => { CALOPEN = true; MONTH = days[visStart + 3].slice(0, 7); calendarView(host); };
    return;
  }
  const [Y, M] = MONTH.split('-').map(Number), first = new Date(Y, M - 1, 1), n = new Date(Y, M, 0).getDate();
  const off = (first.getDay() + 6) % 7;
  let cells = dows.map(d => `<div class="dow">${esc(d)}</div>`).join('') + '<div></div>'.repeat(off);
  for (let d = 1; d <= n; d++) cells += dayCell(`${Y}-${pad(M)}-${pad(d)}`);
  host.innerHTML = `<div class="monthnav"><button data-mn="-1">‹</button><span>${esc(first.toLocaleDateString(locale(), { month: 'long', year: 'numeric' }).replace(/^./, c => c.toUpperCase()))}</span><button data-mn="1">›</button></div><div class="card" style="padding:14px 12px"><div class="cal">${cells}</div></div><button class="btn" id="calclose" style="width:100%;margin-top:4px">${t('closemonth')}</button>`;
  host.querySelector('#calclose').onclick = () => { CALOPEN = false; calendarView(host); };
  host.querySelectorAll('[data-mn]').forEach(b => b.onclick = () => { const d = new Date(Y, M - 1 + +b.dataset.mn, 1); MONTH = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; render(); });
  host.querySelectorAll('[data-day]').forEach(b => b.onclick = () => daySheet(b.dataset.day));
}
function daySheet(day) {
  const fut = day > today();
  const sh = openSheet(parseDay(day).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, c => c.toUpperCase()), '', { onClose: render });
  const draw = () => {
    const s = sums(day), list = mealsOn(day), dw = S.weights.find(w => w.day === day), pk = plannedKcal(day), g = goalFor(day), ov = !!S.overrides[day];
    sh.body.innerHTML = `<div class="card"><div class="row"><div class="grow">${t('eaten')}</div><div>${r0(s.k)} kcal</div></div><div class="row"><div class="grow">${t('planned')}</div><div>${r0(pk)} kcal</div></div><div class="row"><div class="grow">${t('goal')}</div><div>${targetFor(day)} kcal</div></div><div class="row"><div class="grow">${t('available')}</div><div>${r0(targetFor(day) - s.k - pk)} kcal</div></div></div>
      <h2>${t('daygoals')}</h2><div class="card">${[['kcal', 'kcal'], ['protein', t('protein') + ' (g)'], ['carbs', t('carbs') + ' (g)'], ['fat', t('fat') + ' (g)']].map(([k, l]) => `<div class="row"><div class="grow">${l}</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="numeric" data-dg="${k}" value="${g[k]}" class="numbox"></div>`).join('')}
        ${ov ? `<button class="row" style="width:100%" id="dgreset"><span class="grow brand">${t('reset')}</span></button>` : ''}</div>
      <div class="card"><div class="row" style="border:0"><div class="grow">${t('exception')}<div class="muted small">${t('exceptionhint')}</div></div><input type="checkbox" id="exon" ${S.exceptions[day] !== undefined ? 'checked' : ''} style="width:26px;height:26px"></div>${S.exceptions[day] !== undefined ? `<input type="text" id="exnote" autocomplete="off" placeholder="${t('exnote')}" value="${esc(S.exceptions[day])}" style="margin-top:8px">` : ''}</div>
      <h2>${t('eaten')}</h2><div class="card">${list.map(m => `<div class="row"><button class="grow" data-edit="${m.type}" style="text-align:left">${esc(m.title)}<div class="muted small">${t(m.type)}</div></button><div class="bold">${r0(m.kcal)} kcal</div><button class="red" data-del="${m.id}">✕</button></div>`).join('') || `<p class="muted center">${t('noeaten')}</p>`}
      ${fut ? '' : `<button class="row" style="width:100%" data-a="food"><span class="thumb">＋</span><span class="grow">${t('addfood')}</span></button><button class="row" style="width:100%" data-a="quick"><span class="thumb">✏️</span><span class="grow">${t('quick')}</span></button>`}
      ${list.length ? `<button class="row" style="width:100%" data-a="delday"><span class="thumb">🗑️</span><span class="grow red">${t('delday')}</span></button>` : ''}
      ${!fut && day !== today() && list.length ? `<button class="row" style="width:100%" data-a="copy"><span class="thumb">⧉</span><span class="grow">${t('copytoday')}</span></button>` : ''}</div>
      <h2>${t('trainday')}</h2><div class="card">${planOf(day).map((e, i) => planRowHTML(e, i)).join('')}<button class="row" style="width:100%" data-addtrain><span class="thumb">＋</span><span class="grow brand" style="text-align:left">${t('addtrain')}</span></button></div>
      <h2>${t('planned')}</h2><div class="card">${plannedOn(day).map(p => plannedRow(p)).join('')}<button class="row" style="width:100%" data-a="plan"><span class="thumb">＋</span><span class="grow">${t('planmeal')}</span></button><p class="muted small" style="margin:6px 0 0">${t('plannothint')}</p></div>
      <h2>${t('dupday')}</h2><div class="card"><button class="row" style="width:100%" data-dup="d"><span class="thumb">⧉</span><span class="grow" style="text-align:left">${t('dupday')}</span></button><button class="row" style="width:100%" data-dup="w"><span class="thumb">⧉</span><span class="grow" style="text-align:left">${t('dupweek')}</span></button><p class="muted small" style="margin:6px 0 0">${t('duphint')}</p></div>
      ${fut ? '' : `<h2>${t('weight')}</h2><div class="card"><div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="w" placeholder="${t('weightday')}" value="${dw ? dw.kg : ''}"><span>kg</span><button class="btn" id="wsave">${t('save')}</button></div></div>`}`;
    sh.body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { mutate(null, () => { S.meals = S.meals.filter(x => x.id !== b.dataset.del); }); });
    sh.body.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => mealDetail(day, b.dataset.edit));
    sh.body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      if (a === 'food') addFoodFlow(day, null); if (a === 'quick') quickFlow(day, null); if (a === 'copy') copyMeals(day, today());
      if (a === 'delday' && confirm(t('delaskday'))) mutate(t('deleted'), () => { S.meals = S.meals.filter(m => m.day !== day); });
      if (a === 'plan') actionSheet(t('planmeal'), [{ label: t('addfood'), run: () => addFoodFlow(day, null, true) }, { label: t('addrecipe'), run: () => addRecipeFlow(day, null, true) }]);
    });
    sh.body.querySelectorAll('[data-dg]').forEach(i => i.onchange = () => { const v = r0(num(i.value)); if (v > 0) mutate(null, () => { S.overrides[day] = scaleGoal(goalFor(day), i.dataset.dg, v); }); else draw(); });
    const rs = sh.body.querySelector('#dgreset'); if (rs) rs.onclick = () => mutate(null, () => { delete S.overrides[day]; });
    const eo = sh.body.querySelector('#exon'); eo.onchange = e => { if (e.target.checked) S.exceptions[day] = ''; else delete S.exceptions[day]; save(); draw(); render(); };
    const en = sh.body.querySelector('#exnote'); if (en) en.onchange = e => { S.exceptions[day] = e.target.value.trim(); save(); };
    sh.body.querySelectorAll('[data-trdel]').forEach(b => b.onclick = () => { planRemove(day, +b.dataset.trdel); draw(); render(); });
    const atb = sh.body.querySelector('[data-addtrain]'); if (atb) atb.onclick = () => addTrainingFlow(day, () => { draw(); });
    bindPlanned(sh.body);
    sh.body.querySelectorAll('[data-dup]').forEach(b => b.onclick = () => dupSheet(day, b.dataset.dup === 'w'));
    const ws = sh.body.querySelector('#wsave');
    if (ws) ws.onclick = () => { const v = num(sh.body.querySelector('#w').value); if (v > 20 && v < 400) { mutate(null, () => setWeight(day, v)); } };
  };
  draw();
  sh.refresh = draw;
}
function duplicateDay(from, to) {
  const fut = to > today();
  mealsOn(from).forEach(m => { const c = JSON.parse(JSON.stringify(m)); c.id = uid(); c.day = to; if (fut) { delete c.ts; planEntry(c); } else { c.ts = to === today() ? Date.now() : parseDay(to).getTime() + 12 * 3600e3; S.meals.push(c); } });
  plannedOn(from).forEach(p => { const c = JSON.parse(JSON.stringify(p)); delete c.id; c.day = to; planEntry(c); });
  const tp = planOf(from).map(e => e.k === 'a' ? Object.assign({}, e, { id: uid() }) : Object.assign({}, e));
  S.sessions.filter(x => x.day === from && x.routineId && S.routines.some(r => r.id === x.routineId)).forEach(x => { if (!tp.some(e => e.k === 'r' && e.id === x.routineId)) tp.push({ k: 'r', id: x.routineId }); });
  const cur = planOf(to).slice(); tp.forEach(e => { if (!(e.k === 'r' && cur.some(c => c.k === 'r' && c.id === e.id))) cur.push(e); });
  if (cur.length) planSet(to, cur);
  if (S.overrides[from]) S.overrides[to] = JSON.parse(JSON.stringify(S.overrides[from]));
}
function dupSheet(day, week) {
  const mon = d => addDays(d, -dowIdx(d));
  const sh = openSheet(week ? t('dupweek') : t('dupday'), `<p class="muted small">${week ? t('dupweekh') : t('duphint')}</p><div class="card"><input type="date" id="dd" value="${addDays(week ? mon(day) : day, week ? 7 : 1)}"></div><button class="btn primary" id="ddo">${t('dupgo')}</button>`);
  sh.body.querySelector('#ddo').onclick = () => {
    const v = sh.body.querySelector('#dd').value; if (!v) return;
    sh.close();
    mutate(t('copied'), () => {
      if (!week) { if (v !== day) duplicateDay(day, v); return; }
      const a = mon(day), b = mon(v); if (a === b) return;
      for (let i = 0; i < 7; i++) duplicateDay(addDays(a, i), addDays(b, i));
    });
  };
}
function setWeight(day, kg) { S.weights = S.weights.filter(w => w.day !== day).concat({ day, kg }); S.weights.sort((a, b) => a.day < b.day ? -1 : 1); }
let GSEL = -1;
function goalsView(host) {
  const dows = [...Array(7)].map((_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale(), { weekday: 'short' }).slice(0, 2));
  const own = GSEL >= 0 && S.week && S.week[GSEL];
  const cur = GSEL < 0 ? S.goals : (own || S.goals);
  host.innerHTML = `<div class="chips"><button class="chip ${GSEL < 0 ? 'on' : ''}" data-gs="-1">${t('general')}</button>${dows.map((d, i) => `<button class="chip ${GSEL === i ? 'on' : ''}" data-gs="${i}">${esc(d)}</button>`).join('')}</div>
    <div class="card">${GSEL >= 0 && !own ? `<p class="muted small" style="margin:0 0 6px">${t('samegen')}</p>` : ''}${[['kcal', 'kcal'], ['protein', t('protein') + ' (g)'], ['carbs', t('carbs') + ' (g)'], ['fat', t('fat') + ' (g)']].filter(([k]) => k === 'kcal' || !S.hideMacros).map(([k, label]) =>
    `<div class="row"><div class="grow">${label}</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="numeric" data-g="${k}" value="${cur[k]}" class="numbox"></div>`).join('')}
    ${own ? `<button class="row" style="width:100%" id="wkreset"><span class="grow brand">${t('reset')}</span></button>` : ''}
    ${S.hideMacros ? '' : `<div class="row"><div class="grow">${t('margin')}</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="numeric" data-margin value="${S.margin}" class="numbox"></div>`}
    <label class="row" style="border:0"><span class="grow">${t('showmacros')}</span><input type="checkbox" id="shm" ${S.hideMacros ? '' : 'checked'} style="width:26px;height:26px"></label></div><p class="muted small">${t('weekhint')}</p><p class="muted small">${t('goalshint')}</p><button class="btn" id="redo" style="width:100%;padding:14px">${t('plan')}</button>`;
  host.querySelector('#redo').onclick = () => onboarding(true);
  host.querySelectorAll('[data-gs]').forEach(b => b.onclick = () => { GSEL = +b.dataset.gs; goalsView(host); });
  const rs = host.querySelector('#wkreset'); if (rs) rs.onclick = () => { S.week[GSEL] = null; save(); goalsView(host); };
  host.querySelectorAll('[data-g]').forEach(i => i.onchange = () => {
    const v = r0(num(i.value)); if (v <= 0) { goalsView(host); return; }
    const g = scaleGoal(cur, i.dataset.g, v);   // si canvies les kcal, els macros es reparteixen en la mateixa proporció
    if (GSEL < 0) S.goals = g; else { S.week = S.week || Array(7).fill(null); S.week[GSEL] = g; }
    save(); goalsView(host);
  });
  const mg = host.querySelector('[data-margin]'); if (mg) mg.onchange = e => { S.margin = Math.max(0, r0(num(e.target.value))); save(); };
  host.querySelector('#shm').onchange = e => { S.hideMacros = !e.target.checked; save(); goalsView(host); };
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
    const ticks = Math.min(3, ws.length - 1);
    for (let i = 0; i <= ticks; i++) { const ms = x0 + (x1 - x0) * i / ticks; s += `<text x="${X(ms)}" y="${H - 8}" class="gt" font-size="11" text-anchor="${i === 0 ? 'start' : i === ticks ? 'end' : 'middle'}">${new Date(ms).toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}</text>`; }
    s += `<polyline fill="none" class="pl" stroke-width="2.5" stroke-linejoin="round" points="${ws.map(w => X(parseDay(w.day).getTime()).toFixed(1) + ',' + Y(w.kg).toFixed(1)).join(' ')}"/>`;
  }
  if (ws.length > 2) { const ma = ws.map(w => { const ms = parseDay(w.day).getTime(), win = ws.filter(z => { const m = parseDay(z.day).getTime(); return m <= ms && m > ms - 7 * 864e5; }); return [ms, win.reduce((a, z) => a + z.kg, 0) / win.length]; });
    s += `<polyline fill="none" class="ma" stroke-width="2.5" stroke-linejoin="round" points="${ma.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}"/>`; }
  ws.forEach(w => { s += `<circle cx="${X(parseDay(w.day).getTime()).toFixed(1)}" cy="${Y(w.kg).toFixed(1)}" r="4" class="pt"/>`; });
  if (S.weightGoal > 0) { const y = Y(S.weightGoal); s += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="gg" stroke-width="2.5" stroke-dasharray="8 5"/><text x="${W - R}" y="${y - 6}" text-anchor="end" class="ga" font-size="12" font-weight="600">${t('goal')} ${fmt1(S.weightGoal)} kg</text>`; }
  if (!ws.length) s += `<text x="${W / 2}" y="${H / 2}" class="gt" font-size="13" text-anchor="middle">${esc(t('noweights'))}</text>`;
  return s + '</svg>';
}
const SUPP_DOSE = { 'creatina': '5 g', 'proteina': '30 g', 'whey': '30 g', 'vitamina d': '1000 UI', 'omega': '1-2 càpsules', 'magnesi': '300 mg', 'multivitaminic': '1 comprimit', 'cafeina': '200 mg', 'bcaa': '5-10 g', 'colagen': '10 g', 'zinc': '15 mg', 'ferro': '14 mg', 'vitamina c': '500 mg', 'vitamina b12': '250 mcg', 'melatonina': '1 mg' };
const suppDose = n => { const k = norm(n); const m = Object.keys(SUPP_DOSE).find(x => k.includes(x)); return m ? SUPP_DOSE[m] : ''; };
function weekSummaryHTML() {
  const from = addDays(today(), -6), days = [...Array(7)].map((_, i) => addDays(from, i));
  const logged = days.filter(d => sums(d).k > 0), n = logged.length;
  const wk = S.weights.filter(w => w.day >= from).sort((a, b) => a.day < b.day ? -1 : 1), prev = S.weights.filter(w => w.day < from).sort((a, b) => a.day < b.day ? 1 : -1)[0];
  const start = prev ? prev.kg : wk.length ? wk[0].kg : null, endW = wk.length ? wk[wk.length - 1].kg : null, dw = start != null && endW != null ? endW - start : null;
  const inM = logged.filter(d => Math.abs(sums(d).k - targetFor(d)) <= S.margin).length;
  const trn = S.workouts.filter(w => w.day >= from && !S.sessions.some(x => x.day === w.day && x.name === w.name && w.type === 0)).length + S.sessions.filter(x => x.day >= from).length;
  const avg = f => n ? r0(logged.reduce((a, d) => a + sums(d)[f], 0) / n) : 0;
  return `<h2>${t('weeksum')}</h2><div class="card"><div class="stats" style="flex-wrap:wrap;gap:16px 22px"><div>${avg('k')}<span>${t('avgkcal')}</span></div><div>${inM}/${n}<span>${t('daysin')}</span></div><div>${avg('p')} g<span>${t('avgprot')}</span></div>
    <div>${dw == null ? '—' : (dw > 0 ? '+' : '') + fmt1(dw) + ' kg'}<span>${t('wchange')}</span></div><div>${trn}<span>${t('trainings')}</span></div><div>${n}/7<span>${t('logdays')}</span></div></div></div>`;
}
function milestoneHTML() {
  const ws = [...S.weights].sort((a, b) => a.day < b.day ? -1 : 1); if (!S.weightGoal || ws.length < 2) return '';
  const start = ws[0].kg, cur = ws[ws.length - 1].kg, tot = start - S.weightGoal; if (!tot) return '';
  const pct = Math.max(0, Math.min(100, r0((start - cur) / tot * 100))), m = pct >= 100 ? 'mile100' : pct >= 75 ? 'mile75' : pct >= 50 ? 'mile50' : pct >= 25 ? 'mile25' : '';
  return `<div class="card"><div class="bold">${t('progress')}</div><div class="progress"><i style="width:${pct}%"></i></div><div class="small muted">${t('pctdone', pct, fmt1(start), fmt1(S.weightGoal))}</div>${m ? `<div class="bold" style="margin-top:6px">${t(m)}</div>` : ''}</div>`;
}
function lineSVG(pts, fy) {   // pts: [{ms, y}]
  const W = 340, H = 210, L = 10, R = 40, T0 = 18, B0 = 26, ys = pts.map(p => p.y), lo = Math.min(...ys) - 1, hi = Math.max(...ys) + 1;
  const x0 = pts[0].ms, x1 = pts.length > 1 ? pts[pts.length - 1].ms : x0 + 864e5;
  const X = ms => L + (pts.length > 1 ? (ms - x0) / (x1 - x0) : .5) * (W - L - R), Y = v => T0 + (1 - (v - lo) / (hi - lo || 1)) * (H - T0 - B0);
  let svg = `<svg class="chart" viewBox="0 0 ${W} ${H}">`;
  for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4, y = Y(v); svg += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="gl"/><text x="${W - R + 5}" y="${y + 4}" class="gt" font-size="11">${fy(v)}</text>`; }
  if (pts.length > 1) { svg += `<polyline fill="none" class="pl" stroke-width="2.5" stroke-linejoin="round" points="${pts.map(p => X(p.ms).toFixed(1) + ',' + Y(p.y).toFixed(1)).join(' ')}"/>`; const ticks = Math.min(3, pts.length - 1); for (let i = 0; i <= ticks; i++) { const ms = x0 + (x1 - x0) * i / ticks; svg += `<text x="${X(ms)}" y="${H - 8}" class="gt" font-size="11" text-anchor="${i === 0 ? 'start' : i === ticks ? 'end' : 'middle'}">${new Date(ms).toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}</text>`; } }
  pts.forEach(p => { svg += `<circle cx="${X(p.ms).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="4" class="pt"/>`; });
  return svg + '</svg>';
}
function bodyFatSheet() {
  let sex = (S.profile && S.profile.sex) || 'm';
  const sh = openSheet(t('bodyfat'), '', { onClose: render });
  const draw = () => {
    const rows = S.bodyfat.slice().sort((a, b) => a.day < b.day ? -1 : 1);
    sh.body.innerHTML = `${rows.length ? `<div class="card">${lineSVG(rows.map(r => ({ ms: parseDay(r.day).getTime(), y: r.pct })), v => fmt1(v) + '%')}</div>` : ''}
      <div class="lbl">${t('pickbody')}</div><div class="seg"><button data-sx="m" class="${sex === 'm' ? 'on' : ''}">${t('male')}</button><button data-sx="f" class="${sex === 'f' ? 'on' : ''}">${t('female')}</button></div>
      <div class="bodies">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<button class="bodyc" data-bi="${i}"><img src="body-${sex}${i + 1}.png" alt=""><b>${i + 1}</b><span>${t('bf' + i + (sex === 'f' ? 'f' : ''))}</span></button>`).join('')}</div>
      ${rows.length ? `<h2>${t('history')}</h2><div class="card">${rows.slice().reverse().map(r => `<div class="row"><div class="grow">${parseDay(r.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' })}</div><div>${fmt1(r.pct)} %</div><button class="red" data-bd="${r.day}">✕</button></div>`).join('')}</div>` : ''}`;
    sh.body.querySelectorAll('[data-sx]').forEach(b => b.onclick = () => { sex = b.dataset.sx; draw(); });
    sh.body.querySelectorAll('[data-bi]').forEach(b => b.onclick = () => { const i = +b.dataset.bi; S.bodyfat = S.bodyfat.filter(x => x.day !== today()).concat({ day: today(), idx: i, pct: Math.min(BODYFAT[i] + (sex === 'f' ? 8 : 0), 48) }); save(); draw(); });
    sh.body.querySelectorAll('[data-bd]').forEach(b => b.onclick = () => { S.bodyfat = S.bodyfat.filter(x => x.day !== b.dataset.bd); save(); draw(); });
  };
  draw();
}
function progressPhotosSheet() {
  let view = 'front', sel = [];
  const sh = openSheet(t('pphotos'), '', { onClose: render });
  const draw = () => {
    const rows = S.pphotos.filter(p => p.view === view).sort((a, b) => a.day < b.day ? 1 : -1);
    sh.body.innerHTML = `<div class="seg">${['front', 'side', 'back'].map(v => `<button data-v="${v}" class="${view === v ? 'on' : ''}">${t(v === 'back' ? 'backv' : v)}</button>`).join('')}</div>
      <button class="btn" id="addpp" style="width:100%;padding:14px;margin-bottom:10px">＋ ${t('addpp')}</button>
      ${rows.length ? `<p class="muted small center">${t('pickpair')}</p><div class="pgrid">${rows.map(p => `<button data-p="${p.id}" style="position:relative;border-radius:10px;${sel.includes(p.id) ? 'outline:3px solid var(--accent)' : ''}">${photoImg(p.photo, 120).replace('width:120px;height:120px', 'width:100%;height:120px')}<span class="small" style="position:absolute;left:4px;bottom:4px;background:rgba(0,0,0,.6);color:#fff;border-radius:6px;padding:1px 5px">${parseDay(p.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: '2-digit' })}</span></button>`).join('')}</div>
        <button class="btn primary" id="cmp" style="margin-top:12px" ${sel.length === 2 ? '' : 'disabled'}>${t('compare')}</button><p></p><button class="btn danger" id="delp" style="width:100%" ${sel.length === 1 ? '' : 'disabled'}>${t('delete')}</button>` : `<p class="muted center">${t('nodata')}</p>`}`;
    sh.body.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { view = b.dataset.v; sel = []; draw(); });
    sh.body.querySelector('#addpp').onclick = () => pickPhoto(id => { S.pphotos.push({ id: uid(), day: today(), view, photo: id }); save(); draw(); });
    sh.body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const id = b.dataset.p; sel = sel.includes(id) ? sel.filter(x => x !== id) : sel.concat(id).slice(-2); draw(); });
    const c = sh.body.querySelector('#cmp'); if (c) c.onclick = () => { const [a, b] = sel.map(id => S.pphotos.find(p => p.id === id)).sort((x, y) => x.day < y.day ? -1 : 1);
      openSheet(t('compare'), `<div style="display:flex;gap:8px">${[a, b].map(p => `<div style="flex:1;text-align:center">${photoImg(p.photo, 200).replace('width:200px;height:200px', 'width:100%;height:340px')}<div class="small muted">${parseDay(p.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' })}</div></div>`).join('')}</div>`); };
    const dp = sh.body.querySelector('#delp'); if (dp) dp.onclick = () => { const p = S.pphotos.find(x => x.id === sel[0]); S.pphotos = S.pphotos.filter(x => x.id !== p.id); phDel(p.photo); sel = []; save(); draw(); };
  };
  draw();
}
function goalPaceHTML() {
  const w = latestWeight(); if (!w || !S.weightGoal || !S.weightGoalDate) return '';
  const days = Math.max(Math.round((parseDay(S.weightGoalDate) - parseDay(today())) / 864e5), 1), diff = S.weightGoal - w;
  const kgw = diff / days * 7, kc = diff * 7700 / days, fast = Math.abs(kgw) > Math.max(w * 0.01, 0.75);
  return `<p class="muted small">${t(kc < 0 ? 'wglose' : 'wggain', fmt1(Math.abs(kgw)), r0(Math.abs(kc)))}</p>${fast ? `<p class="amber small">${t('wgfast')}</p>` : ''}`;
}
function evolutionView(host) {
  host.innerHTML = `${weekSummaryHTML()}<div class="card" id="wchart">${chartSVG()}${S.weights.length > 2 ? `<p class="muted small center" style="margin:4px 0 0">${t('mavg')}</p>` : ''}<p class="muted small center" style="margin:4px 0 0">${t('tapchart')}</p></div>${milestoneHTML()}
    <div class="card"><div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="nw" placeholder="${t('weighttoday')}"><span>kg</span><button class="btn" id="nws">${t('save')}</button></div>
    <div class="field" style="margin-top:10px"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="gw" placeholder="${t('goalweight')}" value="${S.weightGoal > 0 ? S.weightGoal : ''}"><span>kg</span></div>
    ${S.weightGoal > 0 ? `<div class="row" style="border:0;margin-top:6px"><div class="grow">${t('wgdate')}</div><input type="checkbox" id="gdon" ${S.weightGoalDate ? 'checked' : ''} style="width:26px;height:26px"></div>
      ${S.weightGoalDate ? `<div class="field"><span class="muted small" style="white-space:nowrap">${t('wgwhen')}</span><input type="date" id="gdate" value="${S.weightGoalDate}" min="${today()}"></div>${goalPaceHTML()}` : ''}` : ''}</div>
    <div class="card"><button class="row" style="width:100%;border:0" data-bf><span class="grow">${t('bodyfat')}${S.bodyfat.length ? `<div class="muted small">${fmt1(S.bodyfat.slice().sort((a, b) => a.day < b.day ? 1 : -1)[0].pct)} %</div>` : ''}</span><span class="muted">›</span></button></div>
    <div class="card"><button class="row" style="width:100%;border:0" data-pp><span class="grow">${t('pphotos')}<div class="muted small">${S.pphotos.length}</div></span><span class="muted">›</span></button></div>
`;
  host.querySelector('#wchart').onclick = weightDetailSheet;
  host.querySelector('#nws').onclick = () => { const v = num(host.querySelector('#nw').value); if (v > 20 && v < 400) mutate(null, () => setWeight(today(), v)); };
  host.querySelector('[data-bf]').onclick = bodyFatSheet; host.querySelector('[data-pp]').onclick = progressPhotosSheet;
  const gdon = host.querySelector('#gdon'); if (gdon) gdon.onchange = e => { S.weightGoalDate = e.target.checked ? addDays(today(), 90) : ''; save(); render(); };
  const gd = host.querySelector('#gdate'); if (gd) gd.onchange = e => { if (e.target.value) { S.weightGoalDate = e.target.value; save(); render(); } };
  host.querySelector('#gw').onchange = e => { S.weightGoal = Math.min(Math.max(num(e.target.value), 0), 250); save(); render(); };
}
function weightDetailSheet() {
  const sh = openSheet(t('wdetail'), '', { tall: true, onClose: render });
  const draw = () => {
    const asc = [...S.weights].sort((a, b) => a.day < b.day ? -1 : 1), list = asc.slice().reverse();
    sh.body.innerHTML = `<div class="card">${chartSVG()}</div>` + (list.length ? `<div class="card">${list.map((w, i) => { const prev = list[i + 1], dl = prev ? w.kg - prev.kg : null; return `<div class="row"><div class="grow">${parseDay(w.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' })}</div>${dl !== null ? `<div class="small ${dl > 0 ? 'amber' : dl < 0 ? 'brand' : 'muted'}">${dl > 0 ? '+' : ''}${fmt1(dl)}</div>` : ''}<div class="bold" style="min-width:70px;text-align:right">${fmt1(w.kg)} kg</div><button class="red" data-dw="${w.day}">✕</button></div>`; }).join('')}</div>` : `<p class="muted center">${t('nowd')}</p>`);
    sh.body.querySelectorAll('[data-dw]').forEach(b => b.onclick = () => { S.weights = S.weights.filter(w => w.day !== b.dataset.dw); save(); draw(); });
  };
  draw();
}

// --- Configuració ---
async function exportBackup() { S.lastBackup = Date.now(); save(); download(`Kcalma-${today()}.json`, JSON.stringify({ app: 'Kcalma-web', version: 2, data: S, photos: await phAll() }), 'application/json'); render(); }
function backupBannerHTML() {
  if (S.meals.length + S.weights.length + S.workouts.length < 5 || Date.now() < S.backupSnooze) return '';
  const days = S.lastBackup ? Math.floor((Date.now() - S.lastBackup) / 864e5) : -1; if (days >= 0 && days < 7) return '';
  return `<div class="card" style="border:1.5px solid var(--amber)"><div class="small">${days < 0 ? t('backupnever') : t('backupwarn', days)}</div><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" id="bknow">${t('backupnow')}</button><button class="btn" id="bklater">${t('later2')}</button></div></div>`;
}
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
    <div class="card"><button class="row" id="nmb" style="width:100%"><span class="grow">${t('nameq')}</span><span class="muted">${esc(S.name) || t('noname')}</span><span class="muted">›</span></button>
      <select id="lg">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}" ${S.lang === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <div class="row" style="border:0;margin-top:6px"><div class="grow">${t('showwater')}</div><input type="checkbox" id="wt" ${S.showWater ? 'checked' : ''} style="width:26px;height:26px"></div></div>
    <h2>${t('supps')}</h2><div class="card">${S.supps.map(x => `<div class="row"><div class="grow">${esc(x.name)}<div class="muted small"><button data-sdose="${x.id}" class="brand" style="font-size:14px;padding:0">${x.dose ? esc(x.dose) : '+ ' + t('suppdose')}</button></div></div><button class="muted" data-st2="${x.id}" style="font-size:15px;padding:4px 8px">${x.time ? '🕐 ' + x.time : '🕐 +'}</button><button class="red" data-sd="${x.id}" style="font-size:22px">✕</button></div>`).join('')}<button class="row" style="width:100%" id="sadd"><span class="thumb">＋</span><span class="grow">${t('addsupp')}</span></button></div>
    <h2>${t('backup')}</h2><div class="card"><button class="row" style="width:100%" id="ex"><span class="grow">${t('export')}</span></button><label class="row" style="width:100%;cursor:pointer"><span class="grow">${t('import')}</span><input type="file" id="im" accept=".json,application/json" style="display:none"></label></div>
    <h2>${t('csvt')}</h2><div class="card"><button class="row" style="width:100%" id="c1"><span class="grow">${t('csvmeals')}</span></button><button class="row" style="width:100%" id="c2"><span class="grow">${t('csvweights')}</span></button></div>
    <h2>${t('legal')}</h2><div class="card small"><p>${t('legalmed')}</p><p>${t('legalpriv')}</p></div>
 <button class="btn" id="lgo" style="width:100%;margin-top:10px">${t('logout')}</button>
    <button class="btn danger" id="clr" style="width:100%;margin-top:10px">${t('clearall')}</button>`, { onClose: render });
  const b = sh.body;
  b.querySelector('#nmb').onclick = () => actionSheet(S.name || t('nameq'), [{ label: t('editname'), run: () => {
    const ns = openSheet(t('editname'), `<div class="card"><input type="text" id="nm2" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(S.name)}" placeholder="${t('yourname')}"></div><button class="btn primary" id="nok">${t('save')}</button>`);
    ns.body.querySelector('#nok').onclick = () => { S.name = ns.body.querySelector('#nm2').value.trim(); save(); ns.close(); sh.close(); render(); settingsSheet(); };
    ns.body.querySelector('#nm2').focus();
  } }]);
  b.querySelector('#lg').onchange = e => { S.lang = e.target.value; document.documentElement.lang = S.lang; save(); sh.close(); render(); };
  b.querySelector('#wt').onchange = e => { S.showWater = e.target.checked; save(); };
  b.querySelector('#ex').onclick = () => exportBackup();
  b.querySelectorAll('[data-sd]').forEach(x => x.onclick = () => { S.supps = S.supps.filter(y => y.id !== x.dataset.sd); save(); sh.close(); settingsSheet(); });
  b.querySelectorAll('[data-st2]').forEach(x => x.onclick = () => { const su = S.supps.find(y => y.id === x.dataset.st2); askText(t('supptime'), 'HH:MM', su.time || '', v => { v = v.trim(); if (!v) delete su.time; else if (/^\d{1,2}:\d{2}$/.test(v)) su.time = v.padStart(5, '0'); save(); sh.close(); settingsSheet(); }); });
  b.querySelectorAll('[data-sdose]').forEach(x => x.onclick = () => { const su = S.supps.find(y => y.id === x.dataset.sdose); askText(t('suppdose'), t('suppdoseph'), su.dose || suppDose(su.name), v => { su.dose = v.trim(); save(); sh.close(); settingsSheet(); }); });
  b.querySelector('#sadd').onclick = () => { const add = n => { if (n && n.trim()) { setTimeout(() => askText(t('suppdose'), t('suppdoseph'), suppDose(n), d => { S.supps.push({ id: 'su' + uid(), name: n.trim(), dose: d.trim() }); save(); sh.close(); settingsSheet(); }), 250); } };
    actionSheet(t('addsupp'), ['Creatina', 'Proteïna', 'Vitamina D', 'Omega-3', 'Magnesi', 'Multivitamínic'].map(n => ({ label: n, run: () => add(n) })).concat([{ label: t('suppother'), run: () => askText(t('addsupp'), t('suppname'), '', n => add(n)) }])); };
  b.querySelector('#im').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(async x => { const o = JSON.parse(x); if (o.app !== 'Kcalma-web' || !o.data) throw 0; S = Object.assign(DEFAULT(), o.data); save(); for (const [id, d] of Object.entries(o.photos || {})) { await phPut(id, await (await fetch(d)).blob()); } sh.close(); render(); toast(t('restored')); }).catch(() => alert(t('badfile')));
  };
  b.querySelector('#c1').onclick = () => download('Kcalma-apats.csv', '﻿Data;Apat;Nom;Kcal;Proteina;Hidrats;Greixos\n' + [...S.meals].sort((a, c) => a.ts - c.ts).map(m => [m.day, m.type, '"' + m.title.replace(/"/g, '""') + '"', csvN(m.kcal), csvN(m.protein), csvN(m.carbs), csvN(m.fat)].join(';')).join('\n'), 'text/csv');
  b.querySelector('#c2').onclick = () => download('Kcalma-pes.csv', '﻿Data;Pes (kg)\n' + S.weights.map(w => `${w.day};${csvN(w.kg)}`).join('\n'), 'text/csv');
  b.querySelector('#lgo').onclick = () => { if (!confirm(t('logoutask'))) return; S.account = null; S.onboarded = false; save(); sh.close(); render(); onboarding(false); };
  b.querySelector('#clr').onclick = () => { if (confirm(t('clearask'))) { S = DEFAULT(); save(); phClear(); sh.close(); render(); } };
}


// ---------- Pla de treball (benvinguda i càlcul d'objectius) ----------
const IFAC = [0.8, 1, 1.2], JFAC = [1.3, 1.45, 1.6];
const BODYFAT = [12, 14, 12, 16, 20, 24, 30, 38];
const GOALS = ['loseWeight', 'loseFat', 'maintain', 'gainMuscle'];
const isLoss = g => g === 0 || g === 1;
function planCalc(p) {
  const ebf = p.bodyFat == null ? null : Math.min(p.bodyFat + (p.sex === 'f' ? 8 : 0), 48);
  const lbm = ebf == null ? null : p.w * (1 - ebf / 100);
  const bmr = lbm != null ? 370 + 21.6 * lbm : 10 * p.w + 6.25 * p.h - 5 * p.a + (p.sex === 'm' ? 5 : -161);
  const net = (met, i, min) => Math.max(met * IFAC[i] - 1, 0) * p.w * min / 60;
  let train = 0;
  if (p.days > 0) {
    let rem = p.days, total = 0;
    for (let k = 0; k < 5; k++) {
      const n = Math.min(p.counts[k] || 0, rem); if (n <= 0) continue;
      total += n * net(TMET[k], p.ints[k] ?? 1, p.mins[k] ?? 60); rem -= n;
    }
    total += rem * net(5, 1, 60); train = total / 7;
  }
  const maint = bmr * JFAC[p.job] + train;
  const adj = p.goal === 2 ? 0 : isLoss(p.goal) ? [-0.10, -0.15, -0.20][p.pace] : [0.05, 0.10, 0.15][p.pace];
  const kcal = Math.round(Math.max(maint * (1 + adj), p.sex === 'm' ? 1500 : 1200) / 10) * 10;
  let protein;
  if (lbm != null) protein = Math.round(lbm * [2.4, 2.7, 2.0, 2.3][p.goal]);
  else protein = Math.round(p.w * (p.goal === 1 ? 2.2 : p.goal === 2 ? 1.6 : 1.8));
  const fat = Math.round(Math.max(lbm != null ? .9 * lbm : .8 * p.w, kcal * .25 / 9));
  const carbs = Math.max(Math.round((kcal - protein * 4 - fat * 9) / 4), 50);
  return { kcal, protein, carbs, fat };
}
const planValid = p => p.a >= 14 && p.a <= 90 && p.h >= 120 && p.h <= 230 && p.w >= 30 && p.w <= 250 && p.days >= 0 && p.days <= 14;
const sha = async x => { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(x)); return [...new Uint8Array(b)].map(v => v.toString(16).padStart(2, '0')).join(''); } catch (e) { return ''; } };
function onboarding(redo) {
  const D = { sex: 'm', a: 25, h: 175, w: 75, bodyFat: null, job: 0, days: 3, counts: [0, 0, 0, 0, 0], mins: [60, 60, 60, 60, 60], ints: [1, 1, 1, 1, 1], goal: 1, pace: 1 };
  const P = Object.assign(D, S.profile || {});
  P.counts = (P.counts || D.counts).slice(); P.mins = (P.mins || D.mins).slice(); P.ints = (P.ints || D.ints).slice();
  if (!S.profile && latestWeight()) P.w = latestWeight();
  const sh = openSheet('', '', { full: true });
  const body = sh.body;
  const seg = (id, opts, cur) => `<div class="seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const stepper = (id, val, label) => `<div class="row" style="border:0;padding:6px 0"><div class="grow">${label}</div><div class="step"><button data-st="${id}" data-d="-1">−</button><b>${val}</b><button data-st="${id}" data-d="1">＋</button></div></div>`;
  const assigned = () => Math.min(P.counts.reduce((a, b) => a + b, 0), P.days);
  let step = redo ? 2 : 1; const LAST = 5;
  const draw = () => {
    const keep = body.scrollTop; const y = window.scrollY;
    const sx = P.sex === 'f' ? 'f' : 'm';
    const types = [0, 1, 2, 3, 4].map(k => {
      const n = P.counts[k] || 0;
      return stepper('c' + k, n, `<span style="font-weight:${n > 0 ? 700 : 400}">${t('wp_t' + k)}</span>`) + (n > 0 ? `${stepper('m' + k, (P.mins[k] || 60) + ' min', `<span class="small">${t('wp_minutes')}</span>`)}${seg('i' + k, [0, 1, 2].map(i => [i, t('wp_i' + i)]), P.ints[k] ?? 1)}` : '');
    }).join('');
    const res = planValid(P) ? planCalc(P) : null;
    const secAcc = `<div class="lbl">${t('yourname')}</div><input type="text" id="nm" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(S.name)}" placeholder="${t('yourname')}">
      <div class="lbl">${t('acctitle')}</div><input type="email" id="em" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc((S.account || {}).email || '')}" placeholder="${t('email')}">
      <input type="password" id="pw" autocomplete="new-password" placeholder="${t('password')}" style="margin-top:8px">
      <p class="muted small">${t('accnote')}</p>`;
    const secBody = `<div class="lbl">${t('sex')}</div>${seg('sx', [['m', t('male')], ['f', t('female')]], P.sex)}
      <div class="field" style="gap:8px"><div style="flex:1"><div class="lbl" style="margin-top:0">${t('age')}</div><input class="numbox" style="width:100%!important" type="text" inputmode="numeric" autocomplete="off" id="ag" value="${P.a}"></div>
        <div style="flex:1"><div class="lbl" style="margin-top:0">${t('height')}</div><input class="numbox" style="width:100%!important" type="text" inputmode="decimal" autocomplete="off" id="hg" value="${P.h}"></div>
        <div style="flex:1"><div class="lbl" style="margin-top:0">${t('weightkg')}</div><input class="numbox" style="width:100%!important" type="text" inputmode="decimal" autocomplete="off" id="wg" value="${P.w}"></div></div>
      <div class="lbl">${t('wp_body')}</div>
      <div class="bodies">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<button class="bodyc ${P.bodyIdx === i ? 'on' : ''}" data-b="${i}"><img src="body-${sx}${i + 1}.png" alt=""><b>${i + 1}</b><span>${t('bf' + i + (sx === 'f' ? 'f' : ''))}</span></button>`).join('')}</div>
      <button class="row" style="width:100%;border:0" data-b="-1"><span class="grow">${t('wp_bodyunknown')}</span>${P.bodyFat == null ? '<b class="brand">✓</b>' : ''}</button>
      <p class="muted small">${t('wp_bodynote')}</p>`;
    const secAct = `<div class="lbl">${t('wp_job')}</div>${[0, 1, 2].map(j => `<button class="row" style="width:100%" data-j="${j}"><span class="grow">${t('wp_j' + j)}</span>${P.job === j ? '<b class="brand">✓</b>' : ''}</button>`).join('')}
      <div class="lbl">${t('wp_days')}</div><div class="card" style="margin-bottom:0">${stepper('days', P.days + ' ' + t('wp_sessions'), '')}</div>`;
    const secGoal = `<div class="lbl">${t('wp_goal')}</div>${[0, 1, 2, 3].map(g => `<button class="row" style="width:100%" data-g="${g}"><span class="grow">${t('wp_g' + g)}</span>${P.goal === g ? '<b class="brand">✓</b>' : ''}</button>`).join('')}
      ${P.goal !== 2 ? `<div class="lbl">${t('wp_pace')}</div>${seg('pc', [0, 1, 2].map(i => [i, t('wp_p' + i)]), P.pace)}` : ''}`;
    const secRes = res ? `<div class="card center"><div class="big" style="font-size:42px;font-weight:800">${res.kcal} <span style="font-size:18px">kcal</span></div>
        <div class="stats" style="justify-content:center"><div>${res.protein} g<span>${t('protein')}</span></div><div>${res.carbs} g<span>${t('carbs')}</span></div><div>${res.fat} g<span>${t('fat')}</span></div></div>
        <p class="muted small" style="margin:0">${t(isLoss(P.goal) ? 'wp_closs' : P.goal === 3 ? 'wp_cgain' : 'wp_ckeep')}</p></div>` : `<p class="red small center">${t('needdata')}</p>`;
    const secs = { 1: secAcc, 2: secBody, 3: secAct, 4: secGoal, 5: secRes };
    const first = redo ? 2 : 1;
    const canNext = step !== 2 || planValid(P);
    body.innerHTML = `<div class="welcome">${step === 1 && !redo ? `<img class="logo" src="icon-192.png" alt="">` : ''}<p class="muted small" style="margin:0">${t('wstep')} ${step - first + 1} / ${LAST - first + 1}</p><h1>${t('wt' + step)}</h1>${step === 1 ? `<p class="muted">${t('wsub')}</p>` : ''}</div>
      ${secs[step]}
      ${step === LAST ? `<button class="btn primary" id="go" ${res ? '' : 'disabled'}>${t('wp_apply')}</button><p class="muted small center">${t('wp_note')}</p><button class="btn" id="skip" style="width:100%;padding:14px">${redo ? t('cancel') : t('wnoapply')}</button>` : `<button class="btn primary" id="nx" ${canNext ? '' : 'disabled'}>${t('wnext')}</button>`}
      ${step > first ? `<button class="btn" id="bk" style="width:100%;padding:14px;margin-top:8px">${t('wback')}</button>` : ''}`;
    window.scrollTo(0, y);
    const grab = () => { const nm = body.querySelector('#nm'); if (nm) S.name = nm.value.trim(); const em = body.querySelector('#em'); if (em) { S.account = S.account || {}; S.account.email = em.value.trim(); const pw = body.querySelector('#pw'); if (pw && pw.value) S.account.pw = pw.value; } if (body.querySelector('#ag')) { P.a = Math.round(num(body.querySelector('#ag').value)); P.h = num(body.querySelector('#hg').value); P.w = num(body.querySelector('#wg').value); } };
    const nx = body.querySelector('#nx'); if (nx) nx.onclick = () => { grab(); step++; body.scrollTop = 0; window.scrollTo(0, 0); draw(); };
    const bk = body.querySelector('#bk'); if (bk) bk.onclick = () => { grab(); step--; body.scrollTop = 0; window.scrollTo(0, 0); draw(); };
    ['#ag', '#hg', '#wg'].forEach(q => body.querySelector(q) && (body.querySelector(q).onchange = () => { grab(); draw(); }));
    body.querySelectorAll('#sx [data-v]').forEach(b => b.onclick = () => { grab(); P.sex = b.dataset.v; draw(); });
    body.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { grab(); const i = +b.dataset.b; P.bodyFat = i < 0 ? null : BODYFAT[i]; P.bodyIdx = i < 0 ? null : i; draw(); });
    body.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { grab(); P.job = +b.dataset.j; draw(); });
    body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { grab(); P.goal = +b.dataset.g; draw(); });
    body.querySelectorAll('#pc [data-v]').forEach(b => b.onclick = () => { grab(); P.pace = +b.dataset.v; draw(); });
    [0, 1, 2, 3, 4].forEach(k => body.querySelectorAll(`#i${k} [data-v]`).forEach(b => b.onclick = () => { grab(); P.ints[k] = +b.dataset.v; draw(); }));
    body.querySelectorAll('[data-st]').forEach(b => b.onclick = () => {
      grab(); const id = b.dataset.st, d = +b.dataset.d;
      if (id === 'days') { P.days = Math.max(0, Math.min(14, P.days + d)); let over = P.counts.reduce((a, c) => a + c, 0) - P.days; for (let k = 4; k >= 0 && over > 0; k--) { const r = Math.min(P.counts[k], over); P.counts[k] -= r; over -= r; } }
      else if (id[0] === 'c') { const k = +id.slice(1), others = P.counts.reduce((a, c, i) => a + (i === k ? 0 : c), 0); P.counts[k] = Math.max(0, Math.min((P.counts[k] || 0) + d, P.days - others)); }
      else if (id[0] === 'm') { const k = +id.slice(1); P.mins[k] = Math.max(15, Math.min((P.mins[k] || 60) + 15 * d, 300)); }
      draw();
    });
    if (step === LAST) body.querySelector('#skip').onclick = () => { grab(); S.onboarded = true; const fin = () => { save(); sh.close(); render(); }; if (S.account && S.account.pw) { const pw = S.account.pw; delete S.account.pw; sha(pw).then(h => { S.account.h = h; fin(); }); } else fin(); };
    if (step === LAST) body.querySelector('#go').onclick = () => {
      grab(); if (!planValid(P)) { draw(); return; }
      S.goals = planCalc(P); S.profile = JSON.parse(JSON.stringify(P)); S.onboarded = true;
      setWeight(today(), P.w);
      const finish = () => { save(); sh.close(); render(); };
      if (S.account && S.account.pw) { const pw = S.account.pw; delete S.account.pw; sha(pw).then(h => { S.account.h = h; finish(); }); } else finish();
    };
  };
  draw();
}

// ---------- Arrencada ----------
Promise.all([fetch('foods.json').then(r => r.json()), fetch('recipes.json').then(r => r.json()), fetch('servings.json').then(r => r.json())])
  .then(([f, r, s]) => { FOODS = f; RECIPES = r; SERV = s; normAll(); document.documentElement.lang = S.lang; render(); if (!S.onboarded) onboarding(false); })
  .catch(() => { app.innerHTML = '<p class="center" style="margin-top:40vh">No s’han pogut carregar les dades.</p>'; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});

// "Desat": confirmació visible quan es desa alguna cosa
document.addEventListener('change', e => { if (e.target.matches && e.target.matches('[data-g], [data-margin], #rn, #nw, #w, #gdate, #nm2')) toast('✓ ' + t('saved')); }, true);
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && b.textContent.trim() === t('save')) setTimeout(() => toast('✓ ' + t('saved')), 50); }, true);

// pantalla d'inici: el logo mig segon abans d'entrar
(() => { const sp = document.getElementById('splash'); if (!sp) return; setTimeout(() => { sp.classList.add('out'); setTimeout(() => sp.remove(), 350); }, 500); })();
