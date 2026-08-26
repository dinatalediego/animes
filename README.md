# Archivo de lo imposible

Una experiencia web en forma de museo nocturno para volver a quince momentos inolvidables de:

- One Piece
- Naruto
- Dragon Ball
- Avatar: La leyenda de Aang
- Death Note

## La experiencia

La página está organizada en cinco salas. Cada una permite recorrer tres recuerdos mediante una línea de tiempo y leer cuatro capas: qué ocurrió, por qué importa, qué emoción concentra y qué permanece después de la escena. El inventario final conecta los quince momentos y permite saltar directamente a cualquiera de ellos.

Cada serie tiene una dirección propia —paleta, tipografía, textura, geometría y ritmo— sin abandonar la identidad del museo. La experiencia cierra el ciclo **dato → decisión → resultado**: el visitante recorre los momentos, elige uno como esencial en cada sala y ve sus cinco elecciones reunidas en un archivo personal. Las elecciones se conservan únicamente en el dispositivo mediante `localStorage`.

No usa citas ni fotogramas oficiales. La narración es original y la pieza visual principal es un homenaje editorial, no una reproducción de escenas de las series.

## El archivo prohibido

La portada pública conserva el museo existente y añade una entrada independiente en /login. Tras la pregunta “¿Eres Cristian?”, una sesión válida abre /game: cinco expedientes jugables, uno por universo, con una decisión inicial de misterio, una rama crítica, humor, una trivia canónica y un veredicto observable de 0 a 6 puntos.

El mejor resultado de cada serie se conserva solo en el navegador. La contraseña nunca vive en el repositorio: el servidor compara su hash y entrega una cookie de sesión firmada, HttpOnly y válida durante doce horas. El acceso también limita intentos repetidos por instancia.

Para configurarlo en Vercel se requieren tres variables privadas:

- GAME_USERNAME: nombre de acceso.
- GAME_PASSWORD_HASH: SHA-256 de la contraseña elegida.
- SESSION_SECRET: cadena aleatoria de al menos 32 caracteres.

El hash puede obtenerse localmente con:

    node -e "const {createHash}=require('crypto'); console.log(createHash('sha256').update(process.argv[1]).digest('hex'))" "TU_CONTRASEÑA"

## Ejecutar localmente

```bash
npm run dev
```

## Verificar

```bash
npm run check
```

La verificación confirma el museo público, cinco árboles privados, sus rutas y trivias, el veredicto persistente y la firma y alteración de sesiones.

## Publicar

El frontend y las funciones Node están preparados para Vercel. Antes de publicar el acceso privado deben configurarse las tres variables anteriores.
