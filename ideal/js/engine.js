window.IDEAL = window.IDEAL || {};
IDEAL.Engine = (() => {
  const C = IDEAL.CONST;
  const cap = s => s ? s[0].toUpperCase()+s.slice(1) : s;
  function detectCategory(idea) {
    const t = idea.toLowerCase();
    if (/\b(app|application|website|web|software|platform|dashboard|saas|game|ui|ux|chatbot|interface|booking|seat selection)\b/.test(t)) return "digital";
    if (/\b(logo|poster|illustration|banner|flyer|icon|branding|graphic|packaging|advertisement|infographic|drawing|painting|sticker|cover)\b/.test(t)) return "graphic";
    if (/\b(room|interior|cafe|café|coffee shop|shop|store|restaurant|office|bedroom|kitchen|garden|house|apartment|studio|hotel)\b/.test(t)) return "interior";
    if (/\b(3d|render|mango|fruit|bottle|cup|mug|bicycle|bike|chair|lamp|shoe|table|sofa|watch|phone|car|toy|vase|product|furniture|helmet|bag|headphones)\b/.test(t)) return "3d-object";
    return "other";
  }
  function cleanSubject(idea) {
    let s = String(idea || "").replace(/\([^)]*\)/g," ").replace(/[.!?]/g," ");
    s = s.replace(/\b(i want to|i would like to|i'd like to|i need to|i'm imagining|its project to|it's a project to|my project is to|please|can you help me|can you|i want|i need|create|design|build|make|generate|render|visualise|visualize|show me)\b/gi," ");
    s = s.replace(/\b(a|an|the|some|my|realistic|photorealistic|modern|futuristic|cinematic|3d)\b/gi," ");
    s = s.split(/\b(where|that|which|so that|because|in order to)\b/i)[0];
    s = s.replace(/\s+/g," ").trim().replace(/^(to|for|of)\s+/i,"");
    return cap(s.slice(0,90) || "Untitled concept");
  }
  function uniqueClauses(raw) {
    const seen = new Set(), out = [];
    String(raw || "").split(/[;,\n]+/).map(x=>x.trim().replace(/[.]+$/,"")).filter(Boolean).forEach(x=>{
      const key=x.toLowerCase().replace(/\s+/g," ");
      if(!seen.has(key)){seen.add(key);out.push(x);}
    });
    return out.join("; ");
  }
  function createSpec(subject, category) {
    const d=C.DEFAULTS[category] || C.DEFAULTS.other;
    const spec={object:subject, ...d, style:"Not selected"};
    return spec;
  }
  function compilePrompt(project) {
    const s=project.spec, constraints=uniqueClauses(s.constraints);
    const parts=[
      `Create ${s.object}.`,
      `Category: ${C.CATEGORIES[project.category]}.`,
      `Visual direction: ${s.style}.`,
      `Composition and structure: ${s.shape}.`,
      `Material / medium: ${s.material}.`,
      `Colour palette: ${s.colour}.`,
      `Surface / finish: ${s.texture}.`,
      `Lighting and mood: ${s.lighting}.`,
      `View / framing: ${s.camera}.`,
      `Background / context: ${s.background}.`,
      `Quality target: ${s.quality}.`,
      `Intended use: ${s.intendedUse}.`,
      constraints ? `Constraints: ${constraints}.` : ""
    ];
    return parts.filter(Boolean).join("\n");
  }
  function scorePrompt(project) {
    const s=project.spec;
    const checks=[
      [!!s.object && s.object.length>3,2,"Clear subject"],
      [s.style!=="Not selected",1,"Visual direction"],
      [!!s.shape && !/not specified|to be confirmed/i.test(s.shape),1,"Structure"],
      [!!s.colour && !/to be confirmed/i.test(s.colour),1,"Colour"],
      [!!s.material && !/not specified|choose a medium/i.test(s.material),1,"Material"],
      [!!s.lighting,1,"Lighting / mood"],
      [!!s.camera,1,"View / framing"],
      [!!s.intendedUse && !/to be confirmed/i.test(s.intendedUse),1,"Intended use"],
      [!!s.constraints && uniqueClauses(s.constraints).length>4,1,"Useful constraints"]
    ];
    const score=checks.reduce((n,c)=>n+(c[0]?c[1]:0),0);
    return {score,max:10,checks:checks.map(c=>({label:c[2],complete:c[0]}))};
  }
  function buildBrief(project) {
    return `# ${project.title}\n\nOriginal idea: ${project.originalIdea}\nCategory: ${C.CATEGORIES[project.category]}\nStatus: ${project.approved ? "Approved" : "Draft"}\n\n## Specification\n${C.FIELDS.map(([k,l])=>`**${l}:** ${project.spec[k]}`).join("\n\n")}\n\n## Master prompt\n\n${compilePrompt(project)}\n\n## Quality checks\n${scorePrompt(project).checks.map(c=>`- [${c.complete?"x":" "}] ${c.label}`).join("\n")}\n`;
  }
  return {detectCategory,cleanSubject,uniqueClauses,createSpec,compilePrompt,scorePrompt,buildBrief};
})();
