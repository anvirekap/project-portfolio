const languageButton = document.querySelector("#language");
let french = false;
const translations = {
"Student dashboard for coursework, weighted grades, calendars and study sessions.":"Tableau de bord étudiant pour les travaux, les notes pondérées, le calendrier et les séances d’étude.",
"Interactive Ottawa transit timetable explorer using official OC Transpo schedule data.":"Explorateur interactif des horaires de transport à Ottawa à partir des données officielles d’OC Transpo.",
"AI-assisted learning prototype. The public demo saves data locally; optional API runs locally.":"Prototype d’apprentissage avec aide de l’IA. La démo enregistre les données localement ; l’API facultative s’exécute en local.",
"AI-assisted learning prototype. Python processes a dated timetable snapshot; no live predictions.":"Prototype d’apprentissage avec aide de l’IA. Python traite un instantané daté des horaires, sans prévisions en direct.",
"Work":"Projets","About":"À propos","Skip to projects":"Aller aux projets",
"AVAILABLE FOR SUMMER 2027 CO-OP":"DISPONIBLE POUR UN STAGE COOP — ÉTÉ 2027",
"Computer science student.":"Étudiante en informatique.",
"Building practical software, one project at a time.":"Je développe des logiciels utiles, un projet à la fois.",
"University of Ottawa · Honours BSc · French Immersion":"Université d’Ottawa · B.Sc. spécialisé · Immersion française",
"Explore my work ↓":"Découvrir mes projets ↓","01 / PROJECT INDEX":"01 / MES PROJETS","Selected work":"Projets sélectionnés","All":"Tous","Team":"Équipe",
"02 / ABOUT":"02 / À PROPOS","Always learning.":"Toujours en apprentissage.",
"I'm a first-year computer science student interested in backend development, interactive interfaces and useful software tools.":"Je suis étudiante en première année d’informatique. Je m’intéresse au développement backend, aux interfaces interactives et aux outils logiciels utiles.",
"Currently exploring":"En cours d’apprentissage","Data structures, algorithms, databases and software testing.":"Structures de données, algorithmes, bases de données et tests logiciels.",
"Beyond the classroom":"Au-delà des cours","WarriorHacks 2.0 · Hack the Hill III · Personal projects":"WarriorHacks 2.0 · Hack the Hill III · Projets personnels","Let's connect":"Restons en contact",
"Built with HTML, CSS & JavaScript.":"Développé avec HTML, CSS et JavaScript.","Jump to":"Accéder à","No matching projects.":"Aucun projet trouvé.",
"Technical overview":"Aperçu technique","Source code ↗":"Code source ↗","Project notes ↗":"Notes du projet ↗","Try demo ↗":"Essayer la démo ↗",
"Community issue reporting with geographic maps, keyword classification and urgency ranking.":"Signalement de problèmes locaux avec carte, classification par mots-clés et classement par urgence.",
"Track co-op applications, search by company and filter by status.":"Suivi des candidatures coop, recherche par entreprise et filtre par statut.",
"A multiplayer trivia and bluffing game with room codes and live updates.":"Jeu multijoueur de questions et de bluff avec codes de salle et mises à jour en direct.",
"Extract course PDF text and generate study summaries in English or French.":"Extraction de texte de PDF de cours et création de résumés en anglais ou en français.",
"Collaborative Hack the Hill III language-model explorer.":"Projet collaboratif Hack the Hill III pour explorer les modèles de langage.",
"Explore the REST API, database models and map interface.":"API REST, modèles de données et interface cartographique.",
"Browser-local storage keeps entries between visits.":"Le stockage local du navigateur conserve les candidatures.",
"Server-sent events synchronize voting and scoring.":"Les événements envoyés par le serveur synchronisent les votes et les scores.",
"Uses external summarization and translation APIs; long documents are truncated.":"Utilise des API externes de résumé et de traduction ; les documents longs sont tronqués.",
"Team project exploring predictions, attention and model behavior.":"Projet d’équipe explorant les prédictions, l’attention et le comportement des modèles."
};
const reverse = Object.fromEntries(Object.entries(translations).map(([a,b])=>[b,a]));
function translate(){
 const dictionary = french ? translations : reverse;
 const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const node=walker.currentNode;
  if(node.parentElement.closest("script,style,svg")) continue;
  const key=node.textContent.trim();
  if(dictionary[key]) node.textContent=node.textContent.replace(key,dictionary[key]);
 }
 document.documentElement.lang=french?"fr":"en";
 languageButton.textContent=french?"EN":"FR";
 search.placeholder=french?"Rechercher un projet…":"Search projects…";
}
languageButton.addEventListener("click",()=>{french=!french;translate()});
const observer=new MutationObserver(()=>{if(french){observer.disconnect();translate();observe()}});
function observe(){observer.observe(root,{childList:true,subtree:true});observer.observe(results,{childList:true,subtree:true})}
observe();
