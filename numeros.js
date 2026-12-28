// Temas nuevos de números. Cada ejercicio puede llevar además:
// op (opciones para tocar; entonces "a" es un texto), fig (dibujo), pais (si el tema no es del plan de Bolivia)
// y frase (la pregunta ya está completa y no necesita "=").
const pr=(t,a,exp,mas)=>Object.assign(ex(t,a,exp),{frase:true},mas);
function mezclar(g,l){const r=[...l];for(let i=r.length-1;i>0;i--){const j=g.de(0,i);[r[i],r[j]]=[r[j],r[i]]}return r}
// Pregunta con opciones: la correcta y hasta tres distintas de ella.
const elegir=(g,t,ok,malas,exp,mas)=>pr(t,ok,exp,Object.assign({op:mezclar(g,[ok,...[...new Set(malas)].filter(x=>x!==ok).slice(0,3)])},mas));
const sup=n=>String(n).replace(/[-0-9]/g,c=>c==="-"?"⁻":"⁰¹²³⁴⁵⁶⁷⁸⁹"[c]);
const coma=(n,k)=>mostrar(F(n,10**k),true);
const SINGAPUR={pais:"Singapur"};

// Factores primos de n, como lista de [primo, exponente].
function factores(n){const l=[];for(let p=2;n>1;p++){let k=0;while(n%p===0){n/=p;k++}if(k)l.push([p,k])}return l}
const enPrimos=n=>factores(n).map(([p,k])=>p+(k>1?sup(k):"")).join(" × ");
const esPrimo=n=>n>1&&factores(n).length===1&&factores(n)[0][1]===1;
const mcm=(a,b)=>a*b/mcd(a,b);

function convertir(g,L){
 if(L===0)return g.uno([
  ()=>{const d=g.de(2,9),n=g.de(1,d-1),k=g.de(2,9);return pr(`¿Qué número falta? ${n}/${d} = ?/${d*k}`,n*k,`${d} × ${k} = ${d*k}. Multiplica también el numerador: ${n} × ${k}.`)},
  ()=>{const d=g.de(2,9),n=g.de(1,d-1),e=g.de(1,9);return pr(`¿Qué número falta? ${e} ${n}/${d} = ?/${d}`,e*d+n,`Multiplica el entero por el denominador y suma el numerador: ${e} × ${d} + ${n}.`)},
  ()=>{const d=g.de(3,9),a=g.de(1,d-1);let b=g.de(1,d-1);if(a===b)b=a%(d-1)+1;const x=`${a}/${d}`,y=`${b}/${d}`;return elegir(g,`¿Cuál es mayor: ${x} o ${y}?`,a>b?x:y,[a>b?y:x],"Con el mismo denominador, es mayor la que tiene el numerador mayor.")},
  ()=>{const n=g.de(1,9),d=g.uno([2,3,4,5,6]),k=d+g.de(1,4),x=`${n}/${d}`,y=`${n}/${k}`;return elegir(g,`¿Cuál es mayor: ${x} o ${y}?`,x,[y],"Con el mismo numerador, es mayor la que tiene el denominador menor: los pedazos son más grandes.")}])();
 if(L===1){
  const a=-g.de(1,20),b=g.signo(20),c=g.de(2,15),d=g.de(2,15);
  return g.uno([
   ()=>pr(`Valor absoluto: |${sg(a)}| = ?`,Math.abs(a),"El valor absoluto es la distancia hasta el cero: nunca es negativo."),
   ()=>pr(`¿Cuánto es |${sg(a)}| + |${sg(b)}|?`,Math.abs(a)+Math.abs(b),"Primero saca cada valor absoluto y después suma."),
   ()=>pr(`¿Cuál es el opuesto de ${sg(b)}?`,-b,"El opuesto está a la misma distancia del cero, pero del otro lado."),
   ()=>{const m=b===a?1:b;return elegir(g,`¿Cuál es mayor: ${sg(a)} o ${sg(m)}?`,sg(Math.max(a,m)),[sg(Math.min(a,m))],"En la recta numérica, es mayor el que está más a la derecha.")},
   ()=>pr(`De noche hacía −${c} °C y al mediodía ${d} °C. ¿Cuántos grados subió?`,c+d,`Resta las temperaturas: ${d} − (−${c}) = ${d} + ${c}.`)])();
 }
 if(L===2)return g.uno([
  ()=>{const n=g.de(1,8);return pr(`Escribe como fracción: 0,${String(n).repeat(3)}…`,F(n,9),`Una cifra se repite: ponla sobre 9 y simplifica. ${n}/9.`)},
  ()=>{let n=g.de(10,98);if(n%11===0)n++;return pr(`Escribe como fracción: 0,${String(n).repeat(2)}…`,F(n,99),`Dos cifras se repiten: ponlas sobre 99 y simplifica. ${n}/99.`)},
  ()=>{const b=g.de(3,9),d=g.de(3,9),a=g.de(1,b-1);let c=g.de(1,d-1);if(a*d===b*c)return pr(`¿Qué número falta? ${a}/${b} = ?/${b*4}`,a*4,"Multiplica el numerador y el denominador por el mismo número.");
   const x=`${a}/${b}`,y=`${c}/${d}`,m=a*d>b*c;return elegir(g,`¿Cuál es mayor: ${x} o ${y}?`,m?x:y,[m?y:x],`Multiplica en cruz: ${a} × ${d} = ${a*d} y ${c} × ${b} = ${c*b}.`)},
  ()=>{const b=g.de(3,9),a=g.de(1,b-1),d=b+g.de(1,3),x=`−${a}/${b}`,y=`−${a}/${d}`;return elegir(g,`¿Cuál es mayor: ${x} o ${y}?`,y,[x],"Entre dos negativos, es mayor el que está más cerca del cero.")}])();
 return g.uno([
  ()=>{const n=g.de(2,60),r=Math.floor(Math.sqrt(n)),ex2=r*r===n;return elegir(g,`¿√${n} es racional o irracional?`,ex2?"Racional":"Irracional",[ex2?"Irracional":"Racional"],ex2?`${r} × ${r} = ${n}: la raíz es exacta.`:`Está entre ${r} y ${r+1} y sus decimales no terminan ni se repiten.`)},
  ()=>{const r=g.de(2,12),n=r*r+g.de(1,2*r);return pr(`¿Cuál es el mayor número entero menor que √${n}?`,r,`${r}² = ${r*r} y ${r+1}² = ${(r+1)**2}. La raíz de ${n} está en medio.`)},
  ()=>{const k=g.de(3,12),n=k*k+g.uno([-1,1])*g.de(1,k),x=`√${n}`,m=n>k*k;return elegir(g,`¿Cuál es mayor: ${x} o ${k}?`,m?x:String(k),[m?String(k):x],`Compara los cuadrados: ${n} y ${k}² = ${k*k}.`)},
  ()=>{const d=g.de(1,19),n=g.de(1,3),r=sum(F(d,10),F(n,4));return pr(`¿Cuánto es ${coma(d,1)} + ${n}/4?`,r,`Pasa la fracción a decimal: ${n}/4 = ${coma(n*25,2)}.`,{dec:true})},
  ()=>{const [n,c]=g.uno([["π","Irracional"],["√2","Irracional"],["0,25","Racional"],["−3","Racional"],["0,333…","Racional"],["2/7","Racional"],["√3 + 1","Irracional"],["2π","Irracional"]]);
   return elegir(g,`¿${n} es racional o irracional?`,c,[c==="Racional"?"Irracional":"Racional"],"Es racional si se puede escribir como una fracción de enteros.")}])();
}

function divisores(g,L){
 const texto=l=>l.slice(0,-1).join(", ")+" o "+l[l.length-1];
 const primo=max=>{const p=[],c=[];while(p.length<1){const n=g.de(5,max);if(esPrimo(n))p.push(n)}while(c.length<3){const n=g.de(9,max);if(!esPrimo(n)&&n%2&&!c.includes(n))c.push(n)}
  const o=mezclar(g,[...p,...c]);return pr(`¿Cuál es un número primo: ${texto(o)}?`,String(p[0]),`Un primo solo se divide entre 1 y él mismo. ${c.map(n=>`${n} = ${enPrimos(n)}`).join("; ")}.`,{op:o.map(String)})};
 const descomponer=max=>{let n;do n=g.de(12,max);while(factores(n).length<2||factores(n)[factores(n).length-1][0]>11);
  const f=factores(n),malas=[];for(const d of [n+f[0][0],n*2,n/f[0][0],n*3,n-1,n+1])if(d>3&&Number.isInteger(d)&&d!==n)malas.push(enPrimos(d));
  return elegir(g,`Descompón ${n} en factores primos.`,enPrimos(n),malas,"Divide entre 2, 3, 5, 7… hasta llegar a 1. Comprueba multiplicando.")};
 const par2=(m,k)=>{const d=g.de(2,k);let a=g.de(1,m),b=g.de(1,m);if(a===b)b++;return[a*d,b*d]};
 const minimo=(a,b)=>pr(`Mínimo común múltiplo de ${a} y ${b}.`,mcm(a,b),`${a} = ${enPrimos(a)} y ${b} = ${enPrimos(b)}. Toma todos los factores con el exponente mayor.`);
 const maximo=(a,b)=>pr(`Máximo común divisor de ${a} y ${b}.`,mcd(a,b),`${a} = ${enPrimos(a)} y ${b} = ${enPrimos(b)}. Toma solo los factores que se repiten, con el exponente menor.`);
 if(L===0)return g.uno([
  ()=>minimo(...par2(6,4)),()=>maximo(...par2(8,6)),()=>primo(50),()=>descomponer(60),
  ()=>{const n=g.de(6,40);let k=0;for(let i=1;i<=n;i++)if(n%i===0)k++;return pr(`¿Cuántos divisores tiene ${n}? Cuenta también el 1 y el ${n}.`,k,"Búscalos de dos en dos: los que multiplicados dan el número.")},
  ()=>{const d=g.uno([3,9]),ok=d*g.de(12,60),m=[];while(m.length<3){const n=g.de(40,500);if(n%d&&!m.includes(n))m.push(n)}const o=mezclar(g,[ok,...m]);
   return pr(`¿Cuál se divide exacto entre ${d}: ${texto(o)}?`,String(ok),`Suma las cifras: si la suma se divide entre ${d}, el número también.`,{op:o.map(String)})}])();
 const buses=()=>{const[a,b]=par2(6,5);return pr(`Un bus sale cada ${a} minutos y otro cada ${b}. Acaban de salir juntos. ¿En cuántos minutos vuelven a salir juntos?`,mcm(a,b),`Es el mínimo común múltiplo de ${a} y ${b}.`)};
 const bolsas=()=>{const[a,b]=par2(7,9);return pr(`Hay ${a} lápices y ${b} gomas. ¿Cuántas bolsas iguales puedes armar, como máximo, sin que sobre nada?`,mcd(a,b),`Es el máximo común divisor de ${a} y ${b}.`)};
 if(L===1)return g.uno([()=>minimo(...par2(9,6)),()=>maximo(...par2(10,9)),()=>primo(80),()=>descomponer(100),buses,bolsas])();
 const tres=()=>{const d=g.de(2,5);return mezclar(g,[2,3,4,5,6]).slice(0,3).map(x=>x*d)};
 return g.uno([
  ()=>{const[a,b,c]=tres();return pr(`Mínimo común múltiplo de ${a}, ${b} y ${c}.`,mcm(mcm(a,b),c),`${a} = ${enPrimos(a)}, ${b} = ${enPrimos(b)} y ${c} = ${enPrimos(c)}.`,SINGAPUR)},
  ()=>{const[a,b,c]=tres();return pr(`Máximo común divisor de ${a}, ${b} y ${c}.`,mcd(mcd(a,b),c),`${a} = ${enPrimos(a)}, ${b} = ${enPrimos(b)} y ${c} = ${enPrimos(c)}.`,SINGAPUR)},
  ()=>Object.assign(descomponer(360),SINGAPUR),()=>Object.assign(buses(),SINGAPUR),()=>Object.assign(bolsas(),SINGAPUR)])();
}

function potencias(g,L){
 const b=g.de(2,6),m=g.de(2,5),n=g.de(2,4);
 if(L===0){const c=g.de(2,20),q=g.de(2,9),k=g.de(2,6),v=g.de(2,99);return g.uno([
  ()=>ex(`${c}²`,c*c,`Es ${c} × ${c}.`),
  ()=>ex(`${q}³`,q**3,`Es ${q} × ${q} × ${q}.`),
  ()=>ex(`10${sup(k)}`,10**k,`Es un 1 seguido de ${k} ceros.`),
  ()=>ex(`100${sup(n-1)}`,100**(n-1),`Cada 100 agrega dos ceros: un 1 seguido de ${2*(n-1)} ceros.`),
  ()=>ex(`${v} × 10${sup(n)}`,v*10**n,`Es ${v} seguido de ${n} ceros.`)])()}
 const exacta=()=>{const r=g.de(2,15);return ex(`√${r*r}`,r,`Busca qué número por sí mismo da ${r*r}: ${r} × ${r}.`)};
 const cubica=neg=>{const r=g.de(2,6);return neg?ex(`∛(−${r**3})`,-r,`(−${r}) × (−${r}) × (−${r}) = −${r**3}. La raíz cúbica sí puede ser negativa.`):ex(`∛${r**3}`,r,`${r} × ${r} × ${r} = ${r**3}.`)};
 if(L===1)return g.uno([
  exacta,()=>cubica(false),
  ()=>pr(`¿Cuánto vale n? ${b}${sup(m)} × ${b}${sup(n)} = ${b}ⁿ`,m+n,"Con la misma base, al multiplicar se suman los exponentes."),
  ()=>pr(`¿Cuánto vale n? ${b}${sup(m+n)} ÷ ${b}${sup(n)} = ${b}ⁿ`,m,"Con la misma base, al dividir se restan los exponentes."),
  ()=>pr(`¿Cuánto vale n? (${b}${sup(m)})${sup(n)} = ${b}ⁿ`,m*n,"En una potencia de otra potencia se multiplican los exponentes."),
  ()=>{const q=g.de(2,99);return ex(`${q}⁰`,1,"Todo número distinto de cero elevado a 0 es 1.")},
  ()=>{const q=g.de(2,10),e=g.de(1,2);return ex(`${q}${sup(-e)}`,F(1,q**e),`El exponente negativo da la vuelta: 1/${q}${sup(e)}.`)},
  ()=>{const d=g.de(3,7),a=g.de(1,d-1);return ex(`(${a}/${d})²`,F(a*a,d*d),"Eleva el numerador y también el denominador.")},
  ()=>{const r=g.de(2,11),v=r*r+g.de(1,2*r);return pr(`√${v} está entre dos enteros seguidos. ¿Cuál es el menor?`,r,`${r}² = ${r*r} y ${r+1}² = ${(r+1)**2}.`)}])();
 if(L===2){const c=g.de(2,9);return g.uno([
  exacta,()=>cubica(true),
  ()=>{const e=g.de(2,3);return ex(`(−${c})${sup(e)}`,(-c)**e,"Exponente par: resultado positivo. Exponente impar: negativo.")},
  ()=>ex(`−${c}²`,-c*c,`Sin paréntesis, el exponente es solo del ${c}: −(${c} × ${c}).`),
  ()=>{const d=g.de(2,5),a=g.uno([1,d-1,d+1]);return ex(`(−${mostrar(F(a,d))})³`,F(-(a**3),d**3),"Un negativo al cubo da negativo. Eleva arriba y abajo.")},
  ()=>{const d=g.de(2,10),a=g.de(1,d-1);return ex(`√(${F(a,d).n**2}/${F(a,d).d**2})`,F(a,d),"Saca la raíz del numerador y la del denominador.")},
  ()=>{const a=g.de(11,99),k=g.de(3,8);if(a%10===0)return exacta();return pr(`¿Cuánto vale n? ${String(a*10**(k-1)).replace(/\B(?=(\d{3})+$)/g," ")} = ${coma(a,1)} × 10ⁿ`,k,"Cuenta cuántos lugares se movió la coma.")},
  ()=>{const a=g.de(1,9),k=g.de(2,6);return pr(`¿Cuánto vale n? 0,${"0".repeat(k-1)}${a} = ${a} × 10ⁿ`,-k,"La coma se mueve a la derecha: el exponente es negativo.")}])();}
 const r=g.uno([2,3,5,6,7]),x=g.de(2,6),y=g.de(2,5),rz=(k,q)=>(k===1?"":k)+"√"+q;
 return g.uno([
  ()=>elegir(g,`Simplifica √${x*x*r}.`,rz(x,r),[rz(r,x),rz(x+1,r),rz(x*x,r)],`${x*x*r} = ${x*x} × ${r}, y √${x*x} = ${x}.`),
  ()=>elegir(g,`Suma: ${rz(x,r)} + ${rz(y,r)}`,rz(x+y,r),[rz(x+y,2*r),rz(x*y,r),rz(x+y+1,r)],"Son raíces semejantes: suma solo los números de afuera."),
  ()=>elegir(g,`Suma y simplifica: √${x*x*r} + √${y*y*r}`,rz(x+y,r),["√"+(x*x*r+y*y*r),rz(x*y,r),rz(x+y,2*r)],`√${x*x*r} = ${rz(x,r)} y √${y*y*r} = ${rz(y,r)}.`),
  ()=>elegir(g,`Racionaliza: ${x*r}/√${r}`,rz(x,r),[rz(x*r,r),rz(r,x),rz(x+1,r)],`Multiplica arriba y abajo por √${r}: ${x*r}√${r}/${r}.`),
  ()=>{const p=g.de(2,20),q=p*g.de(1,4)**2;return ex(`√${p} × √${q}`,Math.round(Math.sqrt(p*q)),`Junta las raíces: √${p*q}.`)},
  ()=>pr(`¿Cuánto vale n? x${sup(m+n)} · x${sup(n)} ÷ x${sup(m)} = xⁿ`,2*n,"Suma los exponentes al multiplicar y réstalos al dividir."),
  ()=>{const q=g.de(2,5),e=g.de(2,3);return ex(`${q}${sup(-e)} × ${q}${sup(e+1)}`,q,`Suma los exponentes: −${e} + ${e+1} = 1.`)},
  ()=>{const a=g.de(1,4),c=g.de(2,5),k=g.de(2,6),h=g.de(2,6);return a*c<10?pr(`¿Cuánto vale n? (${a} × 10${sup(k)}) × (${c} × 10${sup(h)}) = ${a*c} × 10ⁿ`,k+h,"Multiplica los números y suma los exponentes de 10."):pr(`¿Cuánto vale n? (x${sup(k)})${sup(h)} = xⁿ`,k*h,"Se multiplican los exponentes.")}])();
}

function razones(g,L){
 const c=g.uno([20,50,100,200,300,400,500,800,1000]),i=g.uno([2,4,5,8,10,12]),t=g.de(2,5);
 const reparto=()=>{const a=g.de(1,5);let b=g.de(1,5);if(a===b)b++;const k=g.de(3,20),n=(a+b)*k,x=g.uno([a,b]);
  return pr(`Reparten ${n} Bs entre dos hermanos en la razón ${a} : ${b}. ¿Cuántos Bs recibe el de la parte ${x}?`,x*k,`Son ${a} + ${b} = ${a+b} partes. Cada parte vale ${n} ÷ ${a+b} = ${k}.`)};
 const proporcion=max=>{const a=g.de(2,9),k=g.de(2,max);let b=g.de(2,9);if(a===b)b++;return pr(`¿Qué número falta? ${a} : ${b} = ${a*k} : ?`,b*k,`De ${a} a ${a*k} se multiplica por ${k}. Haz lo mismo con ${b}.`)};
 const simple=()=>{let a=g.de(2,9),b=g.de(2,9);if(a===b)b++;const k=g.de(2,9);return pr(`En un curso hay ${a*k} niñas y ${b*k} niños. Escribe la razón de niñas a niños como fracción simple.`,F(a,b),`${a*k}/${b*k}: divide los dos números entre ${mcd(a*k,b*k)}.`)};
 const interes=()=>pr(`Ahorras ${c} Bs al ${i} % de interés simple al año. ¿Cuántos Bs de interés ganas en ${t} años?`,F(c*i*t,100),`En un año ganas ${c} × ${i} ÷ 100 = ${coma(c*i,2)}. Multiplica por ${t}.`,{dec:true});
 if(L===0)return g.uno([()=>proporcion(9),simple])();
 if(L===1)return g.uno([()=>proporcion(12),simple,reparto,interes,
  ()=>{const s=g.uno([10,20,25,50]),b=g.de(2,30)*20,mas=g.de(0,1);return pr(`¿Cuánto es ${b} ${mas?"más":"menos"} su ${s} %?`,b*(mas?100+s:100-s)/100,`El ${s} % de ${b} es ${b*s/100}. ${mas?"Súmalo":"Réstalo"}.`)}])();
 return g.uno([reparto,()=>proporcion(20),
  ()=>{const [a,b,d]=mezclar(g,[1,2,3,4,5]).slice(0,3),k=g.de(3,15),n=(a+b+d)*k,m=Math.max(a,b,d);return pr(`Reparten ${n} Bs en la razón ${a} : ${b} : ${d}. ¿Cuántos Bs es la parte mayor?`,m*k,`Son ${a+b+d} partes de ${k} Bs. La mayor tiene ${m} partes.`)},
  ()=>pr(`Pones ${c} Bs al ${i} % de interés simple anual. ¿Cuántos Bs tienes en total después de ${t} años?`,F(c*100+c*i*t,100),`El interés es ${coma(c*i*t,2)} Bs. Súmalo a los ${c} Bs del comienzo.`,{dec:true}),
  ()=>{const a=g.de(20,90),b=g.de(5,a-1);return pr(`De ${a*5} alumnos, ${b*5} van a pie. ¿Qué fracción va a pie? Simplifica.`,F(b,a),`${b*5}/${a*5}: divide arriba y abajo entre ${mcd(a*5,b*5)}.`)}])();
}

const TODOS=[0,1,2,3];
Object.assign(TEMAS,{
 comparar:["Comparar y convertir números",convertir,TODOS,"Números"],
 divisores:["Múltiplos, divisores y primos",divisores,[0,1,2],"Números"],
 potencias:["Potencias y raíces",potencias,TODOS,"Números"],
 razones:["Razones, repartos e interés",razones,[0,1,2],"Números"]});
