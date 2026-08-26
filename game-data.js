globalThis.ANIME_GAME = [
  {
    id: "one-piece",
    name: "One Piece",
    seal: "OP",
    accent: "#e6b85c",
    soft: "#ffe1a0",
    intro: "El Gobierno Mundial ha perdido un expediente. Naturalmente, te acusa antes de buscarlo.",
    nodes: {
      start: {
        kind: "Umbral de misterio",
        title: "La invitación que nunca llegó",
        body: "Una paloma entrega una credencial del Gobierno Mundial a tu nombre. Tiene acceso total, una mancha de salsa y una nota: «No confíes en el narrador». ¿Qué haces?",
        options: [
          { label: "La quemo y declaro la guerra con innecesaria elegancia.", tag: "Voluntad de D.", score: 2, next: "freedom", reaction: "La bandera tiembla. También el presupuesto de protocolo." },
          { label: "Acepto el cargo para filtrar archivos desde dentro.", tag: "Robin con Excel", score: 2, next: "system", reaction: "Una decisión peligrosamente adulta para alguien rodeado de piratas." },
          { label: "Pregunto primero si el puesto incluye buffet.", tag: "Pirata de RR. HH.", score: 0, next: "chaos", reaction: "Luffy aprueba tu método. Recursos Humanos abandona el barco." },
        ],
      },
      freedom: {
        kind: "Crítica desbloqueada",
        title: "Libertad, pero ¿para quién?",
        body: "La serie celebra romper cadenas, aunque sus héroes también dejan islas dependiendo de figuras excepcionales. ¿Qué lectura resiste mejor?",
        options: [
          { label: "La libertad es ética cuando crea vínculos, no cuando evita responsabilidades.", tag: "Lectura equilibrada", score: 2, next: "trivia", reaction: "Buena respuesta: distingue aventura de simple impunidad." },
          { label: "Si Luffy sonríe, toda consecuencia queda legalmente anulada.", tag: "Devoción pirata", score: 1, next: "trivia", reaction: "El tribunal acepta tu argumento porque nadie quiere discutir con un emperador." },
          { label: "Todo es propaganda marítima y el Going Merry era un taxi.", tag: "Cinismo premium", score: 0, next: "trivia", reaction: "Has herido a un barco. Eso es difícil incluso para este universo." },
        ],
      },
      system: {
        kind: "Crítica desbloqueada",
        title: "Un mundo enorme paga intereses",
        body: "La construcción política es inmensa; el ritmo, también. ¿Cuándo la espera deja de ser misterio y empieza a ser deuda narrativa?",
        options: [
          { label: "Cuando la expansión ya no cambia la decisión de los personajes.", tag: "Editor del Grand Line", score: 2, next: "trivia", reaction: "Crítica precisa: tamaño no siempre significa profundidad." },
          { label: "Nunca. Otros mil episodios son apenas el prólogo.", tag: "Contrato vitalicio", score: 1, next: "trivia", reaction: "Oda guarda tu comentario para revelarlo en 2039." },
          { label: "En cuanto aparece un flashback dentro de otro flashback.", tag: "Trauma recursivo", score: 1, next: "trivia", reaction: "El flashback recuerda cuando tú dijiste esto." },
        ],
      },
      chaos: {
        kind: "Crítica desbloqueada",
        title: "La suerte también usa sombrero",
        body: "Luffy convierte intuición, azar y voluntad en método. ¿Eso debilita la tensión o define la lógica emocional de la obra?",
        options: [
          { label: "Funciona si la victoria exige una pérdida o una transformación real.", tag: "Caos con factura", score: 2, next: "trivia", reaction: "El azar queda absuelto, pero deberá pagar daños." },
          { label: "La lógica es comer, gritar y golpear más fuerte.", tag: "Método Mugiwara", score: 1, next: "trivia", reaction: "Rechazado por la academia; aprobado por nueve tripulantes." },
          { label: "La tensión murió y revivió en el siguiente arco.", tag: "Crítico resucitado", score: 0, next: "trivia", reaction: "Una acusación severa, pronunciada desde una isla con forma de pastel." },
        ],
      },
      trivia: {
        kind: "Trivia de archivo",
        title: "Declaración de guerra",
        body: "En Enies Lobby, ¿qué quema Sogeking para convertir el rescate de Robin en una declaración contra el mundo?",
        options: [
          { label: "La bandera del Gobierno Mundial.", tag: "Impacto directo", score: 2, next: "result", reaction: "Correcto. Un símbolo arde y la escena cambia de escala moral." },
          { label: "Los planos de Pluton.", tag: "Documento equivocado", score: 0, next: "result", reaction: "Esos planos tienen otro incendio y otro responsable. Cerca, pero no." },
          { label: "La puerta de la justicia.", tag: "Arquitectura hostil", score: 0, next: "result", reaction: "Difícil quemar una puerta de ese tamaño incluso con presupuesto shōnen." },
        ],
      },
    },
    ranks: [
      { min: 0, title: "Turista del East Blue", verdict: "Sobreviviste por carisma, hambre y una preocupante confianza en los atajos." },
      { min: 3, title: "Cronista de la Gran Ruta", verdict: "Lees la aventura y también las grietas políticas que deja a su paso." },
      { min: 6, title: "Arqueólogo del Siglo Vacío", verdict: "Cristian, el Gobierno Mundial ya eliminó tu nombre de tres documentos." },
    ],
  },
  {
    id: "naruto",
    name: "Naruto",
    seal: "火",
    accent: "#e67a4a",
    soft: "#ffc09f",
    intro: "Konoha necesita resolver un conflicto milenario antes de la cena. Sospechosamente, te eligió a ti.",
    nodes: {
      start: {
        kind: "Umbral de misterio",
        title: "El pergamino que sabe tu nombre",
        body: "Un pergamino prohibido asegura que puedes romper el ciclo de odio. La última línea añade: «Trae ramen». ¿Cuál es tu primera técnica?",
        options: [
          { label: "Escucho al enemigo antes de lanzar el discurso final.", tag: "Diplomacia shinobi", score: 2, next: "cycle", reaction: "El presupuesto de explosiones cae 40 %. El de flashbacks sube 90 %." },
          { label: "Creo mil clones para auditar el sistema de aldeas.", tag: "Hokage operativo", score: 2, next: "legacy", reaction: "Por primera vez un jutsu encuentra uso administrativo legítimo." },
          { label: "Invito ramen y confío en que el trauma se explique solo.", tag: "Terapia Ichiraku", score: 0, next: "ramen", reaction: "No es medicina basada en evidencia, pero tiene caldo." },
        ],
      },
      cycle: {
        kind: "Crítica desbloqueada",
        title: "Hablar también necesita consecuencias",
        body: "Naruto humaniza al enemigo y rompe ciclos, pero algunas conversiones son vertiginosas. ¿Dónde está el límite del célebre Talk no Jutsu?",
        options: [
          { label: "Convencer es creíble cuando el rival ya llevaba una contradicción interna.", tag: "Empatía con estructura", score: 2, next: "trivia", reaction: "Exacto: una conversación culmina un conflicto; no debería inventarlo." },
          { label: "Una buena música triste rehabilita a cualquiera.", tag: "Redención instantánea", score: 1, next: "trivia", reaction: "El comité acepta, pero solicita al menos dos episodios de supervisión." },
          { label: "Hablar es relleno entre dos Rasengan.", tag: "Paciencia rango D", score: 0, next: "trivia", reaction: "Pain prepara una conferencia de seis cuerpos para responderte." },
        ],
      },
      legacy: {
        kind: "Crítica desbloqueada",
        title: "Esfuerzo contra destino",
        body: "La historia exalta el trabajo de quienes nacen sin ventajas, mientras su héroe hereda linaje, profecía y poder. ¿Contradicción fatal?",
        options: [
          { label: "Es una tensión real: heredar poder no elimina la decisión sobre cómo usarlo.", tag: "Lectura dialéctica", score: 2, next: "trivia", reaction: "Might Guy asiente. Neji solicita una revisión del guion." },
          { label: "La profecía siempre fue una beca por mérito.", tag: "Recursos Humanos de Konoha", score: 0, next: "trivia", reaction: "La oficina de clanes agradece tu colaboración." },
          { label: "Rock Lee ganó moralmente y eso basta.", tag: "Juventud eterna", score: 1, next: "trivia", reaction: "No basta, pero su entrada sigue siendo mejor que muchas victorias." },
        ],
      },
      ramen: {
        kind: "Crítica desbloqueada",
        title: "El hogar también puede ser una misión",
        body: "Entre guerras y profecías, los gestos cotidianos sostienen la emoción. ¿El humor doméstico rebaja el drama?",
        options: [
          { label: "No: da escala humana a aquello que la guerra pone en riesgo.", tag: "Ramen con subtexto", score: 2, next: "trivia", reaction: "Una respuesta caliente, sencilla y sorprendentemente nutritiva." },
          { label: "Sí, todo cuenco resta un punto de poder.", tag: "Contador de chakra", score: 0, next: "trivia", reaction: "Tu hoja de cálculo ha sido expulsada de la aldea." },
          { label: "Solo si el episodio incluye una misión para buscar ingredientes.", tag: "Detector de relleno", score: 1, next: "trivia", reaction: "Has desarrollado un dōjutsu editorial." },
        ],
      },
      trivia: {
        kind: "Trivia de archivo",
        title: "El peso invisible",
        body: "¿Contra quién se enfrenta Rock Lee cuando revela los pesos que contenían su velocidad durante los Exámenes Chūnin?",
        options: [
          { label: "Gaara.", tag: "Primera puerta", score: 2, next: "result", reaction: "Correcto. El suelo cae antes que la confianza de la audiencia." },
          { label: "Neji.", tag: "Rival incorrecto", score: 0, next: "result", reaction: "Rival importante, escena equivocada." },
          { label: "Kimimaro.", tag: "Otra batalla", score: 0, next: "result", reaction: "Buen combate, otros pesos, demasiados huesos." },
        ],
      },
    },
    ranks: [
      { min: 0, title: "Genin con exceso de confianza", verdict: "Tienes valor. El conocimiento llegó tarde porque se perdió siguiendo un episodio de relleno." },
      { min: 3, title: "Jōnin de lectura crítica", verdict: "Reconoces la voluntad de fuego sin dejar que ilumine todas las contradicciones." },
      { min: 6, title: "Hokage del subtexto", verdict: "Cristian, puedes explicar el ciclo de odio sin usar setenta flashbacks." },
    ],
  },
  {
    id: "dragon-ball",
    name: "Dragon Ball",
    seal: "悟",
    accent: "#6fb7ff",
    soft: "#b9dcff",
    intro: "Un scouter intenta medir tu conocimiento. Explota por razones presupuestarias antes de mostrar el número.",
    nodes: {
      start: {
        kind: "Umbral de misterio",
        title: "El torneo sin reglas legibles",
        body: "Recibes una invitación para defender la Tierra. Al reverso dice: «Las muertes pueden revertirse, las críticas no». ¿Cómo entrenas?",
        options: [
          { label: "Busco un rival que revele mi límite real.", tag: "Disciplina saiyajin", score: 2, next: "power", reaction: "Buena elección. La gravedad aumenta y el seguro médico desaparece." },
          { label: "Investigo si las Dragon Balls cubren errores de gestión.", tag: "Continuidad reversible", score: 1, next: "stakes", reaction: "Shenlong pide que dejen de tratarlo como mesa de ayuda." },
          { label: "Espero a que alguien proponga una fusión.", tag: "Consultor externo", score: 0, next: "gohan", reaction: "Estrategia válida solo si practicaste la coreografía." },
        ],
      },
      power: {
        kind: "Crítica desbloqueada",
        title: "Cuando el número reemplaza al peligro",
        body: "La escalada de poder produce asombro, pero puede volver irrelevantes técnicas y personajes. ¿Qué mantiene viva una batalla?",
        options: [
          { label: "Una decisión irreversible, no solo una cifra mayor.", tag: "Poder con costo", score: 2, next: "trivia", reaction: "El scouter no sabe medir consecuencias. Tú sí." },
          { label: "Una transformación con mejor iluminación.", tag: "Marketing divino", score: 1, next: "trivia", reaction: "La audiencia grita. El departamento de color celebra." },
          { label: "Que Goku llegue cinco minutos tarde.", tag: "Reloj de Namek", score: 0, next: "trivia", reaction: "Esos cinco minutos durarán aproximadamente diecisiete episodios." },
        ],
      },
      stakes: {
        kind: "Crítica desbloqueada",
        title: "Morir con garantía de devolución",
        body: "Las resurrecciones permiten grandes sacrificios, pero erosionan el peso de la pérdida. ¿Cómo conserva emoción la serie?",
        options: [
          { label: "Haciendo que el duelo transforme al personaje aunque el cuerpo regrese.", tag: "Consecuencia emocional", score: 2, next: "trivia", reaction: "La muerte pierde permanencia, no necesariamente significado." },
          { label: "Cambiando el color de las esferas.", tag: "Garantía extendida", score: 0, next: "trivia", reaction: "Shenlong ha escalado tu caso a Porunga." },
          { label: "Prohibiendo preguntar cuántas veces murió Krilin.", tag: "Cláusula contractual", score: 1, next: "trivia", reaction: "El contador fue destruido durante la última explosión." },
        ],
      },
      gohan: {
        kind: "Crítica desbloqueada",
        title: "El potencial que pide otra vida",
        body: "Gohan encarna el poder sin deseo permanente de combatir. ¿Es una promesa desperdiciada o una negativa legítima al destino saiyajin?",
        options: [
          { label: "Su retiro es coherente; el problema es narrarlo solo cuando hace falta poder.", tag: "Crítica de arco", score: 2, next: "trivia", reaction: "Piccolo cruza los brazos: aprobación máxima." },
          { label: "Todo académico debe abandonar la tesis si aparece Cell.", tag: "Política universitaria", score: 1, next: "trivia", reaction: "La defensa doctoral será mediante Kamehameha." },
          { label: "Era fuerte a los once; caso cerrado.", tag: "Nostalgia SSJ2", score: 0, next: "trivia", reaction: "La nostalgia aumenta, pero no desarrolla personajes." },
        ],
      },
      trivia: {
        kind: "Trivia de archivo",
        title: "La leyenda despierta",
        body: "¿Qué muerte precipita la primera transformación de Goku en Super Saiyajin en Namek?",
        options: [
          { label: "La de Krilin.", tag: "Respuesta legendaria", score: 2, next: "result", reaction: "Correcto. El poder esperado nace de una pérdida que no puede reparar." },
          { label: "La de Vegeta.", tag: "Dolor cercano", score: 0, next: "result", reaction: "Su muerte importa, pero no es el detonante inmediato." },
          { label: "La de Piccolo.", tag: "Línea temporal rebelde", score: 0, next: "result", reaction: "Esta vez Piccolo logra sobrevivir a la pregunta." },
        ],
      },
    },
    ranks: [
      { min: 0, title: "Humano con scouter alquilado", verdict: "Tu poder crítico es bajo, pero sube dramáticamente cuando alguien amenaza el buffet." },
      { min: 3, title: "Guerrero del límite narrativo", verdict: "Distingues una transformación memorable de una actualización de software capilar." },
      { min: 6, title: "Kaiō-shin de la crítica", verdict: "Cristian, tu lectura supera nueve mil y esta vez la traducción no importa." },
    ],
  },
  {
    id: "avatar",
    name: "Avatar: Aang",
    seal: "衡",
    accent: "#6bd4c2",
    soft: "#baf7eb",
    intro: "Los cuatro elementos están en desequilibrio. El vendedor de coles exige que la investigación empiece por sus pérdidas.",
    nodes: {
      start: {
        kind: "Umbral de misterio",
        title: "La quinta nación",
        body: "Un mapa revela una nación secreta formada por críticos que nunca se ponen de acuerdo. Para entrar debes resolver un conflicto sin destruir otro puesto de coles.",
        options: [
          { label: "Escucho las cuatro versiones antes de actuar.", tag: "Equilibrio activo", score: 2, next: "aang", reaction: "Iroh sirve té. Eso cuenta como aprobación editorial." },
          { label: "Le encargo la misión a Zuko: conoce ambos lados del fuego.", tag: "Redención aplicada", score: 2, next: "zuko", reaction: "Zuko acepta después de un monólogo mirando el horizonte." },
          { label: "Pago las coles y declaro la paz estadísticamente.", tag: "Economista del Reino Tierra", score: 1, next: "cabbage", reaction: "El PIB agrícola se recupera. La trama continúa." },
        ],
      },
      aang: {
        kind: "Crítica desbloqueada",
        title: "Pacifismo bajo presión",
        body: "Aang rechaza matar a Ozai; la energía-control ofrece una tercera vía muy tarde. ¿Resolución fiel o salida conveniente?",
        options: [
          { label: "Es fiel al personaje, pero la solución necesitaba preparación narrativa anterior.", tag: "Coherencia con deuda", score: 2, next: "trivia", reaction: "Exacto: una idea puede ser correcta y su llegada demasiado cómoda." },
          { label: "El león tortuga es jurisprudencia suficiente.", tag: "Precedente ancestral", score: 1, next: "trivia", reaction: "La corte espiritual admite criaturas gigantes como fuente legal." },
          { label: "Debió resolverlo con una competencia de planeadores.", tag: "Final alternativo", score: 0, next: "trivia", reaction: "Ozai pierde por no respetar las normas de seguridad aérea." },
        ],
      },
      zuko: {
        kind: "Crítica desbloqueada",
        title: "Redención que deja cicatrices",
        body: "Zuko cambia, retrocede y vuelve a elegir. ¿Por qué su arco convence más que una conversión instantánea?",
        options: [
          { label: "Porque cada recaída tiene costo y la reparación exige actos, no discurso.", tag: "Redención ganada", score: 2, next: "trivia", reaction: "La cicatriz deja de ser decoración y vuelve a ser historia." },
          { label: "Porque Iroh hace todo el trabajo emocional.", tag: "Tío ex machina", score: 1, next: "trivia", reaction: "Iroh ayuda mucho, pero no puede elegir por su sobrino." },
          { label: "Porque cambió de peinado en el momento correcto.", tag: "Semiótica capilar", score: 0, next: "trivia", reaction: "Sorprendentemente útil, insuficientemente causal." },
        ],
      },
      cabbage: {
        kind: "Crítica desbloqueada",
        title: "El chiste dentro de la guerra",
        body: "El humor convive con genocidio, ocupación y pérdida. ¿Alivia sin trivializar?",
        options: [
          { label: "Sí, cuando devuelve humanidad y no borra la consecuencia.", tag: "Humor con memoria", score: 2, next: "trivia", reaction: "Las coles vuelven. El trauma no desaparece con ellas." },
          { label: "Todo conflicto mejora con un comerciante gritando.", tag: "Teoría de las coles", score: 1, next: "trivia", reaction: "La academia aún no refuta tu evidencia longitudinal." },
          { label: "No; una sonrisa invalida automáticamente el drama.", tag: "República de la solemnidad", score: 0, next: "trivia", reaction: "Sokka ha sido deportado de tu marco teórico." },
        ],
      },
      trivia: {
        kind: "Trivia de archivo",
        title: "Una tercera vía",
        body: "¿Qué ser antiguo le muestra a Aang la posibilidad de quitar el control de un elemento sin matar a Ozai?",
        options: [
          { label: "El león tortuga.", tag: "Memoria ancestral", score: 2, next: "result", reaction: "Correcto. La solución preserva su ética, aunque abra el debate crítico." },
          { label: "La Dama Pintada.", tag: "Espíritu equivocado", score: 0, next: "result", reaction: "Katara aprecia la referencia; la respuesta sigue siendo otra." },
          { label: "Hei Bai.", tag: "Panda furioso", score: 0, next: "result", reaction: "Gran espíritu, pésimo asesor de finales políticos." },
        ],
      },
    },
    ranks: [
      { min: 0, title: "Turista de Omashu", verdict: "Te divertiste, aprendiste algo y debes tres carretas de coles." },
      { min: 3, title: "Maestro del equilibrio incómodo", verdict: "Puedes admirar una solución sin fingir que su construcción fue perfecta." },
      { min: 6, title: "Avatar de la crítica", verdict: "Cristian, has dominado los cuatro elementos y el quinto: el subtexto." },
    ],
  },
  {
    id: "death-note",
    name: "Death Note",
    seal: "L",
    accent: "#d65a68",
    soft: "#ffb0b8",
    intro: "Una libreta aparece sobre la mesa. Esta vez solo mata argumentos débiles. Ya escribió el primero.",
    nodes: {
      start: {
        kind: "Umbral de misterio",
        title: "La página sin reglas",
        body: "Encuentras un cuaderno negro sin instrucciones y una cámara encendida. Alguien espera que hagas exactamente lo que haría Kira. ¿Tu movimiento?",
        options: [
          { label: "No lo toco; observo quién observa.", tag: "Paranoia de L", score: 2, next: "justice", reaction: "La cámara parpadea. En algún lugar, L deja de encorvarse medio centímetro." },
          { label: "Fotografío cada página y busco inconsistencias.", tag: "Forense narrativo", score: 2, next: "duel", reaction: "Has convertido un objeto maldito en evidencia versionada." },
          { label: "Como papas fritas de forma dramática hasta que alguien confiese.", tag: "Método Yagami", score: 0, next: "potato", reaction: "La policía no aprende nada. La escena gana música inolvidable." },
        ],
      },
      justice: {
        kind: "Crítica desbloqueada",
        title: "Justicia sin derecho a réplica",
        body: "Light reduce el crimen mediante terror y se proclama juez absoluto. ¿Dónde se rompe definitivamente su argumento?",
        options: [
          { label: "Cuando protege su poder antes que el principio que decía defender.", tag: "Autoridad desenmascarada", score: 2, next: "trivia", reaction: "Exacto: la utopía termina donde empieza la autopreservación." },
          { label: "Cuando deja de usar una hoja de cálculo de reincidencia.", tag: "Kira Analytics", score: 1, next: "trivia", reaction: "Un dashboard no arregla la ausencia de debido proceso." },
          { label: "Nunca; una buena postura frente a la ventana legitima todo.", tag: "Teología estética", score: 0, next: "trivia", reaction: "Ryuk ríe. No es una señal favorable." },
        ],
      },
      duel: {
        kind: "Crítica desbloqueada",
        title: "Dos monstruos y una misma cámara",
        body: "L viola privacidad y manipula personas para detener a Kira. ¿El duelo exige elegir un héroe?",
        options: [
          { label: "No: la tensión funciona porque ambos métodos pueden ser interrogados.", tag: "Simetría incómoda", score: 2, next: "trivia", reaction: "Has rechazado la falsa elección. L pide más azúcar." },
          { label: "L es bueno porque se sienta raro.", tag: "Ética postural", score: 0, next: "trivia", reaction: "Argumento visualmente sólido, filosóficamente frágil." },
          { label: "Gana quien explique mejor el plan después de ejecutarlo.", tag: "Exposición competitiva", score: 1, next: "trivia", reaction: "La voz interna consume el 62 % del presupuesto." },
        ],
      },
      potato: {
        kind: "Crítica desbloqueada",
        title: "Espectáculo contra sutileza",
        body: "La teatralidad vuelve fascinante una acción trivial. ¿Cuándo el estilo potencia la inteligencia y cuándo la sustituye?",
        options: [
          { label: "Potencia cuando revela estrategia; sustituye cuando solo anuncia genialidad.", tag: "Estilo bajo sospecha", score: 2, next: "trivia", reaction: "La papa frita queda absuelta. El monólogo sigue investigado." },
          { label: "Si hay música coral, toda deducción es válida.", tag: "Prueba sonora", score: 1, next: "trivia", reaction: "El fiscal solicita escuchar el soundtrack completo." },
          { label: "La sutileza murió en el primer primer plano rojo.", tag: "Veredicto cromático", score: 0, next: "trivia", reaction: "Dramático. Light lo anotaría si tuviera tu apellido." },
        ],
      },
      trivia: {
        kind: "Trivia de archivo",
        title: "La transmisión trampa",
        body: "¿Qué descubre L al emitir una falsa aparición televisiva de «L» solo en una región de Japón?",
        options: [
          { label: "Que Kira se encuentra en la región de Kantō.", tag: "Deducción correcta", score: 2, next: "result", reaction: "Correcto. Una provocación reduce el mapa y revela el ego del asesino." },
          { label: "Que Kira necesita conocer rostro y profesión.", tag: "Regla mezclada", score: 0, next: "result", reaction: "Necesita rostro y nombre; la emisión prueba otra cosa." },
          { label: "Que Ryuk aparece en cámaras analógicas.", tag: "Tecnología sobrenatural", score: 0, next: "result", reaction: "Ryuk no firmó autorización de imagen." },
        ],
      },
    },
    ranks: [
      { min: 0, title: "Sospechoso con papas fritas", verdict: "No resolviste el caso, pero la cámara jamás perdió interés." },
      { min: 3, title: "Analista del caso Kira", verdict: "Distingues inteligencia, ego y puesta en escena sin confundirlos." },
      { min: 6, title: "Sucesor legítimo de L", verdict: "Cristian, resolviste el expediente. Ahora explica por qué estás sentado así." },
    ],
  },
];
