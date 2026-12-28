// Guarda las rondas por alumno. La sesión se abre en la página principal y aquí se reutiliza.
const Cuenta=(()=>{
 let sb=null,id="local",apodo="",aviso="",cambio=()=>{},perfil={};
 const NIVEL={"5p":0,"6p":1,"1s":2,"2s":3};
 // Tipo de cuenta y curso que puso el papá. Se recuerda para cuando no hay internet.
 async function cargarPerfil(){
  const k="mate:perfil:"+id;
  try{
   const r=await sb.from("cuentas").select("rol,nivel,es_admin").eq("id",id).maybeSingle();
   if(r.error)throw r.error;
   perfil=r.data||{};localStorage.setItem(k,JSON.stringify(perfil));
  }catch(e){try{perfil=JSON.parse(localStorage.getItem(k))||{}}catch(x){}}
 }
 try{sb=window.supabase.createClient("https://oizeqtqtycwjdfsuqzom.supabase.co","sb_publishable_xFpOggjuQgqyo9Zgh63Nnw_ZYV11I-s")}catch(e){}
 const clave=()=>"mate:datos:"+id;
 const leer=()=>{try{return JSON.parse(localStorage.getItem(clave()))||{records:{},rondas:[]}}catch(e){return{records:{},rondas:[]}}};
 const escribir=d=>{try{localStorage.setItem(clave(),JSON.stringify(d))}catch(e){}};
 // Juntar dos avances: récord más alto y todas las rondas (las 200 últimas).
 function juntar(a,b){
  const records=Object.assign({},a.records);
  for(const k in b.records||{})records[k]=Math.max(records[k]||0,b.records[k]);
  const porFecha=new Map([...(a.rondas||[]),...(b.rondas||[])].map(r=>[r.f,r]));
  return{records,rondas:[...porFecha.values()].sort((x,y)=>x.f.localeCompare(y.f)).slice(-200)};
 }
 let cola=Promise.resolve();
 const sincronizar=()=>cola=cola.then(async()=>{
  if(id==="local")return;
  try{
   const r=await sb.from("progress").select("data").eq("user_id",id).eq("course","matematicas").maybeSingle();
   if(r.error)throw r.error;
   const nube=(r.data&&r.data.data)||{},junto=juntar(nube,leer());
   escribir(junto);
   if(JSON.stringify(junto.rondas)!==JSON.stringify(nube.rondas||[])){
    const w=await sb.from("progress").upsert({user_id:id,course:"matematicas",data:junto,updated_at:new Date().toISOString()},{onConflict:"user_id,course"});
    if(w.error)throw w.error;
   }
   aviso="";
  }catch(e){aviso=" · sin conexión: se guardará después"}
  cambio();
 });
 window.addEventListener("online",sincronizar);
 return{
  // Curso fijo del alumno (0 a 3), o null si puede elegir (adultos o sin cuenta).
  nivelFijo:()=>perfil.rol==="alumno"&&perfil.nivel in NIVEL?NIVEL[perfil.nivel]:null,
  record:k=>leer().records[k],
  texto:()=>id==="local"?"Sin cuenta: los récords quedan solo en este dispositivo. Para guardar tu avance, entra en la página principal.":`👤 ${apodo}${aviso}`,
  guardar(ronda){escribir(juntar(leer(),{records:{[ronda.nivel+":"+ronda.tema]:ronda.bien},rondas:[ronda]}));sincronizar()},
  async iniciar(alCambiar){
   cambio=alCambiar;
   try{const {data}=await sb.auth.getSession();const u=data&&data.session&&data.session.user;
    if(u){id=u.id;apodo=(u.user_metadata&&u.user_metadata.nickname)||"Mi cuenta";await cargarPerfil();cambio();await sincronizar()}}catch(e){}
   cambio();
  }
 };
})();
