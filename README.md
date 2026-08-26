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

## Ejecutar localmente

```bash
npm run dev
```

## Verificar

```bash
npm run check
```

La verificación confirma cinco universos visualmente distintos, quince recuerdos completos, IDs únicos, selección persistente, resultado observable y la presencia de elementos básicos de accesibilidad y diseño responsive.

## Publicar

El proyecto es estático y puede importarse directamente en Vercel sin configuración adicional.
