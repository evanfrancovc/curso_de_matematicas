// Qué recordar en cada tema y curso (0 a 3), y de dónde sale: [origen, idea, idea, ...].
const BO="Plan de Bolivia",SI="Ampliación: programa de Singapur",RE="Repaso de un curso anterior";
const IDEAS={
 enteros:{
  0:["Adelanto: en el plan de Bolivia empieza en 6.º de primaria","Los números negativos están a la izquierda del cero en la recta numérica.","Sumar un positivo es avanzar a la derecha; restarlo, a la izquierda.","Restar un negativo es sumar: 5 − (−3) = 5 + 3."],
  1:[BO,"Ve de izquierda a derecha, de dos en dos números.","Restar un negativo es sumar: 5 − (−3) = 5 + 3.","Mismo signo: suma los números y deja el signo. Distinto signo: resta y deja el signo del mayor."],
  2:[BO,"En × y ÷: signos iguales dan positivo; signos distintos dan negativo.","Primero × y ÷; después + y −."],
  3:[RE,"Orden: corchetes y paréntesis, potencias, × y ÷, y al final + y −.","Un negativo al cuadrado da positivo; al cubo, negativo."]},
 operaciones:{
  0:[RE,"En la suma y la resta, pon unidades debajo de unidades.","Comprueba una división multiplicando: cociente × divisor."],
  1:[BO,"Para multiplicar por dos cifras, separa: 23 × 14 = 23 × 10 + 23 × 4.","Primero × y ÷; después + y −."],
  2:[BO,"Orden: paréntesis, × y ÷, y al final + y −.","Las × y ÷ seguidas se hacen de izquierda a derecha."],
  3:[RE,"Orden: paréntesis, potencias, × y ÷, y al final + y −.","Copia la operación entera en cada paso: así no pierdes signos."]},
 fracciones:{
  0:[BO,"Con el mismo denominador, suma o resta solo los numeradores.","Al sumar decimales, pon una coma debajo de la otra."],
  1:[RE,"Para sumar con denominadores distintos, busca primero uno común.","Para multiplicar: numerador por numerador y denominador por denominador."],
  2:[BO,"Dividir entre una fracción es multiplicar por ella dada la vuelta.","Al multiplicar decimales, cuenta cuántas cifras hay después de las comas."],
  3:[BO,"Primero paréntesis, después × y ÷, y al final + y −.","Simplifica antes de multiplicar: los números quedan más chicos."]},
 proporciones:{
  0:[BO,"Regla de tres: calcula primero cuánto vale uno y después multiplica.","50 % es la mitad, 25 % la cuarta parte y 10 % la décima parte."],
  1:[BO,"Directa: si una cantidad crece, la otra también. Calcula cuánto vale uno.","Inversa: si una crece, la otra baja. Multiplica y después divide.","Un porcentaje: multiplica por el número y divide entre 100."],
  2:[BO,"Descuento del 20 %: pagas el 80 %. Aumento del 20 %: pagas el 120 %.","Regla de tres compuesta: calcula cuánto hace una máquina en un día."],
  3:[RE,"Para volver al precio de antes, divide entre lo que pagaste en porcentaje y multiplica por 100.","Regla de tres compuesta: calcula cuánto hace uno en un día."]},
 comparar:{
  0:[BO,"Fracciones equivalentes: multiplica arriba y abajo por el mismo número.","De mixto a fracción: entero × denominador + numerador."],
  1:[BO,"El valor absoluto es la distancia al cero: |−7| = 7.","Es mayor el número que está más a la derecha en la recta."],
  2:[BO,"Para comparar fracciones, multiplica en cruz.","Un decimal que se repite es una fracción: 0,444… = 4/9 y 0,1515… = 15/99."],
  3:[BO,"Racional: se puede escribir como fracción. Irracional: sus decimales no terminan ni se repiten, como √2 o π.","Para comparar una raíz con un número, compara sus cuadrados."]},
 divisores:{
  0:[BO,"Un primo solo se divide entre 1 y él mismo: 2, 3, 5, 7, 11, 13…","Mínimo común múltiplo: todos los factores, con el exponente mayor.","Máximo común divisor: solo los factores que se repiten, con el exponente menor."],
  1:[RE,"¿Cuándo vuelven a coincidir? Mínimo común múltiplo.","¿En cuántos grupos iguales, como máximo? Máximo común divisor."],
  2:[SI,"Con tres números es igual: descompón los tres en primos.","Mínimo: todos los factores con el exponente mayor. Máximo: solo los comunes, con el menor."]},
 potencias:{
  0:[BO,"La base es el número que se repite y el exponente dice cuántas veces: 5³ = 5 × 5 × 5.","10⁴ es un 1 seguido de 4 ceros."],
  1:[BO,"Misma base: al multiplicar, suma los exponentes; al dividir, réstalos.","Potencia de una potencia: multiplica los exponentes.","Exponente 0: el resultado es 1. Exponente negativo: da la vuelta, 2⁻³ = 1/8.","La raíz es al revés: √49 = 7 porque 7 × 7 = 49."],
  2:[BO,"(−3)² = 9, pero −3² = −9: sin paréntesis, el exponente es solo del 3.","Notación científica: un número entre 1 y 10, por una potencia de 10."],
  3:[BO,"√12 = √4 × √3 = 2√3: busca un cuadrado que lo divida.","Solo se suman raíces iguales: 2√3 + 5√3 = 7√3.","Racionalizar es quitar la raíz de abajo: multiplica arriba y abajo por ella."]},
 razones:{
  0:[BO,"Una razón compara dos cantidades: 6 niñas y 4 niños es 6 : 4, o sea 3 : 2.","En una proporción, los dos números se multiplican por lo mismo."],
  1:[BO,"Para repartir en razón 2 : 3, son 5 partes. Calcula cuánto vale una.","Interés simple = ahorro × porcentaje × años ÷ 100."],
  2:[BO,"Para repartir entre tres, suma las tres partes.","Total = lo que pusiste + el interés."]},
 angulos:{
  0:[BO,"En un paralelogramo, los ángulos opuestos son iguales y los vecinos suman 180°.","Paralelas: no se cruzan. Perpendiculares: se cruzan a 90°."],
  1:[BO,"Complementarios suman 90°. Suplementarios suman 180°.","Los ángulos de un triángulo suman 180°; los de un cuadrilátero, 360°."],
  2:[BO,"Congruentes: misma forma y mismo tamaño. Semejantes: misma forma y lados proporcionales.","En un triángulo isósceles, los dos ángulos de la base son iguales."],
  3:[BO,"Suma los ángulos con x, iguala a 180 y despeja.","El ángulo exterior de un triángulo es la suma de los dos ángulos de adentro que no lo tocan."]},
 areas:{
  0:[BO,"Perímetro: la vuelta completa, en cm. Área: lo de adentro, en cm².","Rectángulo y paralelogramo: base × altura."],
  1:[BO,"Triángulo: base × altura ÷ 2.","Trapecio: (base mayor + base menor) × altura ÷ 2.","Área total de una caja: suma sus 6 caras."],
  2:[BO,"Circunferencia: 2 × π × radio. Círculo: π × radio × radio.","Rombo: diagonal × diagonal ÷ 2."],
  3:[BO,"Área total de un cuerpo: imagina que lo abres y suma todas sus caras.","Cilindro: dos círculos y un rectángulo que da la vuelta."]},
 volumen:{
  0:[BO,"El volumen dice cuántos cubitos caben. Caja: largo × ancho × alto.","1 dm³ = 1 litro. 1 m³ = 1000 litros."],
  1:[BO,"Caja: largo × ancho × alto. Si falta la altura, divide.","1000 cm³ = 1 litro."],
  2:[SI,"Prisma y cilindro: área de la base × altura.","El radio es la mitad del diámetro."],
  3:[BO,"Pirámide y cono: área de la base × altura ÷ 3.","Esfera: 4 × π × radio³ ÷ 3."]},
 plano:{
  0:[BO,"Un punto se escribe (x, y): primero hacia la derecha y después hacia arriba."],
  2:[BO,"x negativa: izquierda. y negativa: abajo.","Distancia entre puntos con la misma y: resta las x."],
  3:[BO,"Para dibujar una recta, da valores a x y calcula y.","En y = 2x + 3, el 2 es la pendiente y el 3 es donde corta al eje vertical."]},
 pitagoras:{
  2:["Adelanto: en el plan de Bolivia está en 2.º de secundaria","En un triángulo rectángulo: cateto² + cateto² = hipotenusa².","La hipotenusa es el lado más largo, frente al ángulo recto."],
  3:[BO,"Hipotenusa: suma los cuadrados. Cateto: resta los cuadrados. Al final, la raíz.","Seno: opuesto/hipotenusa. Coseno: vecino/hipotenusa. Tangente: opuesto/vecino."]},
 algebra:{
  2:[SI+". En el plan de Bolivia está en 2.º de secundaria","5x significa 5 por x.","Se juntan solo los términos parecidos: 3x + 2x = 5x, pero 3x + 2 se queda igual.","3(x + 2) = 3x + 6: multiplica los dos."],
  3:[BO,"Al multiplicar letras iguales, suma los exponentes; al dividir, réstalos.","Un menos delante del paréntesis cambia todos los signos de adentro.","Resto al dividir entre x − 2: pon 2 en lugar de x."]},
 ecuaciones:{
  2:[SI+". En el plan de Bolivia está en 2.º de secundaria","Una ecuación es una balanza: haz lo mismo en los dos lados.","Deshaz primero la suma o la resta; después la multiplicación.","Comprueba: pon tu x en la ecuación."],
  3:[BO,"Junta las x en un lado y los números en el otro.","En un problema, llama x a lo que te preguntan y escribe la ecuación.","Comprueba: pon tu x en la ecuación."]},
 medidas:{
  0:[BO,"En superficie, cada paso vale 100: 1 m² = 100 dm².","En volumen, cada paso vale 1000: 1 m³ = 1000 dm³ = 1000 litros."],
  1:[BO,"1 kg = 1000 g. 1 tonelada = 1000 kg.","1 arroba = 25 libras. 1 quintal = 4 arrobas = 100 libras."],
  2:[SI,"Distancia = velocidad × tiempo.","Velocidad = distancia ÷ tiempo. Tiempo = distancia ÷ velocidad."],
  3:[SI,"Escala 1 : 1000: 1 cm del mapa son 1000 cm de verdad, o sea 10 m."]},
 datos:{
  0:[BO,"Antes de leer un gráfico, mira cuánto vale cada línea o cada dibujo."],
  1:[BO,"La frecuencia es cuántas veces se repite un dato.","Promedio: suma todo y divide entre cuántos son."],
  2:[SI,"Media: suma y divide. Mediana: ordena y toma el del medio. Moda: el que más se repite."],
  3:[SI,"Probabilidad = casos buenos ÷ casos en total. Va de 0 (imposible) a 1 (seguro)."]}
};
