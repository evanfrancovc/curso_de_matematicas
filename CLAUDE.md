# Curso de Matemáticas: guía para agentes

Las reglas completas están en el `CLAUDE.md` del repositorio de la página principal (`<usuario>.github.io`, del mismo dueño que este). **Léelo antes de cambiar algo.** La hoja de ruta (`HOJA_DE_RUTA.md`) y el traspaso (`docs/TRASPASO.md`) están en ese mismo repositorio.

## Lo propio de este curso

- `ejercicios.js` crea los 4 temas de siempre y arma las tandas. Los otros 13 temas se suman a `TEMAS` desde `numeros.js`, `geometria.js` (con el formato de los dibujos), `algebra.js` y `datos.js`. `explicaciones.js` dice qué recordar en cada tema y de dónde sale. `index.html` lo muestra e imprime.
- `lecciones/` tiene la lección de cada tema y curso, que se ve antes de practicar, y `enlaces.js` las páginas para profundizar. Un ejemplo usa las mismas palabras que el ejercicio del generador: si cambias uno, cambia el otro y vuelve a comprobar su respuesta. Los enlaces se leen antes de agregarlos.
- Cada entrada de `TEMAS` es `[título, función, niveles, grupo]`. Si agregas un tema, agrega también su texto en `explicaciones.js`, su lección y sus enlaces en `lecciones/`, y su nombre en `RONDAS`, en el `index.html` de la página principal. No cambies la clave de un tema: el avance la usa.
- Un ejercicio con `op` tiene opciones y su respuesta `a` es un texto; solo una opción puede ser válida. `pais` marca lo que no sale del plan de Bolivia.
- Las respuestas se calculan con fracciones exactas (`F`), no con decimales.
- La misma semilla debe dar la misma hoja. Si cambias un generador, avisa que las hojas ya impresas con ese número pueden cambiar.
- Los niveles van de 0 a 3: 5.º y 6.º de primaria, 1.º y 2.º de secundaria.
- Después de un cambio, genera muchas tandas por tema y nivel y comprueba las respuestas de otra forma. Revisa que ningún enunciado se corte en la hoja.
- El examen está en el repositorio de la página principal (`examen.html`, `examen.js`); aquí `examen.html` solo lleva allá. Solo muestra lo que manda la función del servidor `examen`, que lleva su propia copia de los generadores (`matematicas.js`). Si cambias un generador, avisa: la función se actualiza aparte. El navegador nunca decide la nota.
- Récords y rondas se guardan por alumno con `comun/v1/avance.js` de la página principal: `localStorage` con el prefijo `mate:` y `progress` con `course = "matematicas"`. Con su cuenta, el alumno empieza siempre en su curso y puede practicar en los demás (decisión del 👨); cada récord y ronda guarda en qué curso fue.
- `manual.html` es el manual para quien usa el curso (alumnos y papás); su estilo está en `comun/v1/manual.css` de la página principal. Si cambias un botón, una pantalla o una regla del curso, corrige también el manual. Cabe en dos hojas.

## Lo mínimo, si no puedes abrir las reglas completas

- Habla en español sencillo. "👨" marca lo que decide el papá.
- Este repositorio es público: sin claves secretas, contraseñas, nombres, correos ni datos de usuarios.
- Pregunta antes de cambiar la base de datos, borrar, instalar o publicar. Publica solo lo probado.
- Si aparece una herramienta nueva e importante, propone un material corto para `aprende/` en la página principal (máximo uno por fase).
