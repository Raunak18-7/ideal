(() => {
  const C=IDEAL.CONST,E=IDEAL.Engine,S=IDEAL.Store;
  const app=document.getElementById("app");
  let projects=S.load(), view="home", activeId=null, notice="";
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const current=()=>projects.find(p=>p.id===activeId);
  const persist=()=>{if(!S.save(projects)) notice="Browser storage is full or unavailable. Export your work before closing this tab.";};
  const setProject=p=>{projects=projects.map(x=>x.id===p.id?p:x);persist();render();};
  function newProject(idea){const p=S.create(idea.trim());projects.unshift(p);activeId=p.id;view="workspace";persist();render();}
  function download(name,content,type="text/plain"){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);}
  async function copy(text){try{await navigator.clipboard.writeText(text);notice="Copied to clipboard.";render();}catch(_){notice="Clipboard access was blocked. Select and copy the text manually.";render();}}
  function home(){view="home";activeId=null;render();}
  function projectsPage(){view="projects";activeId=null;render();}
  function stageIndex(stage){return C.STAGES.findIndex(s=>s.id===stage);}
  function progress(p){const idx=stageIndex(p.stage);return `<div class="progress">${C.STAGES.map((s,i)=>`<div class="step ${i<idx?"done":i===idx?"current":""}">${i+1}. ${s.label}</div>`).join("")}</div>`;}
  function homeView(){return `<section class="hero"><div class="eyebrow">A guided idea-to-prompt workspace</div><h1>Your idea, understood.<br>Then made precise.</h1><p>Start with an unfinished thought. IDEAL helps you clarify the subject, choose a direction, refine the details and leave with a prompt you can actually use.</p></section>
    <section class="composer"><div class="eyebrow">Start with a rough idea</div><textarea id="ideaInput" maxlength="1000" placeholder="Example: I want a website where people can book cinema seats and see the view from their selected seat."></textarea><div class="composer-actions"><span class="hint">No prompt-engineering skills required · 1,000 characters max</span><span class="spacer"></span><button class="btn btn-primary" id="startBtn">Understand my idea →</button></div></section>
    <div class="eyebrow" style="text-align:center">Need a starting point?</div><div class="examples">${C.EXAMPLES.map(x=>`<button class="chip example">${esc(x)}</button>`).join("")}</div>
    <p class="hint" style="text-align:center">Free guided mode · No AI API or paid service required · Data saved on this device</p>`;}
  function projectsView(){if(!projects.length)return `<div class="empty"><h2>No projects yet</h2><p>Your ideas will appear here after you create one.</p><button class="btn btn-primary" id="goHome">Create your first idea</button></div>`;
    return `<div class="workspace-head"><div><div class="eyebrow">Your workspace</div><h1>Projects</h1><p>Saved in this browser on this device.</p></div><span class="spacer"></span><button class="btn btn-primary" id="goHome">＋ New idea</button></div><div class="project-list">${projects.map(p=>`<article class="project-card"><div style="min-width:0;flex:1"><h3>${esc(p.title)}</h3><p>${esc(p.originalIdea)}</p></div><div class="meta"><span class="badge">${esc(C.CATEGORIES[p.category]||"Other")}</span><span class="badge">${esc(p.stage)}</span><button class="btn btn-secondary openProject" data-id="${p.id}">Open</button><button class="btn btn-danger deleteProject" data-id="${p.id}">Delete</button></div></article>`).join("")}</div>`;}
  function stylePanel(p){return `<div class="panel"><div class="eyebrow">Stage 2 · Discover</div><h2>Choose a visual direction</h2><p class="small muted">These are starting directions, not restrictions. You can refine everything later.</p><div class="choice-grid">${C.STYLES.map(s=>`<button class="choice styleChoice ${p.spec.style===s.label?"selected":""}" data-style="${s.id}"><strong>${s.label}</strong><span>${s.desc}</span></button>`).join("")}</div></div>`;}
  function fieldsPanel(p){return `<div class="panel"><div class="eyebrow">Editable specification</div><h2>Make the idea yours</h2><p class="small muted">Change any field. IDEAL never treats its defaults as facts about your idea.</p><div class="spec-list">${C.FIELDS.map(([k,label])=>`<div class="spec-row"><label for="f-${k}">${label}</label><textarea id="f-${k}" data-field="${k}">${esc(p.spec[k]||"")}</textarea></div>`).join("")}</div><div class="row-actions"><button class="btn btn-secondary" id="saveFields">Save specification</button><button class="btn btn-secondary" id="undoBtn" ${p.history?.length?"":"disabled"}>↶ Undo</button><button class="btn btn-secondary" id="redoBtn" ${p.redo?.length?"":"disabled"}>↷ Redo</button></div></div>`;}
  function outputPanel(p){const score=E.scorePrompt(p),prompt=E.compilePrompt(p);return `<div class="panel"><div class="eyebrow">Stage 6 · Create</div><h2>Your master prompt</h2><div class="score"><strong>${score.score}/10</strong><p><b>Prompt completeness</b><br>This is a transparent checklist, not an AI quality judgement. Complete the missing details to improve it.</p></div><div class="small muted">${score.checks.map(c=>`${c.complete?"✓":"○"} ${c.label}`).join(" · ")}</div><pre class="output" id="promptOutput">${esc(prompt)}</pre><div class="row-actions"><button class="btn btn-primary" id="copyPrompt">Copy prompt</button><button class="btn btn-secondary" id="downloadBrief">Download brief</button><button class="btn btn-secondary" id="downloadJson">Export JSON</button></div><hr class="divider"><div class="row-actions"><button class="btn btn-accent" id="approveBtn">${p.approved?"Approved ✓":"Approve specification"}</button><button class="btn btn-secondary" id="backProjects">All projects</button></div></div>`;}
  function workspaceView(p){if(!p)return `<div class="empty"><h2>Project not found</h2><button class="btn btn-primary" id="goHome">Go home</button></div>`;
    const idx=stageIndex(p.stage);
    return `<div class="workspace-head"><div><div class="eyebrow">${esc(C.CATEGORIES[p.category])}</div><h1>${esc(p.title)}</h1><p>Original idea: ${esc(p.originalIdea)}</p></div><span class="spacer"></span><button class="btn btn-secondary" id="backProjects">← Projects</button></div>${progress(p)}
    <div class="workspace-grid">${stylePanel(p)}${fieldsPanel(p)}${outputPanel(p)}</div>`;
  }
  function render(){app.innerHTML=(notice?`<div class="notice">${esc(notice)} <button id="dismissNotice" class="btn btn-quiet">Dismiss</button></div>`:"")+(view==="home"?homeView():view==="projects"?projectsView():workspaceView(current()));bind();}
  function bind(){
    document.getElementById("dismissNotice")?.addEventListener("click",()=>{notice="";render();});
    document.getElementById("startBtn")?.addEventListener("click",()=>{const idea=document.getElementById("ideaInput").value.trim();if(!idea){notice="Write a few words about your idea first.";render();return;}newProject(idea);});
    document.querySelectorAll(".example").forEach(b=>b.addEventListener("click",()=>{newProject(b.textContent);}));
    document.getElementById("goHome")?.addEventListener("click",home);
    document.querySelectorAll(".openProject").forEach(b=>b.addEventListener("click",()=>{activeId=b.dataset.id;view="workspace";render();}));
    document.querySelectorAll(".deleteProject").forEach(b=>b.addEventListener("click",()=>{if(confirm("Delete this project from this browser?")){projects=projects.filter(p=>p.id!==b.dataset.id);persist();render();}}));
    document.querySelectorAll(".styleChoice").forEach(b=>b.addEventListener("click",()=>{const p=current(),style=C.STYLES.find(s=>s.id===b.dataset.style);setProject(S.update(p,{spec:{...p.spec,style:style.label},style:style.id,stage:"explore"},"Selected visual direction"));}));
    document.getElementById("saveFields")?.addEventListener("click",()=>{const p=current(),spec={...p.spec};document.querySelectorAll("[data-field]").forEach(el=>spec[el.dataset.field]=el.value.trim());spec.constraints=E.uniqueClauses(spec.constraints);setProject(S.update(p,{spec,stage:p.stage==="discover"?"explore":p.stage},"Edited specification"));notice="Specification saved.";render();});
    document.getElementById("undoBtn")?.addEventListener("click",()=>setProject(S.undo(current())));
    document.getElementById("redoBtn")?.addEventListener("click",()=>setProject(S.redo(current())));
    document.getElementById("copyPrompt")?.addEventListener("click",()=>copy(E.compilePrompt(current())));
    document.getElementById("downloadBrief")?.addEventListener("click",()=>download(`${current().title.replace(/[^a-z0-9]+/gi,"-").toLowerCase()}-brief.md`,E.buildBrief(current()),"text/markdown"));
    document.getElementById("downloadJson")?.addEventListener("click",()=>download("ideal-project.json",JSON.stringify(current(),null,2),"application/json"));
    document.getElementById("approveBtn")?.addEventListener("click",()=>{const p=current();setProject(S.update(p,{approved:true,stage:"create"},"Approved specification"));notice="Specification approved. You can still edit it later.";render();});
    document.getElementById("backProjects")?.addEventListener("click",projectsPage);
  }
  document.getElementById("homeLink").addEventListener("click",e=>{e.preventDefault();home();});
  document.getElementById("projectsBtn").addEventListener("click",projectsPage);
  document.getElementById("newBtn").addEventListener("click",home);
  render();
})();
