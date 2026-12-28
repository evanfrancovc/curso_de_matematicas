// Examen con certificado. Las preguntas y la nota vienen del servidor: aquí solo se muestran.
const app=document.getElementById("app");
function el(tag,props,...kids){const n=Object.assign(document.createElement(tag),props||{});n.append(...kids);return n}
const btn=(textContent,onclick,className)=>el("button",{type:"button",textContent,onclick,className:className||""});
const p=(textContent,className)=>el("p",{textContent,className:className||""});
const volver=()=>el("p",{},el("a",{href:"./",textContent:"← Curso de Matemáticas"}));
const pintar=(...kids)=>{app.replaceChildren(volver(),el("h1",{textContent:"🎓 Examen de Matemáticas"}),...kids);window.scrollTo(0,0)};
let sb=null,usuario=null,reloj=0;
try{sb=window.supabase.createClient("https://oizeqtqtycwjdfsuqzom.supabase.co","sb_publishable_xFpOggjuQgqyo9Zgh63Nnw_ZYV11I-s")}catch(e){}

// Llama al servidor. Devuelve los datos o lanza un mensaje para mostrar.
async function servidor(body){
 const {data,error}=await sb.functions.invoke("examen",{body});
 if(!error)return data;
 let mensaje="No se pudo conectar. Revisa el internet e inténtalo otra vez.";
 try{mensaje=(await error.context.json()).error||mensaje}catch(e){}
 throw new Error(mensaje);
}
function certificado(c){
 return el("div",{className:"card ok"},el("p",{className:"preg",textContent:"🏅 Certificado"}),p(c.titulo),p(`${c.apodo||"Nombre pendiente: lo escribe tu papá o tu mamá en la página principal"} · ${c.nota} de ${c.total} · ${new Date(c.emitido).toLocaleDateString("es")}`),p("Código: "+c.codigo));
}
async function inicio(){
 clearInterval(reloj);
 pintar(p("Cargando…","tip"));
 try{
  const s=sb&&(await sb.auth.getSession()).data.session;
  if(!s)return pintar(p("Para rendir el examen, primero entra con tu cuenta."),el("p",{},el("a",{href:"/",textContent:"Ir a la página principal"})));
  usuario=s.user.id;
  const [c,certs]=await Promise.all([
   sb.from("cuentas").select("rol,nivel,es_admin").eq("id",usuario).maybeSingle(),
   sb.from("certificados").select("codigo,titulo,apodo,nota,total,emitido,alumno_id").order("emitido",{ascending:false})]);
  if(c.error||certs.error)throw new Error("No se pudo cargar. Revisa el internet e inténtalo otra vez.");
  const cuenta=c.data||{},lista=certs.data||[];
  if(cuenta.rol==="padre"||cuenta.es_admin)return pintar(
   p("Revisa un examen de ejemplo antes de que tus hijos lo rindan. No se guarda nada."),
   btn("👀 Ver un examen de ejemplo",muestra),
   el("h2",{textContent:"Certificados de tus hijos"}),...(lista.length?lista.map(certificado):[p("Todavía no hay certificados.","tip")]));
  if(cuenta.rol!=="alumno"||cuenta.nivel!=="6p")return pintar(p("Por ahora el examen es para cuentas de alumno de 6.º de primaria."));
  const mios=lista.filter(x=>x.alumno_id===usuario);
  pintar(
   el("div",{className:"card"},p("20 preguntas · 30 minutos · apruebas con 14."),p("Puedes usar papel y lápiz. No uses calculadora ni ayuda."),p("El tiempo corre desde que empiezas. Puedes hacer hasta 5 intentos en 24 horas.")),
   btn("▶️ Empezar o continuar el examen",empezar),
   ...(mios.length?[el("h2",{textContent:"Mis certificados"}),...mios.map(certificado)]:[]));
 }catch(e){pintar(p(e.message),btn("Reintentar",inicio))}
}
async function muestra(){
 pintar(p("Preparando…","tip"));
 try{
  const d=await servidor({accion:"muestra"});
  pintar(p(d.titulo),el("ol",{},...d.preguntas.map(q=>el("li",{textContent:`${q.t}  →  ${q.respuesta}`}))),btn("Otro ejemplo",muestra),btn("Volver",inicio,"sec"));
 }catch(e){pintar(p(e.message),btn("Volver",inicio,"sec"))}
}
async function empezar(){
 pintar(p("Preparando tu examen…","tip"));
 let d;
 try{d=await servidor({accion:"empezar"})}catch(e){return pintar(p(e.message),btn("Volver",inicio,"sec"))}
 // Las respuestas escritas se guardan en este dispositivo por si se recarga la página.
 const clave="mate:examen:"+usuario+":"+d.intento;
 let dadas=[];try{dadas=JSON.parse(localStorage.getItem(clave))||[]}catch(e){}
 const fin=Date.now()+d.segundos*1000,tiempo=p("","reloj"),aviso=p("","tip");aviso.setAttribute("role","status");
 let enviando=false,seguro=false;
 const cajas=d.preguntas.map((t,i)=>{
  const inp=el("input",{type:"text",autocomplete:"off",maxLength:40,value:dadas[i]||"",placeholder:"Tu respuesta"});
  inp.setAttribute("aria-label",`Respuesta ${i+1}`);
  inp.oninput=()=>{dadas[i]=inp.value;seguro=false;aviso.textContent="";try{localStorage.setItem(clave,JSON.stringify(dadas))}catch(e){}};
  return inp;
 });
 const enviar=async porTiempo=>{
  if(enviando)return;
  const vacias=cajas.filter(c=>!c.value.trim()).length;
  if(!porTiempo&&vacias&&!seguro){seguro=true;aviso.textContent=`Te faltan ${vacias} respuestas. Toca "Entregar" otra vez si quieres entregar así.`;return}
  enviando=true;entregar.disabled=true;aviso.textContent="Corrigiendo…";
  try{
   const r=await servidor({accion:"entregar",intento:d.intento,respuestas:d.preguntas.map((_,i)=>cajas[i].value)});
   clearInterval(reloj);try{localStorage.removeItem(clave)}catch(e){}
   resultado(r,d.minimo);
  }catch(e){enviando=false;entregar.disabled=false;aviso.textContent=e.message+" Tus respuestas siguen aquí."}
 };
 const entregar=btn("✅ Entregar",()=>enviar(false));
 pintar(tiempo,p("Puedes escribir −5, 3/4 o 0,75. No uses separador de miles.","tip"),
  ...d.preguntas.map((t,i)=>el("div",{className:"card"},p(`${i+1}) ${t}`),cajas[i])),aviso,entregar);
 const marcar=()=>{
  const s=Math.max(0,Math.round((fin-Date.now())/1000));
  tiempo.textContent=`⏱️ ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
  if(!s){clearInterval(reloj);enviar(true)}
 };
 reloj=setInterval(marcar,1000);marcar();
}
function resultado(r,minimo){
 pintar(
  el("div",{className:"card "+(r.aprobado?"ok":"bad")},el("p",{className:"preg",textContent:`${r.nota} / ${r.total}`}),p(r.aprobado?"¡Aprobaste! 🎉":`Para aprobar necesitas ${minimo}. Repasa y vuelve a intentar.`)),
  ...(r.aprobado?[p("Código de tu certificado: "+r.codigo)]:[]),
  ...(r.fallos.length?[el("h2",{textContent:"Para repasar"}),...r.fallos.map(f=>p(`${f.t} → ${f.respuesta}`))]:[]),
  btn("Terminar",inicio));
}
inicio();
