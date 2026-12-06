// Llista de reproducció (carregada amb <script>, funciona des de file:// sense servidor).
// Cada vídeo viu a ./videos/<id>/  ->  video.mp4, poster.jpg (opcional), script.txt (guió narrat, opcional)
window.PLAYLIST = [
  // ── Artisticitat ──────────────────────────────────────────────
  {id:"01-artisticitat-8-condicions",            block:"Artisticitat",        title:"Què fa que una cosa sigui ART? Les 8 condicions", emoji:"🎨"},
  {id:"02-artisticitat-autoria-context",         block:"Artisticitat",        title:"Autor, context, institució i recepció",           emoji:"🏛️"},
  {id:"03-teoria-del-cumul",                     block:"Artisticitat",        title:"Teoria del cúmul: com saps que és una obra mestra", emoji:"🧮"},
  {id:"04-dutton-plaer-virtuosisme-estil-novetat", block:"Dutton",            title:"Dutton 1-4: plaer, virtuosisme, estil, novetat",  emoji:"🌍"},
  {id:"05-dutton-individualitat-critica-focus",  block:"Dutton",              title:"Dutton 5-8: individualitat, crítica, representació, focus", emoji:"🌍"},
  {id:"06-dutton-emocio-repte-tradicio-imaginacio", block:"Dutton",           title:"Dutton 9-12: emoció, repte, tradició, imaginació", emoji:"🌍"},
  {id:"07-academies-song-otomana-mogol",         block:"Dutton",              title:"Acadèmies del món: Song, otomans i mogols",       emoji:"🐉"},
  // ── Egipte i Índia ────────────────────────────────────────────
  {id:"08-egipte-estatus-artista",               block:"Egipte i Índia",      title:"Egipte: els primers artistes amb estatus",        emoji:"𓂀"},
  {id:"09-egipte-quadricula-18",                 block:"Egipte i Índia",      title:"La quadrícula egípcia: art com a píxel art",      emoji:"📐"},
  {id:"10-egipte-ptah-imatges-performatives",    block:"Egipte i Índia",      title:"Ptah, el cor i les imatges que actuen al més enllà", emoji:"🫀"},
  {id:"11-india-natyashastra-rasa",              block:"Egipte i Índia",      title:"Índia: bhava, rasa i pintar melodies",            emoji:"🎶"},
  // ── Grècia i Roma ─────────────────────────────────────────────
  {id:"12-grecia-poiesis-techne-artifex",        block:"Grècia i Roma",       title:"Poiesis, techne, ars: l'art que no era art",      emoji:"🏺"},
  {id:"13-grecia-arts-mimetiques-liberals-servils", block:"Grècia i Roma",    title:"Arts mimètiques, liberals i servils",             emoji:"🎭"},
  {id:"14-grecia-bellesa-ethos-pathos",          block:"Grècia i Roma",       title:"Kalon, venustas, ethos i pathos",                 emoji:"✨"},
  {id:"15-policlet-kanon-dorifor",               block:"Grècia i Roma",       title:"El Kanon de Policlet: 7 caps d'alçada",           emoji:"🗿"},
  {id:"16-vitruvi-quatre-elements",              block:"Grècia i Roma",       title:"Vitruvi i els 4 elements de l'arquitectura",      emoji:"🏛️"},
  // ── Edat Mitjana ──────────────────────────────────────────────
  {id:"17-cristianisme-imatges-didactiques",     block:"Edat Mitjana",        title:"Del «no faràs ídols» a les imatges didàctiques",  emoji:"⛪"},
  {id:"18-bon-pastor",                           block:"Edat Mitjana",        title:"El Bon Pastor, el kriophoros i la humanitas",     emoji:"🐑"},
  {id:"19-tipologia-jonas-dura-europos",         block:"Edat Mitjana",        title:"Interpretació tipològica: Jonàs i Dura Europos",  emoji:"🐋"},
  {id:"20-arts-mecaniques-trivium-gremis",       block:"Edat Mitjana",        title:"Trivium, quadrivium, arts mecàniques i gremis",   emoji:"⚒️"},
  {id:"21-artista-medieval-ingenium",            block:"Edat Mitjana",        title:"L'artista medieval: Agustí, Basili i l'ingenium", emoji:"🧠"},
  {id:"22-bellesa-medieval",                     block:"Edat Mitjana",        title:"La bellesa medieval: ordre diví i llum",          emoji:"🪟"},
  // ── Renaixement ───────────────────────────────────────────────
  {id:"23-renaixement-humanisme-tractats",       block:"Renaixement",         title:"Què canvia al Renaixement (humanisme i tractats)", emoji:"📜"},
  {id:"24-durer-artista-creador",                block:"Renaixement",         title:"Dürer: l'artista com a Déu creador",              emoji:"🦁"},
  {id:"25-individualitat-artista-biografies",    block:"Renaixement",         title:"Signatura, autoretrat i biografies d'artistes",   emoji:"✍️"},
  {id:"26-brunelleschi-cupula",                  block:"Renaixement",         title:"Brunelleschi i la cúpula impossible",             emoji:"⛪"},
  {id:"27-vasari-estils",                        block:"Renaixement",         title:"Vasari inventa la història de l'art",             emoji:"📚"},
  {id:"28-perspectiva-i-clarobscur",             block:"Renaixement",         title:"Perspectiva lineal, atmosfèrica, escorç i clarobscur", emoji:"🔭"},
  {id:"29-home-de-vitruvi-tractats-arquitectura", block:"Renaixement",       title:"L'home de Vitruvi i els 4 tractats d'arquitectura", emoji:"⭕"},
  {id:"30-paragone-primeres-academies",          block:"Renaixement",         title:"El paragone i les primeres acadèmies",            emoji:"⚔️"},
  // ── Belles arts ───────────────────────────────────────────────
  {id:"31-academies-franceses",                  block:"Belles arts",         title:"Les acadèmies franceses i Le Brun",               emoji:"🇫🇷"},
  {id:"32-jerarquia-dels-generes",               block:"Belles arts",         title:"Félibien i la jerarquia dels gèneres",            emoji:"🪜"},
  {id:"33-querella-antics-moderns",              block:"Belles arts",         title:"La querella dels antics i els moderns",           emoji:"🥊"},
  {id:"34-sistema-modern-belles-arts",           block:"Belles arts",         title:"Perrault, Du Bos, Batteux: neixen les belles arts", emoji:"🖼️"},
  // ── Anàlisi ───────────────────────────────────────────────────
  {id:"35-analisi-formal-elements",              block:"Anàlisi",             title:"Anàlisi formal I: elements visuals",              emoji:"🔍"},
  {id:"36-analisi-formal-disposicio-efectes",    block:"Anàlisi",             title:"Anàlisi formal II: disposició i efectes",         emoji:"⚖️"},
  {id:"37-wolfflin-cinc-parelles",               block:"Anàlisi",             title:"Wölfflin: les 5 parelles de conceptes",           emoji:"🆚"},
  {id:"38-panofsky-iconologia",                  block:"Anàlisi",             title:"Panofsky: 3 nivells de significat",               emoji:"🗝️"},
  {id:"39-mirada-convencions-visuals",           block:"Anàlisi",             title:"La mirada, les convencions visuals i Alpers",     emoji:"👁️"},
  // ── Cultura de masses, cànon i exclusió ───────────────────────
  {id:"40-cultura-de-masses",                    block:"Masses i cànon",      title:"Cultura de masses: 5 conceptes clau",             emoji:"📺"},
  {id:"41-mercat-museu-canon-holbein",           block:"Masses i cànon",      title:"Mercat, museu i cànon: el cas Holbein",           emoji:"🕵️"},
  {id:"42-dones-i-colonialisme",                 block:"Masses i cànon",      title:"Dones i colonialisme: qui en queda fora",         emoji:"✊"},
  // ── Fils transversals i examen ────────────────────────────────
  {id:"43-fil-estatus-de-l-artista",             block:"Fils i examen",       title:"FIL: l'estatus de l'artista, d'Egipte al Renaixement", emoji:"🧵"},
  {id:"44-fil-proporcio",                        block:"Fils i examen",       title:"FIL: la proporció (18 → 7 → 8 caps)",             emoji:"📏"},
  {id:"45-fil-classificacio-de-les-arts",        block:"Fils i examen",       title:"FIL: com es van classificar les arts",            emoji:"🗂️"},
  {id:"46-fil-bellesa-i-emocio",                 block:"Fils i examen",       title:"FIL: bellesa i emoció, de Bharata a Du Bos",      emoji:"💗"},
  {id:"47-examen-quiz-final",                    block:"Fils i examen",       title:"QUIZ FINAL d'examen",                             emoji:"📝"}
];
