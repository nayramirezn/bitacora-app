import { useState } from "react";

const DEMO_USERS = [
  { id:1, email:"admin@constructora.com",     password:"demo123", name:"Ing. Martín Solís", role:"admin",     avatar:"MS" },
  { id:2, email:"residente@constructora.com", password:"demo123", name:"Arq. Laura Vega",   role:"residente", avatar:"LV" },
  { id:3, email:"residente2@constructora.com",password:"demo123", name:"Téc. Pablo Ruiz",   role:"residente", avatar:"PR" },
];
const ROLE_META = {
  admin:     { label:"Admin Empresa", color:"#4AE8C8", icon:"🏢" },
  residente: { label:"Residente",     color:"#FF9F4A", icon:"🦺" },
};
const PROJECTS = [
  { id:1, name:"Residencia Las Palmas",   location:"Tigre, Buenos Aires" },
  { id:2, name:"Bodega Industrial Norte", location:"Pilar, Buenos Aires" },
  { id:3, name:"Edificio Córdoba 1240",   location:"CABA" },
  { id:4, name:"Local Comercial Palermo", location:"CABA" },
];
const CATEGORIES = ["Avance de obra","Área Técnica","Materiales","Personal","Incidente","Clima","Visita","Otro"];
const CAT_COLORS = {
  "Avance de obra":"#E8FF4A","Área Técnica":"#FF9F4A","Materiales":"#4AE8C8",
  "Personal":"#4A8AE8","Incidente":"#FF5A5A","Clima":"#C84AE8","Visita":"#E8A44A","Otro":"#888",
};
const PRIORITY_CATS = ["Incidente","Visita"];
const TYPE_META = {
  pregunta:  { label:"Pregunta",   color:"#4A8AE8", icon:"❓" },
  sugerencia:{ label:"Sugerencia", color:"#4AE8C8", icon:"💡" },
  problema:  { label:"Problema",   color:"#FF5A5A", icon:"🚨" },
};

const INIT_LOGS = [
  { id:1, projectId:1, date:"2026-04-27", time:"08:15", category:"Avance de obra", author:"Arq. Laura Vega",  text:"Se completó vaciado de losa nivel 3. Rendimiento: 120 m².",        need:"Revisar stock de H° y comprar faltante para losa nivel 4.", done:false, photos:3 },
  { id:2, projectId:1, date:"2026-04-27", time:"10:00", category:"Área Técnica",   author:"Arq. Laura Vega",  text:"Definición de color fachada: RAL 9010. Cliente aprobó plano Rev.3.",need:"Emitir plano firmado y distribuir a contratistas.", done:false, photos:2 },
  { id:3, projectId:1, date:"2026-04-27", time:"11:40", category:"Materiales",     author:"Arq. Laura Vega",  text:"Llegaron 200 sacos cemento Portland. Pendiente verificar factura.", need:"Confirmar remisión con proveedor.", done:false, photos:1 },
  { id:4, projectId:1, date:"2026-04-26", time:"15:00", category:"Incidente",      author:"Téc. Pablo Ruiz",  text:"Caída menor en andamio nivel 2. Sin lesionados.",                  need:"Armar parte de accidente y reforzar protocolos.", done:true,  photos:0 },
  { id:5, projectId:1, date:"2026-04-25", time:"09:00", category:"Visita",         author:"Ing. Martín Solís",text:"Visita inspección municipal. Aprobaron estructural.",              need:"Gestionar certificado de inspección.", done:false, photos:1 },
  { id:6, projectId:2, date:"2026-04-27", time:"07:30", category:"Personal",       author:"Téc. Pablo Ruiz",  text:"Asistencia: 18/20 operarios. 2 ausencias por incapacidad.",       need:"Evaluar refuerzo de cuadrilla.", done:false, photos:0 },
  { id:7, projectId:2, date:"2026-04-27", time:"13:00", category:"Visita",         author:"Ing. Martín Solís",text:"Visita cliente. Aprobó avance de estructura metálica.",            need:"Presentar cronograma actualizado en próxima visita.", done:false, photos:2 },
  { id:8, projectId:3, date:"2026-04-27", time:"09:00", category:"Avance de obra", author:"Arq. Laura Vega",  text:"Inicio instalaciones eléctricas piso 12.",                        need:"Coordinar con Electrotec entrega de tableros.", done:false, photos:4 },
  { id:9, projectId:4, date:"2026-04-26", time:"14:00", category:"Área Técnica",   author:"Téc. Pablo Ruiz",  text:"Layout definitivo de locales aprobado. Plano Rev.2.",             need:"Enviar plano a municipio para permiso.", done:false, photos:0 },
];
const INIT_POSTS = [
  { id:1, author:"Ing. Martín Solís", role:"admin", avatar:"MS", date:"2026-04-26", time:"17:30", type:"pregunta",   title:"¿Cómo registrar una visita con múltiples asistentes?", body:"¿Hay forma de agregar más de un nombre en el registro de visita?", replies:[
    { id:11, author:"Soporte Bitácora", avatar:"SB", role:"soporte", date:"2026-04-26", time:"18:05", body:"Por ahora listá los nombres en la descripción. En la próxima versión agregamos campo de participantes. ¡Gracias por la sugerencia!" },
  ]},
  { id:2, author:"Arq. Laura Vega", role:"residente", avatar:"LV", date:"2026-04-25", time:"09:10", type:"sugerencia", title:"Adjuntar PDFs además de fotos", body:"A veces necesito adjuntar planos o remisiones de proveedor en PDF.", replies:[
    { id:21, author:"Soporte Bitácora", avatar:"SB", role:"soporte", date:"2026-04-25", time:"10:30", body:"¡Anotado! En roadmap Q3. Te avisamos cuando esté disponible." },
  ]},
];

const today = new Date().toISOString().split("T")[0];
const fmtDate = d => d === today ? "Hoy" : d;
const S = {
  inp: (ex={}) => ({ width:"100%",background:"#1A1A1A",border:"1px solid #2A2A2A",borderRadius:8,padding:"10px 14px",color:"#F0EDE4",fontFamily:"inherit",fontSize:13,outline:"none",boxSizing:"border-box",...ex }),
  pill: (color) => ({ display:"inline-block",background:color+"22",color,fontSize:10,fontWeight:700,padding:"2px 10px",borderRadius:20,letterSpacing:0.5 }),
  card: (ex={}) => ({ background:"#161616",border:"1px solid #222",borderRadius:10,padding:"14px 16px",marginBottom:10,...ex }),
  btn: (bg,color,ex={}) => ({ background:bg,color,border:"none",borderRadius:8,fontFamily:"inherit",fontWeight:700,cursor:"pointer",...ex }),
};

function Avatar({ i, color, size=30 }) {
  return <div style={{ width:size,height:size,borderRadius:"50%",background:color+"33",border:`1px solid ${color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:size>26?11:9,fontWeight:700,color,flexShrink:0 }}>{i}</div>;
}

function exportCSV(logs) {
  const h = ["Proyecto","Fecha","Hora","Categoría","Autor","Descripción","Próxima tarea","Completado"];
  const rows = logs.map(l => {
    const p = PROJECTS.find(p=>p.id===l.projectId);
    return [p?.name||"",l.date,l.time,l.category,l.author,`"${l.text.replace(/"/g,'""')}"`,`"${(l.need||"").replace(/"/g,'""')}"`,l.done?"Sí":"No"];
  });
  const csv = [h,...rows].map(r=>r.join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8;"}));
  a.download = "bitacora_novedades.csv";
  a.click();
}

function sortLogs(arr) {
  return [...arr].sort((a,b)=>{
    const pa=PRIORITY_CATS.includes(a.category)?1:0, pb=PRIORITY_CATS.includes(b.category)?1:0;
    if(pb!==pa) return pb-pa;
    return (b.date+b.time).localeCompare(a.date+a.time);
  });
}

// ══════════════════════════════════════════════════════════
export default function App() {
  const [user,setUser]       = useState(null);
  const [logs,setLogs]       = useState(INIT_LOGS);
  const [posts,setPosts]     = useState(INIT_POSTS);
  const [proj,setProj]       = useState(PROJECTS[0]);
  const [tab,setTab]         = useState("feed");
  const [filterCat,setFilter]= useState("Todas");
  const [showDone,setShowDone]=useState(false);
  const [form,setForm]       = useState({ category:"Avance de obra", text:"", need:"" });
  const [saved,setSaved]     = useState(false);
  const [emailMode,setEmailMode]=useState("kanban");
  const [showEmail,setShowEmail]=useState(false);
  const [newPost,setNewPost] = useState({ title:"",body:"",type:"pregunta" });
  const [replies,setReplies] = useState({});
  const [login,setLogin]     = useState({ email:"",password:"",error:"" });

  function doLogin() {
    const u = DEMO_USERS.find(u=>u.email===login.email&&u.password===login.password);
    if(u) setUser(u); else setLogin(l=>({...l,error:"Usuario o contraseña incorrectos."}));
  }
  function saveLog() {
    if(!form.text.trim()) return;
    const now=new Date();
    setLogs(ls=>[{ id:Date.now(),projectId:proj.id,date:today,time:now.toTimeString().slice(0,5),category:form.category,author:user.name,text:form.text,need:form.need,done:false,photos:0 },...ls]);
    setForm({ category:"Avance de obra",text:"",need:"" });
    setSaved(true); setTimeout(()=>{ setSaved(false); setTab("feed"); },1300);
  }
  function savePost() {
    if(!newPost.title.trim()||!newPost.body.trim()) return;
    const now=new Date();
    setPosts(ps=>[{ id:Date.now(),author:user.name,role:user.role,avatar:user.avatar,date:today,time:now.toTimeString().slice(0,5),...newPost,replies:[] },...ps]);
    setNewPost({ title:"",body:"",type:"pregunta" });
  }
  function sendReply(postId) {
    const t=replies[postId]; if(!t?.trim()) return;
    setPosts(ps=>ps.map(p=>p.id===postId?{...p,replies:[...p.replies,{ id:Date.now(),author:user.name,avatar:user.avatar,role:user.role,date:today,time:new Date().toTimeString().slice(0,5),body:t }]}:p));
    setReplies(r=>({...r,[postId]:""}));
  }
  function toggleDone(id){ setLogs(ls=>ls.map(l=>l.id===id?{...l,done:!l.done}:l)); }

  const projLogs = sortLogs(logs.filter(l=>l.projectId===proj.id&&(filterCat==="Todas"||l.category===filterCat)&&(showDone||!l.done)));
  const todayCount = logs.filter(l=>l.projectId===proj.id&&l.date===today).length;
  const pendingCount = logs.filter(l=>l.need&&!l.done).length;
  const todayAll = logs.filter(l=>l.date===today);

  // ─── LOGIN ───────────────────────────────────────────────
  if(!user) return (
    <div style={{ fontFamily:"'DM Mono','Courier New',monospace",background:"#0A0A0A",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:20,color:"#F0EDE4" }}>
      <div style={{ width:"100%",maxWidth:400 }}>
        <div style={{ textAlign:"center",marginBottom:28 }}>
          <div style={{ fontSize:38,marginBottom:8 }}>📋</div>
          <div style={{ fontSize:22,fontWeight:700,letterSpacing:-0.5 }}>Bitácora de Obra</div>
          <div style={{ fontSize:10,color:"#555",letterSpacing:3,marginTop:4 }}>DEMO · PLAN DE PRUEBA</div>
        </div>
        <div style={{ background:"#141414",border:"1px solid #222",borderRadius:14,padding:22,marginBottom:14 }}>
          <div style={{ fontSize:11,color:"#666",marginBottom:14,lineHeight:1.6 }}>Ingresá con una de las cuentas demo para explorar la app.</div>
          <label style={{ fontSize:10,color:"#555",letterSpacing:1,display:"block",marginBottom:5 }}>EMAIL</label>
          <input value={login.email} onChange={e=>setLogin(l=>({...l,email:e.target.value,error:""}))} placeholder="usuario@ejemplo.com" style={{ ...S.inp(),marginBottom:10 }} />
          <label style={{ fontSize:10,color:"#555",letterSpacing:1,display:"block",marginBottom:5 }}>CONTRASEÑA</label>
          <input type="password" value={login.password} onChange={e=>setLogin(l=>({...l,password:e.target.value,error:""}))} placeholder="••••••••" style={{ ...S.inp(),marginBottom:14 }} onKeyDown={e=>e.key==="Enter"&&doLogin()} />
          {login.error&&<div style={{ color:"#FF5A5A",fontSize:12,marginBottom:10 }}>⚠ {login.error}</div>}
          <button onClick={doLogin} style={{ ...S.btn("#E8FF4A","#0A0A0A"),width:"100%",padding:"12px",fontSize:13,letterSpacing:1 }}>INGRESAR</button>
        </div>
        <div style={{ background:"#111",border:"1px solid #1A1A1A",borderRadius:12,padding:14,marginBottom:14 }}>
          <div style={{ fontSize:10,color:"#444",letterSpacing:2,marginBottom:10 }}>CUENTAS DEMO · contraseña: demo123</div>
          {DEMO_USERS.map(u=>(
            <button key={u.id} onClick={()=>setLogin({ email:u.email,password:"demo123",error:"" })} style={{ ...S.btn("#161616","#C8C5BC"),width:"100%",border:"1px solid #222",padding:"10px 12px",marginBottom:7,display:"flex",alignItems:"center",gap:10,textAlign:"left" }}>
              <Avatar i={u.avatar} color={ROLE_META[u.role].color} />
              <div>
                <div style={{ fontSize:12,fontWeight:600 }}>{u.name}</div>
                <div style={{ fontSize:10,color:ROLE_META[u.role].color }}>{ROLE_META[u.role].icon} {ROLE_META[u.role].label}</div>
              </div>
              <span style={{ marginLeft:"auto",fontSize:12,color:"#444" }}>→</span>
            </button>
          ))}
        </div>
        <div style={{ background:"#E8FF4A0D",border:"1px solid #E8FF4A22",borderRadius:10,padding:"10px 14px",fontSize:11,color:"#E8FF4A",lineHeight:1.7 }}>
          🧪 <strong>Plan de prueba incluye:</strong> 4 proyectos · 3 usuarios (1 admin + 2 residentes) · Exportación CSV · Resúmenes de email
        </div>
      </div>
    </div>
  );

  // ─── EMAIL PREVIEW ───────────────────────────────────────
  if(showEmail) {
    const byProject = PROJECTS.map(p=>({ p, logs:sortLogs(todayAll.filter(l=>l.projectId===p.id)) })).filter(x=>x.logs.length);
    return (
      <div style={{ fontFamily:"'DM Mono','Courier New',monospace",background:"#0A0A0A",minHeight:"100vh",color:"#F0EDE4",maxWidth:560,margin:"0 auto" }}>
        <div style={{ background:"#111",borderBottom:"1px solid #1E1E1E",padding:"12px 20px",position:"sticky",top:0,zIndex:10,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <div>
            <div style={{ fontSize:10,color:"#555",letterSpacing:2 }}>VISTA PREVIA EMAIL</div>
            <div style={{ fontSize:14,fontWeight:700 }}>Resumen Diario · {today}</div>
          </div>
          <button onClick={()=>setShowEmail(false)} style={{ ...S.btn("#1A1A1A","#888"),border:"1px solid #2A2A2A",padding:"6px 12px",fontSize:11 }}>← Volver</button>
        </div>

        <div style={{ display:"flex",gap:8,padding:"12px 20px",borderBottom:"1px solid #1E1E1E" }}>
          {["kanban","lista"].map(v=>(
            <button key={v} onClick={()=>setEmailMode(v)} style={{ ...S.btn(emailMode===v?"#E8FF4A":"#1A1A1A",emailMode===v?"#0A0A0A":"#666"),padding:"5px 14px",fontSize:11 }}>
              {v==="kanban"?"🗂 Kanban":"📄 Lista"}
            </button>
          ))}
        </div>

        <div style={{ padding:"14px 20px" }}>
          {/* Email header */}
          <div style={{ background:"#141414",border:"1px solid #1E1E1E",borderRadius:10,padding:14,marginBottom:14 }}>
            <div style={{ fontSize:10,color:"#555",marginBottom:3 }}>De: noreply@bitacoraobra.com</div>
            <div style={{ fontSize:14,fontWeight:700 }}>📋 Resumen diario de obra</div>
            <div style={{ fontSize:11,color:"#888",marginTop:4 }}>{todayAll.length} novedades registradas hoy · {byProject.length} proyecto{byProject.length!==1?"s":""}</div>
          </div>

          {/* KANBAN */}
          {emailMode==="kanban"&&(
            <>
              <div style={{ fontSize:10,color:"#555",letterSpacing:2,marginBottom:10 }}>TABLERO POR PROYECTO</div>
              <div style={{ display:"flex",gap:10,overflowX:"auto",paddingBottom:8 }}>
                {byProject.map(({p,logs:pl})=>(
                  <div key={p.id} style={{ minWidth:210,background:"#141414",border:"1px solid #1E1E1E",borderRadius:10,padding:12,flexShrink:0 }}>
                    <div style={{ fontSize:12,fontWeight:700,marginBottom:2 }}>{p.name}</div>
                    <div style={{ fontSize:10,color:"#555",marginBottom:10 }}>{pl.length} novedad{pl.length!==1?"es":""}</div>
                    {pl.map(l=>(
                      <div key={l.id} style={{ background:PRIORITY_CATS.includes(l.category)?"#FF5A5A0D":"#0F0F0F",border:`1px solid ${PRIORITY_CATS.includes(l.category)?"#FF5A5A33":"#1E1E1E"}`,borderLeft:`3px solid ${CAT_COLORS[l.category]}`,borderRadius:7,padding:"9px 10px",marginBottom:7 }}>
                        {PRIORITY_CATS.includes(l.category)&&<div style={{ fontSize:9,color:"#FF5A5A",fontWeight:700,marginBottom:4,letterSpacing:1 }}>⚡ PRIORIDAD</div>}
                        <div style={{ ...S.pill(CAT_COLORS[l.category]),fontSize:9,marginBottom:5 }}>{l.category}</div>
                        <div style={{ fontSize:11,color:"#C8C5BC",lineHeight:1.5,marginBottom:l.need?5:0 }}>{l.text}</div>
                        {l.need&&<div style={{ fontSize:10,color:"#FF9F4A",lineHeight:1.4 }}>→ {l.need}</div>}
                        <div style={{ fontSize:9,color:"#444",marginTop:5 }}>{l.time} · {l.author.split(" ").pop()}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              {/* Cat summary */}
              <div style={{ background:"#141414",border:"1px solid #1E1E1E",borderRadius:10,padding:14,marginTop:12 }}>
                <div style={{ fontSize:10,color:"#555",letterSpacing:2,marginBottom:10 }}>RESUMEN POR CATEGORÍA</div>
                {CATEGORIES.map(cat=>{ const c=todayAll.filter(l=>l.category===cat).length; return c?<div key={cat} style={{ display:"flex",justifyContent:"space-between",marginBottom:7 }}><span style={S.pill(CAT_COLORS[cat])}>{cat}</span><span style={{ fontSize:12,color:"#888",fontWeight:600 }}>{c}</span></div>:null; })}
              </div>
            </>
          )}

          {/* LISTA */}
          {emailMode==="lista"&&byProject.map(({p,logs:pl})=>(
            <div key={p.id} style={{ marginBottom:24 }}>
              <div style={{ borderBottom:"2px solid #E8FF4A",paddingBottom:8,marginBottom:14 }}>
                <div style={{ fontSize:20,fontWeight:700,letterSpacing:-0.5 }}>{p.name}</div>
                <div style={{ fontSize:11,color:"#555" }}>📍 {p.location} · {pl.length} novedad{pl.length!==1?"es":""} · {today}</div>
              </div>
              {pl.map(l=>(
                <div key={l.id} style={{ marginBottom:14,paddingBottom:14,borderBottom:"1px solid #1A1A1A" }}>
                  <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                    <div style={{ display:"flex",gap:6,alignItems:"center" }}>
                      {PRIORITY_CATS.includes(l.category)&&<span style={{ fontSize:9,color:"#FF5A5A",fontWeight:700,background:"#FF5A5A22",padding:"2px 6px",borderRadius:6,letterSpacing:1 }}>⚡ PRIORIDAD</span>}
                      <span style={S.pill(CAT_COLORS[l.category])}>{l.category}</span>
                    </div>
                    <span style={{ fontSize:10,color:"#555" }}>{l.time}</span>
                  </div>
                  <div style={{ fontSize:13,color:"#C8C5BC",lineHeight:1.6,marginBottom:l.need?8:0 }}>{l.text}</div>
                  {l.need&&<div style={{ background:"#FF9F4A11",border:"1px solid #FF9F4A33",borderRadius:6,padding:"7px 10px",fontSize:12,color:"#FF9F4A",lineHeight:1.4 }}>📌 Próx. tarea: {l.need}</div>}
                  <div style={{ fontSize:10,color:"#444",marginTop:6 }}>👤 {l.author}</div>
                </div>
              ))}
              <div style={{ background:"#0F0F0F",borderRadius:8,padding:"10px 12px" }}>
                <div style={{ fontSize:9,color:"#444",letterSpacing:2,marginBottom:6 }}>RESUMEN</div>
                <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
                  {CATEGORIES.map(cat=>{ const c=pl.filter(l=>l.category===cat).length; return c?<span key={cat} style={{ fontSize:10,color:CAT_COLORS[cat],background:CAT_COLORS[cat]+"15",padding:"2px 8px",borderRadius:20 }}>{cat}: {c}</span>:null; })}
                </div>
              </div>
            </div>
          ))}

          <div style={{ textAlign:"center",background:"#141414",border:"1px solid #1E1E1E",borderRadius:10,padding:12,marginTop:8 }}>
            <div style={{ fontSize:11,color:"#555" }}>Bitácora de Obra · Resumen automático · 18:00 hs</div>
          </div>
        </div>
      </div>
    );
  }

  // ─── MAIN APP ────────────────────────────────────────────
  const TABS = [["feed","📋 Novedades"],["tareas","✅ Tareas"],["nuevo","➕ Registrar"],["comunidad","💬 Comunidad"]];

  return (
    <div style={{ fontFamily:"'DM Mono','Courier New',monospace",background:"#0A0A0A",minHeight:"100vh",color:"#F0EDE4",maxWidth:480,margin:"0 auto" }}>

      {/* HEADER */}
      <div style={{ background:"#111",borderBottom:"1px solid #1E1E1E",padding:"12px 20px 10px",position:"sticky",top:0,zIndex:10 }}>
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10 }}>
          <div>
            <div style={{ fontSize:9,color:"#555",letterSpacing:3,textTransform:"uppercase",marginBottom:2 }}>📋 Bitácora de Obra</div>
            <div style={{ fontSize:14,fontWeight:700 }}>{proj.name}</div>
            <div style={{ fontSize:10,color:"#444",marginTop:1 }}>📍 {proj.location}</div>
          </div>
          <div style={{ display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5 }}>
            <div style={{ display:"flex",alignItems:"center",gap:6 }}>
              <Avatar i={user.avatar} color={ROLE_META[user.role].color} size={28} />
              <button onClick={()=>setUser(null)} style={{ ...S.btn("none","#555"),border:"1px solid #2A2A2A",fontSize:10,padding:"3px 8px" }}>Salir</button>
            </div>
            <div style={{ display:"flex",gap:5 }}>
              <button onClick={()=>exportCSV(logs)} style={{ ...S.btn("#1A1A1A","#4AE8C8"),border:"1px solid #2A2A2A",fontSize:9,padding:"3px 8px",fontWeight:700 }}>⬇ CSV</button>
              <button onClick={()=>setShowEmail(true)} style={{ ...S.btn("#1A1A1A","#E8FF4A"),border:"1px solid #2A2A2A",fontSize:9,padding:"3px 8px",fontWeight:700 }}>📧 Resumen</button>
            </div>
          </div>
        </div>
        {/* Project switcher */}
        <div style={{ display:"flex",gap:6,overflowX:"auto" }}>
          {PROJECTS.map(p=>(
            <button key={p.id} onClick={()=>setProj(p)} style={{ ...S.btn(proj.id===p.id?"#E8FF4A":"#1A1A1A",proj.id===p.id?"#0A0A0A":"#666"),border:"none",borderRadius:20,padding:"4px 12px",fontSize:10,fontWeight:700,whiteSpace:"nowrap",transition:"all 0.2s" }}>
              {p.name.split(" ").slice(0,2).join(" ")}
            </button>
          ))}
        </div>
      </div>

      {/* NAV */}
      <div style={{ display:"flex",borderBottom:"1px solid #1E1E1E",background:"#0D0D0D",overflowX:"auto" }}>
        {TABS.map(([t,label])=>(
          <button key={t} onClick={()=>setTab(t)} style={{ ...S.btn("none",tab===t?"#E8FF4A":"#555"),borderBottom:tab===t?"2px solid #E8FF4A":"2px solid transparent",fontSize:10,fontWeight:600,padding:"10px 12px 8px",whiteSpace:"nowrap",position:"relative",transition:"all 0.2s" }}>
            {label}
            {t==="tareas"&&pendingCount>0&&<span style={{ position:"absolute",top:5,right:2,background:"#FF5A5A",color:"#fff",fontSize:8,fontWeight:700,borderRadius:10,padding:"1px 4px" }}>{pendingCount}</span>}
          </button>
        ))}
      </div>

      {/* ══ FEED ══ */}
      {tab==="feed"&&(
        <div style={{ padding:"14px 20px" }}>
          {/* Stats */}
          <div style={{ display:"flex",gap:8,marginBottom:14 }}>
            {[
              { label:"Hoy",       val:todayCount,                                                          color:"#E8FF4A" },
              { label:"Incidentes",val:logs.filter(l=>l.projectId===proj.id&&l.category==="Incidente").length, color:"#FF5A5A" },
              { label:"Pendientes",val:logs.filter(l=>l.projectId===proj.id&&l.need&&!l.done).length,       color:"#FF9F4A" },
            ].map(s=>(
              <div key={s.label} style={{ flex:1,background:"#141414",border:"1px solid #1E1E1E",borderRadius:8,padding:"8px 0",textAlign:"center" }}>
                <div style={{ fontSize:20,fontWeight:700,color:s.color }}>{s.val}</div>
                <div style={{ fontSize:9,color:"#555",letterSpacing:1 }}>{s.label}</div>
              </div>
            ))}
          </div>
          {/* Filter */}
          <div style={{ display:"flex",gap:6,overflowX:"auto",marginBottom:10,paddingBottom:4 }}>
            {["Todas",...CATEGORIES].map(cat=>(
              <button key={cat} onClick={()=>setFilter(cat)} style={{ ...S.btn(filterCat===cat?(CAT_COLORS[cat]||"#E8FF4A"):"#1A1A1A",filterCat===cat?"#0A0A0A":"#555"),border:"none",borderRadius:20,padding:"4px 12px",fontSize:10,fontWeight:700,whiteSpace:"nowrap",transition:"all 0.15s" }}>
                {cat}
              </button>
            ))}
          </div>
          <button onClick={()=>setShowDone(!showDone)} style={{ ...S.btn("#0F0F0F",showDone?"#4AE8C8":"#444"),border:`1px solid ${showDone?"#4AE8C844":"#222"}`,fontSize:10,padding:"4px 10px",marginBottom:12 }}>
            {showDone?"✓ Mostrando completados":"○ Ocultar completados"}
          </button>

          {projLogs.length===0&&<div style={{ textAlign:"center",color:"#333",fontSize:13,marginTop:40 }}>Sin registros para este filtro.</div>}
          {projLogs.map((log,i)=>(
            <div key={log.id} style={{ ...S.card({ borderLeft:`3px solid ${CAT_COLORS[log.category]||"#555"}`,opacity:log.done?0.5:1,animation:i===0?"fadeIn 0.4s ease":"none" }) }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                <div style={{ display:"flex",gap:6,alignItems:"center" }}>
                  <span style={S.pill(CAT_COLORS[log.category])}>{log.category}</span>
                  {PRIORITY_CATS.includes(log.category)&&<span style={{ fontSize:10,color:"#FF5A5A" }}>⚡</span>}
                </div>
                <span style={{ fontSize:10,color:"#444" }}>{fmtDate(log.date)} · {log.time}</span>
              </div>
              <p style={{ margin:"0 0 6px",fontSize:13,lineHeight:1.6,color:log.done?"#555":"#C8C5BC",textDecoration:log.done?"line-through":"none" }}>{log.text}</p>
              {log.need&&<div style={{ background:"#FF9F4A0D",border:"1px solid #FF9F4A22",borderRadius:6,padding:"7px 10px",fontSize:11,color:"#FF9F4A",lineHeight:1.4,marginBottom:8 }}>📌 {log.need}</div>}
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                <span style={{ fontSize:10,color:"#555" }}>👤 {log.author}</span>
                <button onClick={()=>toggleDone(log.id)} style={{ ...S.btn(log.done?"#4AE8C822":"#1A1A1A",log.done?"#4AE8C8":"#555"),border:`1px solid ${log.done?"#4AE8C844":"#2A2A2A"}`,fontSize:10,padding:"3px 8px" }}>
                  {log.done?"✓ Listo":"Marcar listo"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ══ TAREAS ══ */}
      {tab==="tareas"&&(
        <div style={{ padding:"14px 20px" }}>
          <div style={{ fontSize:11,color:"#555",marginBottom:14,lineHeight:1.6 }}>Todas las tareas pendientes en todos los proyectos.</div>
          {PROJECTS.map(p=>{ const tasks=sortLogs(logs.filter(l=>l.projectId===p.id&&l.need&&!l.done)); return tasks.length?(
            <div key={p.id} style={{ marginBottom:20 }}>
              <div style={{ fontSize:11,color:"#E8FF4A",fontWeight:700,letterSpacing:1,marginBottom:8,display:"flex",gap:8,alignItems:"center" }}>
                {p.name} <span style={{ background:"#FF5A5A22",color:"#FF5A5A",fontSize:9,padding:"2px 6px",borderRadius:10,fontWeight:700 }}>{tasks.length} pendiente{tasks.length!==1?"s":""}</span>
              </div>
              {tasks.map(t=>(
                <div key={t.id} style={{ ...S.card({ borderLeft:`3px solid ${CAT_COLORS[t.category]}`,marginBottom:8 }) }}>
                  <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                    <span style={S.pill(CAT_COLORS[t.category])}>{t.category}</span>
                    <span style={{ fontSize:10,color:"#444" }}>{fmtDate(t.date)}</span>
                  </div>
                  <div style={{ fontSize:12,color:"#C8C5BC",marginBottom:6,lineHeight:1.5 }}>{t.text}</div>
                  <div style={{ background:"#FF9F4A0D",border:"1px solid #FF9F4A22",borderRadius:6,padding:"7px 10px",fontSize:11,color:"#FF9F4A",marginBottom:8,lineHeight:1.4 }}>📌 {t.need}</div>
                  <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                    <span style={{ fontSize:10,color:"#444" }}>👤 {t.author}</span>
                    <button onClick={()=>toggleDone(t.id)} style={{ ...S.btn("#1A1A1A","#4AE8C8"),border:"1px solid #4AE8C833",fontSize:10,padding:"3px 10px",fontWeight:600 }}>✓ Completar</button>
                  </div>
                </div>
              ))}
            </div>
          ):null; })}
          {pendingCount===0&&<div style={{ textAlign:"center",color:"#333",fontSize:13,marginTop:40 }}>🎉 Sin tareas pendientes.</div>}
        </div>
      )}

      {/* ══ NUEVO ══ */}
      {tab==="nuevo"&&(
        <div style={{ padding:"18px 20px" }}>
          <div style={{ fontSize:10,color:"#555",letterSpacing:2,textTransform:"uppercase",marginBottom:14 }}>Nueva novedad · {proj.name}</div>
          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:10,color:"#555",letterSpacing:1,display:"block",marginBottom:8 }}>CATEGORÍA</label>
            <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
              {CATEGORIES.map(cat=>(
                <button key={cat} onClick={()=>setForm(f=>({...f,category:cat}))} style={{ ...S.btn(form.category===cat?CAT_COLORS[cat]:"#1A1A1A",form.category===cat?"#0A0A0A":"#555"),border:`1px solid ${form.category===cat?CAT_COLORS[cat]:"#2A2A2A"}`,borderRadius:20,padding:"5px 12px",fontSize:10,fontWeight:600,transition:"all 0.15s" }}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom:12 }}>
            <label style={{ fontSize:10,color:"#555",letterSpacing:1,display:"block",marginBottom:6 }}>DESCRIPCIÓN DE LA NOVEDAD</label>
            <textarea value={form.text} onChange={e=>setForm(f=>({...f,text:e.target.value}))} placeholder="¿Qué pasó hoy en obra?" rows={4} style={{ ...S.inp(),resize:"vertical",lineHeight:1.6 }} />
          </div>
          <div style={{ marginBottom:18 }}>
            <label style={{ fontSize:10,color:"#FF9F4A",letterSpacing:1,display:"block",marginBottom:6 }}>📌 NECESIDAD / PRÓXIMA TAREA <span style={{ color:"#555",fontWeight:400 }}>(opcional)</span></label>
            <textarea value={form.need} onChange={e=>setForm(f=>({...f,need:e.target.value}))} placeholder="¿Qué hay que hacer a continuación?" rows={2} style={{ ...S.inp({ borderColor:"#FF9F4A33",resize:"vertical",lineHeight:1.6 }) }} />
          </div>
          <div style={{ border:"1px dashed #2A2A2A",borderRadius:8,padding:14,textAlign:"center",marginBottom:16,color:"#444",fontSize:12,cursor:"pointer" }}>📷 Adjuntar fotos (próximamente)</div>
          <button onClick={saveLog} style={{ ...S.btn(saved?"#4AE8C8":"#E8FF4A","#0A0A0A"),width:"100%",padding:"13px",fontSize:13,letterSpacing:1,transition:"all 0.3s",borderRadius:10 }}>
            {saved?"✓ GUARDADO":"GUARDAR NOVEDAD"}
          </button>
          <p style={{ textAlign:"center",fontSize:10,color:"#444",marginTop:8 }}>Registrando como {user.name} · fecha y hora automáticas</p>
        </div>
      )}

      {/* ══ COMUNIDAD ══ */}
      {tab==="comunidad"&&(
        <div style={{ padding:"14px 20px" }}>
          <div style={{ fontSize:11,color:"#555",lineHeight:1.6,marginBottom:14 }}>Preguntas, sugerencias o problemas. El equipo responde.</div>
          <div style={{ background:"#141414",border:"1px solid #222",borderRadius:12,padding:14,marginBottom:18 }}>
            <div style={{ fontSize:10,color:"#555",letterSpacing:2,marginBottom:10 }}>NUEVA PUBLICACIÓN</div>
            <div style={{ display:"flex",gap:6,marginBottom:10,flexWrap:"wrap" }}>
              {Object.entries(TYPE_META).map(([k,m])=>(
                <button key={k} onClick={()=>setNewPost(f=>({...f,type:k}))} style={{ ...S.btn(newPost.type===k?m.color:"#1A1A1A",newPost.type===k?"#0A0A0A":"#555"),border:"none",borderRadius:20,padding:"4px 12px",fontSize:10,fontWeight:700 }}>
                  {m.icon} {m.label}
                </button>
              ))}
            </div>
            <input value={newPost.title} onChange={e=>setNewPost(f=>({...f,title:e.target.value}))} placeholder="Título..." style={{ ...S.inp(),marginBottom:8 }} />
            <textarea value={newPost.body} onChange={e=>setNewPost(f=>({...f,body:e.target.value}))} placeholder="Descripción..." rows={3} style={{ ...S.inp({resize:"none",lineHeight:1.5}) }} />
            <button onClick={savePost} style={{ ...S.btn("#E8FF4A","#0A0A0A"),width:"100%",padding:"10px",fontSize:12,letterSpacing:1,marginTop:10,borderRadius:8 }}>PUBLICAR</button>
          </div>
          {posts.map(post=>(
            <div key={post.id} style={S.card()}>
              <div style={{ display:"flex",gap:8,marginBottom:8 }}>
                <Avatar i={post.avatar} color={ROLE_META[post.role]?.color||"#888"} />
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex",justifyContent:"space-between" }}>
                    <span style={{ fontSize:12,fontWeight:600,color:"#C8C5BC" }}>{post.author}</span>
                    <span style={{ fontSize:10,color:"#444" }}>{fmtDate(post.date)}</span>
                  </div>
                  <span style={{ fontSize:9,color:ROLE_META[post.role]?.color||"#888" }}>{ROLE_META[post.role]?.label}</span>
                </div>
              </div>
              <div style={{ ...S.pill(TYPE_META[post.type].color),marginBottom:8 }}>{TYPE_META[post.type].icon} {TYPE_META[post.type].label}</div>
              <div style={{ fontSize:13,fontWeight:600,color:"#F0EDE4",marginBottom:5 }}>{post.title}</div>
              <div style={{ fontSize:12,color:"#888",lineHeight:1.6,marginBottom:10 }}>{post.body}</div>
              {post.replies.map(r=>(
                <div key={r.id} style={{ background:r.role==="soporte"?"#E8FF4A08":"#0F0F0F",border:`1px solid ${r.role==="soporte"?"#E8FF4A22":"#1E1E1E"}`,borderRadius:8,padding:"8px 12px",marginBottom:6 }}>
                  <div style={{ fontSize:11,fontWeight:600,color:r.role==="soporte"?"#E8FF4A":"#888",marginBottom:3 }}>{r.role==="soporte"?"⚡ Soporte Bitácora":r.author}</div>
                  <div style={{ fontSize:12,color:"#C8C5BC",lineHeight:1.5 }}>{r.body}</div>
                </div>
              ))}
              <div style={{ display:"flex",gap:6,marginTop:8 }}>
                <input value={replies[post.id]||""} onChange={e=>setReplies(r=>({...r,[post.id]:e.target.value}))} placeholder="Responder..." style={{ ...S.inp({flex:1,fontSize:12,padding:"7px 10px"}) }} onKeyDown={e=>e.key==="Enter"&&sendReply(post.id)} />
                <button onClick={()=>sendReply(post.id)} style={{ ...S.btn("#E8FF4A","#0A0A0A"),padding:"7px 12px",fontSize:12,borderRadius:8 }}>→</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ height:40 }} />
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}*{box-sizing:border-box}::-webkit-scrollbar{width:0;height:0}input::placeholder,textarea::placeholder{color:#444}`}</style>
    </div>
  );
}
