window.IDEAL = window.IDEAL || {};
IDEAL.Store = (() => {
  const KEY=IDEAL.CONST.STORE_KEY;
  const clone=x=>JSON.parse(JSON.stringify(x));
  const id=()=>Math.random().toString(36).slice(2,10);
  const now=()=>new Date().toISOString();
  function load() {
    try {
      const raw=localStorage.getItem(KEY);
      if(!raw) return [];
      const data=JSON.parse(raw);
      return Array.isArray(data)?data.filter(p=>p&&p.id&&p.spec):[];
    } catch(error) {
      try { const raw=localStorage.getItem(KEY); if(raw) localStorage.setItem(KEY+".backup."+Date.now(),raw); } catch(_) {}
      return [];
    }
  }
  function save(projects) {
    try { localStorage.setItem(KEY,JSON.stringify(projects)); return true; }
    catch(error) { console.error("IDEAL save failed",error); return false; }
  }
  function create(idea) {
    const category=IDEAL.Engine.detectCategory(idea);
    const subject=IDEAL.Engine.cleanSubject(idea);
    const timestamp=now();
    return {id:id(),title:subject,originalIdea:idea,category,stage:"discover",style:null,
      spec:IDEAL.Engine.createSpec(subject,category),approved:false,createdAt:timestamp,updatedAt:timestamp,
      history:[],redo:[]};
  }
  function update(project, patch, summary) {
    const next=clone(project);
    next.history=next.history||[]; next.redo=next.redo||[];
    next.history.push({summary,before:clone(project.spec),stage:project.stage,approved:project.approved});
    next.redo=[];
    Object.assign(next,patch,{updatedAt:now()});
    if (!Object.prototype.hasOwnProperty.call(patch, "approved")) next.approved=false;
    return next;
  }
  function undo(project) {
    if(!project.history?.length) return project;
    const next=clone(project), last=next.history.pop();
    next.redo.push({summary:last.summary,after:clone(next.spec),stage:next.stage,approved:next.approved});
    next.spec=last.before; next.stage=last.stage; next.approved=last.approved; next.updatedAt=now();
    return next;
  }
  function redo(project) {
    if(!project.redo?.length) return project;
    const next=clone(project), last=next.redo.pop();
    next.history.push({summary:last.summary,before:clone(next.spec),stage:next.stage,approved:next.approved});
    next.spec=last.after; next.stage=last.stage; next.approved=last.approved; next.updatedAt=now();
    return next;
  }
  return {load,save,create,update,undo,redo,id,now};
})();
