// Medidas, gráficos, estadística y probabilidad.
function barras(datos,tope,paso){
 const p=[],Y=v=>68-v*60/tope,n=datos.length,w=96/n;
 for(let v=0;v<=tope;v+=paso)p.push(["l",20,Y(v),116,Y(v),"g"],["t",10,Y(v),String(v)]);
 datos.forEach(([t,v],i)=>{const x=20+w*i+w*.2;p.push(["p",[[x,68],[x+w*.6,68],[x+w*.6,Y(v)],[x,Y(v)]],"b"],["t",x+w*.3,75,t])});
 p.push(["l",20,68,116,68]);return fig(...p);
}
const DIAS5=["L","M","X","J","V"],NOMBRE={L:"lunes",M:"martes",X:"miércoles",J:"jueves",V:"viernes"};

const UNA={quintales:"quintal"};
function medidas(g,L){
 const n=g.de(2,60),una=u=>UNA[u]||(u.length>3?u.replace(/s$/,""):u),pide=u=>(/as$/.test(u)&&u!=="días"?"¿Cuántas ":"¿Cuántos ")+u;
 const cambio=(de,a,k)=>pr(`${pide(a)} son ${n} ${de}?`,n*k,`1 ${una(de)} = ${k} ${k===1?una(a):a}. Multiplica por ${k}.`),alreves=(de,a,k)=>pr(`${pide(a)} son ${n*k} ${de}?`,n,`${k} ${de} = 1 ${una(a)}. Divide entre ${k}.`);
 if(L===0)return g.uno([
  ()=>cambio(...g.uno([["m²","dm²",100],["dm²","cm²",100],["m²","cm²",10000],["cm²","mm²",100],["m³","dm³",1000],["dm³","cm³",1000],["hectáreas","m²",10000],["m³","litros",1000],["dm³","litros",1]])),
  ()=>alreves(...g.uno([["dm²","m²",100],["cm²","dm²",100],["cm³","dm³",1000],["cm³","litros",1000],["litros","m³",1000],["m²","hectáreas",10000]])),
  ()=>{const [v,c]=g.uno([["vaso",4],["taza",5],["botella",2]]);return pr(`${v==="vaso"?"Un vaso":"Una "+v} llena 1/${c} de litro. ¿Cuántos litros llenan ${c*n} ${v==="vaso"?"vasos":v+"s"}?`,n,`${c} hacen 1 litro. ${c*n} ÷ ${c}.`)}])();
 if(L===1)return g.uno([
  ()=>cambio(...g.uno([["kg","g",1000],["toneladas","kg",1000],["litros","mL",1000],["quintales","arrobas",4],["arrobas","libras",25],["quintales","libras",100],["horas","minutos",60],["minutos","segundos",60],["semanas","días",7]])),
  ()=>alreves(...g.uno([["g","kg",1000],["kg","toneladas",1000],["mL","litros",1000],["arrobas","quintales",4],["libras","arrobas",25],["libras","quintales",100],["minutos","horas",60],["segundos","minutos",60]])),
  ()=>{const k=g.de(2,9),b=g.de(3,15);return pr(`${k} kg de papa cuestan ${k*b} Bs. ¿Cuántos gramos compras con ${b} Bs?`,1000,`Un kilo cuesta ${k*b} ÷ ${k} = ${b} Bs, y 1 kg = 1000 g.`)},
  ()=>{const h=g.de(1,5),m=g.de(1,59);return pr(`¿Cuántos minutos son ${h} h y ${m} min?`,h*60+m,`${h} × 60 + ${m}.`)}])();
 const v=g.de(6,18)*5,t=g.de(2,8);
 if(L===2)return g.uno([
  ()=>pr(`Un bus va a ${v} km/h. ¿Cuántos km recorre en ${t} horas?`,v*t,`Distancia = velocidad × tiempo: ${v} × ${t}.`,SINGAPUR),
  ()=>pr(`Un camión recorre ${v*t} km en ${t} horas. ¿Cuál es su velocidad media en km/h?`,v,`Velocidad = distancia ÷ tiempo: ${v*t} ÷ ${t}.`,SINGAPUR),
  ()=>pr(`¿Cuántas horas tardas en recorrer ${v*t} km a ${v} km/h?`,t,`Tiempo = distancia ÷ velocidad: ${v*t} ÷ ${v}.`,SINGAPUR),
  ()=>{const k=g.de(1,20);return pr(`¿Cuántos km/h son ${5*k} m/s?`,18*k,"Multiplica por 3,6: una hora tiene 3600 segundos y 1 km tiene 1000 metros.",SINGAPUR)},
  ()=>{const l=g.de(2,15),m=g.de(3,20);return pr(`Un grifo llena ${l*m} litros en ${m} minutos. ¿Cuántos litros llena por minuto?`,l,`${l*m} ÷ ${m}.`,SINGAPUR)}])();
 const e=g.uno([1000,2000,5000,10000,50000,100000]),c=g.de(2,30),mil=e.toLocaleString("en").replace(/,/g," ");
 return g.uno([
  ()=>pr(`En un mapa a escala 1 : ${mil}, dos lugares están a ${c} cm. ¿Cuántos metros hay de verdad?`,c*e/100,`1 cm del mapa son ${e/100} m. Multiplica por ${c}.`,SINGAPUR),
  ()=>pr(`Un camino mide ${c*e/100} m. ¿Cuántos cm mide en un mapa a escala 1 : ${mil}?`,c,`1 cm del mapa son ${e/100} m. Divide.`,SINGAPUR),
  ()=>{const a=g.de(40,60),b=g.de(61,90),h=g.de(2,6);return pr(`Dos buses salen del mismo lugar en sentidos opuestos, a ${a} y ${b} km/h. ¿A cuántos km están después de ${h} horas?`,(a+b)*h,`Cada hora se alejan ${a} + ${b} = ${a+b} km.`,SINGAPUR)}])();
}

function datos(g,L){
 const lista=l=>l.join(", ");
 if(L===0||L===1&&g.de(1,3)===1){
  const paso=g.uno([1,2,5]),d=DIAS5.map(k=>[k,paso*g.de(1,6)]),f={fig:barras(d,6*paso,2*paso)},[k,v]=g.uno(d),tot=d.reduce((s,q)=>s+q[1],0),max=Math.max(...d.map(q=>q[1])),min=Math.min(...d.map(q=>q[1]));
  const dib=g.de(2,9),cada=g.uno([2,5,10,20]);
  return g.uno([
   ()=>pr(`Libros prestados por día (X es miércoles). ¿Cuántos se prestaron el ${NOMBRE[k]}?`,v,"Sigue la punta de la barra hasta los números de la izquierda.",f),
   ()=>pr("Libros prestados por día (X es miércoles). ¿Cuántos se prestaron en toda la semana?",tot,`Suma las cinco barras: ${d.map(q=>q[1]).join(" + ")}.`,f),
   ()=>pr("Libros prestados por día (X es miércoles). ¿Cuántos más hubo en el mejor día que en el peor?",max-min,`Resta la barra más baja de la más alta: ${max} − ${min}.`,f),
   ()=>pr(`En un pictograma, cada ★ vale ${cada} niños. ¿Cuántos niños son ${"★".repeat(dib)}?`,dib*cada,`Cuenta las estrellas y multiplica por ${cada}: ${dib} × ${cada}.`),
   ()=>pr(`En un pictograma, cada ★ vale ${cada} niños. ¿Cuántas ★ dibujas para ${dib*cada} niños?`,dib,`Divide: ${dib*cada} ÷ ${cada}.`)])();
 }
 const media=(k,mas)=>{const m=g.de(5,20),l=[];let s=0;for(let i=1;i<k;i++){const v=m+g.signo(4);l.push(v);s+=v}const u=m*k-s;if(u<1||u>40)return media(k,mas);l.push(u);const o=mezclar(g,l);return pr(`¿Cuál es el promedio de ${lista(o)}?`,m,`Suma todo y divide entre ${k}: ${m*k} ÷ ${k}.`,mas)};
 if(L===1)return g.uno([
  ()=>{const c=g.de(3,7),k=g.de(2,5),l=Array(k).fill(c);while(l.length<10){const v=g.de(1,9);if(v!==c)l.push(v)}return pr(`Notas: ${lista(mezclar(g,l))}. ¿Cuál es la frecuencia de la nota ${c}?`,k,"La frecuencia es cuántas veces se repite.")},
  ()=>{const a=g.de(1,3)*10,l=[],k=g.de(2,5);for(let i=0;i<k;i++)l.push(a+g.de(0,9));while(l.length<9){const v=g.de(10,49);if(v<a||v>a+9)l.push(v)}return pr(`Edades: ${lista(mezclar(g,l))}. ¿Cuántas van en el grupo de ${a} a ${a+9}?`,k,"Cuenta las que caen dentro del grupo; los dos extremos valen.")},
  ()=>{const p=g.uno([[2,50],[4,25],[5,20],[10,10]]),t=g.de(2,20)*20;return pr(`En un gráfico circular, el fútbol ocupa ${g.uno([`1/${p[0]}`,`el ${p[1]} %`])} del círculo. Se preguntó a ${t} niños. ¿Cuántos eligieron fútbol?`,t/p[0],`El ${p[1]} % es 1/${p[0]}: ${t} ÷ ${p[0]}.`)},
  ()=>{const a=g.de(1,5),h=[0,1,2,3,4,5].slice(0,g.de(3,6)).map(()=>g.de(0,9)).sort();return pr(`Diagrama de tallo y hojas: ${a} | ${h.join(" ")}. ¿Cuál es el dato mayor?`,a*10+Math.max(...h),`El tallo ${a} son las decenas y cada hoja, las unidades.`)},
  ()=>media(4,SINGAPUR)])();
 if(L===2)return g.uno([
  ()=>media(5,SINGAPUR),()=>media(6,SINGAPUR),
  ()=>{const k=g.uno([5,7]),l=[];while(l.length<k){const v=g.de(2,30);if(!l.includes(v))l.push(v)}const o=[...l].sort((x,y)=>x-y);return pr(`¿Cuál es la mediana de ${lista(l)}?`,o[(k-1)/2],`Ordena: ${lista(o)}. La mediana está justo en el medio.`,SINGAPUR)},
  ()=>{const k=g.uno([4,6]),l=[];while(l.length<k){const v=g.de(2,30);if(!l.includes(v))l.push(v)}const o=[...l].sort((x,y)=>x-y),a=o[k/2-1],b=o[k/2];return pr(`¿Cuál es la mediana de ${lista(l)}?`,F(a+b,2),`Ordena: ${lista(o)}. Hay dos en el medio: (${a} + ${b}) ÷ 2.`,{pais:"Singapur",dec:true})},
  ()=>{const c=g.de(2,20),l=[c,c,c];while(l.length<7){const v=g.de(1,20);if(l.filter(q=>q===v).length<(v===c?0:2))l.push(v)}return pr(`¿Cuál es la moda de ${lista(mezclar(g,l))}?`,c,"La moda es el dato que más se repite.",SINGAPUR)}])();
 const r=g.de(2,8),z=g.de(2,8),v=g.de(1,6);
 return g.uno([
  ()=>pr(`Una bolsa tiene ${r} bolitas rojas y ${z} azules. ¿Qué probabilidad hay de sacar una roja? Escribe una fracción.`,F(r,r+z),`Casos buenos entre casos en total: ${r}/${r+z}.`,SINGAPUR),
  ()=>pr(`Una bolsa tiene ${r} bolitas rojas, ${z} azules y ${v} verdes. ¿Qué probabilidad hay de que NO salga verde?`,F(r+z,r+z+v),`No verdes: ${r} + ${z} = ${r+z}, de ${r+z+v} en total.`,SINGAPUR),
  ()=>{const [t,k]=g.uno([["un número par",3],["un número mayor que 4",2],["un 6",1],["un número primo",3],["un número menor que 6",5],["un múltiplo de 3",2]]);return pr(`Lanzas un dado de 6 caras. ¿Qué probabilidad hay de sacar ${t}?`,F(k,6),`Son ${k} de las 6 caras.`,SINGAPUR)},
  ()=>{const [a,b,c]=[g.de(1,6),g.de(1,6),g.de(1,6)],x=g.de(3,7);return pr(`Notas: ${a} alumnos sacaron ${x}, ${b} sacaron ${x+1} y ${c} sacaron ${x+2}. ¿Cuál es el promedio? Si no es exacto, escribe una fracción.`,F(a*x+b*(x+1)+c*(x+2),a+b+c),`Multiplica cada nota por sus alumnos y suma: ${a*x+b*(x+1)+c*(x+2)}. Divide entre ${a+b+c}.`,SINGAPUR)},
  ()=>media(6,SINGAPUR)])();
}

Object.assign(TEMAS,{
 medidas:["Medidas, velocidad y escalas",medidas,TODOS,"Medidas y datos"],
 datos:["Gráficos, estadística y probabilidad",datos,TODOS,"Medidas y datos"]});
