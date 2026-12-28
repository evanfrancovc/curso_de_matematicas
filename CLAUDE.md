# Curso de Matemáticas: guía para agentes

Las reglas completas están en el `CLAUDE.md` del repositorio de la página principal (`<usuario>.github.io`, del mismo dueño que este). **Léelo antes de cambiar algo.** La hoja de ruta (`HOJA_DE_RUTA.md`) y el traspaso (`docs/TRASPASO.md`) están en ese mismo repositorio.

## Lo propio de este curso

- `ejercicios.js` crea los ejercicios e `index.html` los muestra e imprime.
- Las respuestas se calculan con fracciones exactas (`F`), no con decimales.
- La misma semilla debe dar la misma hoja. Si cambias un generador, avisa que las hojas ya impresas con ese número pueden cambiar.
- Los niveles van de 0 a 3: 5.º y 6.º de primaria, 1.º y 2.º de secundaria.
- Después de un cambio, genera muchas tandas por tema y nivel y comprueba las respuestas de otra forma. Revisa que ningún enunciado se corte en la hoja.
- El examen está en el repositorio de la página principal (`examen.html`, `examen.js`); aquí `examen.html` solo lleva allá. Solo muestra lo que manda la función del servidor `examen`, que lleva su propia copia de `ejercicios.js`. Si cambias un generador, avisa: la función se actualiza aparte. El navegador nunca decide la nota.
- Récords y rondas se guardan por alumno con `comun/v1/avance.js` de la página principal: `localStorage` con el prefijo `mate:` y `progress` con `course = "matematicas"`. El alumno queda fijo en su curso.

## Lo mínimo, si no puedes abrir las reglas completas

- Habla en español sencillo. "👨" marca lo que decide el papá.
- Este repositorio es público: sin claves secretas, contraseñas, nombres, correos ni datos de usuarios.
- Pregunta antes de cambiar la base de datos, borrar, instalar o publicar. Publica solo lo probado.
- Si aparece una herramienta nueva e importante, propone un material corto para `aprende/` en la página principal (máximo uno por fase).
