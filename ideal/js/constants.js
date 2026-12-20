window.IDEAL = window.IDEAL || {};
IDEAL.CONST = {
  STORE_KEY: "ideal.projects.v2",
  STAGES: [
    {id:"understand", label:"Understand"},
    {id:"discover", label:"Discover"},
    {id:"explore", label:"Explore"},
    {id:"enrich", label:"Enrich"},
    {id:"confirm", label:"Confirm"},
    {id:"create", label:"Create"}
  ],
  CATEGORIES: {
    digital:"Digital product / UI",
    "3d-object":"3D object / product",
    interior:"Interior / space",
    graphic:"Graphic / illustration",
    other:"Other idea"
  },
  STYLES: [
    {id:"photorealistic",label:"Photorealistic",desc:"Looks like a real photograph."},
    {id:"modern",label:"Modern / minimal",desc:"Clean, contemporary and intentional."},
    {id:"stylised",label:"Stylised",desc:"Distinctive art direction, not strictly realistic."},
    {id:"low-poly",label:"Low-poly",desc:"Geometric forms and simplified surfaces."},
    {id:"illustrative",label:"Illustrative",desc:"Drawn, editorial or painterly."}
  ],
  FIELDS: [
    ["object","Core subject"],["style","Visual direction"],["shape","Shape / layout"],
    ["material","Material / medium"],["colour","Colour palette"],["texture","Surface / finish"],
    ["lighting","Lighting / mood"],["camera","View / framing"],["background","Background / context"],
    ["quality","Quality target"],["intendedUse","Intended use"],["constraints","Constraints"]
  ],
  DEFAULTS: {
    digital:{shape:"Responsive layout with clear hierarchy and intuitive navigation",material:"Digital interface with crisp components and vector icons",colour:"Accessible palette with one deliberate accent colour",texture:"Clean interface; subtle depth only where useful",lighting:"Not applicable to the interface itself; use restrained shadows",camera:"Straight-on interface view; show the complete screen",background:"Quiet neutral canvas with no distracting mockup props",quality:"Production-ready UI concept with consistent spacing and readable labels",intendedUse:"Interactive website or app concept",constraints:"Use legible interface text; preserve usability; no broken or decorative gibberish text"},
    "3d-object":{shape:"Believable proportions and a clear, recognisable silhouette",material:"Material appropriate to the real-world object",colour:"Natural, coherent colour palette",texture:"Surface detail appropriate to the material",lighting:"Soft key light with subtle fill and natural shadows",camera:"Three-quarter product view; entire object visible",background:"Simple studio background with contact shadow",quality:"High-detail, physically plausible product visualisation",intendedUse:"Product concept / 3D visualisation",constraints:"Keep proportions believable; no extra objects or watermark"},
    interior:{shape:"Functional spatial layout with realistic circulation",material:"Materials suited to the room's purpose and environment",colour:"Cohesive palette balancing warmth and contrast",texture:"Distinct, believable material finishes",lighting:"Layered natural and practical lighting",camera:"Wide-angle eye-level view showing spatial relationships",background:"Complete interior context with realistic scale",quality:"Detailed architectural visualisation",intendedUse:"Interior design concept",constraints:"Maintain realistic dimensions; avoid impossible furniture placement"},
    graphic:{shape:"Clear composition with strong visual hierarchy",material:"Digital graphic / print-ready artwork",colour:"Intentional palette with controlled contrast",texture:"Clean finish suited to the chosen graphic style",lighting:"Lighting only if relevant to the visual style",camera:"Flat, front-facing composition",background:"Background supports the message without competing",quality:"High-resolution, crisp edges and readable typography",intendedUse:"Graphic design / communication",constraints:"Keep all requested text accurate and readable; avoid unintended logos or watermarks"},
    other:{shape:"A clear, coherent form suited to the idea",material:"Choose a medium appropriate to the subject",colour:"A considered palette that supports the concept",texture:"Detail appropriate to the intended result",lighting:"Lighting suited to the mood and medium",camera:"A view that communicates the subject clearly",background:"Context that supports rather than distracts",quality:"Clear, polished and internally consistent result",intendedUse:"To be confirmed",constraints:"Do not invent essential details; preserve the user's intent"}
  },
  EXAMPLES:[
    "Build a ticket-booking website where users can select seats and preview the view.",
    "Create a realistic 3D Alphonso mango with natural skin texture.",
    "Design a warm, modern coffee shop interior.",
    "Create a minimalist poster for a college technology event."
  ]
};
