// Lecciones de geometría. Los dibujos usan las mismas funciones que los ejercicios (geometria.js del curso).
const rectas=()=>({w:180,h:50,p:[["l",14,12,46,12],["l",14,28,46,28],["t",30,42,"paralelas"],["l",76,20,106,20],["l",91,6,91,34],["t",91,42,"a 90°"],["l",136,28,166,12],["l",136,12,166,28],["t",150,42,"oblicuas"]]});
const cubitos=()=>fig(...[0,1,2].flatMap(c=>[0,1].map(f=>["p",[[14+c*22,30+f*20],[36+c*22,30+f*20],[36+c*22,50+f*20],[14+c*22,50+f*20]],"f"])),["p",[[14,30],[32,14],[98,14],[80,30]],"f"],["p",[[80,30],[98,14],[98,54],[80,70]],"f"],["l",36,30,54,14],["l",58,30,76,14],["l",80,50,98,34],["l",23,22,89,22],["l",89,22,89,62]);

leccion("angulos",0,{exp:[
"Un ángulo es la abertura entre dos líneas que salen de un punto. Se mide en grados (°). Una esquina de tu hoja mide 90°: es un ángulo recto. Una línea recta completa mide 180°.",abertura([60,120],["60°","120°"],true),
"Dos rectas de una hoja pueden ser paralelas (nunca se cruzan), perpendiculares (se cruzan a 90°) u oblicuas (se cruzan con otro ángulo).",rectas(),
"Los tres ángulos de un triángulo siempre suman 180°. Compruébalo: recorta un triángulo de papel, corta sus tres puntas y júntalas. Forman una línea recta.",
"Los cuadriláteros tienen 4 lados. El paralelogramo tiene dos pares de lados paralelos: sus ángulos opuestos son iguales y dos vecinos suman 180°. El cuadrado, el rectángulo, el rombo y el romboide son paralelogramos. El trapecio tiene un solo par de lados paralelos y el trapezoide, ninguno."],
ej:[E("En un paralelogramo, un ángulo mide 65°. ¿Cuántos grados mide el ángulo de al lado?","115",paralelogramo("","",["t",24,51,"65°"],["t",70,51,"?"]),"Dos ángulos vecinos suman 180°.","180 − 65 = 115."),
E("En un paralelogramo, un ángulo mide 72°. ¿Cuántos grados mide el ángulo opuesto?","72",paralelogramo("","",["t",24,51,"72°"],["t",89,22,"?"]),"Los ángulos opuestos son iguales."),
E("Tiene 4 lados iguales, pero sin ángulos rectos. ¿Qué cuadrilátero es?","Rombo","4 lados iguales: puede ser cuadrado o rombo.","El cuadrado tiene ángulos rectos. Este no: es un rombo."),
E("Se cruzan y forman 4 ángulos rectos. ¿Cómo son esas dos rectas de una hoja?","Perpendiculares","Se cruzan, así que no son paralelas.","Se cruzan a 90°: son perpendiculares."),
E("¿Cuántos grados mide el ángulo que falta en el triángulo?","70",triangulo(50,60,"50°","60°","?"),"Suma los que conoces: 50 + 60 = 110.","Hasta 180 faltan 180 − 110 = 70."),
E("Los dos ángulos están sobre una recta. ¿Cuántos grados mide el que falta?","55",abertura([125,55],["125°","?"],true),"Sobre una recta suman 180°.","180 − 125 = 55.")],
ojo:[["Un triángulo más grande tiene ángulos que suman más.","La suma es siempre 180°, sin importar el tamaño."],["Medir el dibujo con el transportador.","Usa los números escritos y las reglas."]]});
leccion("angulos",1,{exp:[
"Según su abertura, un ángulo es agudo (menos de 90°), recto (90°), obtuso (entre 90° y 180°) o llano (180°).",
"Dos ángulos son complementarios si juntos suman 90°, y suplementarios si suman 180°. Un truco: C de complemento y de «cuadrado», que tiene esquinas de 90°. S de suplemento y de «semicírculo», que mide 180°.",abertura([40,50,90],["40°","50°",""],true),
"Los ángulos de un triángulo suman 180°. Un cuadrilátero se parte en dos triángulos con una diagonal. Por eso los suyos suman 2 × 180 = 360°.",fig(["p",[[14,62],[96,68],[106,18],[34,10]],"f"],["l",14,62,106,18,"d"],["t",50,28,"180°"],["t",76,55,"180°"]),
"Los polígonos se nombran por su número de lados: pentágono (5), hexágono (6), heptágono (7), octágono (8), eneágono (9), decágono (10) y dodecágono (12)."],
ej:[E("¿Cuántos grados mide el ángulo que falta en el triángulo?","64",triangulo(38,78,"38°","78°","?"),"38 + 78 = 116.","180 − 116 = 64."),
E("Los dos ángulos están sobre una recta. ¿Cuántos grados mide el que falta?","132",abertura([48,132],["48°","?"],true),"Sobre una recta suman 180°.","180 − 48 = 132."),
E("¿Qué clase de ángulo es uno de 135°?","Obtuso","Es más que 90° y menos que 180°."),
E("¿Cuántos grados mide el complemento de 35°?","55","Los complementarios suman 90°.","90 − 35 = 55."),
E("¿Cuántos grados mide el suplemento de 35°?","145","Los suplementarios suman 180°.","180 − 35 = 145."),
E("Tres ángulos de un cuadrilátero miden 80°, 110° y 75°. ¿Cuántos grados mide el cuarto?","95","80 + 110 + 75 = 265.","360 − 265 = 95."),
E("¿Cómo se llama el polígono de 8 lados?","Octágono","«Octa» significa 8, como los 8 brazos de un pulpo (octópodo).")],
ojo:[["Confundir complemento con suplemento.","Complemento: hasta 90°. Suplemento: hasta 180°."],["Restar de 180° en un cuadrilátero.","Con cuatro lados suman 360°."]]});
leccion("angulos",2,{exp:[
"Por sus lados, un triángulo es equilátero (3 iguales), isósceles (2 iguales) o escaleno (ninguno igual). En el isósceles, los dos ángulos de la base también son iguales.",triangulo(65,65,"65°","65°","50°"),
"Dos triángulos son congruentes si son copias exactas. No hace falta comparar todo: basta con los tres lados (LLL), dos lados y el ángulo que forman (LAL), o un lado y sus dos ángulos (ALA).",
"Son semejantes si tienen la misma forma pero otro tamaño, como una foto ampliada. Todos los lados se multiplican por el mismo número.",
"Dentro de un triángulo hay cuatro puntos con nombre. Las medianas van de un vértice al medio del lado opuesto y se cortan en el baricentro. Las bisectrices parten los ángulos en dos y se cortan en el incentro. Las alturas caen a 90° sobre los lados y se cortan en el ortocentro. Las mediatrices cruzan a 90° el medio de los lados y se cortan en el circuncentro.",
"Desde un vértice, un polígono de n lados se parte en n − 2 triángulos. Por eso sus ángulos suman (n − 2) × 180°."],
ej:[E("Dos triángulos son semejantes. Los lados de 4 cm y 7 cm del pequeño corresponden a 12 cm y ? cm del grande. ¿Qué número falta?","21","De 4 a 12 se multiplica por 3.","7 × 3 = 21."),
E("El triángulo es isósceles y sus ángulos de la base son iguales. ¿Cuántos grados mide cada uno?","70",triangulo(70,70,"?","?","40°"),"Para los dos quedan 180 − 40 = 140.","140 ÷ 2 = 70."),
E("El punto B está en el segmento AC. AB mide 9 cm y AC mide 23 cm. ¿Cuántos cm mide BC?","14",{w:120,h:34,p:[["l",10,14,110,14],["c",10,14,2.4,"n"],["c",49,14,2.4,"n"],["c",110,14,2.4,"n"],["t",10,26,"A"],["t",49,26,"B"],["t",110,26,"C"]]},"AC es AB más BC.","23 − 9 = 14."),
E("M es el punto medio de AB y AM mide 17 cm. ¿Cuántos cm mide AB?","34","El punto medio parte en dos mitades iguales.","2 × 17 = 34."),
E("¿Cómo se llama el punto donde se cortan las tres bisectrices de un triángulo?","Incentro","Las bisectrices parten los ángulos en dos.","Su punto es el incentro, el centro del círculo que cabe adentro."),
E("Si dos triángulos tienen iguales dos lados y el ángulo que forman, ¿qué criterio dice que son congruentes?","LAL","Lado, Ángulo en el medio, Lado: LAL."),
E("Los lados de un triángulo miden 8, 8 y 5 cm. ¿Qué clase de triángulo es?","Isósceles","Hay dos lados iguales y uno distinto."),
E("¿Cuántos grados suman los ángulos de adentro de un polígono de 6 lados?","720","Salen 6 − 2 = 4 triángulos.","4 × 180 = 720."),
E("¿Cuántos grados mide cada ángulo de adentro de un polígono regular de 6 lados?","120","Todos suman 4 × 180 = 720.","Regular: todos iguales. 720 ÷ 6 = 120.")],
ojo:[["En los semejantes, sumar: de 4 a 12 hay 8 más, entonces 7 + 8 = 15.","Se multiplica: 7 × 3 = 21."],["Restar 180 − 40 y dejar 140 en cada ángulo.","140 es para los dos. Divide entre 2."]]});
leccion("angulos",3,{exp:[
"Aquí se juntan la geometría y el álgebra. Escribe lo que suman los ángulos como una ecuación y despeja x.",
"Lo que necesitas recordar: un triángulo suma 180°, sobre una recta suman 180°, y en un triángulo rectángulo los dos ángulos agudos suman 90°.",
"El ángulo exterior se forma al alargar un lado. Es igual a la suma de los dos ángulos de adentro que no lo tocan.",fig(["p",[[10,62],[78,62],[48,10]],"f"],["l",78,62,114,62],["t",30,55,"50°"],["t",48,33,"60°"],["t",94,52,"110°"]),
"En el dibujo, 50 + 60 = 110. Tiene sentido: el ángulo que falta adentro es 70°, y 180 − 70 = 110.",
"En triángulos semejantes, busca primero por cuánto se multiplicó un lado y usa el mismo número en los demás."],
ej:[E("Los ángulos de un triángulo miden 2x, 3x y 4x. ¿Cuántos grados vale x?","20","Suman 180: 2x + 3x + 4x = 180.","9x = 180, así que x = 180 ÷ 9 = 20.","Comprueba: 40 + 60 + 80 = 180."),
E("Dos ángulos de adentro de un triángulo miden 45° y 70°. ¿Cuántos grados mide el ángulo exterior del tercer vértice?","115","El exterior es la suma de los otros dos: 45 + 70 = 115."),
E("Sobre una recta hay dos ángulos: (3x + 15)° y 90°. ¿Cuánto vale x?","25",abertura([90,90],["3x+15","90°"],true),"Suman 180: 3x + 15 + 90 = 180.","3x = 180 − 105 = 75.","75 ÷ 3 = 25."),
E("Un triángulo rectángulo tiene un ángulo de 28°. ¿Cuántos grados mide el otro ángulo agudo?","62",triangulo(90,28,"","28°","?"),"El recto ya usa 90°. Quedan 90 para los otros dos.","90 − 28 = 62."),
E("Dos triángulos son semejantes. Los lados de 6 cm y 9 cm del pequeño corresponden a 24 cm y ? cm del grande. ¿Qué número falta?","36","24 ÷ 6 = 4: el grande es 4 veces el pequeño.","9 × 4 = 36.")],
ojo:[["Responder con el ángulo cuando preguntan x.","Lee otra vez la pregunta: x no siempre es el ángulo entero."],["Exterior = 180 − 45 − 70.","Eso da el ángulo de adentro, 65°. El exterior es 45 + 70."]]});

leccion("areas",0,{exp:[
"El perímetro es lo que mide el borde: imagina que caminas alrededor de una cancha. Se mide en cm o en m.",
"El área es lo que cubre la superficie: imagina que pones baldosas en el piso. Se mide en cuadraditos, por ejemplo cm².",fig(...[0,1,2,3].flatMap(c=>[0,1,2].map(f=>["p",[[20+c*20,10+f*20],[40+c*20,10+f*20],[40+c*20,30+f*20],[20+c*20,30+f*20]],"f"]))),
"Este rectángulo tiene 3 filas de 4 cuadraditos: 3 × 4 = 12. Por eso el área del rectángulo es base por altura. En el cuadrado es lado por lado.",
"Un paralelogramo se vuelve rectángulo si cortas el triángulo de un lado y lo pegas al otro. Su área también es base por altura. La altura es la línea que cae recta, no el lado inclinado.",paralelogramo("base","alto")],
ej:[E("¿Cuántos cm mide el perímetro del rectángulo?","26",rectangulo(8,5,"8 cm","5 cm"),"Hay dos lados de 8 y dos de 5.","8 + 5 + 8 + 5 = 26."),
E("¿Cuántos cm² mide el área del rectángulo?","40",rectangulo(8,5,"8 cm","5 cm"),"Base por altura: 8 × 5 = 40."),
E("¿Cuántos cm² mide el área de un cuadrado de 9 cm de lado?","81","Lado por lado: 9 × 9 = 81."),
E("¿Cuántos cm² mide el área del paralelogramo?","84",paralelogramo("12 cm","7 cm"),"Base por altura: 12 × 7 = 84."),
E("Un cuadrado tiene 36 cm de perímetro. ¿Cuántos cm mide cada lado?","9","Los 4 lados son iguales: 36 ÷ 4 = 9."),
E("Un rectángulo tiene 48 cm² de área y 8 cm de base. ¿Cuántos cm mide su altura?","6","Base por altura da 48. Entonces 48 ÷ 8 = 6.")],
ojo:[["Sumar solo dos lados para el perímetro.","Son cuatro lados, aunque el dibujo muestre dos medidas."],["Dar el área en cm.","El área va en cm², porque cuentas cuadraditos."]]});
leccion("areas",1,{exp:[
"Un triángulo es la mitad de un paralelogramo con la misma base y altura. Por eso su área es base × altura ÷ 2.",triAltura("base","alto"),
"Dos trapecios iguales, uno dado la vuelta, forman un paralelogramo. Su base mide lo que suman las dos bases. Entonces el área de uno es (base mayor + base menor) × altura ÷ 2.",
"Una figura en L se puede ver como un rectángulo grande al que le falta una esquina. Calcula el grande y resta la esquina.",
"El área total de una caja es el papel que hace falta para forrarla. Tiene 6 caras: arriba y abajo, adelante y atrás, y los dos costados. En el cubo, las 6 caras son cuadrados iguales."],
ej:[E("¿Cuántos cm² mide el área del triángulo?","30",triAltura("10 cm","6 cm"),"Base por altura: 10 × 6 = 60.","La mitad: 60 ÷ 2 = 30."),
E("¿Cuántos cm² mide el área del trapecio?","80",trapecio("12 cm","8 cm","8 cm"),"Suma las bases: 12 + 8 = 20.","Por la altura: 20 × 8 = 160.","La mitad: 160 ÷ 2 = 80."),
E("¿Cuántos cm² mide el área del paralelogramo?","55",paralelogramo("11 cm","5 cm"),"Base por altura: 11 × 5 = 55."),
E("¿Cuántos cm mide el perímetro de un hexágono regular de 7 cm de lado?","42","Regular: sus 6 lados son iguales.","6 × 7 = 42."),
E("Todos los ángulos son rectos y las medidas están en cm. ¿Cuántos cm² mide el área?","68",fig(["p",[[18,66],[88,66],[88,38],[54,38],[54,8],[18,8]],"f"],["p",[[54,8],[88,8],[88,38]],"d"],["t",53,75,"10"],["t",9,37,"8"],["t",71,16,"4"],["t",97,23,"3"]),"Rectángulo grande: 10 × 8 = 80.","Esquina que falta: 4 × 3 = 12.","80 − 12 = 68."),
E("¿Cuántos cm² mide el área total de un cubo de 5 cm de arista?","150","Una cara: 5 × 5 = 25.","Seis caras: 6 × 25 = 150."),
E("¿Cuántos cm² mide el área total de la caja, con sus 6 caras?","94",caja("5 cm","4 cm","3 cm"),"Las tres caras distintas: 5 × 4 = 20, 5 × 3 = 15 y 4 × 3 = 12.","Suman 20 + 15 + 12 = 47.","Cada una se repite: 2 × 47 = 94.")],
ojo:[["Olvidar dividir entre 2 en el triángulo.","Es la mitad del paralelogramo."],["Contar solo 3 caras en la caja.","Cada cara que ves tiene otra igual detrás."]]});
leccion("areas",2,{exp:[
"En un círculo, el radio va del centro al borde. El diámetro cruza todo el círculo por el centro y mide dos radios.",circulo("radio"),
"Si das la vuelta a cualquier objeto redondo con un hilo y divides esa medida entre el diámetro, siempre sale un poco más de 3. Ese número es π (pi), cerca de 3,14.",
"Por eso la circunferencia, que es el borde, mide π × diámetro, o sea 2 × π × radio.",
"El área, que es lo de adentro, es π × radio × radio. Imagina el círculo cortado en porciones finas de pizza, puestas una hacia arriba y otra hacia abajo. Casi forman un rectángulo de alto radio y de base media circunferencia.",
"El rombo es la mitad del rectángulo que lo encierra. Su área es diagonal × diagonal ÷ 2."],
ej:[E("¿Cuántos cm² mide el área del círculo? Usa π = 3,14.","78,5",circulo("5 cm"),"Radio por radio: 5 × 5 = 25.","Por π: 3,14 × 25 = 78,5."),
E("¿Cuántos cm mide la circunferencia? Usa π = 3,14.","25,12",circulo("4 cm"),"El diámetro es 2 × 4 = 8.","3,14 × 8 = 25,12."),
E("La línea que cruza el círculo es su diámetro. ¿Cuántos cm mide la circunferencia? Usa π = 3,14.","31,4",circulo("10 cm",true),"Ya tienes el diámetro: no lo multipliques por 2.","3,14 × 10 = 31,4."),
E("Las diagonales de un rombo miden 16 cm y 10 cm. ¿Cuántos cm² mide su área?","80",rombo("16 cm","10 cm"),"16 × 10 = 160.","La mitad: 160 ÷ 2 = 80."),
E("¿Cuántos cm² mide el área del trapecio?","84",trapecio("13 cm","8 cm","8 cm"),"13 + 8 = 21.","21 × 8 ÷ 2 = 84."),
E("¿Cuántos cm² mide el área del triángulo?","54",triAltura("12 cm","9 cm"),"12 × 9 = 108.","108 ÷ 2 = 54."),
E("¿Cuántos cm mide el perímetro de un octágono regular de 6 cm de lado?","48","Son 8 lados iguales: 8 × 6 = 48."),
E("Todos los ángulos son rectos y las medidas están en cm. ¿Cuántos cm² mide el área?","93",fig(["p",[[18,66],[88,66],[88,38],[54,38],[54,8],[18,8]],"f"],["p",[[54,8],[88,8],[88,38]],"d"],["t",53,75,"12"],["t",9,37,"9"],["t",71,16,"5"],["t",97,23,"3"]),"Rectángulo grande: 12 × 9 = 108.","Esquina que falta: 5 × 3 = 15.","108 − 15 = 93.")],
ojo:[["Área del círculo de radio 5: 3,14 × 10.","5² es 5 × 5 = 25, no 10."],["Confundir borde con interior.","Circunferencia: en cm. Área: en cm²."]]});
leccion("areas",3,{exp:[
"Muchas figuras se arman sumando o restando otras. El área que queda entre un cuadrado y un círculo es cuadrado menos círculo.",
"Para el área de un cuerpo, imagina que lo abres y lo extiendes sobre la mesa. El cilindro se abre en dos círculos (las tapas) y un rectángulo. Ese rectángulo tiene de largo la circunferencia y de alto la altura.",{w:120,h:66,p:[["p",[[8,22],[112,22],[112,44],[8,44]],"f"],["c",30,11,10,"f"],["c",30,55,10,"f"],["t",64,33,"2 × π × radio"]]},
"La pirámide de base cuadrada se abre en un cuadrado y cuatro triángulos.",
"Si agrandas todos los lados por 3, el área crece 3 × 3 = 9 veces, porque crece en los dos sentidos."],
ej:[E("El círculo toca los cuatro lados de un cuadrado de 10 cm. ¿Cuántos cm² mide lo que queda entre los dos? Usa π = 3,14.","21,5",fig(["p",[[26,6],[94,6],[94,74],[26,74]],"f"],["c",60,40,34,"b"]),"Cuadrado: 10 × 10 = 100.","El radio es la mitad del lado: 5. Círculo: 3,14 × 25 = 78,5.","100 − 78,5 = 21,5."),
E("¿Cuántos cm² mide el área total del cilindro, con sus dos tapas? Usa π = 3,14.","188,4",cilindro("3 cm","7 cm"),"Dos tapas: 2 × 3,14 × 9 = 56,52.","Costado: 2 × 3,14 × 3 × 7 = 131,88.","56,52 + 131,88 = 188,4."),
E("¿Cuántos cm² mide el área de medio círculo de 4 cm de radio? Usa π = 3,14.","25,12","Círculo entero: 3,14 × 16 = 50,24.","La mitad: 50,24 ÷ 2 = 25,12."),
E("Una pirámide tiene base cuadrada de 6 cm. Cada cara triangular tiene 10 cm de altura. ¿Cuántos cm² mide su área total?","156","Base: 6 × 6 = 36.","Una cara: 6 × 10 ÷ 2 = 30. Cuatro caras: 4 × 30 = 120.","36 + 120 = 156."),
E("¿Cuántos cm² mide el área total de la caja, con sus 6 caras?","108",caja("6 cm","4 cm","3 cm"),"Tres caras distintas: 6 × 4 = 24, 6 × 3 = 18 y 4 × 3 = 12.","24 + 18 + 12 = 54, y 2 × 54 = 108."),
E("Un cuadrado tiene 7 cm² de área. Si cada lado se multiplica por 3, ¿cuántos cm² tendrá?","63","El área crece 3 × 3 = 9 veces.","7 × 9 = 63.")],
ojo:[["Lado por 3, entonces área por 3.","Crece a lo ancho y a lo alto: por 9."],["Usar el lado del cuadrado como radio.","El lado es el diámetro del círculo. El radio es la mitad."]]});

leccion("volumen",0,{exp:[
"El volumen es el espacio que ocupa un cuerpo. Se mide contando cubitos: un cubito de 1 cm por lado es 1 cm³.",cubitos(),
"En esta caja caben 3 cubitos a lo largo, 2 a lo ancho y 2 pisos. Un piso tiene 3 × 2 = 6 y dos pisos tienen 12. Por eso el volumen es largo × ancho × alto.",
"El volumen también dice cuánto líquido cabe. En un cubo de 1 dm por lado (10 cm) cabe justo 1 litro: 1 dm³ = 1 litro. En 1 m³ caben 1000 litros."],
ej:[E("¿Cuántos cm³ mide el volumen de la caja?","72",caja("6 cm","4 cm","3 cm"),"Un piso: 6 × 4 = 24.","Por 3 de alto: 24 × 3 = 72."),
E("¿Cuántos cm³ mide el volumen de un cubo de 5 cm de arista?","125","La arista es cada borde del cubo. Todas miden 5.","5 × 5 = 25 y 25 × 5 = 125."),
E("Armas una caja con cubitos de 1 cm³: 4 a lo largo, 3 a lo ancho y 5 pisos. ¿Cuántos cubitos usas?","60","En cada piso: 4 × 3 = 12.","En 5 pisos: 12 × 5 = 60."),
E("¿Cuántos litros caben en 8 dm³?","8","1 dm³ es 1 litro."),
E("Un tanque tiene 3 m³. ¿Cuántos litros le caben?","3000","1 m³ son 1000 litros.","3 × 1000 = 3000.")],
ojo:[["Sumar 6 + 4 + 3.","Se multiplica: cada piso se repite tantas veces como el alto."],["Contar solo los cubitos que se ven.","También hay cubitos atrás y adentro."]]});
leccion("volumen",1,{exp:[
"El volumen de una caja es largo × ancho × alto. Si conoces el volumen y la base, puedes hallar la altura al revés: volumen ÷ (largo × ancho).",
"Un litro son 1000 cm³. Para saber cuántos litros caben en una pecera, calcula los cm³ y divide entre 1000.",
"Los cuerpos tienen caras (los lados planos, contando las bases), aristas (las líneas donde se juntan dos caras) y vértices (las puntas). Una caja tiene 6 caras, 12 aristas y 8 vértices.",caja("largo","ancho","alto"),
"Un prisma tiene dos bases iguales, una frente a otra. Una pirámide tiene una sola base y termina en punta. Para comprobar, usa esta regla: caras + vértices = aristas + 2."],
ej:[E("¿Cuántos cm³ mide el volumen de la caja?","280",caja("8 cm","5 cm","7 cm"),"8 × 5 = 40.","40 × 7 = 280."),
E("¿Cuántos cm³ mide el volumen de un cubo de 6 cm de arista?","216","6 × 6 = 36 y 36 × 6 = 216."),
E("Una caja tiene 240 cm³ de volumen. Su base mide 8 cm por 5 cm. ¿Cuántos cm mide su altura?","6","Área de la base: 8 × 5 = 40.","240 ÷ 40 = 6."),
E("Una pecera mide 50 cm de largo, 30 de ancho y 40 de alto. ¿Cuántos litros caben?","60","50 × 30 × 40 = 60000 cm³.","60000 ÷ 1000 = 60 litros."),
E("¿Cuántas aristas tiene un prisma triangular?","9","Cada base es un triángulo: 3 + 3 = 6 aristas.","Entre las bases hay otras 3. Total: 9."),
E("¿Cuántos vértices tiene una pirámide de base cuadrada?","5","4 en la base y 1 en la punta.")],
ojo:[["Olvidar las bases al contar caras.","Un prisma triangular tiene 3 lados y 2 bases: 5 caras."],["Dividir entre 100 para pasar a litros.","1 litro son 1000 cm³."]]});
leccion("volumen",2,{exp:[
"Hay una idea que sirve para todos los prismas y para el cilindro: el volumen es el área de la base por la altura. Es como apilar muchas hojas iguales.",cilindro("radio","alto"),
"En una caja, la base es un rectángulo. En un prisma triangular, es un triángulo: base × altura ÷ 2. En un cilindro, es un círculo: π × radio × radio.",
"Cuidado: en el prisma triangular hay dos alturas. Una es la del triángulo y otra es el largo del prisma."],
ej:[E("¿Cuántos cm³ mide el volumen del cilindro? Usa π = 3,14.","141,3",cilindro("3 cm","5 cm"),"Base: 3,14 × 3 × 3 = 28,26.","Por la altura: 28,26 × 5 = 141,3."),
E("Un prisma mide 10 cm de largo. Su base es un triángulo de 6 cm de base y 4 cm de altura. ¿Cuántos cm³ mide su volumen?","120","Área del triángulo: 6 × 4 ÷ 2 = 12.","Por el largo: 12 × 10 = 120."),
E("Una pecera mide 60 cm de largo, 20 de ancho y 30 de alto. ¿Cuántos litros caben?","36","60 × 20 × 30 = 36000 cm³.","36000 ÷ 1000 = 36 litros."),
E("Una caja tiene 210 cm³ de volumen. Su base mide 7 cm por 5 cm. ¿Cuántos cm mide su altura?","6","7 × 5 = 35.","210 ÷ 35 = 6.")],
ojo:[["Olvidar el ÷ 2 en el prisma triangular.","Su base es un triángulo, la mitad de un rectángulo."],["Usar el diámetro en lugar del radio.","Si te dan el diámetro, divídelo entre 2."]]});
leccion("volumen",3,{exp:[
"Los cuerpos que terminan en punta ocupan un tercio del cuerpo recto con la misma base y altura. Si llenas un cono con arena, necesitas 3 conos para llenar el cilindro.",
"Entonces: volumen del cono = π × radio² × altura ÷ 3. Volumen de la pirámide = área de la base × altura ÷ 3.",fig(["p",[[26,66],[60,8],[94,66]],"f"],["e",60,66,34,8,"f"],["l",60,8,60,66,"d"],["t",74,46,"alto"],["l",60,66,94,66]),
"La esfera es una pelota perfecta. Su volumen es 4 × π × radio³ ÷ 3.",
"Si agrandas todas las aristas por 2, el volumen crece 2 × 2 × 2 = 8 veces, porque crece en tres sentidos."],
ej:[E("¿Cuántos cm³ mide el volumen del cilindro? Usa π = 3,14.","376,8",cilindro("4 cm","7,5 cm"),"Base: 3,14 × 16 = 50,24.","50,24 × 7,5 = 376,8."),
E("¿Cuántos cm³ mide el volumen de un cono de 5 cm de radio y 6 cm de altura? Usa π = 3,14.","157","Cilindro: 3,14 × 25 × 6 = 471.","Un tercio: 471 ÷ 3 = 157."),
E("Una pirámide tiene base cuadrada de 4 cm de lado y 9 cm de altura. ¿Cuántos cm³ mide su volumen?","48","Base: 4 × 4 = 16.","16 × 9 = 144 y 144 ÷ 3 = 48."),
E("¿Cuántos cm³ mide el volumen de una esfera de 3 cm de radio? Usa π = 3,14.","113,04","Radio al cubo: 3 × 3 × 3 = 27.","4 × 3,14 × 27 = 339,12.","339,12 ÷ 3 = 113,04."),
E("¿Cuántas caras tiene un prisma hexagonal?","8","6 lados y 2 bases: 6 + 2 = 8."),
E("Un cubo tiene 5 cm³ de volumen. Si cada arista se multiplica por 2, ¿cuántos cm³ tendrá?","40","Crece 2 × 2 × 2 = 8 veces.","5 × 8 = 40.")],
ojo:[["Olvidar el ÷ 3 en conos y pirámides.","Si termina en punta, es un tercio."],["3³ = 9","Es 3 × 3 × 3 = 27."]]});

leccion("plano",0,{exp:[
"El plano cartesiano sirve para decir exactamente dónde está algo, como las filas y los asientos de un cine.",
"Tiene dos líneas con números, los ejes. El que va acostado es el eje x y el que va parado es el eje y. Se cruzan en el cero.",plano([[4,3,"P"]],6,true),
"Cada punto tiene dos números, por ejemplo P(4, 3). El primero es la x: avanza 4 a la derecha. El segundo es la y: sube 3. Primero se camina y después se sube la escalera."],
ej:[E("Cada cuadrito vale 1. ¿Cuál es la x del punto B?","5",plano([[1,4,"A"],[5,2,"B"],[3,6,"C"]],6,true),"Desde el cero, avanza hasta quedar justo debajo de B.","Contaste 5 cuadritos: x = 5."),
E("Cada cuadrito vale 1. ¿Cuál es la y del punto A?","4",plano([[1,4,"A"],[5,2,"B"],[3,6,"C"]],6,true),"Desde el eje de abajo, sube hasta A.","Son 4 cuadritos: y = 4."),
E("Cada cuadrito vale 1. ¿Qué punto está en (3, 6)?","C",plano([[1,4,"A"],[5,2,"B"],[3,6,"C"]],6,true),"Avanza 3 a la derecha.","Sube 6: llegas a C.")],
ojo:[["Confundir (3, 6) con (6, 3).","El orden importa: primero la x (derecha), después la y (arriba)."],["Empezar a contar en 1.","Se empieza en el cero, donde se cruzan los ejes."]]});
leccion("plano",2,{exp:[
"Ahora los ejes siguen hacia el otro lado del cero. A la izquierda la x es negativa y hacia abajo la y es negativa.",plano([[3,2,"A"],[-2,4,"B"],[-4,-3,"C"],[1,-4,"D"]],5),
"Los ejes parten el plano en cuatro cuadrantes. Se cuentan al revés que el reloj, desde arriba a la derecha: primero (+, +), segundo (−, +), tercero (−, −) y cuarto (+, −).",
"Si dos puntos tienen la misma y, están en una línea acostada y su distancia es la resta de las x. Si tienen la misma x, restas las y.",
"Moverse a la derecha suma en la x. Moverse abajo resta en la y."],
ej:[E("Cada cuadrito vale 1. ¿Qué punto está en (−2, 4)?","B",plano([[3,2,"A"],[-2,4,"B"],[-4,-3,"C"],[1,-4,"D"]],5),"x = −2: dos a la izquierda.","y = 4: cuatro arriba. Es B."),
E("Cada cuadrito vale 1. ¿Cuál es la y del punto C?","−3",plano([[3,2,"A"],[-2,4,"B"],[-4,-3,"C"],[1,-4,"D"]],5),"C está debajo del eje x: su y es negativa.","Son 3 cuadritos: −3."),
E("¿En qué cuadrante está el punto (5, −7)?","Cuarto","x positiva: a la derecha. y negativa: abajo.","Abajo a la derecha es el cuarto."),
E("¿Qué distancia hay entre (−3, 5) y (4, 5)?","7","La y es la misma: 5.","Resta las x: 4 − (−3) = 4 + 3 = 7."),
E("¿Qué distancia hay entre (2, −6) y (2, −1)?","5","La x es la misma: 2.","Resta las y: −1 − (−6) = −1 + 6 = 5."),
E("El punto (−4, 2) se mueve 3 a la derecha y 6 abajo. ¿Cuál es su nueva y?","−4","Moverse a la derecha solo cambia la x.","Bajar 6 resta en la y: 2 − 6 = −4.")],
ojo:[["Distancia entre −3 y 4: 4 − 3 = 1.","De −3 a 0 hay 3 y de 0 a 4 hay 4: son 7."],["Contar los cuadrantes como el reloj.","Van al revés: el segundo está arriba a la izquierda."]]});
leccion("plano",3,{exp:[
"Una ecuación como y = 2x + 1 es una máquina: metes una x y sale una y. Si x = 0, sale 1. Si x = 1, sale 3. Si x = 2, sale 5. Al marcar esos puntos, quedan en línea recta.",(()=>{const f=plano([[0,1,"A"],[1,3,"B"],[2,5,"C"]],6);f.p.filter(q=>q[0]==="t").forEach((q,i)=>{q[1]=68+6*i;q[2]=35-12*i});f.p.push(["l",42,70,75,4]);return f})(),
"El número que multiplica a la x es la pendiente: lo que sube la recta por cada paso a la derecha. Aquí sube 2. Si es negativa, la recta baja.",
"El número suelto dice dónde corta la recta al eje vertical, porque ahí x vale 0. Aquí corta en 1.",
"Con dos puntos, la pendiente es lo que cambia la y entre lo que cambia la x. Y la distancia entre ellos es la hipotenusa de un triángulo rectángulo: se halla con el teorema de Pitágoras."],
ej:[E("En la recta y = 3x − 5, ¿cuánto vale y cuando x = −2?","−11","Cambia x por −2: 3 × (−2) − 5.","−6 − 5 = −11."),
E("¿En qué valor de y corta al eje vertical la recta y = −2x + 7?","7","En el eje vertical x = 0: −2 × 0 + 7 = 7."),
E("¿Cuánto vale la pendiente de la recta y = −2x + 7?","−2","Es el número que multiplica a x."),
E("Una recta pasa por (1, 2) y (4, 11). ¿Cuánto vale su pendiente?","3","La y cambia 11 − 2 = 9.","La x cambia 4 − 1 = 3.","9 ÷ 3 = 3."),
E("¿Qué distancia hay entre (−1, 2) y (5, 10)?","10","Cambio en x: 5 − (−1) = 6. Cambio en y: 10 − 2 = 8.","6² + 8² = 36 + 64 = 100.","√100 = 10.")],
ojo:[["Pendiente = cambio de x ÷ cambio de y.","Es al revés: lo que sube (y) entre lo que avanza (x)."],["En y = 3x − 5, decir que corta en 5.","El signo cuenta: corta en −5."]]});

leccion("pitagoras",2,{exp:[
"Un triángulo rectángulo tiene un ángulo de 90°. Los dos lados que forman ese ángulo son los catetos. El lado que está enfrente, el más largo, es la hipotenusa.",recto("cateto","cateto",""),
"El teorema de Pitágoras dice: si dibujas un cuadrado sobre cada lado, el área del cuadrado de la hipotenusa es igual a la suma de los otros dos. En números: cateto² + cateto² = hipotenusa².",
"Prueba con 3, 4 y 5: 9 + 16 = 25, y 25 es 5². ¡Funciona!",
"Para hallar la hipotenusa, suma los cuadrados y saca la raíz. Para hallar un cateto, resta los cuadrados y saca la raíz.",
"También sirve al revés: si los cuadrados de los dos lados cortos suman el cuadrado del largo, el triángulo es rectángulo."],
ej:[E("¿Cuántos cm mide la hipotenusa del triángulo rectángulo?","10",recto("8 cm","6 cm","?"),"8² + 6² = 64 + 36 = 100.","√100 = 10."),
E("¿Cuántos cm mide el cateto que falta?","5",recto("12 cm","?","13 cm"),"Falta un cateto: se resta. 13² − 12² = 169 − 144 = 25.","√25 = 5."),
E("Un rectángulo mide 15 cm por 8 cm. ¿Cuántos cm mide su diagonal?","17",(()=>{const f=rectangulo(15,8,"15 cm","8 cm");const [a,,c]=f.p[0][1];f.p.push(["l",...a,...c,"d"]);return f})(),"La diagonal forma un triángulo rectángulo con los lados.","15² + 8² = 225 + 64 = 289.","√289 = 17."),
E("¿Es rectángulo un triángulo de lados 5, 12 y 14 cm?","No","5² + 12² = 25 + 144 = 169.","14² = 196. No son iguales: no es rectángulo."),
E("Una escalera de 25 dm se apoya en una pared. Su pie está a 7 dm de la pared. ¿A cuántos dm de altura llega?","24","La escalera es la hipotenusa. La pared es un cateto: se resta.","25² − 7² = 625 − 49 = 576.","√576 = 24.")],
ojo:[["Hipotenusa = 8 + 6 = 14.","Se suman los cuadrados, no los lados. Da 10."],["Sumar siempre.","Si ya tienes la hipotenusa y buscas un cateto, resta."]]});
leccion("pitagoras",3,{exp:[
"Repasa: cateto² + cateto² = hipotenusa². Con eso hallas un lado si conoces los otros dos.",
"La trigonometría relaciona los lados con los ángulos. Elige un ángulo agudo, por ejemplo A. El cateto opuesto está enfrente de A. El cateto vecino toca a A. La hipotenusa es el lado más largo.",Object.assign(fig(["p",[[14,64],[96,64],[96,10]],"f"],["p",[[96,64],[88,64],[88,56],[96,56]],""],["t",37,57,"A"],["t",55,74,"vecino"],["t",123,38,"opuesto"],["t",32,21,"hipotenusa"]),{w:150}),
"Hay tres razones: seno = opuesto ÷ hipotenusa, coseno = vecino ÷ hipotenusa, tangente = opuesto ÷ vecino.",
"Para un mismo ángulo siempre dan lo mismo, aunque el triángulo sea grande o chico, porque son triángulos semejantes. Por eso, si sabes el seno y la hipotenusa, puedes hallar el cateto opuesto multiplicando."],
ej:(()=>{const tr=(a,b,c)=>fig(["p",[[14,64],[96,64],[96,10]],"f"],["p",[[96,64],[88,64],[88,56],[96,56]],""],["t",37,57,"A"],["t",55,74,a],["t",108,38,b],["t",46,31,c]);return[
E("¿Cuánto vale el seno del ángulo A? Escribe una fracción.","3/5",tr("4","3","5"),"El lado de enfrente de A mide 3.","Opuesto ÷ hipotenusa: 3/5."),
E("¿Cuánto vale el coseno del ángulo A? Escribe una fracción.","4/5",tr("4","3","5"),"El cateto que toca a A mide 4.","Vecino ÷ hipotenusa: 4/5."),
E("¿Cuánto vale la tangente del ángulo A? Escribe una fracción.","3/4",tr("4","3","5"),"Opuesto ÷ vecino: 3/4."),
E("En un triángulo rectángulo, sen A = 5/13 y la hipotenusa mide 39 cm. ¿Cuántos cm mide el cateto opuesto a A?","15","Opuesto = hipotenusa × seno.","39 ÷ 13 = 3 y 3 × 5 = 15."),
E("¿Cuántos cm mide la hipotenusa del triángulo rectángulo?","15",recto("12 cm","9 cm","?"),"144 + 81 = 225.","√225 = 15."),
E("¿Cuántos cm mide el cateto que falta?","21",recto("20 cm","?","29 cm"),"841 − 400 = 441.","√441 = 21."),
E("Una escalera de 17 dm se apoya en una pared. Su pie está a 8 dm de la pared. ¿A cuántos dm de altura llega?","15","289 − 64 = 225.","√225 = 15."),
E("Un triángulo isósceles tiene dos lados de 13 cm y una base de 10 cm. ¿Cuántos cm mide su altura?","12",fig(["p",[[30,70],[90,70],[60,8]],"f"],["l",60,8,60,70,"d"],["t",30,36,"13 cm"],["t",45,63,"5 cm"],["t",68,48,"?"]),"La altura parte la base en dos: 10 ÷ 2 = 5.","13² − 5² = 169 − 25 = 144.","√144 = 12."),
E("Los catetos de un triángulo rectángulo miden 0,6 m y 0,8 m. ¿Cuántos metros mide la hipotenusa?","1","0,6² = 0,36 y 0,8² = 0,64.","0,36 + 0,64 = 1.","√1 = 1.")]})(),
ojo:[["Confundir opuesto con vecino.","Pon el dedo en el ángulo A: el lado que no lo toca es el opuesto."],["Usar toda la base en el isósceles.","La altura la parte en dos: se usa la mitad."]]});
