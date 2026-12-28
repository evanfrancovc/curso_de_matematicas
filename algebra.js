// Expresiones algebraicas y ecuaciones, para secundaria.
// Escribe un polinomio: poli([1,-3,2]) es "x² − 3x + 2". Con letras propias: poli([2,-5],["a","b"]).
function poli(c,letras){
 let t="";
 c.forEach((v,i)=>{if(!v)return;const e=c.length-1-i,l=letras?letras[i]:e===0?"":e===1?"x":"x"+sup(e),n=Math.abs(v);t+=(t?(v<0?" − ":" + "):(v<0?"−":""))+(n===1&&l?"":n)+l});
 return t||"0";
}
const SUMA_IGUAL="Solo se juntan los términos con la misma letra y el mismo exponente.";

function algebra(g,L){
 const x=g.signo(6),a=g.de(2,9),b=g.signo(9),c=g.de(2,9),valor=(cs,v)=>cs.reduce((s,k)=>s*v+k,0);
 if(L===2)return g.uno([
  ()=>{const v=g.de(2,9);return pr(`Si x = ${v}, ¿cuánto vale ${poli([a,b])}?`,a*v+b,`${a}x significa ${a} por x: ${a} × ${v} ${b<0?"−":"+"} ${Math.abs(b)}.`,SINGAPUR)},
  ()=>{const d=g.de(1,a+c-1);return elegir(g,`Reduce: ${a}x + ${c}x − ${d===1?"":d}x`,poli([a+c-d,0]),[poli([a+c+d,0]),poli([a+c-d,0,0]),poli([a+c-d+1,0])],`Suma y resta solo los números: ${a} + ${c} − ${d}.`,SINGAPUR)},
  ()=>{const d=g.de(1,9),k=g.de(1,9);return elegir(g,`Reduce: ${a}x + ${d} + ${c}x + ${k}`,poli([a+c,d+k]),[poli([a+c+d+k,0]),poli([a+c,d+k+1]),poli([a*c,d+k])],SUMA_IGUAL,SINGAPUR)},
  ()=>elegir(g,`Quita el paréntesis: ${a}(x ${b<0?"−":"+"} ${Math.abs(b)})`,poli([a,a*b]),[poli([a,b]),poli([a,-a*b]),poli([1,a*b])],`Multiplica ${a} por cada término de adentro.`,SINGAPUR),
  ()=>{const n=g.de(2,9),[t,ok,m]=g.uno([[`El doble de un número, más ${n}`,`2x + ${n}`,[`2(x + ${n})`,`x + ${2*n}`,`x² + ${n}`]],[`El triple de la suma de un número y ${n}`,`3(x + ${n})`,[`3x + ${n}`,`x + ${3*n}`,`x³ + ${n}`]],[`La mitad de un número, menos ${n}`,`x/2 − ${n}`,[`(x − ${n})/2`,`2x − ${n}`,`${n} − x/2`]],[`El cuadrado de un número, menos ${n}`,`x² − ${n}`,[`(x − ${n})²`,`2x − ${n}`,`${n} − x²`]]]);
   return elegir(g,`${t}. ¿Cómo se escribe con x?`,ok,m,"Llama x al número y sigue la frase en orden. «La suma de» va entre paréntesis.",SINGAPUR)}])();
 const y=g.signo(5),p=g.signo(7),q=g.signo(7),d=g.signo(9);
 return g.uno([
  ()=>pr(`Si x = ${sg(x)} e y = ${sg(y)}, ¿cuánto vale ${poli([a,b],["x","y"])}?`,a*x+b*y,`${a} × ${par(x)} ${b<0?"−":"+"} ${Math.abs(b)} × ${par(y)}.`),
  ()=>pr(`Si x = ${sg(x)}, ¿cuánto vale ${poli([1,b,c])}?`,valor([1,b,c],x),`Pon x entre paréntesis: ${par(x)}² = ${x*x}.`),
  ()=>{const m=g.de(1,5),n=g.de(1,5);return pr(`¿Cuál es el grado absoluto de ${a}x${m>1?sup(m):""}y${n>1?sup(n):""}?`,m+n,"El grado absoluto de un monomio es la suma de los exponentes de sus letras.")},
  ()=>{const m=g.de(1,6),n=g.de(1,6),l=g.uno(["x","y"]);return pr(`¿Cuál es el grado de ${a}x${m>1?sup(m):""}y${n>1?sup(n):""} respecto a ${l}?`,l==="x"?m:n,`El grado relativo mira solo el exponente de ${l}.`)},
  ()=>elegir(g,`Suma: (${poli([a,b])}) + (${poli([c,d])})`,poli([a+c,b+d]),[poli([a+c,b-d]),poli([a+c+1,b+d]),poli([a+c,0,b+d])],SUMA_IGUAL),
  ()=>{const h=a===c?c+1:c;return elegir(g,`Resta: (${poli([a,b])}) − (${poli([h,d])})`,poli([a-h,b-d]),[poli([a-h,b+d]),poli([a+h,b-d]),poli([h-a,b-d])],"El signo menos cambia todos los signos del segundo paréntesis.")},
  ()=>{const m=g.de(1,4),n=g.de(1,4),z=k=>"x"+(k>1?sup(k):"");return elegir(g,`Multiplica: ${a}${z(m)} · ${c}${z(n)}`,a*c+z(m+n),[a*c+z(m*n+(m*n===m+n?1:0)),(a+c)+z(m+n),a*c+z(m+n+1)],"Multiplica los números y suma los exponentes.")},
  ()=>{const m=g.de(3,7),n=g.de(1,2),z=k=>"x"+(k>1?sup(k):"");return elegir(g,`Divide: (${a*c}${z(m)}) ÷ (${c}${z(n)})`,a+z(m-n),[a+z(m+n),(a*c-c)+z(m-n),a+z(m-n+1)],"Divide los números y resta los exponentes.")},
  ()=>elegir(g,`Multiplica: (${poli([1,p])})(${poli([1,q])})`,poli([1,p+q,p*q]),[poli([1,p-q,p*q]),poli([1,p+q,-p*q]),poli([1,0,p*q]),poli([1,p*q,p+q])],"Multiplica cada término del primero por cada término del segundo y reduce."),
  ()=>elegir(g,`Divide: (${poli([1,p+q,p*q])}) ÷ (${poli([1,p])})`,poli([1,q]),[poli([1,-q]),poli([1,p]),poli([1,q+1]),poli([1,q-1])],`Usa Ruffini con ${sg(-p)}. Comprueba multiplicando.`),
  ()=>pr(`¿Cuál es el resto de (${poli([1,b,d])}) ÷ (${poli([1,-x])})?`,valor([1,b,d],x),`Teorema del resto: cambia x por ${sg(x)}.`)])();
}

function ecuaciones(g,L){
 const x=g.de(2,15),a=g.de(2,9),b=g.de(1,20);
 if(L===2)return g.uno([
  ()=>pr(`x + ${b} = ${x+b}. ¿Cuánto vale x?`,x,`Resta ${b} en los dos lados.`,SINGAPUR),
  ()=>pr(`x − ${b} = ${sg(x-b)}. ¿Cuánto vale x?`,x,`Suma ${b} en los dos lados.`,SINGAPUR),
  ()=>pr(`${a}x = ${a*x}. ¿Cuánto vale x?`,x,`Divide los dos lados entre ${a}.`,SINGAPUR),
  ()=>pr(`x/${a} = ${x}. ¿Cuánto vale x?`,a*x,`Multiplica los dos lados por ${a}.`,SINGAPUR),
  ()=>pr(`${a}x + ${b} = ${a*x+b}. ¿Cuánto vale x?`,x,`Primero resta ${b}; después divide entre ${a}.`,SINGAPUR),
  ()=>pr(`${a}x − ${b} = ${sg(a*x-b)}. ¿Cuánto vale x?`,x,`Primero suma ${b}; después divide entre ${a}.`,SINGAPUR),
  ()=>{const k=g.uno([2,3]);return pr(`El ${k===2?"doble":"triple"} de un número, más ${b}, es ${k*x+b}. ¿Cuál es el número?`,x,`${k}x + ${b} = ${k*x+b}.`,SINGAPUR)},
  ()=>pr(`Compras ${a} jugos iguales y un pan de ${b} Bs. Pagas ${a*x+b} Bs. ¿Cuántos Bs cuesta cada jugo?`,x,`${a}x + ${b} = ${a*x+b}.`,SINGAPUR)])();
 const s=g.signo(12),c=g.signo(9);let d=g.de(2,9);if(d===a)d=a===9?8:a+1;
 return g.uno([
  ()=>pr(`${poli([a,c])} = ${poli([d,(a-d)*s+c])}. ¿Cuánto vale x?`,s,"Junta las x en un lado y los números en el otro."),
  ()=>pr(`${a}(${poli([1,c])}) = ${sg(a*(s+c))}. ¿Cuánto vale x?`,s,`Quita el paréntesis, o divide primero los dos lados entre ${a}.`),
  ()=>pr(`${poli([a,c])} = ${sg(b)}. ¿Cuánto vale x?`,F(b-c,a),`${a}x = ${sg(b-c)}. Divide entre ${a}; puede quedar una fracción.`),
  ()=>pr(`x/${a} ${c<0?"−":"+"} ${Math.abs(c)} = ${sg(s+c)}. ¿Cuánto vale x?`,a*s,`Primero deja sola la fracción; después multiplica por ${a}.`),
  ()=>{const n=g.de(3,40);return pr(`Tres números enteros seguidos suman ${3*n+3}. ¿Cuál es el menor?`,n,`x + (x + 1) + (x + 2) = ${3*n+3}, o sea 3x + 3 = ${3*n+3}.`)},
  ()=>{const k=g.de(2,9);return pr(`Un rectángulo mide ${k} cm más de largo que de ancho. Su perímetro es ${4*x+2*k} cm. ¿Cuántos cm mide el ancho?`,x,`2x + 2(x + ${k}) = ${4*x+2*k}.`)},
  ()=>{const k=g.uno([3,4]),h=k===3?g.de(11,18):g.de(7,14);return pr(`Una madre tiene ${k} veces la edad de su hija. Juntas suman ${(k+1)*h} años. ¿Cuántos años tiene la hija?`,h,`x + ${k}x = ${(k+1)*h}.`)},
  ()=>{const m=g.de(1,x-1);return pr(`x + y = ${x+m}\u2003x − y = ${x-m}. ¿Cuánto vale x?`,x,`Suma las dos ecuaciones: 2x = ${2*x}.`,SINGAPUR)}])();
}

Object.assign(TEMAS,{
 algebra:["Expresiones algebraicas",algebra,[2,3],"Álgebra"],
 ecuaciones:["Ecuaciones",ecuaciones,[2,3],"Álgebra"]});
