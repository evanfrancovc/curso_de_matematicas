// Lecciones de números. leccion(tema, curso, {exp, ej, ojo}):
// exp: párrafos y dibujos de la explicación. ej: ejemplos hechos con E(pregunta, respuesta, paso, paso...). ojo: errores comunes [mal, bien].
// Un ejemplo usa las mismas palabras que el ejercicio que sale después, y su dibujo va entre los pasos.
const LECCIONES={};
const leccion=(tema,curso,l)=>{(LECCIONES[tema]=LECCIONES[tema]||{})[curso]=l};
const E=(t,r,...pasos)=>({t,r,fig:pasos.find(p=>p.p),pasos:pasos.filter(p=>!p.p)});
// Recta numérica. puntos: números marcados. salto: [desde, hasta], se dibuja como una flecha.
function recta(a,b,puntos,salto){
 const X=v=>11+(v-a)*98/(b-a),cada=b-a>12?5:b-a>8?2:1,p=[["l",4,26,116,26]];
 for(let v=a;v<=b;v++){p.push(["l",X(v),23,X(v),29]);if(v%cada===0)p.push(["t",X(v),38,sg(v)])}
 puntos.forEach(v=>p.push(["c",X(v),26,2.6,"n"]));
 if(salto){const [d,h]=salto.map(X),s=h>d?-5:5;p.push(["l",d,12,h,12],["p",[[h,12],[h+s,8],[h+s,16]],"b"],["l",d,12,d,22,"d"],["l",h,14,h,22,"d"])}
 return{w:120,h:46,p};
}
// Barras partidas en "d" pedazos iguales, con "n" pintados.
const barrasFr=(...l)=>({w:120,h:l.length*26+2,p:l.flatMap(([n,d],i)=>[...Array(d)].map((_,k)=>{const x=4+k*88/d,y=4+i*26,w=88/d;return["p",[[x,y],[x+w,y],[x+w,y+18],[x,y+18]],k<n?"b":""]}).concat([["t",107,13+i*26,n+"/"+d]]))});

leccion("enteros",0,{exp:[
"A veces el cero no alcanza. Si hace frío, la temperatura puede bajar de 0 °C. Si gastas más de lo que tienes, quedas debiendo. Para eso están los números negativos: se escriben con un menos delante, como −3.",
"Dibuja una recta con el 0 en el medio. A la derecha van los positivos (1, 2, 3…) y a la izquierda los negativos (−1, −2, −3…).",recta(-6,6,[-3,0,4]),
"Sumar un positivo es caminar a la derecha. Restar un positivo es caminar a la izquierda.",
"¿Y si el número que sumas o restas es negativo? Entonces cambias de dirección. Sumar −4 es igual que restar 4. Restar −4 es igual que sumar 4: si te quitan una deuda, tienes más."],
ej:[E("−2 + 6","4","Párate en −2.","Sumar 6 es dar 6 pasos a la derecha: −1, 0, 1, 2, 3, 4.",recta(-6,6,[-2,4],[-2,4])),
E("3 − 7","−4","Párate en 3.","Restar 7 es dar 7 pasos a la izquierda. Con 3 pasos llegas al 0 y te faltan 4.",recta(-6,6,[3,-4],[3,-4])),
E("5 + (−8)","−3","Sumar −8 es restar 8: 5 − 8.","Desde 5, das 8 pasos a la izquierda y llegas a −3."),
E("−6 − (−9)","3","Restar −9 es sumar 9: −6 + 9.","Desde −6, das 9 pasos a la derecha. Con 6 llegas al 0 y quedan 3.")],
ojo:[["−2 + 6 = −8: sumar los números y dejar el menos.","Los signos son distintos: caminas hacia el otro lado y el resultado es 4."],["4 − (−3) = 1","Dos menos seguidos se vuelven un más: 4 + 3 = 7."]]});
leccion("enteros",1,{exp:[
"Los números enteros son los positivos, los negativos y el cero. Un negativo puede ser una deuda, un piso bajo tierra o una temperatura bajo cero.",recta(-10,10,[-7,0,7]),
"Para sumar dos números del mismo signo, suma sus tamaños y deja ese signo. Una deuda de 4 y otra de 5 son una deuda de 9: −4 + (−5) = −9.",
"Para sumar números de distinto signo, resta sus tamaños y deja el signo del más grande. Tienes 3 y debes 10: quedas debiendo 7, o sea 3 + (−10) = −7.",
"Para restar, cambia la resta por una suma del opuesto: a − (−b) es a + b, y a + (−b) es a − b.",
"Si hay tres números, hazlo de izquierda a derecha, de dos en dos."],
ej:[E("−12 + 30 − 25","−7","Primero los dos de la izquierda: −12 + 30 = 18.","Después: 18 − 25 = −7."),
E("15 − (−20) + (−40)","−5","Quita los paréntesis: 15 + 20 − 40.","15 + 20 = 35.","35 − 40 = −5."),
E("−18 − 7 − (−10)","−15","Quita los paréntesis: −18 − 7 + 10.","−18 − 7 = −25: dos deudas se juntan.","−25 + 10 = −15.")],
ojo:[["−18 − 7 = −11","Los dos van hacia la izquierda: se juntan y da −25."],["Usar «menos por menos es más» en −3 − 5.","Esa regla es para multiplicar, o para dos signos pegados como −(−5). Aquí da −8."]]});
leccion("enteros",2,{exp:[
"Multiplicar es sumar varias veces: 4 × (−3) son cuatro deudas de 3, o sea −12. Por eso, positivo por negativo da negativo.",
"Mira qué pasa al bajar de uno en uno: 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0. Cada vez sube 3. Entonces (−1) × (−3) = 3: negativo por negativo da positivo.",
"En resumen: signos iguales dan positivo y signos distintos dan negativo. La división sigue la misma regla.",
"Si hay sumas y multiplicaciones juntas, la multiplicación y la división van primero. Lo que está entre paréntesis pequeños, como (−5), solo muestra el signo del número."],
ej:[E("−7 × 6","−42","Los tamaños: 7 × 6 = 42.","Signos distintos: el resultado es negativo."),
E("−48 ÷ (−8)","6","Los tamaños: 48 ÷ 8 = 6.","Signos iguales: el resultado es positivo."),
E("−10 + (−4) × (−3)","2","Primero la multiplicación: (−4) × (−3) = 12.","Después la suma: −10 + 12 = 2."),
E("5 + 6 × (−2)","−7","Primero: 6 × (−2) = −12.","Después: 5 − 12 = −7.")],
ojo:[["5 + 6 × (−2) = 11 × (−2) = −22","Se multiplica antes de sumar: 5 + (−12) = −7."],["−4 + (−3) = 7","La regla de los signos es para × y ÷. En la suma, dos deudas dan una deuda mayor: −7."]]});
leccion("enteros",3,{exp:[
"Ya sabes sumar, restar, multiplicar y dividir enteros. Ahora se juntan todas las operaciones, y el orden decide el resultado.",
"El orden es: 1) corchetes y paréntesis, 2) potencias, 3) × y ÷ de izquierda a derecha, 4) + y − de izquierda a derecha.",
"Una potencia repite una multiplicación: (−2)³ = (−2) × (−2) × (−2) = −8. Si el exponente es par, los menos se cancelan de dos en dos y da positivo. Si es impar, sobra uno y da negativo."],
ej:[E("−6 × 4 + 35 ÷ (−5)","−31","Multiplica: −6 × 4 = −24.","Divide: 35 ÷ (−5) = −7.","Suma: −24 + (−7) = −31."),
E("(−3)³ + 10","−17","La potencia primero: (−3) × (−3) = 9 y 9 × (−3) = −27.","−27 + 10 = −17."),
E("−4 × [2 − (−6)]","−32","Dentro del corchete: 2 − (−6) = 2 + 6 = 8.","Afuera: −4 × 8 = −32.")],
ojo:[["(−3)³ = −9","No es 3 por 3. Es (−3) × (−3) × (−3) = −27."],["−4 × [2 − (−6)] = −8 − 6","El −4 multiplica al corchete entero. Resuelve primero lo de adentro."]]});

leccion("operaciones",0,{exp:[
"Las cuatro operaciones se hacen por columnas: unidades debajo de unidades, decenas debajo de decenas y centenas debajo de centenas.",
"Al sumar, si una columna pasa de 9, escribes las unidades y llevas 1 a la columna de la izquierda. Al restar, si el de arriba es menor, le pides prestado 1 a la izquierda, que aquí vale 10.",
"Multiplicar por una cifra es multiplicar las unidades y las decenas por separado y sumar. Dividir es repartir en partes iguales, y se comprueba multiplicando."],
ej:[E("468 + 257","725","Unidades: 8 + 7 = 15. Escribes 5 y llevas 1.","Decenas: 6 + 5 + 1 = 12. Escribes 2 y llevas 1.","Centenas: 4 + 2 + 1 = 7."),
E("503 − 286","217","Unidades: a 3 no le puedes quitar 6. Pides prestado: 13 − 6 = 7.","Decenas: el 50 quedó en 49, así que 9 − 8 = 1.","Centenas: 4 − 2 = 2."),
E("47 × 6","282","Unidades: 7 × 6 = 42.","Decenas: 40 × 6 = 240.","240 + 42 = 282."),
E("296 ÷ 8","37","29 ÷ 8: cabe 3 veces, porque 3 × 8 = 24. Sobran 5.","Bajas el 6 y queda 56. 56 ÷ 8 = 7.","Comprueba: 37 × 8 = 296.")],
ojo:[["503 − 286 = 383: restar siempre el menor del mayor en cada columna.","Se resta el de abajo. Si no alcanza, pide prestado."],["Olvidar lo que llevas.","Escríbelo chiquito arriba de la columna siguiente."]]});
leccion("operaciones",1,{exp:[
"Para multiplicar por un número de dos cifras, pártelo en decenas y unidades. Es como hallar el área de un rectángulo grande con dos rectángulos más chicos.",
"Para dividir entre dos cifras, prueba cuántas veces cabe el divisor. Ayuda escribir antes su tabla: 23, 46, 69, 92…",
"Cuando hay varias operaciones, hay un acuerdo para que a todos nos dé lo mismo: primero × y ÷, y después + y −."],
ej:[E("46 × 23","1058","Parte el 23 en 20 y 3.","46 × 20 = 920.","46 × 3 = 138.","920 + 138 = 1058."),
E("805 ÷ 23","35","¿Cuántas veces cabe 23 en 80? 3 veces: 3 × 23 = 69. Sobran 11.","Bajas el 5 y queda 115.","115 ÷ 23 = 5.","Comprueba: 35 × 23 = 805."),
E("50 + 8 × 7","106","Primero la multiplicación: 8 × 7 = 56.","Después la suma: 50 + 56 = 106.")],
ojo:[["50 + 8 × 7 = 58 × 7 = 406","La × va antes que la +, aunque esté a la derecha."],["En 46 × 23, multiplicar 46 × 2 en lugar de 46 × 20.","Ese 2 está en las decenas: vale 20."]]});
leccion("operaciones",2,{exp:[
"El orden de las operaciones es: 1) paréntesis, 2) × y ÷, 3) + y −.",
"Los paréntesis sirven para cambiar el orden. En 2 + 3 × 4 primero va 3 × 4 y da 14. En (2 + 3) × 4 primero va la suma y da 20.",
"Un buen truco: subraya la operación que toca, resuélvela y copia todo lo demás igual en la línea de abajo."],
ej:[E("(12 + 9) × 5 − 7","98","Paréntesis: 12 + 9 = 21. Queda 21 × 5 − 7.","Multiplica: 21 × 5 = 105.","Resta: 105 − 7 = 98."),
E("14 × 6 − 40 ÷ 8","79","Multiplica: 14 × 6 = 84.","Divide: 40 ÷ 8 = 5.","Resta: 84 − 5 = 79.")],
ojo:[["14 × 6 − 40 ÷ 8 = (84 − 40) ÷ 8","No juntes lo que no tiene paréntesis. Primero 40 ÷ 8."],["Hacer todo de izquierda a derecha.","Solo se va de izquierda a derecha entre operaciones de la misma fuerza."]]});
leccion("operaciones",3,{exp:[
"El orden completo es: 1) paréntesis, 2) potencias, 3) × y ÷, 4) + y −.",
"Si hay × y ÷ seguidas, tienen la misma fuerza: ve de izquierda a derecha. Lo mismo pasa con + y −.",
"Por ejemplo, 24 ÷ 4 × 2 es 6 × 2 = 12. No es 24 ÷ 8."],
ej:[E("90 − (14 + 10) ÷ 4 × 3","72","Paréntesis: 14 + 10 = 24.","Divide: 24 ÷ 4 = 6.","Multiplica: 6 × 3 = 18.","Resta: 90 − 18 = 72."),
E("5² + (20 − 8) × 3 − 11","50","Potencia: 5² = 25.","Paréntesis: 20 − 8 = 12.","Multiplica: 12 × 3 = 36.","25 + 36 = 61 y 61 − 11 = 50.")],
ojo:[["24 ÷ 4 × 3 = 24 ÷ 12 = 2","De izquierda a derecha: 24 ÷ 4 = 6 y 6 × 3 = 18."],["5² = 10","Es 5 × 5 = 25."]]});

leccion("fracciones",0,{exp:[
"Una fracción dice cuántos pedazos iguales tomas. En 3/8, el denominador 8 dice en cuántos pedazos partiste, y el numerador 3 dice cuántos tomas.",barrasFr([3,8]),
"Si dos fracciones tienen el mismo denominador, sus pedazos son del mismo tamaño. Por eso basta con sumar o restar los pedazos: 3/8 + 2/8 = 5/8.",
"Los decimales también son partes: 0,1 es una de diez partes. Para sumarlos o restarlos, pon una coma debajo de la otra, y así juntas décimos con décimos."],
ej:[E("5/9 + 7/9","4/3","Los pedazos son iguales: 5 + 7 = 12, o sea 12/9.","Simplifica entre 3: 12/9 = 4/3."),
E("7/10 − 3/10","2/5","7 − 3 = 4, o sea 4/10.","Simplifica entre 2: 4/10 = 2/5."),
E("4,7 + 2,8","7,5","Décimos: 7 + 8 = 15. Escribes 5 y llevas 1.","Enteros: 4 + 2 + 1 = 7."),
E("9,2 − 3,6","5,6","Décimos: a 2 no le puedes quitar 6. Pides prestado: 12 − 6 = 6.","Enteros: 8 − 3 = 5.")],
ojo:[["3/8 + 2/8 = 5/16","El tamaño del pedazo no cambia: siguen siendo octavos, 5/8."],["Alinear los números por la derecha en 12,5 + 3,4.","Se alinean las comas."]]});
leccion("fracciones",1,{exp:[
"No puedes sumar directamente medios con tercios, porque los pedazos son de distinto tamaño. Primero pártelos más hasta que sean iguales.",barrasFr([1,2],[3,6],[1,3],[2,6]),
"1/2 es lo mismo que 3/6, y 1/3 es lo mismo que 2/6. Ahora sí: 3/6 + 2/6 = 5/6. Ese 6 es un denominador común.",
"Para multiplicar no hace falta igualar. «La mitad de 1/3» es 1/2 × 1/3 = 1/6: multiplicas arriba con arriba y abajo con abajo.",
"Para multiplicar un decimal, olvida la coma, multiplica y al final ponla otra vez."],
ej:[E("3/4 + 1/6","11/12","Un número que esté en la tabla del 4 y en la del 6: 12.","3/4 = 9/12, porque multiplicas todo por 3.","1/6 = 2/12, porque multiplicas todo por 2.","9/12 + 2/12 = 11/12."),
E("5/6 − 1/2","1/3","Denominador común: 6. 1/2 = 3/6.","5/6 − 3/6 = 2/6.","Simplifica: 2/6 = 1/3."),
E("2/5 × 3/4","3/10","Arriba: 2 × 3 = 6. Abajo: 5 × 4 = 20.","6/20 = 3/10."),
E("3,6 × 7","25,2","Sin la coma: 36 × 7 = 252.","3,6 tiene un decimal: 25,2.")],
ojo:[["1/2 + 1/3 = 2/5","No se suman los denominadores. Busca uno común: 3/6 + 2/6 = 5/6."],["Buscar denominador común para multiplicar.","No hace falta: multiplica en línea."]]});
leccion("fracciones",2,{exp:[
"Aquí se usan las cuatro operaciones con fracciones. Para + y − necesitas un denominador común. Para × y ÷, no.",
"¿Por qué dividir es multiplicar por la fracción al revés? Piensa en 3 ÷ 1/2: cuántos medios caben en 3. Caben 6, y 3 × 2 también es 6.",barrasFr([2,2],[2,2],[2,2]),
"Entonces, para dividir, deja la primera igual, da la vuelta a la segunda y multiplica.",
"Al multiplicar dos decimales, cuenta cuántas cifras hay después de las comas entre los dos. El resultado tiene esa cantidad."],
ej:[E("5/8 + 1/6","19/24","Denominador común: 24.","5/8 = 15/24 y 1/6 = 4/24.","15/24 + 4/24 = 19/24."),
E("1/4 − 2/3","−5/12","Denominador común: 12. 1/4 = 3/12 y 2/3 = 8/12.","3 − 8 = −5: el resultado es negativo, −5/12."),
E("3/4 ÷ 2/5","15/8","Da la vuelta a la segunda: 5/2.","Multiplica: 3/4 × 5/2 = 15/8."),
E("2,4 × 1,5","3,6","Sin comas: 24 × 15 = 360.","Hay dos decimales en total: 3,60.","El 0 final no cambia nada: 3,6."),
E("4/9 × 3/10","2/15","Arriba: 4 × 3 = 12. Abajo: 9 × 10 = 90.","Simplifica entre 6: 12/90 = 2/15.")],
ojo:[["Dar la vuelta a la primera fracción.","Se da la vuelta solo a la segunda, la que divide."],["2,4 × 1,5 = 36","Falta la coma. Compara: 2 × 1 es 2, así que debe dar algo cerca de 3."]]});
leccion("fracciones",3,{exp:[
"Las fracciones siguen el mismo orden que los demás números: paréntesis, después × y ÷, y al final + y −.",
"Antes de multiplicar, mira si puedes simplificar uno de arriba con uno de abajo. En 4/9 × 3/8, el 4 con el 8 y el 3 con el 9 se reducen: queda 1/3 × 1/2 = 1/6.",
"Escribe un paso por línea y simplifica el resultado al final."],
ej:[E("1/2 + 2/3 × 3/5","9/10","Primero la multiplicación: 2/3 × 3/5 = 6/15 = 2/5.","Ahora 1/2 + 2/5 = 5/10 + 4/10.","Da 9/10."),
E("(3/4 − 1/6) ÷ 7/8","2/3","Paréntesis: 3/4 − 1/6 = 9/12 − 2/12 = 7/12.","Divide: 7/12 × 8/7 = 56/84.","Simplifica entre 28: 2/3."),
E("4,5 × 3 − 6,7","6,8","Multiplica: 4,5 × 3 = 13,5.","Resta con las comas alineadas: 13,5 − 6,7 = 6,8.")],
ojo:[["1/2 + 2/3 × 3/5: sumar primero.","La multiplicación va antes, también con fracciones."],["Simplificar en una suma, como tachar el 3 en 1/3 + 3/5.","Solo se simplifica entre factores, cuando todo es multiplicación."]]});

leccion("proporciones",0,{exp:[
"Si 3 cuadernos cuestan 12 Bs, ¿cuánto cuestan 5? Primero averigua cuánto cuesta uno: 12 ÷ 3 = 4 Bs. Después multiplica: 5 × 4 = 20 Bs. A esto se le llama regla de tres.",
"Por ciento significa «de cada 100». El 25 % es 25 de cada 100, o sea la cuarta parte.",barrasFr([1,2],[1,4],[1,10]),
"Tres porcentajes para saber de memoria: 50 % es la mitad, 25 % es la cuarta parte y 10 % es la décima parte."],
ej:[E("4 cuadernos iguales cuestan 28 Bs. ¿Cuántos Bs cuestan 7 cuadernos?","49","Uno cuesta 28 ÷ 4 = 7 Bs.","Siete cuestan 7 × 7 = 49 Bs."),
E("¿Cuánto es el 25 % de 80?","20","25 % es la cuarta parte.","80 ÷ 4 = 20."),
E("¿Cuánto es el 10 % de 340?","34","10 % es la décima parte.","340 ÷ 10 = 34.")],
ojo:[["Si compro 3 cuadernos más, pago 3 Bs más.","Cada cuaderno agrega su precio, no 1 Bs."],["El 50 % de 80 es 50.","50 % es la mitad: 40."]]});
leccion("proporciones",1,{exp:[
"Dos cantidades son directamente proporcionales si crecen juntas: el doble de pan cuesta el doble. Para resolver, calcula cuánto vale uno y multiplica.",
"Son inversamente proporcionales si, cuando una crece, la otra baja en la misma medida: con el doble de pintores se tarda la mitad. Aquí lo que no cambia es el trabajo total: pintores × días.",
"Antes de calcular, pregúntate: si aumento esto, ¿lo otro sube o baja?",
"Para hallar un porcentaje cualquiera, multiplica por el número y divide entre 100. El 15 % de 60 es 60 × 15 ÷ 100 = 9."],
ej:[E("¿Cuánto es el 30 % de 240?","72","Multiplica: 240 × 30 = 7200.","Divide: 7200 ÷ 100 = 72."),
E("5 cuadernos iguales cuestan 60 Bs. ¿Cuántos Bs cuestan 8 cuadernos?","96","Más cuadernos, más Bs: es directa.","Uno cuesta 60 ÷ 5 = 12.","8 × 12 = 96 Bs."),
E("4 pintores pintan una casa en 6 días. Con el mismo ritmo, ¿cuántos días tardan 8 pintores?","3","Más pintores, menos días: es inversa.","Trabajo total: 4 × 6 = 24 días de un pintor.","Repartido entre 8: 24 ÷ 8 = 3 días.")],
ojo:[["8 pintores tardan 12 días.","Con más manos se tarda menos. Es inversa."],["El 30 % de 240 es 240 ÷ 30.","Es 240 × 30 ÷ 100."]]});
leccion("proporciones",2,{exp:[
"En un descuento del 20 %, no pagas el 20 %: pagas lo que queda, el 80 %. En un aumento del 20 %, pagas el 100 % más el 20 %, o sea el 120 %.",
"Así calculas en un solo paso: precio × porcentaje que pagas ÷ 100.",
"La regla de tres compuesta tiene más de dos cantidades, por ejemplo máquinas, días y piezas. El camino seguro es averiguar cuánto hace una máquina en un día. Después multiplicas por las máquinas y los días nuevos."],
ej:[E("Una mochila cuesta 180 Bs y tiene 25 % de descuento. ¿Cuántos Bs pagas?","135","Pagas 100 − 25 = 75 %.","180 × 75 ÷ 100 = 135 Bs."),
E("Un libro costaba 80 Bs y subió un 30 %. ¿Cuántos Bs cuesta ahora?","104","Ahora cuesta el 130 % de antes.","80 × 130 ÷ 100 = 104 Bs."),
E("3 máquinas hacen 120 piezas en 4 días. ¿Cuántas piezas hacen 5 máquinas en 6 días?","300","Las 3 máquinas hacen 120 ÷ 4 = 30 piezas por día.","Una máquina hace 30 ÷ 3 = 10 piezas por día.","5 × 6 × 10 = 300 piezas.")],
ojo:[["Pagar 45 Bs por la mochila de 180 Bs con 25 % de descuento.","45 Bs es lo que te rebajan. Pagas 180 − 45 = 135."],["Subir 20 % y bajar 20 % deja el precio igual.","100 sube a 120, y el 20 % de 120 es 24: queda en 96."]]});
leccion("proporciones",3,{exp:[
"A veces conoces el precio final y te piden el de antes. Si te descontaron el 20 %, lo que pagaste es el 80 % del precio.",
"Si el 80 % son 160 Bs, entonces el 1 % son 160 ÷ 80 = 2 Bs, y el 100 % son 200 Bs. En una línea: lo pagado ÷ 80 × 100.",
"En la regla de tres compuesta puede faltar la cantidad de obreros. Averigua cuánto hace un obrero en un día. Después piensa cuánto hace uno en todos los días nuevos, y divide el trabajo total."],
ej:[E("Con 30 % de descuento pagaste 210 Bs. ¿Cuántos Bs costaba antes?","300","Pagaste el 100 − 30 = 70 %.","El 1 % es 210 ÷ 70 = 3 Bs.","El 100 % es 3 × 100 = 300 Bs."),
E("4 obreros pintan 160 m² en 5 días. ¿Cuántos obreros hacen falta para pintar 480 m² en 6 días?","10","Un obrero pinta 160 ÷ 4 ÷ 5 = 8 m² por día.","En 6 días, un obrero pinta 8 × 6 = 48 m².","480 ÷ 48 = 10 obreros.")],
ojo:[["Sumar el 30 % de 210 para volver al precio de antes.","El 30 % era del precio viejo, no del nuevo. Divide entre 70 y multiplica por 100."]]});

leccion("comparar",0,{exp:[
"Dos fracciones son equivalentes si valen lo mismo, aunque se escriban distinto. Media pizza es igual que dos cuartos.",barrasFr([1,2],[2,4],[4,8]),
"Para encontrar una equivalente, multiplica arriba y abajo por el mismo número.",
"Un número mixto junta enteros y una fracción: 2 1/4 son 2 enteros y 1/4. Cada entero tiene 4 cuartos, así que son 2 × 4 + 1 = 9 cuartos: 9/4.",
"Para comparar: con el mismo denominador gana el numerador mayor. Con el mismo numerador gana el denominador menor, porque los pedazos son más grandes."],
ej:[E("¿Qué número falta? 3/5 = ?/20","12","De 5 a 20 se multiplica por 4.","Arriba, lo mismo: 3 × 4 = 12."),
E("¿Qué número falta? 3 2/7 = ?/7","23","Cada entero tiene 7 séptimos: 3 × 7 = 21.","Suma los que ya había: 21 + 2 = 23."),
E("¿Cuál es mayor: 5/8 o 3/8?","5/8","Los pedazos son iguales.","5 pedazos son más que 3."),
E("¿Cuál es mayor: 3/4 o 3/7?","3/4","Tomas 3 pedazos en las dos.","Los cuartos son más grandes que los séptimos.")],
ojo:[["3/7 es mayor que 3/4 porque 7 es mayor que 4.","Al revés: si partes en más pedazos, cada uno es más chico."],["3/5 = 18/20, sumando 15 arriba y abajo.","Se multiplica, no se suma: 12/20."]]});
leccion("comparar",1,{exp:[
"En la recta numérica, un número es mayor si está más a la derecha. Por eso −2 es mayor que −9: −2 está más cerca del cero.",recta(-10,10,[-9,-2]),
"El valor absoluto es la distancia hasta el cero, sin importar el lado. Se escribe con dos barras: |−9| = 9 y |9| = 9.",
"El opuesto de un número está a la misma distancia, pero al otro lado: el opuesto de −9 es 9."],
ej:[E("¿Cuál es mayor: −12 o −5?","−5","Imagina la recta: −5 está a la derecha de −12.","−5 °C es menos frío que −12 °C."),
E("¿Cuánto es |−8| + |5|?","13","|−8| = 8 y |5| = 5.","8 + 5 = 13."),
E("¿Cuál es el opuesto de −14?","14","Está a 14 pasos del cero, pero a la derecha."),
E("De noche hacía −6 °C y al mediodía 11 °C. ¿Cuántos grados subió?","17","De −6 a 0 sube 6 grados.","De 0 a 11 sube 11 grados.","6 + 11 = 17."),
E("Valor absoluto: |−17| = ?","17","La distancia de −17 al cero es 17.")],
ojo:[["−12 es mayor que −5 porque 12 es mayor que 5.","Entre negativos es al revés: el más cercano al cero es el mayor."],["|−8| = −8","Una distancia nunca es negativa: |−8| = 8."]]});
leccion("comparar",2,{exp:[
"Los números racionales son los que se pueden escribir como fracción: 3/4, −2, 0,5 y también 0,333…",
"Para comparar dos fracciones, multiplica en cruz: cada numerador por el denominador de la otra. El producto más grande señala la fracción mayor.",
"¿Cómo se vuelve fracción 0,444…? Llama N a ese número. Entonces 10 × N es 4,444… Si restas, se va todo lo que se repite: 9 × N = 4. Por eso N = 4/9. Si se repiten dos cifras, multiplicas por 100 y queda sobre 99."],
ej:[E("Escribe como fracción: 0,777…","7/9","Se repite una cifra: va sobre 9.","7/9 ya está simplificada."),
E("Escribe como fracción: 0,3636…","4/11","Se repiten dos cifras: van sobre 99. Queda 36/99.","Simplifica entre 9: 4/11."),
E("¿Cuál es mayor: 5/7 o 3/4?","3/4","Multiplica en cruz: 5 × 4 = 20 y 3 × 7 = 21.","21 es mayor, y salió del 3 de 3/4."),
E("¿Cuál es mayor: −2/3 o −2/5?","−2/5","Sin el signo, 2/3 es mayor que 2/5.","Con negativos es al revés: −2/5 está más cerca del cero."),
E("¿Qué número falta? 3/8 = ?/40","15","De 8 a 40 se multiplica por 5.","3 × 5 = 15.")],
ojo:[["0,777… = 7/10","7/10 es 0,7 y ahí termina. Si se repite para siempre, va sobre 9."],["Creer que 3/7 es mayor que 1/2 porque sus números son más grandes.","En cruz: 3 × 2 = 6 y 1 × 7 = 7. Es mayor 1/2."]]});
leccion("comparar",3,{exp:[
"Un número racional se puede escribir como fracción de enteros. Sus decimales terminan (0,25) o se repiten (0,333…).",
"Un número irracional no se puede escribir así: sus decimales siguen para siempre y sin repetirse. Son irracionales π y las raíces que no son exactas, como √2. En cambio √25 = 5 es racional.",
"Los racionales y los irracionales juntos forman los números reales: todos los puntos de la recta.",
"Para ubicar √30, busca los cuadrados vecinos: 5² = 25 y 6² = 36. Entonces √30 está entre 5 y 6."],
ej:[E("¿√49 es racional o irracional?","Racional","7 × 7 = 49, así que √49 = 7.","7 se puede escribir como 7/1."),
E("¿√20 es racional o irracional?","Irracional","4² = 16 y 5² = 25: 20 no es un cuadrado exacto.","Sus decimales no terminan ni se repiten."),
E("¿Cuál es el mayor número entero menor que √75?","8","8² = 64 y 9² = 81.","75 está en medio, así que √75 está entre 8 y 9."),
E("¿Cuál es mayor: √50 o 7?","√50","Compara los cuadrados: 50 y 7² = 49.","50 es mayor."),
E("¿Cuánto es 0,7 + 3/4?","1,45","Pasa la fracción a decimal: 3/4 = 0,75.","0,70 + 0,75 = 1,45."),
E("¿√3 + 1 es racional o irracional?","Irracional","√3 tiene decimales sin fin y sin repetición.","Si le sumas 1, sus decimales siguen igual.")],
ojo:[["Toda raíz es irracional.","Si es exacta, como √49 = 7, es racional."],["√50 = 25","La raíz no es la mitad. Busca qué número por sí mismo da 50."]]});

leccion("divisores",0,{exp:[
"Los múltiplos de un número son su tabla: 6, 12, 18, 24… Sus divisores son los que lo dividen exacto: los de 6 son 1, 2, 3 y 6.",
"Un número primo tiene solo dos divisores: 1 y él mismo. Por ejemplo 2, 3, 5, 7, 11 y 13. Los demás son compuestos y se arman multiplicando primos: 12 = 2 × 2 × 3, que se escribe 2² × 3.",
"Trucos para saber si se divide exacto: entre 2, si termina en cifra par; entre 5, si termina en 0 o 5; entre 3, si sus cifras suman un múltiplo de 3; entre 9, si suman un múltiplo de 9.",
"El mínimo común múltiplo es el primer número que está en las dos tablas. El máximo común divisor es el número más grande que divide a los dos."],
ej:[E("Descompón 60 en factores primos.","2² × 3 × 5","60 ÷ 2 = 30.","30 ÷ 2 = 15.","15 ÷ 3 = 5.","5 ÷ 5 = 1. Usaste 2, 2, 3 y 5."),
E("Mínimo común múltiplo de 8 y 12.","24","8 = 2³ y 12 = 2² × 3.","Toma todos los factores con el exponente mayor: 2³ × 3.","8 × 3 = 24."),
E("Máximo común divisor de 18 y 30.","6","18 = 2 × 3² y 30 = 2 × 3 × 5.","Los que se repiten, con el exponente menor: 2 × 3 = 6."),
E("¿Cuál es un número primo: 21, 29, 33 o 27?","29","21 = 3 × 7, 33 = 3 × 11 y 27 = 3 × 9.","29 no se divide entre 2, 3 ni 5: es primo."),
E("¿Cuál se divide exacto entre 9: 134, 207, 310 o 425?","207","Suma las cifras de cada uno.","2 + 0 + 7 = 9, y 9 se divide entre 9."),
E("¿Cuántos divisores tiene 18? Cuenta también el 1 y el 18.","6","De dos en dos: 1 × 18, 2 × 9 y 3 × 6.","Son 1, 2, 3, 6, 9 y 18.")],
ojo:[["El 1 es primo.","No: un primo tiene dos divisores y el 1 tiene uno solo."],["Confundir los dos.","El mínimo común múltiplo es grande o igual al mayor. El máximo común divisor es chico o igual al menor."]]});
leccion("divisores",1,{exp:[
"Repasa los dos conceptos. El mínimo común múltiplo es el primer número que está en las dos tablas. El máximo común divisor es el número más grande que divide a los dos.",
"Para hallarlos, descompón en primos. Para el mínimo, toma todos los factores con el exponente mayor. Para el máximo, solo los comunes con el exponente menor.",
"En los problemas, lee qué pasa. Si algo se repite y preguntas cuándo coincide otra vez, es el mínimo común múltiplo. Si repartes en grupos iguales lo más grandes o numerosos posible, es el máximo común divisor."],
ej:[E("Un bus sale cada 12 minutos y otro cada 18. Acaban de salir juntos. ¿En cuántos minutos vuelven a salir juntos?","36","Buscas cuándo coinciden: mínimo común múltiplo.","12 = 2² × 3 y 18 = 2 × 3².","2² × 3² = 4 × 9 = 36 minutos."),
E("Hay 24 lápices y 36 gomas. ¿Cuántas bolsas iguales puedes armar, como máximo, sin que sobre nada?","12","Repartes en grupos iguales: máximo común divisor.","24 = 2³ × 3 y 36 = 2² × 3².","2² × 3 = 12 bolsas, con 2 lápices y 3 gomas cada una."),
E("Descompón 84 en factores primos.","2² × 3 × 7","84 ÷ 2 = 42 y 42 ÷ 2 = 21.","21 ÷ 3 = 7 y 7 ÷ 7 = 1."),
E("¿Cuál es un número primo: 51, 57, 61 o 63?","61","51 = 3 × 17, 57 = 3 × 19 y 63 = 7 × 9.","61 no se divide entre 2, 3, 5 ni 7."),
E("Mínimo común múltiplo de 18 y 24.","72","18 = 2 × 3² y 24 = 2³ × 3.","Con el exponente mayor: 2³ × 3² = 72."),
E("Máximo común divisor de 18 y 24.","6","18 = 2 × 3² y 24 = 2³ × 3.","Los comunes, con el exponente menor: 2 × 3 = 6.")],
ojo:[["En los buses, sumar 12 + 18.","No van uno tras otro. Buscas un número que esté en las dos tablas."],["Creer que 51 es primo porque es impar.","5 + 1 = 6: se divide entre 3."]]});
leccion("divisores",2,{exp:[
"Con tres números el método es el mismo. Descompón los tres en primos.",
"Mínimo común múltiplo: toma cada primo que aparezca, aunque sea en uno solo, con su exponente mayor.",
"Máximo común divisor: toma solo los primos que están en los tres, con el exponente menor."],
ej:[E("Mínimo común múltiplo de 8, 12 y 10.","120","8 = 2³, 12 = 2² × 3 y 10 = 2 × 5.","Todos, con el exponente mayor: 2³ × 3 × 5.","8 × 15 = 120."),
E("Máximo común divisor de 24, 36 y 60.","12","24 = 2³ × 3, 36 = 2² × 3² y 60 = 2² × 3 × 5.","En los tres están el 2 y el 3: 2² × 3 = 12."),
E("Descompón 360 en factores primos.","2³ × 3² × 5","360 ÷ 2 = 180, 180 ÷ 2 = 90 y 90 ÷ 2 = 45.","45 ÷ 3 = 15 y 15 ÷ 3 = 5.","5 ÷ 5 = 1."),
E("Un bus sale cada 15 minutos y otro cada 20. Acaban de salir juntos. ¿En cuántos minutos vuelven a salir juntos?","60","Coincidir otra vez: mínimo común múltiplo.","15 = 3 × 5 y 20 = 2² × 5.","2² × 3 × 5 = 60 minutos."),
E("Hay 30 lápices y 45 gomas. ¿Cuántas bolsas iguales puedes armar, como máximo, sin que sobre nada?","15","Repartir en grupos iguales: máximo común divisor.","30 = 2 × 3 × 5 y 45 = 3² × 5.","3 × 5 = 15 bolsas.")],
ojo:[["Poner el 5 en el máximo común divisor de 24, 36 y 60.","El 5 está solo en el 60. Tiene que estar en los tres."],["Multiplicar los tres números para hallar el mínimo.","Da un múltiplo común, pero casi nunca el menor."]]});

leccion("potencias",0,{exp:[
"Una potencia es una forma corta de escribir una multiplicación repetida. En 5³, el 5 es la base, lo que se repite. El 3 es el exponente, cuántas veces aparece: 5 × 5 × 5 = 125.",
"Elevar al cuadrado (²) es como hallar el área de un cuadrado. Elevar al cubo (³) es como contar los cubitos de un cubo.",
"Las potencias de 10 son muy fáciles: el exponente dice cuántos ceros lleva el 1. 10³ = 1000. Cada 100 aporta dos ceros: 100² = 10000."],
ej:[E("7²","49","Es 7 × 7 = 49."),E("4³","64","4 × 4 = 16.","16 × 4 = 64."),E("10⁵","100000","Un 1 seguido de 5 ceros."),
E("38 × 10³","38000","10³ = 1000.","38 × 1000 = 38000."),E("100³","1000000","100 × 100 = 10000.","10000 × 100 = 1000000: seis ceros.")],
ojo:[["7² = 14","No es 7 × 2. Es 7 × 7 = 49."],["10³ = 30","Es 10 × 10 × 10 = 1000."]]});
leccion("potencias",1,{exp:[
"Escribe las potencias completas y las reglas salen solas. 2³ × 2² es (2 × 2 × 2) × (2 × 2): hay cinco doses, o sea 2⁵. Al multiplicar con la misma base, los exponentes se suman.",
"Al dividir se restan: en 2⁵ ÷ 2² se tachan dos doses y quedan 2³. Una potencia de otra potencia se multiplica: (2³)² son dos grupos de tres doses, 2⁶.",
"Mira esta escalera: 2² = 4, 2¹ = 2, 2⁰ = 1, 2⁻¹ = 1/2. Cada paso divide entre 2. Por eso el exponente 0 da 1 y un exponente negativo da una fracción.",
"La raíz cuadrada hace el camino inverso: √49 pregunta qué número por sí mismo da 49. La raíz cúbica ∛ pregunta qué número, puesto tres veces, da el resultado."],
ej:[E("¿Cuánto vale n? 3⁴ × 3² = 3ⁿ","6","Misma base y multiplicación: suma los exponentes.","4 + 2 = 6."),
E("¿Cuánto vale n? 5⁷ ÷ 5³ = 5ⁿ","4","Misma base y división: 7 − 3 = 4."),
E("¿Cuánto vale n? (2³)⁴ = 2ⁿ","12","Potencia de una potencia: 3 × 4 = 12."),
E("4⁻²","1/16","El exponente negativo da la vuelta: 1/4².","4² = 16, así que da 1/16."),
E("(2/3)²","4/9","Arriba: 2 × 2 = 4. Abajo: 3 × 3 = 9."),
E("√81","9","9 × 9 = 81."),E("∛125","5","5 × 5 = 25 y 25 × 5 = 125."),
E("√40 está entre dos enteros seguidos. ¿Cuál es el menor?","6","6² = 36 y 7² = 49.","40 está en medio: el menor es 6."),
E("25⁰","1","Exponente 0: el resultado es 1.")],
ojo:[["3⁴ × 3² = 9⁶","La base no cambia: es 3⁶."],["8⁰ = 0","Todo número distinto de cero elevado a 0 es 1."],["4⁻² = −16","El menos del exponente no cambia el signo: da 1/16."]]});
leccion("potencias",2,{exp:[
"Con una base negativa, cuenta los menos. (−3)² = (−3) × (−3) = 9 y (−3)³ = −27. Exponente par, positivo. Exponente impar, negativo.",
"Fíjate en los paréntesis: en −3² el cuadrado es solo del 3, así que da −9.",
"Una raíz cúbica puede ser negativa, porque (−2) × (−2) × (−2) = −8. En una fracción, la potencia y la raíz se hacen arriba y abajo.",
"La notación científica sirve para números muy grandes o muy chicos: un número de 1 a menos de 10, por una potencia de 10. 45 000 = 4,5 × 10⁴ porque la coma se movió 4 lugares. 0,0003 = 3 × 10⁻⁴: el exponente es negativo porque el número es chico."],
ej:[E("(−4)³","−64","(−4) × (−4) = 16.","16 × (−4) = −64."),E("−6²","−36","No hay paréntesis: el cuadrado es solo del 6.","6 × 6 = 36, y el menos queda delante."),
E("∛(−27)","−3","(−3) × (−3) = 9.","9 × (−3) = −27."),E("√(9/16)","3/4","√9 = 3 y √16 = 4."),
E("(−2/3)³","−8/27","Arriba: 2³ = 8. Abajo: 3³ = 27.","Exponente impar: negativo."),
E("¿Cuánto vale n? 720 000 = 7,2 × 10ⁿ","5","De 7,2 a 720 000 la coma se mueve 5 lugares."),
E("¿Cuánto vale n? 0,0008 = 8 × 10ⁿ","−4","La coma se mueve 4 lugares hasta quedar detrás del 8.","El número es menor que 1: el exponente es −4.")],
ojo:[["−6² = 36","Eso sería (−6)². Sin paréntesis da −36."],["Contar los ceros en vez de los lugares: 720 000 = 7,2 × 10⁴.","Cuenta los lugares que se mueve la coma: son 5."]]});
leccion("potencias",3,{exp:[
"Muchas raíces no son exactas, pero se pueden simplificar. Busca un cuadrado perfecto (4, 9, 16, 25, 36…) que divida al número: √12 = √4 × √3 = 2√3.",
"Las raíces iguales se suman como si fueran manzanas: 2√3 + 5√3 = 7√3. Si son distintas, primero simplifica y mira si quedan iguales.",
"Racionalizar es quitar la raíz de abajo. Multiplica arriba y abajo por esa raíz: 6/√3 = 6√3/3 = 2√3.",
"Las reglas de los exponentes también sirven con letras: x³ · x² = x⁵."],
ej:[E("Simplifica √50.","5√2","50 = 25 × 2, y 25 es un cuadrado perfecto.","√25 = 5, así que da 5√2."),
E("Suma: 3√5 + 4√5","7√5","Son raíces iguales: 3 + 4 = 7."),
E("Suma y simplifica: √12 + √27","5√3","√12 = 2√3, porque 12 = 4 × 3.","√27 = 3√3, porque 27 = 9 × 3.","2√3 + 3√3 = 5√3."),
E("Racionaliza: 10/√5","2√5","Multiplica arriba y abajo por √5: 10√5/5.","10 ÷ 5 = 2. Queda 2√5."),
E("√2 × √18","6","Junta las raíces: √36.","√36 = 6."),
E("¿Cuánto vale n? x⁵ · x³ ÷ x² = xⁿ","6","Suma al multiplicar: 5 + 3 = 8.","Resta al dividir: 8 − 2 = 6."),
E("¿Cuánto vale n? (2 × 10³) × (4 × 10⁵) = 8 × 10ⁿ","8","Los números: 2 × 4 = 8.","Los exponentes de 10: 3 + 5 = 8."),
E("2⁻² × 2⁵","8","Misma base: suma los exponentes, −2 + 5 = 3.","2³ = 8.")],
ojo:[["√12 + √27 = √39","Las raíces no se suman por dentro. Simplifica primero."],["3√5 + 4√5 = 7√10","Lo de adentro no cambia: 7√5."]]});

leccion("razones",0,{exp:[
"Una razón compara dos cantidades. Si hay 6 niñas y 4 niños, la razón de niñas a niños es 6 : 4. Se lee «6 a 4» y también se escribe 6/4.",
"Se simplifica como una fracción: 6 : 4 es igual que 3 : 2. Por cada 3 niñas hay 2 niños. El orden importa: de niños a niñas sería 2 : 3.",
"Una proporción son dos razones iguales: 3 : 2 = 6 : 4. Para encontrar el número que falta, mira por cuánto se multiplicó un lado y haz lo mismo con el otro."],
ej:[E("En un curso hay 18 niñas y 12 niños. Escribe la razón de niñas a niños como fracción simple.","3/2","La razón es 18/12.","Los dos se dividen entre 6: 3/2."),
E("¿Qué número falta? 4 : 7 = 20 : ?","35","De 4 a 20 se multiplica por 5.","7 × 5 = 35.")],
ojo:[["4 : 7 = 20 : 23, sumando 16.","En una proporción se multiplica: 20 : 35."],["Cambiar el orden: escribir 12/18.","Primero va lo que se nombra primero: niñas a niños."]]});
leccion("razones",1,{exp:[
"Para repartir dinero en la razón 2 : 3, imagina 5 cajitas iguales: 2 para uno y 3 para el otro. Averigua cuánto va en cada cajita y multiplica.",barrasFr([2,5]),
"Para sumar o restar un porcentaje, calcula cuánto es ese porcentaje y después súmalo o réstalo.",
"El interés simple es lo que gana un ahorro. Si ahorras 100 Bs al 5 % al año, cada año ganas 5 Bs. En 3 años ganas 15 Bs. La cuenta es: ahorro × porcentaje × años ÷ 100."],
ej:[E("Reparten 60 Bs entre dos hermanos en la razón 2 : 3. ¿Cuántos Bs recibe el de la parte 3?","36","Son 2 + 3 = 5 partes.","Cada parte vale 60 ÷ 5 = 12 Bs.","3 × 12 = 36 Bs."),
E("Ahorras 400 Bs al 5 % de interés simple al año. ¿Cuántos Bs de interés ganas en 3 años?","60","En un año: 400 × 5 ÷ 100 = 20 Bs.","En 3 años: 20 × 3 = 60 Bs."),
E("¿Cuánto es 240 menos su 25 %?","180","El 25 % es la cuarta parte: 240 ÷ 4 = 60.","240 − 60 = 180."),
E("¿Qué número falta? 5 : 8 = 45 : ?","72","De 5 a 45 se multiplica por 9.","8 × 9 = 72."),
E("En un curso hay 16 niñas y 20 niños. Escribe la razón de niñas a niños como fracción simple.","4/5","Niñas primero: 16/20.","Divide arriba y abajo entre 4: 4/5.")],
ojo:[["Dividir 60 entre 3 para la parte de 3.","Se divide entre el total de partes, 2 + 3 = 5."],["Olvidar los años en el interés.","Lo que ganas en un año se multiplica por la cantidad de años."]]});
leccion("razones",2,{exp:[
"Repartir entre tres es igual que entre dos: suma todas las partes, averigua cuánto vale una y multiplica.",
"Una razón también puede comparar una parte con el total. Si 15 de 40 alumnos van a pie, la fracción es 15/40 = 3/8.",
"En el interés simple, el total es lo que pusiste más lo que ganaste. El porcentaje se calcula siempre sobre lo que pusiste al comienzo."],
ej:[E("Reparten 120 Bs en la razón 1 : 2 : 5. ¿Cuántos Bs es la parte mayor?","75","Son 1 + 2 + 5 = 8 partes.","Cada parte vale 120 ÷ 8 = 15 Bs.","La mayor: 5 × 15 = 75 Bs."),
E("Pones 500 Bs al 8 % de interés simple anual. ¿Cuántos Bs tienes en total después de 3 años?","620","Interés de un año: 500 × 8 ÷ 100 = 40 Bs.","En 3 años: 40 × 3 = 120 Bs.","Total: 500 + 120 = 620 Bs."),
E("De 200 alumnos, 75 van a pie. ¿Qué fracción va a pie? Simplifica.","3/8","75/200.","Divide arriba y abajo entre 25: 3/8."),
E("Reparten 90 Bs entre dos hermanos en la razón 4 : 5. ¿Cuántos Bs recibe el de la parte 4?","40","4 + 5 = 9 partes de 90 ÷ 9 = 10 Bs.","4 × 10 = 40 Bs."),
E("¿Qué número falta? 7 : 3 = 63 : ?","27","De 7 a 63 se multiplica por 9.","3 × 9 = 27.")],
ojo:[["Dar solo el interés cuando preguntan el total.","Suma lo que pusiste al comienzo."],["Comparar los que van a pie con los que no, si piden la fracción del curso.","Se compara con el total de alumnos."]]});
