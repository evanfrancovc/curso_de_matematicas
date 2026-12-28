// Geometría: figuras y ejercicios.
// Una figura es {w,h,p:[...]}. Cada parte es ["l",x1,y1,x2,y2,estilo], ["p",[puntos],estilo], ["c",x,y,r,estilo],
// ["e",x,y,rx,ry,estilo], ["a",x,y,r,desde,hasta] (arco) o ["t",x,y,texto]. index.html la dibuja en SVG.
// Estilos: "" línea, "f" con relleno, "g" gris, "d" cortada, "n" punto negro.
const fig=(...p)=>({w:120,h:80,p});
const dirig=(x,y,r,gr)=>[Math.round((x+r*Math.cos(gr*Math.PI/180))*10)/10,Math.round((y-r*Math.sin(gr*Math.PI/180))*10)/10];
// Rayos que salen de un punto. angulos: tamaño de cada abertura; textos: lo que se escribe en cada una.
function abertura(angulos,textos,recta){
 const x=60,y=recta?66:42,R=recta?50:36,p=[];let gr=0;
 p.push(["l",x,y,...dirig(x,y,R,0)]);
 angulos.forEach((a,i)=>{const r=a<35?37:27;p.push(["a",x,y,a<35?20:12,gr,gr+a]);if(textos[i])p.push(["t",...dirig(x,y,r,gr+a/2),textos[i]]);gr+=a;if(gr<360)p.push(["l",x,y,...dirig(x,y,R,gr)])});
 return fig(...p);
}
// Triángulo con los ángulos de la base A (izquierda) y B (derecha), a escala. Los textos van en A, B y C.
function triangulo(A,B,ta,tb,tc){
 const a=A*Math.PI/180,b=B*Math.PI/180,alto=Math.sin(a)*Math.sin(b)/Math.sin(a+b),izq=Math.min(0,alto/Math.tan(a)),der=Math.max(1,alto/Math.tan(a)),k=Math.min(92/(der-izq),62/alto);
 const X=v=>Math.round((60+(v-(izq+der)/2)*k)*10)/10,y0=72,cx=X(alto/Math.tan(a)),cy=Math.round((y0-alto*k)*10)/10,P=[[X(0),y0],[X(1),y0],[cx,cy]],m=[(P[0][0]+P[1][0]+cx)/3,(2*y0+cy)/3];
 const hacia=(q,i)=>{const d=Math.hypot(m[0]-q[0],m[1]-q[1]),f=Math.min(.62,[20,20,17][i]/d);return[Math.round((q[0]+(m[0]-q[0])*f)*10)/10,Math.round((q[1]+(m[1]-q[1])*f)*10)/10]};
 return fig(["p",P,"f"],...[ta,tb,tc].map((t,i)=>t?["t",...hacia(P[i],i),t]:null).filter(Boolean));
}
const rectangulo=(b,h,tb,th)=>{const k=Math.min(80/b,52/h),w=b*k,a=Math.max(h*k,14),x=46-w/2,y=36-a/2;return fig(["p",[[x,y],[x+w,y],[x+w,y+a],[x,y+a]],"f"],["t",46,y+a+10,tb],["t",x+w+16,36,th])};
const paralelogramo=(tb,th,...mas)=>fig(["p",[[8,58],[78,58],[104,14],[34,14]],"f"],...(th?[["l",34,14,34,58,"d"],["t",53,36,th]]:[]),...(tb?[["t",43,69,tb]]:[]),...mas);
const triAltura=(tb,th)=>fig(["p",[[8,62],[108,62],[42,10]],"f"],["l",42,10,42,62,"d"],["t",62,46,th],["t",58,73,tb]);
const trapecio=(tB,tb,th)=>fig(["p",[[8,58],[108,58],[82,16],[34,16]],"f"],["l",34,16,34,58,"d"],["t",54,38,th],["t",58,69,tB],["t",58,8,tb]);
const rombo=(tD,td)=>fig(["p",[[6,40],[60,8],[114,40],[60,72]],"f"],["l",6,40,114,40,"d"],["l",60,8,60,72,"d"],["t",41,47,tD],["t",79,32,td]);
const circulo=(tr,diam)=>diam?fig(["c",60,40,34,"f"],["l",26,40,94,40],["t",60,31,tr]):fig(["c",60,40,34,"f"],["l",60,40,94,40],["c",60,40,1.8,"n"],["t",76,31,tr]);
const caja=(a,b,c)=>fig(["p",[[10,26],[70,26],[70,66],[10,66]],"f"],["p",[[10,26],[30,8],[90,8],[70,26]],"f"],["p",[[70,26],[90,8],[90,48],[70,66]],"f"],["t",40,75,a],["t",91,63,b],["t",106,28,c]);
const cilindro=(r,h)=>fig(["p",[[25,24],[25,68],[75,68],[75,24]],"sin"],["e",50,68,25,8,"f"],["e",50,24,25,8,"f"],["l",25,24,25,68],["l",75,24,75,68],["l",50,24,75,24],["t",62,8,r],["t",95,46,h]);
const recto=(a,b,c)=>fig(["p",[[14,64],[96,64],[14,10]],"f"],["p",[[14,64],[22,64],[22,56],[14,56]],""],["t",55,74,a],["t",35,43,b],["t",74,32,c]);
// Plano cartesiano a escala. puntos: [x,y,nombre]. n: hasta dónde llega cada eje.
function plano(puntos,n,positivo){
 const u=(positivo?64:72)/(positivo?n:2*n),x0=positivo?20:60,y0=positivo?70:40,X=v=>x0+v*u,Y=v=>y0-v*u,p=[],d=positivo?0:-n;
 for(let i=d;i<=n;i++)p.push(["l",X(i),Y(d),X(i),Y(n),"g"],["l",X(d),Y(i),X(n),Y(i),"g"]);
 p.push(["l",X(d),Y(0),X(n),Y(0)],["l",X(0),Y(d),X(0),Y(n)]);
 for(const [a,b,t] of puntos)p.push(["c",X(a),Y(b),2.2,"n"],["t",X(a)+(a<0?-7:7),Y(b)+(Y(b)<12?6:-5),t]);
 return fig(...p);
}
const gr=n=>n+"°",cm=n=>n+" cm";
const PI=314; // π ≈ 3,14, en centésimos

const CUADRILATEROS=[
 ["Tiene 4 ángulos rectos y sus 4 lados iguales","Cuadrado"],["Tiene 4 ángulos rectos, pero sus lados no son todos iguales","Rectángulo"],
 ["Tiene 4 lados iguales, pero sin ángulos rectos","Rombo"],["Es un paralelogramo sin ángulos rectos y con lados vecinos distintos","Romboide"],
 ["Tiene solo un par de lados paralelos","Trapecio"],["No tiene ningún par de lados paralelos","Trapezoide"]];
const POLIGONOS={3:"Triángulo",4:"Cuadrilátero",5:"Pentágono",6:"Hexágono",7:"Heptágono",8:"Octágono",9:"Eneágono",10:"Decágono",12:"Dodecágono"};
const NOTABLES=[["las tres medianas","Baricentro"],["las tres bisectrices","Incentro"],["las tres alturas","Ortocentro"],["las tres mediatrices","Circuncentro"]];
const CRITERIOS=[["los tres lados","LLL"],["dos lados y el ángulo que forman","LAL"],["un lado y los dos ángulos de sus extremos","ALA"]];

function angulos(g,L){
 const tercero=mas=>{const a=g.de(25,100),b=g.de(25,138-a);return pr("¿Cuántos grados mide el ángulo que falta en el triángulo?",180-a-b,`Los tres ángulos suman 180°. ${180} − ${a} − ${b}.`,Object.assign({fig:triangulo(a,b,gr(a),gr(b),"?")},mas))};
 const enRecta=mas=>{const a=g.de(25,155);return pr("Los dos ángulos están sobre una recta. ¿Cuántos grados mide el que falta?",180-a,`Sobre una recta suman 180°. 180 − ${a}.`,Object.assign({fig:abertura([a,180-a],[gr(a),"?"],true)},mas))};
 const semejantes=()=>{const a=g.de(3,9),k=g.de(2,5);let b=g.de(3,12);if(a===b)b++;return pr(`Dos triángulos son semejantes. Los lados de ${a} cm y ${b} cm del pequeño corresponden a ${a*k} cm y ? cm del grande. ¿Qué número falta?`,b*k,`El grande es ${k} veces el pequeño: ${a*k} ÷ ${a} = ${k}. Luego ${b} × ${k}.`)};
 if(L===0)return g.uno([
  ()=>{const k=g.de(51,85);return pr(`En un paralelogramo, un ángulo mide ${k}°. ¿Cuántos grados mide el ángulo de al lado?`,180-k,`Dos ángulos vecinos de un paralelogramo suman 180°. 180 − ${k}.`,{fig:paralelogramo("","",["t",24,51,gr(k)],["t",70,51,"?"])})},
  ()=>{const k=g.de(46,89);return pr(`En un paralelogramo, un ángulo mide ${k}°. ¿Cuántos grados mide el ángulo opuesto?`,k,"Los ángulos opuestos de un paralelogramo son iguales.",{fig:paralelogramo("","",["t",24,51,gr(k)],["t",89,22,"?"])})},
  ()=>{const [t,n]=g.uno(CUADRILATEROS);return elegir(g,`${t}. ¿Qué cuadrilátero es?`,n,mezclar(g,CUADRILATEROS.map(x=>x[1])),"Mira primero cuántos pares de lados son paralelos; después, los ángulos y los lados.")},
  ()=>{const [t,n]=g.uno([["Nunca se cruzan, aunque las alargues","Paralelas"],["Se cruzan y forman 4 ángulos rectos","Perpendiculares"],["Se cruzan, pero sin formar ángulos rectos","Oblicuas"]]);return elegir(g,`${t}. ¿Cómo son esas dos rectas de una hoja?`,n,["Paralelas","Perpendiculares","Oblicuas"],"Paralelas: no se cruzan. Perpendiculares: se cruzan a 90°. Oblicuas: se cruzan con otro ángulo.")},
  ()=>tercero(SINGAPUR),()=>enRecta(SINGAPUR)])();
 if(L===1)return g.uno([
  tercero,enRecta,
  ()=>{const a=g.uno([g.de(10,89),g.de(91,179),90,180]),n=a<90?"Agudo":a===90?"Recto":a<180?"Obtuso":"Llano";return elegir(g,`¿Qué clase de ángulo es uno de ${a}°?`,n,["Agudo","Recto","Obtuso","Llano"],"Agudo: menos de 90°. Recto: 90°. Obtuso: entre 90° y 180°. Llano: 180°.")},
  ()=>{const a=g.de(12,78);return pr(`¿Cuántos grados mide el complemento de ${a}°?`,90-a,`Dos ángulos complementarios suman 90°. 90 − ${a}.`)},
  ()=>{const a=g.de(12,168);return pr(`¿Cuántos grados mide el suplemento de ${a}°?`,180-a,`Dos ángulos suplementarios suman 180°. 180 − ${a}.`)},
  ()=>{const a=g.de(60,120),b=g.de(60,120),c=g.de(60,110);return pr(`Tres ángulos de un cuadrilátero miden ${a}°, ${b}° y ${c}°. ¿Cuántos grados mide el cuarto?`,360-a-b-c,"Los cuatro ángulos de un cuadrilátero suman 360°.")},
  ()=>{const n=g.uno(Object.keys(POLIGONOS));return elegir(g,`¿Cómo se llama el polígono de ${n} lados?`,POLIGONOS[n],mezclar(g,Object.values(POLIGONOS)),"Penta es 5, hexa 6, hepta 7, octa 8, enea 9, deca 10 y dodeca 12.")}])();
 if(L===2)return g.uno([
  semejantes,
  ()=>{const a=g.de(10,70)*2;return pr("El triángulo es isósceles y sus ángulos de la base son iguales. ¿Cuántos grados mide cada uno?",(180-a)/2,`180 − ${a} = ${180-a}. Repártelo entre los dos ángulos iguales.`,{fig:triangulo((180-a)/2,(180-a)/2,"?","?",gr(a))})},
  ()=>{const a=g.de(4,30),b=g.de(4,30);return pr(`El punto B está en el segmento AC. AB mide ${a} cm y AC mide ${a+b} cm. ¿Cuántos cm mide BC?`,b,`Resta los segmentos: ${a+b} − ${a}.`)},
  ()=>{const a=g.de(4,40);return pr(`M es el punto medio de AB y AM mide ${a} cm. ¿Cuántos cm mide AB?`,2*a,"El punto medio parte el segmento en dos partes iguales.")},
  ()=>{const [t,n]=g.uno(NOTABLES);return elegir(g,`¿Cómo se llama el punto donde se cortan ${t} de un triángulo?`,n,mezclar(g,NOTABLES.map(x=>x[1])),"Medianas: baricentro. Bisectrices: incentro. Alturas: ortocentro. Mediatrices: circuncentro.")},
  ()=>{const [t,n]=g.uno(CRITERIOS);return elegir(g,`Si dos triángulos tienen iguales ${t}, ¿qué criterio dice que son congruentes?`,n,["LLL","LAL","ALA"],"L es lado y A es ángulo, en el orden en que aparecen al recorrer el triángulo.")},
  ()=>{const a=g.de(3,12);let b=g.de(3,12);if(b===a)b++;const t=g.de(0,2),l=t===0?[a,a,a]:t===1?[a+b,a+b,a]:[a+b,a+b+1,a+b+2],n=["Equilátero","Isósceles","Escaleno"][t];return elegir(g,`Los lados de un triángulo miden ${l[0]}, ${l[1]} y ${l[2]} cm. ¿Qué clase de triángulo es?`,n,["Equilátero","Isósceles","Escaleno"],"Equilátero: 3 lados iguales. Isósceles: solo 2. Escaleno: ninguno.")},
  ()=>{const n=g.uno([5,6,7,8,9,10,12]);return pr(`¿Cuántos grados suman los ángulos de adentro de un polígono de ${n} lados?`,(n-2)*180,`Desde un vértice salen ${n-2} triángulos: ${n-2} × 180.`,SINGAPUR)},
  ()=>{const n=g.uno([5,6,8,9,10,12]);return pr(`¿Cuántos grados mide cada ángulo de adentro de un polígono regular de ${n} lados?`,F((n-2)*180,n),`Todos suman ${n-2} × 180 = ${(n-2)*180}. Divide entre ${n}.`,SINGAPUR)}])();
 return g.uno([
  semejantes,
  ()=>{const [a,b,c]=g.uno([[1,2,3],[1,1,2],[2,3,4],[1,3,5],[3,4,5],[2,3,5],[1,4,5],[1,2,2],[2,2,5],[1,1,4],[4,5,6],[3,3,4],[1,2,6],[2,5,5]]),y=n=>(n===1?"":n)+"x";return pr(`Los ángulos de un triángulo miden ${y(a)}, ${y(b)} y ${y(c)}. ¿Cuántos grados vale x?`,F(180,a+b+c),`Suman 180°: ${a+b+c}x = 180.`)},
  ()=>{const a=g.de(25,80),b=g.de(25,80);return pr(`Dos ángulos de adentro de un triángulo miden ${a}° y ${b}°. ¿Cuántos grados mide el ángulo exterior del tercer vértice?`,a+b,"El ángulo exterior es igual a la suma de los dos ángulos de adentro que no lo tocan.")},
  ()=>{const x=g.de(8,30),m=g.de(2,4),b=g.de(5,30),c=180-m*x-b;return c>20?pr(`Sobre una recta hay dos ángulos: (${m}x + ${b})° y ${c}°. ¿Cuánto vale x?`,x,`Suman 180: ${m}x + ${b} + ${c} = 180. Despeja x.`,{fig:abertura([m*x+b,c],[`${m}x+${b}`,gr(c)],true)}):semejantes()},
  ()=>{const a=g.de(20,70);return pr(`Un triángulo rectángulo tiene un ángulo de ${a}°. ¿Cuántos grados mide el otro ángulo agudo?`,90-a,`El ángulo recto mide 90° y los otros dos suman 90°. 90 − ${a}.`,{fig:triangulo(90,a,"",gr(a),"?")})}])();
}

function areas(g,L){
 const a=g.de(3,15),b=a+g.de(1,10),h=g.de(3,12);
 const tri=()=>{const y=h%2&&a%2?h+1:h;return pr("¿Cuántos cm² mide el área del triángulo?",a*y/2,`Base por altura entre 2: ${a} × ${y} ÷ 2.`,{fig:triAltura(cm(a),cm(y))})};
 const trap=()=>{const y=h*2;return pr("¿Cuántos cm² mide el área del trapecio?",(a+b)*h,`Suma las bases, multiplica por la altura y divide entre 2: (${b} + ${a}) × ${y} ÷ 2.`,{fig:trapecio(cm(b),cm(a),cm(y))})};
 const para=()=>pr("¿Cuántos cm² mide el área del paralelogramo?",b*h,`Base por altura: ${b} × ${h}. El lado inclinado no se usa.`,{fig:paralelogramo(cm(b),cm(h))});
 const regular=()=>{const n=g.de(5,10);return pr(`¿Cuántos cm mide el perímetro de un ${POLIGONOS[n].toLowerCase()} regular de ${a} cm de lado?`,n*a,`Tiene ${n} lados iguales: ${n} × ${a}.`)};
 const enL=()=>{const p=g.de(6,14),q=g.de(6,12),r=g.de(2,p-3),s=g.de(2,q-3);return pr("Todos los ángulos son rectos y las medidas están en cm. ¿Cuántos cm² mide el área?",p*q-r*s,`Es el rectángulo grande menos la esquina que falta: ${p} × ${q} − ${r} × ${s}.`,{fig:fig(["p",[[18,66],[88,66],[88,38],[54,38],[54,8],[18,8]],"f"],["p",[[54,8],[88,8],[88,38]],"d"],["t",53,75,String(p)],["t",9,37,String(q)],["t",71,16,String(r)],["t",97,23,String(s)])})};
 if(L===0)return g.uno([
  ()=>pr("¿Cuántos cm mide el perímetro del rectángulo?",2*(a+b),`Suma los cuatro lados: ${b} + ${a} + ${b} + ${a}.`,{fig:rectangulo(b,a,cm(b),cm(a))}),
  ()=>pr("¿Cuántos cm² mide el área del rectángulo?",a*b,`Base por altura: ${b} × ${a}.`,{fig:rectangulo(b,a,cm(b),cm(a))}),
  ()=>pr(`¿Cuántos cm² mide el área de un cuadrado de ${b} cm de lado?`,b*b,`Lado por lado: ${b} × ${b}.`),
  para,
  ()=>pr(`Un cuadrado tiene ${4*a} cm de perímetro. ¿Cuántos cm mide cada lado?`,a,`Los cuatro lados son iguales: ${4*a} ÷ 4.`),
  ()=>pr(`Un rectángulo tiene ${a*b} cm² de área y ${b} cm de base. ¿Cuántos cm mide su altura?`,a,`Divide el área entre la base: ${a*b} ÷ ${b}.`)])();
 if(L===1)return g.uno([
  tri,trap,para,regular,enL,
  ()=>pr(`¿Cuántos cm² mide el área total de un cubo de ${a} cm de arista?`,6*a*a,`Tiene 6 caras cuadradas: 6 × ${a} × ${a}.`,{fig:caja(cm(a),"","")}),
  ()=>{const x=g.de(2,9),y=g.de(2,9),z=g.de(2,9);return pr("¿Cuántos cm² mide el área total de la caja, con sus 6 caras?",2*(x*y+x*z+y*z),`Hay 3 pares de caras: 2 × (${x} × ${y} + ${x} × ${z} + ${y} × ${z}).`,{fig:caja(cm(x),cm(y),cm(z))})}])();
 const r=g.de(2,12);
 const area=()=>pr("¿Cuántos cm² mide el área del círculo? Usa π = 3,14.",F(PI*r*r,100),`π por radio por radio: 3,14 × ${r} × ${r}.`,{dec:true,fig:circulo(cm(r))});
 if(L===2)return g.uno([
  trap,tri,area,regular,enL,
  ()=>pr("¿Cuántos cm mide la circunferencia? Usa π = 3,14.",F(PI*2*r,100),`Es 2 × π × radio: 2 × 3,14 × ${r}.`,{dec:true,fig:circulo(cm(r))}),
  ()=>pr("La línea que cruza el círculo es su diámetro. ¿Cuántos cm mide la circunferencia? Usa π = 3,14.",F(PI*r,100),`Es π × diámetro: 3,14 × ${r}.`,{dec:true,fig:circulo(cm(r),true)}),
  ()=>{const D=2*b,d=2*a;return pr(`Las diagonales de un rombo miden ${D} cm y ${d} cm. ¿Cuántos cm² mide su área?`,2*a*b,`Diagonal por diagonal entre 2: ${D} × ${d} ÷ 2.`,{fig:rombo(cm(D),cm(d))})}])();
 return g.uno([
  ()=>{const l=2*r;return pr(`El círculo toca los cuatro lados de un cuadrado de ${l} cm. ¿Cuántos cm² mide lo que queda entre los dos? Usa π = 3,14.`,F(400*r*r-PI*r*r,100),`Cuadrado menos círculo de radio ${r}: ${l*l} − ${coma(PI*r*r,2)}.`,{dec:true,fig:fig(["p",[[26,6],[94,6],[94,74],[26,74]],"f"],["c",60,40,34,"b"])})},
  ()=>{const y=g.de(3,12);return pr("¿Cuántos cm² mide el área total del cilindro, con sus dos tapas? Usa π = 3,14.",F(2*PI*r*(r+y),100),`Dos tapas y el costado: 2 × 3,14 × ${r}² + 2 × 3,14 × ${r} × ${y}.`,{dec:true,fig:cilindro(cm(r),cm(y))})},
  ()=>pr(`¿Cuántos cm² mide el área de medio círculo de ${2*r} cm de radio? Usa π = 3,14.`,F(PI*2*r*r,100),`Área del círculo entre 2: 3,14 × ${2*r} × ${2*r} ÷ 2.`,{dec:true}),
  ()=>{const x=g.de(3,12),y=2*g.de(2,8);return pr(`Una pirámide tiene base cuadrada de ${x} cm. Cada cara triangular tiene ${y} cm de altura. ¿Cuántos cm² mide su área total?`,x*x+2*x*y,`La base es ${x} × ${x} y las 4 caras son 4 × ${x} × ${y} ÷ 2.`)},
  ()=>{const x=g.de(2,9),y=g.de(2,9),z=g.de(2,9);return pr("¿Cuántos cm² mide el área total de la caja, con sus 6 caras?",2*(x*y+x*z+y*z),`Hay 3 pares de caras: 2 × (${x} × ${y} + ${x} × ${z} + ${y} × ${z}).`,{fig:caja(cm(x),cm(y),cm(z))})},
  ()=>{const k=g.de(2,6),s=g.de(3,20);return pr(`Un cuadrado tiene ${s} cm² de área. Si cada lado se multiplica por ${k}, ¿cuántos cm² tendrá?`,s*k*k,`El área se multiplica por ${k} × ${k} = ${k*k}.`)}])();
}

const CUERPOS={"cubo":[6,12,8],"prisma triangular":[5,9,6],"prisma pentagonal":[7,15,10],"prisma hexagonal":[8,18,12],"pirámide de base cuadrada":[5,8,5],"pirámide de base triangular":[4,6,4],"pirámide de base hexagonal":[7,12,7]};
function volumen(g,L){
 const x=g.de(2,12),y=g.de(2,9),z=g.de(2,9),r=g.de(2,10);
 const prisma=()=>pr("¿Cuántos cm³ mide el volumen de la caja?",x*y*z,`Largo por ancho por alto: ${x} × ${y} × ${z}.`,{fig:caja(cm(x),cm(y),cm(z))});
 const cubo=()=>pr(`¿Cuántos cm³ mide el volumen de un cubo de ${x} cm de arista?`,x**3,`Arista por arista por arista: ${x} × ${x} × ${x}.`);
 const alto=()=>pr(`Una caja tiene ${x*y*z} cm³ de volumen. Su base mide ${x} cm por ${y} cm. ¿Cuántos cm mide su altura?`,z,`Divide el volumen entre el área de la base: ${x*y*z} ÷ ${x*y}.`);
 const pecera=()=>{const a=g.de(2,9)*10,b=g.de(2,6)*10,c=g.de(2,6)*10;return pr(`Una pecera mide ${a} cm de largo, ${b} de ancho y ${c} de alto. ¿Cuántos litros caben?`,a*b*c/1000,`Son ${a*b*c} cm³, y 1 litro son 1000 cm³.`)};
 const cil=mas=>pr("¿Cuántos cm³ mide el volumen del cilindro? Usa π = 3,14.",F(PI*r*r*z,100),`Área de la base por altura: 3,14 × ${r} × ${r} × ${z}.`,Object.assign({dec:true,fig:cilindro(cm(r),cm(z))},mas));
 const partes=()=>{const n=g.uno(Object.keys(CUERPOS)),i=g.de(0,2);return pr(`¿${["Cuántas caras","Cuántas aristas","Cuántos vértices"][i]} tiene ${/^pir/.test(n)?"una":"un"} ${n}?`,CUERPOS[n][i],"Caras: lados planos, con las bases. Aristas: líneas donde se juntan. Vértices: puntas. Siempre caras + vértices = aristas + 2.")};
 if(L===0)return g.uno([prisma,cubo,
  ()=>{const a=g.de(2,5),b=g.de(2,5),c=g.de(2,5);return pr(`Armas una caja con cubitos de 1 cm³: ${a} a lo largo, ${b} a lo ancho y ${c} pisos. ¿Cuántos cubitos usas?`,a*b*c,`En cada piso hay ${a} × ${b} = ${a*b}. Multiplica por ${c} pisos.`)},
  ()=>pr(`¿Cuántos litros caben en ${x} dm³?`,x,"1 dm³ es lo mismo que 1 litro."),
  ()=>pr(`Un tanque tiene ${x} m³. ¿Cuántos litros le caben?`,x*1000,"1 m³ son 1000 litros.")])();
 if(L===1)return g.uno([prisma,cubo,alto,pecera,partes])();
 if(L===2)return g.uno([()=>Object.assign(pecera(),SINGAPUR),()=>Object.assign(alto(),SINGAPUR),()=>cil(SINGAPUR),
  ()=>{const b=2*g.de(2,7),h=g.de(3,9),l=g.de(5,20);return pr(`Un prisma mide ${l} cm de largo. Su base es un triángulo de ${b} cm de base y ${h} cm de altura. ¿Cuántos cm³ mide su volumen?`,b*h*l/2,`Área de la base: ${b} × ${h} ÷ 2 = ${b*h/2}. Multiplica por ${l}.`,SINGAPUR)}])();
 const h=3*g.de(1,5);
 return g.uno([cil,partes,
  ()=>pr(`¿Cuántos cm³ mide el volumen de un cono de ${r} cm de radio y ${h} cm de altura? Usa π = 3,14.`,F(PI*r*r*h/3,100),`Es un tercio del cilindro: 3,14 × ${r}² × ${h} ÷ 3.`,{dec:true}),
  ()=>pr(`Una pirámide tiene base cuadrada de ${x} cm de lado y ${h} cm de altura. ¿Cuántos cm³ mide su volumen?`,x*x*h/3,`Área de la base por altura entre 3: ${x} × ${x} × ${h} ÷ 3.`),
  ()=>{const q=g.uno([3,6,9]);return pr(`¿Cuántos cm³ mide el volumen de una esfera de ${q} cm de radio? Usa π = 3,14.`,F(PI*4*q**3/3,100),`Es 4/3 × π × radio al cubo: 4 × 3,14 × ${q**3} ÷ 3.`,{dec:true})},
  ()=>{const k=g.de(2,5);return pr(`Un cubo tiene ${x} cm³ de volumen. Si cada arista se multiplica por ${k}, ¿cuántos cm³ tendrá?`,x*k**3,`El volumen se multiplica por ${k} × ${k} × ${k} = ${k**3}.`)}])();
}

function cartesiano(g,L){
 const N="ABCD",par2=(a,b)=>`(${sg(a)}, ${sg(b)})`;
 if(L===0){
  const pts=mezclar(g,g.uno([[0,2,4,6],[1,3,5]])).map((a,i)=>[a,g.de(0,6),N[i]]),[a,b,n]=g.uno(pts),f=plano(pts,6,true);
  return g.uno([
   ()=>pr(`Cada cuadrito vale 1. ¿Cuál es la x del punto ${n}?`,a,"La x dice cuánto avanzas hacia la derecha desde el cero.",{fig:f}),
   ()=>pr(`Cada cuadrito vale 1. ¿Cuál es la y del punto ${n}?`,b,"La y dice cuánto subes desde el cero.",{fig:f}),
   ()=>elegir(g,`Cada cuadrito vale 1. ¿Qué punto está en ${par2(a,b)}?`,n,pts.map(q=>q[2]),"Primero avanza hacia la derecha y después sube.",{fig:f})])();
 }
 const a=g.signo(9),b=g.signo(9),c=a+g.de(1,9);
 if(L===2){
  const pts=mezclar(g,g.uno([[-4,-2,1,3],[-3,-1,2,4],[-4,-1,1,4]])).map((q,i)=>[q,g.signo(4),N[i]]),[p,q,n]=g.uno(pts),f=plano(pts,5);
  return g.uno([
   ()=>elegir(g,`Cada cuadrito vale 1. ¿Qué punto está en ${par2(p,q)}?`,n,[...N],"La x va a la derecha o a la izquierda; la y, arriba o abajo.",{fig:f}),
   ()=>pr(`Cada cuadrito vale 1. ¿Cuál es la y del punto ${n}?`,q,"Arriba del eje la y es positiva; abajo, negativa.",{fig:f}),
   ()=>elegir(g,`¿En qué cuadrante está el punto ${par2(a,b)}?`,a>0?(b>0?"Primero":"Cuarto"):(b>0?"Segundo":"Tercero"),["Primero","Segundo","Tercero","Cuarto"],"Se cuentan desde arriba a la derecha, al revés que el reloj: (+, +), (−, +), (−, −), (+, −)."),
   ()=>pr(`¿Qué distancia hay entre ${par2(a,b)} y ${par2(c,b)}?`,c-a,`Tienen la misma y. Resta las x: ${sg(c)} − ${par(a)}.`),
   ()=>pr(`¿Qué distancia hay entre ${par2(b,a)} y ${par2(b,c)}?`,c-a,`Tienen la misma x. Resta las y: ${sg(c)} − ${par(a)}.`),
   ()=>{const d=g.de(1,9),k=g.de(1,9);return pr(`El punto ${par2(a,b)} se mueve ${d} a la derecha y ${k} abajo. ¿Cuál es su nueva y?`,b-k,`Bajar resta en la y: ${sg(b)} − ${k}.`)}])();
 }
 const m=g.uno([-4,-3,-2,2,3,4,5]),n=g.signo(9),x=g.signo(8),recta=`y = ${sg(m)}x ${n<0?"−":"+"} ${Math.abs(n)}`;
 return g.uno([
  ()=>pr(`En la recta ${recta}, ¿cuánto vale y cuando x = ${sg(x)}?`,m*x+n,`Cambia x por su valor: ${sg(m)} × ${par(x)} ${n<0?"−":"+"} ${Math.abs(n)}.`),
  ()=>pr(`¿En qué valor de y corta al eje vertical la recta ${recta}?`,n,"En el eje vertical x vale 0: queda solo el número sin x."),
  ()=>pr(`¿Cuánto vale la pendiente de la recta ${recta}?`,m,"La pendiente es el número que multiplica a x: lo que sube la recta por cada paso a la derecha.",SINGAPUR),
  ()=>{const d=g.de(1,4);return pr(`Una recta pasa por ${par2(a,b)} y ${par2(a+d,b+m*d)}. ¿Cuánto vale su pendiente?`,m,`Lo que cambia y entre lo que cambia x: ${sg(m*d)} ÷ ${d}.`,SINGAPUR)},
  ()=>{const [p,q,h]=g.uno([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[4,3,5],[8,6,10]]);return pr(`¿Qué distancia hay entre ${par2(a,b)} y ${par2(a+p,b+q)}?`,h,`Forma un triángulo rectángulo con catetos ${p} y ${q}: √(${p*p} + ${q*q}).`)}])();
}

const TERNAS=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
function pitagoras(g,L){
 const t=g.uno(TERNAS),k=g.de(1,t[2]<14?5:2);let [a,b,c]=t.map(v=>v*k);if(g.de(0,1))[a,b]=[b,a];
 const hip=()=>pr("¿Cuántos cm mide la hipotenusa del triángulo rectángulo?",c,`${a}² + ${b}² = ${a*a+b*b}. Saca la raíz cuadrada.`,{fig:recto(cm(a),cm(b),"?")});
 const cat=()=>pr("¿Cuántos cm mide el cateto que falta?",b,`${c}² − ${a}² = ${c*c-a*a}. Saca la raíz cuadrada.`,{fig:recto(cm(a),"?",cm(c))});
 const diagonal=()=>pr(`Un rectángulo mide ${a} cm por ${b} cm. ¿Cuántos cm mide su diagonal?`,c,`La diagonal es la hipotenusa: √(${a*a} + ${b*b}).`);
 const si=()=>{const d=g.de(0,1)?0:g.uno([-1,1]),ok=!d;return elegir(g,`¿Es rectángulo un triángulo de lados ${Math.min(a,b)}, ${Math.max(a,b)} y ${c+d} cm?`,ok?"Sí":"No",[ok?"No":"Sí"],`Compara ${a*a} + ${b*b} = ${a*a+b*b} con ${c+d}² = ${(c+d)**2}.`)};
 const escalera=()=>pr(`Una escalera de ${c} dm se apoya en una pared. Su pie está a ${a} dm de la pared. ¿A cuántos dm de altura llega?`,b,`La escalera es la hipotenusa: √(${c*c} − ${a*a}).`);
 if(L===2)return g.uno([hip,cat,diagonal,si,escalera])();
 const razon=()=>{const i=g.de(0,2),n=["seno","coseno","tangente"][i],v=[F(b,c),F(a,c),F(b,a)][i];return pr(`¿Cuánto vale el ${n} del ángulo A? Escribe una fracción.`.replace("el tangente","la tangente"),v,["Seno: cateto opuesto entre hipotenusa.","Coseno: cateto vecino entre hipotenusa.","Tangente: cateto opuesto entre cateto vecino."][i],{fig:fig(["p",[[14,64],[96,64],[96,10]],"f"],["p",[[96,64],[88,64],[88,56],[96,56]],""],["t",37,57,"A"],["t",55,74,String(a)],["t",108,38,String(b)],["t",46,31,String(c)])})};
 return g.uno([hip,cat,razon,razon,escalera,
  ()=>{const [p,q]=[a/k,c/k],m=g.de(2,9);return pr(`En un triángulo rectángulo, sen A = ${p}/${q} y la hipotenusa mide ${q*m} cm. ¿Cuántos cm mide el cateto opuesto a A?`,p*m,`Cateto opuesto = hipotenusa × seno: ${q*m} × ${p}/${q}.`)},
  ()=>pr(`Un triángulo isósceles tiene dos lados de ${c} cm y una base de ${2*a} cm. ¿Cuántos cm mide su altura?`,b,`La altura parte la base en dos: √(${c}² − ${a}²).`),
  ()=>{const [p,q,h]=g.uno([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]);return pr(`Los catetos de un triángulo rectángulo miden ${coma(p,1)} m y ${coma(q,1)} m. ¿Cuántos metros mide la hipotenusa?`,F(h,10),`√(${coma(p*p,2)} + ${coma(q*q,2)}) = √${coma(h*h,2)}.`,{dec:true})}])();
}

Object.assign(TEMAS,{
 angulos:["Ángulos y triángulos",angulos,TODOS,"Geometría"],
 areas:["Perímetro y área",areas,TODOS,"Geometría"],
 volumen:["Volumen y cuerpos",volumen,TODOS,"Geometría"],
 plano:["Plano cartesiano",cartesiano,[0,2,3],"Geometría"],
 pitagoras:["Pitágoras y trigonometría",pitagoras,[2,3],"Geometría"]});
