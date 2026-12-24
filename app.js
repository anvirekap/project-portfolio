const projects = [
["CivicLens","CL","web python team","Python · FastAPI · React · SQL","Community issue reporting with geographic maps, keyword classification and urgency ranking.","CivicLens","civiclens","Explore the REST API, database models and map interface.","#35c5aa44"],
["CareerFlow","CF","web","React · JavaScript · Tailwind","Track co-op applications, search by company and filter by status.","careerflow","careerflow","Browser-local storage keeps entries between visits.","#8e79ff55"],
["Fact or Fiction","F/F","web python","Python · JavaScript · HTTP","A multiplayer trivia and bluffing game with room codes and live updates.","fact-or-fiction-multiplayer","fact-or-fiction","Server-sent events synchronize voting and scoring.","#f07db344"],
["Bilingual PDF Summarizer","EN/FR","python","Python · Streamlit · Groq","Extract course PDF text and generate study summaries in English or French.","bilingual-pdf-summarizer","bilingual-pdf-summarizer","Uses external summarization and translation APIs; long documents are truncated.","#64baff44"],
["GlassBox","GB","web python team","Python · React · FastAPI","Collaborative Hack the Hill III language-model explorer.","https://github.com/Ghaz-555/Hackathon","glassbox","Team project exploring predictions, attention and model behavior.","#cba8ff44"]
];
const demos = {civiclens:"https://civiclens-web.onrender.com",careerflow:"https://anvirekap.github.io/careerflow/","fact-or-fiction":"https://fact-or-fiction-multiplayer.onrender.com"};
const root = document.querySelector("#projects");
function render(filter="all"){
 root.replaceChildren();
 for(const [name,mark,groups,stack,description,repo,slug,detail,glow] of projects){
  if(filter!=="all"&&!groups.split(" ").includes(filter))continue;
  const card=document.createElement("article");card.className="project";card.id=slug;
  const url=repo.startsWith("https:")?repo:"https://github.com/anvirekap/"+repo;
  card.innerHTML='<div class="visual" aria-hidden="true">'+mark+'</div><h3>'+name+'</h3><div class="tags">'+stack+'</div><p>'+description+'</p><details><summary>Technical overview</summary><p>'+detail+'</p></details><div class="links"><a href="'+url+'">Source code ↗</a><a href="https://github.com/anvirekap/project-portfolio/blob/main/projects/'+slug+'.md">Project notes ↗</a></div>';
  if(demos[slug]){const a=document.createElement("a");a.href=demos[slug];a.textContent="Try demo ↗";card.querySelector(".links").prepend(a)}
  card.querySelector(".visual").style.setProperty("--glow",glow);root.append(card);
 }
}
render();
document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));render(button.dataset.filter)}));
const palette=document.querySelector("#palette"),search=document.querySelector("#search"),results=document.querySelector("#results");
function find(){results.replaceChildren();for(const p of projects.filter(p=>p[0].toLowerCase().includes(search.value.toLowerCase()))){const a=document.createElement("a");a.href="#"+p[6];a.textContent=p[0]+" →";a.addEventListener("click",()=>{document.querySelector('[data-filter="all"]').click();palette.close()});results.append(a)}if(!results.children.length){const p=document.createElement("p");p.textContent="No matching projects.";results.append(p)}}
function openPalette(){if(!palette.open){palette.showModal();search.value="";find();search.focus()}}
document.querySelector("#command").addEventListener("click",openPalette);search.addEventListener("input",find);document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openPalette()}});
