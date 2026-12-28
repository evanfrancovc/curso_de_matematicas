// Lecciones de medidas, gráficos, estadística y probabilidad.
const semana=(l,tope,paso)=>barras(DIAS5.map((d,i)=>[d,l[i]]),tope,paso);
leccion("medidas",0,{exp:[
"Medir es comparar con una unidad. Para que todos entendamos lo mismo usamos el metro, el litro y el kilo.",
"En las longitudes, cada escalón vale 10: 1 m = 10 dm = 100 cm. En las áreas, cada escalón vale 10 × 10 = 100, porque un cuadrado crece a lo ancho y a lo alto. En los volúmenes vale 10 × 10 × 10 = 1000.",fig(...[...Array(11)].flatMap((_,i)=>[["l",25+i*7,5,25+i*7,75,"g"],["l",25,5+i*7,95,5+i*7,"g"]]),["p",[[25,5],[95,5],[95,75],[25,75]],""],["p",[[25,5],[32,5],[32,12],[25,12]],"b"]),
"El cuadrado grande es 1 dm². El pintado es 1 cm². Cuenta: caben 10 filas de 10, o sea 100.",
"Otras medidas útiles: 1 hectárea = 10000 m² (una cancha grande y un poco más), 1 dm³ = 1 litro y 1 m³ = 1000 litros.",
"De una unidad grande a una chica, multiplica. De una chica a una grande, divide."],
ej:[E("¿Cuántos dm² son 7 m²?","700","1 m² = 100 dm².","De grande a chica se multiplica: 7 × 100 = 700."),
E("¿Cuántos m² son 500 dm²?","5","100 dm² hacen 1 m².","De chica a grande se divide: 500 ÷ 100 = 5."),
E("¿Cuántos cm³ son 4 dm³?","4000","1 dm³ = 1000 cm³.","4 × 1000 = 4000."),
E("¿Cuántos m² son 3 hectáreas?","30000","1 hectárea = 10000 m².","3 × 10000 = 30000."),
E("¿Cuántos litros son 6000 cm³?","6","1000 cm³ hacen 1 litro.","6000 ÷ 1000 = 6."),
E("Un vaso llena 1/4 de litro. ¿Cuántos litros llenan 20 vasos?","5","4 vasos hacen 1 litro.","20 ÷ 4 = 5.")],
ojo:[["1 m² = 10 dm²","Es 10 de ancho por 10 de alto: 100 dm²."],["Multiplicar siempre.","Si pasas a una unidad más grande, el número se hace más chico: divide."]]});
leccion("medidas",1,{exp:[
"Para la masa: 1 tonelada = 1000 kg y 1 kg = 1000 g. Para los líquidos: 1 litro = 1000 mL.",
"En los mercados de Bolivia también se usan el quintal, la arroba y la libra: 1 quintal = 4 arrobas = 100 libras, y 1 arroba = 25 libras.",
"El tiempo no va de 10 en 10: 1 hora = 60 minutos, 1 minuto = 60 segundos y 1 semana = 7 días.",
"La regla es siempre la misma: de una unidad grande a una chica se multiplica, y de una chica a una grande se divide."],
ej:[E("¿Cuántos g son 6 kg?","6000","1 kg = 1000 g.","6 × 1000 = 6000."),
E("¿Cuántas arrobas son 8 quintales?","32","1 quintal = 4 arrobas.","8 × 4 = 32."),
E("¿Cuántas arrobas son 150 libras?","6","25 libras hacen 1 arroba.","150 ÷ 25 = 6."),
E("¿Cuántas horas son 240 minutos?","4","60 minutos hacen 1 hora.","240 ÷ 60 = 4."),
E("3 kg de papa cuestan 18 Bs. ¿Cuántos gramos compras con 6 Bs?","1000","Un kilo cuesta 18 ÷ 3 = 6 Bs.","Con 6 Bs compras 1 kg, que son 1000 g."),
E("¿Cuántos minutos son 3 h y 25 min?","205","3 × 60 = 180.","180 + 25 = 205.")],
ojo:[["2 h y 30 min = 230 minutos","Una hora tiene 60: 2 × 60 + 30 = 150."],["Confundir arroba y quintal.","El quintal es el grande: tiene 4 arrobas."]]});
leccion("medidas",2,{exp:[
"La velocidad dice cuánto avanzas en cada unidad de tiempo. 60 km/h significa 60 kilómetros en cada hora.",
"De ahí salen tres cuentas: distancia = velocidad × tiempo, velocidad = distancia ÷ tiempo, y tiempo = distancia ÷ velocidad. No hace falta memorizarlas: piensa cuántos kilómetros avanza en una hora.",
"Para pasar de m/s a km/h, multiplica por 3,6. ¿Por qué? En una hora hay 3600 segundos, y 3600 metros son 3,6 km.",
"Un caudal es la misma idea con líquidos: litros por minuto."],
ej:[E("Un bus va a 65 km/h. ¿Cuántos km recorre en 4 horas?","260","Cada hora avanza 65 km.","65 × 4 = 260."),
E("Un camión recorre 280 km en 4 horas. ¿Cuál es su velocidad media en km/h?","70","Reparte los km entre las horas: 280 ÷ 4 = 70."),
E("¿Cuántas horas tardas en recorrer 240 km a 80 km/h?","3","¿Cuántas veces cabe 80 en 240?","240 ÷ 80 = 3."),
E("¿Cuántos km/h son 15 m/s?","54","15 × 3,6 = 54."),
E("Un grifo llena 72 litros en 8 minutos. ¿Cuántos litros llena por minuto?","9","72 ÷ 8 = 9.")],
ojo:[["Tiempo = distancia × velocidad","Revisa si tiene sentido: 240 km a 80 km/h no pueden ser miles de horas. Se divide."],["Dividir entre 3,6 para pasar a km/h.","El número en km/h es más grande: se multiplica."]]});
leccion("medidas",3,{exp:[
"Un mapa es un dibujo achicado. La escala 1 : 50 000 dice que 1 cm del mapa son 50 000 cm de verdad.",
"Como 100 cm son 1 m, esos 50 000 cm son 500 m. Hazlo siempre primero: averigua cuántos metros vale 1 cm del mapa.",{w:120,h:44,p:[["l",20,12,60,12],["l",20,8,20,16],["l",60,8,60,16],["t",88,12,"1 cm"],["l",20,30,60,30],["l",20,26,20,34],["l",60,26,60,34],["t",88,30,"500 m"]]},
"Del mapa a la realidad se multiplica. De la realidad al mapa se divide.",
"Si dos buses salen del mismo lugar en sentidos opuestos, cada hora se separan lo que avanzan los dos juntos. Por eso se suman las velocidades."],
ej:[E("En un mapa a escala 1 : 50 000, dos lugares están a 6 cm. ¿Cuántos metros hay de verdad?","3000","1 cm del mapa son 50000 cm, o sea 50000 ÷ 100 = 500 m.","6 × 500 = 3000."),
E("Un camino mide 400 m. ¿Cuántos cm mide en un mapa a escala 1 : 2 000?","20","1 cm del mapa son 2000 ÷ 100 = 20 m.","400 ÷ 20 = 20."),
E("Dos buses salen del mismo lugar en sentidos opuestos, a 55 y 70 km/h. ¿A cuántos km están después de 3 horas?","375","Cada hora se separan 55 + 70 = 125 km.","125 × 3 = 375.")],
ojo:[["6 cm a escala 1 : 50 000 son 300 000 m.","Son 300 000 cm. Divide entre 100: 3000 m."],["Restar las velocidades cuando van en sentidos opuestos.","Se alejan los dos: se suman."]]});

leccion("datos",0,{exp:[
"Un gráfico cuenta algo con un dibujo. En uno de barras, la altura de cada barra dice cuánto hay. Para leerla, pon el dedo en la punta de la barra y sigue recto hasta los números de la izquierda.",semana([6,2,8,4,10],12,4),
"Antes de leer, mira de cuánto en cuánto van los números. Aquí van de 4 en 4. Si una barra termina a mitad de camino entre 4 y 8, vale 6.",
"En un pictograma, cada dibujito vale una cantidad. Si cada ★ vale 5 niños, entonces ★★★ son 15 niños."],
ej:[E("Libros prestados por día (X es miércoles). ¿Cuántos se prestaron el miércoles?","8",semana([6,2,8,4,10],12,4),"Busca la barra X.","Su punta llega a la línea del 8."),
E("Libros prestados por día (X es miércoles). ¿Cuántos se prestaron en toda la semana?","30",semana([6,2,8,4,10],12,4),"Lee las cinco barras: 6, 2, 8, 4 y 10.","6 + 2 + 8 + 4 + 10 = 30."),
E("Libros prestados por día (X es miércoles). ¿Cuántos más hubo en el mejor día que en el peor?","8",semana([6,2,8,4,10],12,4),"La más alta es 10 y la más baja es 2.","10 − 2 = 8."),
E("En un pictograma, cada ★ vale 5 niños. ¿Cuántos niños son ★★★★?","20","Hay 4 estrellas.","4 × 5 = 20."),
E("En un pictograma, cada ★ vale 10 niños. ¿Cuántas ★ dibujas para 70 niños?","7","70 ÷ 10 = 7.")],
ojo:[["Contar las líneas en lugar de leer los números.","Cada línea puede valer 2, 4 o más."],["Decir que ★★★★ son 4 niños.","Mira cuánto vale cada estrella."]]});
leccion("datos",1,{exp:[
"La frecuencia es cuántas veces aparece un dato. Un truco: tacha cada dato cuando lo cuentes, para no saltarte ninguno.",
"Cuando hay muchos datos distintos, se juntan en grupos. En el grupo de 10 a 19 entran el 10, el 19 y todos los de en medio.",
"En un gráfico circular, el círculo entero es el total. Si una parte ocupa 1/4 o el 25 %, es la cuarta parte de todos.",fig(["c",60,40,34,"f"],["p",[[60,40],[60,6],[72.9,8.6],[84,16],[91.4,27.1],[94,40]],"b"],["t",75,28,"1/4"],["t",49,50,"3/4"]),
"El diagrama de tallo y hojas ahorra escribir. En 2 | 1 4 7, el tallo 2 son las decenas y las hojas son las unidades: 21, 24 y 27.",
"El promedio es lo que tocaría a cada uno si repartieras todo en partes iguales: suma y divide entre cuántos son."],
ej:[E("Notas: 5, 7, 3, 5, 8, 5, 9, 2, 5, 6. ¿Cuál es la frecuencia de la nota 5?","4","Cuenta los cincos uno por uno.","Aparecen 4 veces."),
E("Edades: 12, 25, 31, 20, 18, 29, 44, 23, 35. ¿Cuántas van en el grupo de 20 a 29?","4","Entran 25, 20, 29 y 23. El 20 y el 29 también valen."),
E("En un gráfico circular, el fútbol ocupa el 25 % del círculo. Se preguntó a 80 niños. ¿Cuántos eligieron fútbol?","20","25 % es la cuarta parte.","80 ÷ 4 = 20."),
E("Diagrama de tallo y hojas: 3 | 0 2 5 8. ¿Cuál es el dato mayor?","38","Las decenas son 3 y la hoja mayor es 8."),
E("¿Cuál es el promedio de 8, 12, 9, 11?","10","Suma: 8 + 12 + 9 + 11 = 40.","Son 4 datos: 40 ÷ 4 = 10."),
E("Libros prestados por día (X es miércoles). ¿Cuántos se prestaron el jueves?","25",semana([10,20,15,25,5],30,10),"La barra J termina a mitad de camino entre 20 y 30.","La mitad es 25."),
E("En un pictograma, cada ★ vale 20 niños. ¿Cuántos niños son ★★★★★?","100","5 × 20 = 100."),
E("En un pictograma, cada ★ vale 5 niños. ¿Cuántas ★ dibujas para 45 niños?","9","45 ÷ 5 = 9.")],
ojo:[["Decir que la frecuencia de la nota 5 es 5.","La frecuencia es cuántas veces sale, no la nota."],["Olvidar los extremos de un grupo.","En «de 20 a 29» cuentan el 20 y el 29."]]});
leccion("datos",2,{exp:[
"Hay tres formas de resumir muchos datos con un solo número.",
"El promedio o media: suma todo y divide entre la cantidad de datos. Es como poner todo en una bolsa y repartir en partes iguales.",semana([4,9,5,7,5],10,2),
"Aquí los datos son 4, 9, 5, 7 y 5. Suman 30 y el promedio es 30 ÷ 5 = 6. Las barras altas compensan a las bajas.",
"La mediana es el dato del medio, pero primero hay que ordenar. Si la cantidad de datos es par, quedan dos en el medio: su promedio es la mediana.",
"La moda es el dato que más se repite."],
ej:[E("¿Cuál es el promedio de 14, 9, 12, 15, 10?","12","Suma: 14 + 9 + 12 + 15 + 10 = 60.","60 ÷ 5 = 12."),
E("¿Cuál es la mediana de 21, 4, 13, 8, 17?","13","Ordena: 4, 8, 13, 17, 21.","El tercero queda en el medio: 13."),
E("¿Cuál es la mediana de 9, 3, 14, 6?","7,5","Ordena: 3, 6, 9, 14.","En el medio están 6 y 9.","(6 + 9) ÷ 2 = 7,5."),
E("¿Cuál es la moda de 6, 11, 8, 11, 3, 11, 8?","11","El 11 aparece 3 veces y el 8 solo 2.")],
ojo:[["Buscar la mediana sin ordenar.","Primero ordena de menor a mayor."],["Decir que la moda es 3 porque se repite 3 veces.","La moda es el dato que se repite, el 11."]]});
leccion("datos",3,{exp:[
"La probabilidad mide qué tan posible es algo. Va de 0 (imposible) a 1 (seguro). Se calcula así: casos buenos ÷ casos en total, si todos tienen la misma oportunidad.",
"En una bolsa con 3 bolitas rojas y 5 azules hay 8 en total. La probabilidad de roja es 3/8.",{w:120,h:34,p:[...[0,1,2].map(i=>["c",12+i*14,16,5.5,"b"]),...[3,4,5,6,7].map(i=>["c",12+i*14,16,5.5,""])]},
"La probabilidad de que algo no pase es todo lo demás: 1 menos la probabilidad de que pase.",
"Si varias personas tienen la misma nota, no sumes solo las notas distintas. Multiplica cada nota por cuántos la sacaron, suma todo y divide entre el total de personas."],
ej:[E("Una bolsa tiene 4 bolitas rojas y 6 azules. ¿Qué probabilidad hay de sacar una roja? Escribe una fracción.","2/5","En total hay 4 + 6 = 10.","Casos buenos entre total: 4/10 = 2/5."),
E("Una bolsa tiene 3 bolitas rojas, 5 azules y 2 verdes. ¿Qué probabilidad hay de que NO salga verde?","4/5","En total hay 3 + 5 + 2 = 10.","No son verdes 3 + 5 = 8.","8/10 = 4/5."),
E("Lanzas un dado de 6 caras. ¿Qué probabilidad hay de sacar un número primo?","1/2","Los primos del dado son 2, 3 y 5: 3 caras.","3/6 = 1/2. El 1 no es primo."),
E("Notas: 2 alumnos sacaron 5, 3 sacaron 6 y 5 sacaron 7. ¿Cuál es el promedio? Si no es exacto, escribe una fracción.","63/10","2 × 5 = 10, 3 × 6 = 18 y 5 × 7 = 35.","10 + 18 + 35 = 63.","Son 2 + 3 + 5 = 10 alumnos: 63/10."),
E("¿Cuál es el promedio de 7, 12, 9, 10, 8, 14?","10","7 + 12 + 9 + 10 + 8 + 14 = 60.","60 ÷ 6 = 10.")],
ojo:[["Probabilidad de roja = 4/6, comparando rojas con azules.","Se compara con el total: 4/10."],["Promedio de notas = (5 + 6 + 7) ÷ 3.","Hay más alumnos con 7: cada nota cuenta tantas veces como alumnos la sacaron."]]});
