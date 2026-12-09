export type BitacoraMedia =
	| { type: "image"; src: string; alt: string; caption?: string }
	| { type: "video"; src: string; alt: string; caption?: string };

export type BitacoraMediaList =
	| []
	| [BitacoraMedia]
	| [BitacoraMedia, BitacoraMedia]
	| [BitacoraMedia, BitacoraMedia, BitacoraMedia];

export type BitacoraContentBlock =
	| { type: "paragraph"; text: string }
	| { type: "heading"; text: string }
	| { type: "list"; items: string[] }
	| { type: "signature"; text: string };

export type BitacoraEntry = {
	slug: string;
	category: string;
	title: string;
	intro: string;
	content: BitacoraContentBlock[];
	media: BitacoraMediaList;
};

export const bitacoraEntries: BitacoraEntry[] = [
	{
		slug: "lo-que-encontraras-en-danza-lab",
		category: "Reflexión",
		title: "Lo que encontrarás en Danza Lab",
		intro: "Si te sentís interesadx por la propuesta, es probable que un instinto buscador, por el simple hecho de la curiosidad, te esté impulsando a investigar los bordes entre lo que conocés y lo que no.",
		content: [
			{ type: "paragraph", text: "A lo largo de este sitio vas a encontrar imágenes, videos, textos y propuestas que podés recorrer sigilosamente. Cada contenido será observado según tus maneras singulares de enlazar mente y cuerpo. Es un primer acercamiento a esta comunidad de buscadores, investigadores y danzantes que abrimos espacio para recibirte con todo lo que traés." },
			{ type: "paragraph", text: "A través de Danza Lab exploramos el tango desde una inquietud principalmente introspectiva. Invitamos a tomarse el tiempo para ver qué hay más allá de aprender a bailar: cómo expresar lo que desconocemos de nosotrxs pero intuimos; lo que conocemos y nos pide ser experienciado de otras formas; lo que quisiéramos compartir; lo que quisiéramos contrastar con otrxs. Para quienes dan un paso más hacia la expresión escénica, exploramos las posibilidades de creación artística para la escena, para la imagen y para lo audiovisual." },
			{ type: "heading", text: "Presencia" },
			{ type: "paragraph", text: "Nos gusta hablar, por ejemplo, de sentipensamientos, como una manera de nombrar la necesidad de integrar. Para nosotrxs, el cuerpo físico en movimiento danza con dimensiones de lo mental, lo emocional, lo sensorial, entre otras. Entrenar la escucha de esa danza, de esa multiplicidad en movimiento, es quizás el entrenamiento más arduo. El segundo es comunicar: desde cualquiera de estas capas, distinguidas por la observación y apropiándonos de esa multiplicidad, podemos establecer diálogos creativos con otros cuerpos. Esa es la propuesta de Danza Lab." },
			{ type: "paragraph", text: "Te invitamos a explorar cómo sería ir soltando la intención de encontrar respuestas y abrirte, en cambio, a la pregunta, a la posibilidad de no saber, disponibilizando tus saberes a la experiencia del presente. Acompañate de la técnica, sí; acompañate de lo que reconocés como propio, sí; acompañate de la interpretación, sí, y del significado, ¡sí! Y con todos esos aliados, descubrí con curiosidad para qué estás en este momento, cómo es ponerte al servicio de tu complejidad frente a otros cuerpos que comparten este mismo viaje." },
			{ type: "paragraph", text: "Complejo y a la vez sencillo: así llegamos a Danza Lab, con la necesidad de habitar la paradoja de transformarnos cuidando la esencia, de ser otrxs manifestando lo genuino; egos que danzan con egos, sin miedo y sin reparo." },
			{ type: "heading", text: "La etiqueta" },
			{ type: "paragraph", text: "Definirnos en una cualidad única e inamovible puede resultar confortable, pero incómodo para el propósito creativo. Alejarnos de las etiquetas propias o impuestas puede generar dolor, miedo, éxtasis, enternecimiento, quizás todo a la vez. Desde nuestra perspectiva, cualquiera que sea, la identificación estanca, porque inhibe las otras múltiples maneras en que también podemos ser." },
			{ type: "paragraph", text: "Por eso te invitamos a detenerte a observar en qué momento llega la etiqueta, ese “yo soy” que te identifica. Luego, emprendé la danza para escuchar lo que te quiere decir, dónde se aloja en tu cuerpo, qué te trae, qué te implica. Ya sea en la incomodidad o en la supercomodidad, observar la etiqueta, danzarla y mantenerla a cierta distancia te abre la capacidad de tocarla de diferentes maneras, hasta descubrir tus posibilidades genuinas de estar siendo." },
			{ type: "heading", text: "Ver la oportunidad" },
			{ type: "paragraph", text: "Este es el principio del diálogo en la danza que proponemos. Por eso, lo que percibimos como “error”, si lo demoramos, representa la oportunidad de incursionar en movimientos no planeados, desconocidos hasta entonces. Si nos exploramos en lo desconocido, aparece la verdad más plena: la capacidad de estar con lo que acontece." },
			{ type: "paragraph", text: "Fijate ahora cómo estás respirando, y después olvidate. Fijate adónde va tu atención y adónde tu sentir: muchas veces irán en sentidos opuestos, y ahí quizás el cuerpo se estire, se amalgame con tus miedos o tus corajes. ¿Cómo calificar eso de bueno o malo, correcto o incorrecto? Implicaría un extenso raciocinio, para el cual la experiencia no da tiempo: en el segundo pensamiento, ¡cambió!" },
			{ type: "heading", text: "Aprender" },
			{ type: "paragraph", text: "Quienes llegan a Danza Lab no buscan un conocimiento que pueda tomarse de otro. No enseñamos: habilitamos espacios donde desplegar eso que ya sabés, eso que está ahí en potencia para ser compartido, escuchado, y en ese gesto encontrar un cauce propio en tu carne." },
			{ type: "paragraph", text: "Danza Lab propone que la danza no sea un hecho aislado de tu cotidianidad; que entrenes, que pongas el cuerpo y explores con curiosidad las preguntas que están por descubrirse. Eso requiere buscar silencios e indagar en las maneras en que hoy estás preparadx para explorar: qué vas encontrando, qué percibís que antes no. Y darle espacio a la experiencia antes de entrar en la etiqueta del “yo soy”. ¿Cómo sería quedarse en el “me está atravesando, sucediendo… ando, ando, ando…”?" },
			{ type: "paragraph", text: "Bienvenidx a este espacio, donde la confusión, ese no saber y rechazar, ese convencimiento endurecido o esa manera de ver las cosas también son parte de la experiencia. Danzando a través de estas líneas, con reactividades, intereses y quizás ablandamientos, Danza Lab abre espacio para que te compartas así, como estás ahora, tal cual." },
			{ type: "signature", text: "*Atto 2026*" },
		],
		media: [],
	},
	{
		slug: "diafragma-y-el-abrazo",
		category: "Notas de clase",
		title: "Diafragma y el abrazo",
		intro: "Hoy exploramos la disponibilidad para abrazar, para reconocernos en la elección de abrir nuestros brazos y permitir la cercanía de otro cuerpo, de una manera cómoda para bailar tango.",
		content: [
			{ type: "paragraph", text: "¿Cómo dispongo mi corporalidad para abrazar? ¿Qué se activa o se relaja en ese momento previo? ¿Cómo ese registro se mantiene o cambia en la cercanía con otro cuerpo?" },
			{ type: "paragraph", text: "Explorar estas preguntas abrió una multiplicidad de experiencias, de las cuales quiero compartirte dos, porque aún siguen resonando en mi cuerpo y en mi búsqueda." },
			{ type: "paragraph", text: "El primero es que, para abrazar, es imprescindible tener los pies apoyados en el suelo con intención. Esto requiere exploraciones como las que mencioné en \"Tomarse el tiempo\" o \"Construir la base\". Elegir y comunicar dónde pongo mi peso constituye el punto de referencia espacial hacia donde otra persona puede dirigir su abrazo en la dinámica de baile." },
			{ type: "paragraph", text: "El segundo consiste en explorar qué le pasa a tu cuerpo cuando el diafragma se ablanda, se relaja… Mientras escribo, me quedo con una sensación de blandura. A diferencia del primer aspecto, que me salió en un tono más imperativo, en este segundo me gustaría invitarte a ponerte de pie y observar qué se va modificando en tu cuerpo a medida que ocurre esta relajación. ¿Qué capas de percepción corporal aparecen: tensiones, relajaciones, acomodamientos? ¿De qué te das cuenta?" },
			{ type: "paragraph", text: "Por ejemplo, en mi cuerpo se relaja el cuello y mi cabeza va hacia atrás hasta alinearse con la espalda dorsal; es un movimiento automático si relajo el diafragma. También mi voluntad de avanzar recae más en la pisada que en la zona abdominal, y siento acentuado mi peso en dirección al suelo en lugar de dirigirlo hacia adelante. Es como si algo de la voluntad de hacer o de ir se apaciguara y me habilitara a quedarme en mi eje antes de transmitirlo hacia afuera, o hacia otra persona en el caso del baile. Esta sensación puedo aprovecharla para explorar la danza desde la quietud o desde el micromovimiento, antes de emprender los desplazamientos de la caminata." },
			{ type: "paragraph", text: "Si te animás a explorar esto y aparecen reflexiones, podés compartirlas en los comentarios, de manera que podamos expandir y evidenciar las múltiples experiencias que surjan en la singularidad de cada danzante." },
			{ type: "paragraph", text: "Estos cuerpos-suelo (ver - [Contacto](/bitacora/contacto)), con el diafragma relajado, ahora exploran abrazarse, tomándose el tiempo de observar cómo es conservar el estado individual logrado para compartirlo a través del abrazo. Como anticipaba, puede que aparezca la sensación de pesar más y de sentir la posibilidad de la quietud. Desde allí exploramos la diferencia entre mover y desplazar." },
			{ type: "paragraph", text: "**Mover** implicó lo sutil de la expresión individual en relación con el otrx, sin modificar la estructura (pisada, postura, abrazo): expresiones de danza en consonancia con la música que resultan independientes de la quietud en el abrazo." },
			{ type: "paragraph", text: "**Desplazar**, en cambio, requirió elegir una dirección, empujar sutilmente el suelo y emprender el desplazamiento del abrazo en el espacio. Para lograrlo nos permitimos ir paso a paso: primero elegir una dirección, indicar cuál es la pierna libre que arranca y anticipar la amplitud del movimiento. Todo esto ocurre en el lugar, solo en movimiento." },
			{ type: "paragraph", text: "Para que ocurra el desplazamiento, elegimos un **motor de movimiento**, el punto desde donde nace el impulso de avanzar. En este caso exploramos la cadera, que es la primera en desplazarse antes que cualquier otra parte del cuerpo, en dirección a la proyección de la pierna libre, la cual tiene una mínima descarga de peso. Este es el inicio de un desplazamiento que después decanta en una dinámica y un tono de baile que varían de acuerdo con la configuración del abrazo, la amplitud de la proyección, la velocidad y características subjetivas como el ánimo, la pasionalidad, etc." },
			{ type: "paragraph", text: "Puede que esto resulte muy técnico, o quizás incomprensible, si estás empezando o apenas sentís interés por el tango danza. Sin embargo, en la experiencia de danzar se hace más legible, porque se trata de lenguajes del cuerpo. Poner en palabras es solo un mínimo intento por transmitir experiencias que trascienden nuestro lenguaje." },
			{ type: "paragraph", text: "En cualquier caso, te invito a mantener activa la exploración de un diafragma relajado, no solo porque habilita un abrazo más tranquilo en la danza, sino además porque aporta bienestar y calma en las actividades cotidianas." },
			{ type: "paragraph", text: "Atto" },
		],
		media: [
			{
				type: "image",
				src: "/bitacora/diafragma-y-el-abrazo.jpeg",
				alt: "Cinco personas sonríen juntas para una fotografía grupal.",
				caption: "Clase Me Di Te Tango (Mecánicas, Dinámicas y Técnicas). Clases de Impro en el @estudiodinzel.arg. Docentes: @Adrianabamazzotta y @atto_numpaque.",
			},
		],
	},
	{
		slug: "contacto",
		category: "Notas de clase",
		title: "Contacto",
		intro: "En un grupo reducido, tuvimos la oportunidad de explorar lo continuo: cómo bailar tango de manera que los movimientos se entrelacen, evitando frenos o aceleraciones abruptas.",
		content: [
			{ type: "paragraph", text: "Lo continuo es lo que siempre encuentra un espacio para estar, lo que integra dos voluntades abrazadas para dar camino a un desplazamiento, a una quietud, a un juego multidireccional dentro de la pareja y a un desplazamiento unísono de las parejas en el sentido de la pista." },
			{ type: "paragraph", text: "Arrancamos por traer el cuerpo con la observación de todo su peso sobre las plantas de los pies, ablandando cada parte de la pisada, y desde allí generar esas pequeñas micropulsiones que habilitan o comandan el inicio de un movimiento partiendo de los pies. ¿Cómo es mover todo el peso de mi cuerpo desde el contacto con el suelo? Un contacto vivo, cambiante, que presiona en un punto y recibe en otro. Esta exploración fue aflojando tensiones musculares en hombros, caderas y columna vertebral, y se dejó caer aún más peso cuando la respiración acompañó cada pulsión de movimiento." },
			{ type: "paragraph", text: "Acariciar, empujar, rolar, atornillar el suelo con todo el peso del cuerpo. Intentalo mientras leés, siempre es una invitación a que lo pruebes, donde sea que estés. Es una manera de asimilar este escrito." },
			{ type: "heading", text: "El encuentro" },
			{ type: "paragraph", text: "Una vez explorada la relación cuerpo-suelo, comenzamos la danza de tango: dos cuerpos-suelo abrazados que unen sus voluntades en favor de la danza. Se despliegan desplazamientos principalmente en una lógica de caminata y aperturas, rectilíneos, para observar desde la lentitud cómo se transforma la experiencia individual por la presencia de otrx. Notamos cómo se altera el sistema psicomotor, aparecen tensiones que antes no estaban: un estado de alteración mental que exige definir qué hacer, cómo debería seguir, el deber de “marcar”, el “error”, el “no saber”, la identificación con uno u otro rol y muchos más." },
			{ type: "paragraph", text: "Todas estas alteraciones representan un gran desafío para la improvisación, en la que buscamos acoplarnos desde la comodidad, en la respiración tranquila, en la confianza de que un cuerpo-suelo ya es danza, de que un cuerpo-suelo, por relajación, tiene algo para contar. Desde esta perspectiva, lo que trabajamos fue tomarnos el tiempo para volver, para quedarme cerquita de esa primera esencia individual, recuperando los diferentes contactos con el suelo." },
			{ type: "heading", text: "Contención" },
			{ type: "paragraph", text: "¿Abrumador o vivificante? Podemos elegir si entrenamos la danza desde la improvisación. Desde mi perspectiva, el cuerpo, la técnica y la mente pueden integrarse al servicio de lo creativo, de lo que está para descubrirse, de aquello vivificante. Esto implica ablandar lo que sé, lo que soy, lo que creo que debería pasar, y utilizarlo a favor, aprovecharlo para ofrecerme con mayor comodidad y sinceridad frente a otro cuerpito explorador. Creo que es esta la actitud más sublime: explorar con curiosidad, dejando pasar las certezas y abriendo más bien la escucha. De otra manera, la experiencia podría resultar sobreestimuladora en la rigidez del pensamiento, saturar los sentidos y, por ende, bloquear el disfrute de la danza." },
			{ type: "paragraph", text: "¿Pero cómo hacerlo? Nuestra propuesta consiste en que estos cuerpos-suelo tienen a disposición tocar y ser tocados, libres de intención, más bien tocar para escuchar. Fijate en las manos sobre las espaldas del abrazo cerrado, las manos que se entrelazan en el abrazo abierto, los brazos que se entrecruzan, los torsos que se acercan y se alejan, las piernas que, si bien muchas veces no se tocan físicamente, sí dejan una huella en nuestra percepción que me permite mapear mi cuerpo-suelo en relación con el otro cuerpo-suelo." },
			{ type: "paragraph", text: "Esta infinidad de contactos son, para nosotros, el potencial de la percepción, que en la dinámica del baile nos muestra el camino para crear juntos. Escuchar tocando, tocar sin intención de tocar, más bien con la disponibilidad de percibir: creo que es el camino para un entrenamiento de lo genuinamente vivo en la danza. Un contacto que contiene, que acompaña y que, en la escucha, habilita la expresión cómoda del cuerpo-suelo que está frente a mí y que también me recibe." },
			{ type: "signature", text: "*Atto 2026*" },
		],
		media: [
			{
				type: "image",
				src: "/bitacora/29112026-dinzel.jpeg",
				alt: "Grupo de participantes y docentes reunidos en Estudio Dinzel.",
				caption: "Clase Me Di Te Tango (Mecánicas, Dinámicas y Técnicas). Clases de Impro en el @estudiodinzel.arg. Docentes: @Adrianabamazzotta y @atto_numpaque.",
			},
		],
	},
	{
		slug: "tomarse-el-tiempo",
		category: "Notas de clase",
		title: "Tomarse el tiempo",
		intro: "Hoy experimentamos la oportunidad de preguntarnos “¿cómo se siente mi cuerpo físico?”: tomamos tiempo, o mejor, entramos en una actitud de calma, de silencio, de escucha.",
		content: [
			{ type: "paragraph", text: "De allí emergieron sentires, emociones, proyecciones, deseos, por ejemplo, de bailar, disfrutar, relajar." },
			{ type: "paragraph", text: "Al lector: ¿cómo se siente estar acá? ¿Cómo se siente tu cuerpo físico, donde sea que estés ahora? Tomate el tiempo, el respiro... Si te permitiste esa pausa en calma, lo que aflore es bienvenido, como venga, como aparezca." },
			{ type: "paragraph", text: "¿Quién más que la escucha puede guiarnos al descubrimiento de quienes estamos siendo? El gran desafío, pienso, es no apresurarte al análisis, a la interpretación ni a querer darle un sentido. Quedate fielmente en eso que aparece, cualquiera que sea la manera de estar, recibila. Para improvisar, me resulta necesario, prioritario, quedarme en los tonos, las posturas, las respiraciones, las apneas que naturalmente están ocurriendo. Creo que solo allí, en esa demora, empieza el camino de aquello que genuinamente puedas expresar a través de la danza, a través del tango, que es quien nos convoca." },
			{ type: "heading", text: "Acá estoy" },
			{ type: "paragraph", text: "De manera concatenada, por consecuencia de la escucha, aparecés, aparecés en este espacio. Fijate en las texturas, temperaturas, durezas, blanduras, tensiones, nerviosismos y todas aquellas \"sensualidades\"* que te componen hoy, acá, ahora mismo." },
			{ type: "paragraph", text: "Tomar tiempo y espacio, para luego poner en palabras esta experiencia, fue la puerta a través de la cual entramos en la experiencia de danza: este cuerpo, mi cuerpo, siente y está." },
			{ type: "paragraph", text: "* Los Maestros Rodolfo y Gloria Dinzel se refieren a la capacidad perceptiva que se despierta en la práctica del tango danza a través de los sentidos; la sensualidad tiene que ver con los sentidos." },
			{ type: "heading", text: "El Cuerpo" },
			{ type: "paragraph", text: "Recuerdo algunas de las palabras que aparecían: rígido, flexible, disponible, pesada, neutro, blando, relajado, enojado, emocionada, presente. Acá hay una capa más de esta exploración: si te das cuenta, se entremezclan estados físicos, estados anímicos y percepciones más subjetivas como \"estar presente\". Esto me lleva a preguntar: ¿con qué capa de tu cuerpo estás más conectadx hoy? Podés acercarte a una característica de lo físico, a un estado emocional, a un estado mental o a una interpretación de lo que percibís." },
			{ type: "paragraph", text: "Lo anterior deja en evidencia la diversidad de capas en las que se puede explorar el cuerpo. Mi recomendación para bailar tango: buscá siempre tu cuerpo físico, observá los estados de rigidez, blandura, flexibilidad, dureza, pesadez, y localizalos; no todo tu cuerpo tiene las mismas características. Luego permití que tu cuerpo físico entre en diálogo-danza con otro cuerpo a través del abrazo, tal cual estás y con lo que percibís. Presentarte de este modo abre la oportunidad para la transformación de las otras capitas que te componen." },
			{ type: "heading", text: "La sinceridad" },
			{ type: "paragraph", text: "Darte el permiso de tomar tiempo y espacio para estar en constante percepción de tu cuerpo físico es el punto de partida que proponemos. Cuando sientas que estás haciendo siempre lo mismo, cuando sientas que cometiste un \"error\", cuando sientas que no te sale, cuando te abrume lo externo... tomá tiempo y espacio para percibir tu cuerpo físico, respirá y volvé a comenzar." },
			{ type: "paragraph", text: "Sin prisa, la aventura creativa aparece por sí sola y te va a pedir estar completo y completa en todos tus cuerpos, jugando al unísono, sin dejar de sorprenderte. En este estadio del entrenamiento, la improvisación te va abriendo de a poco, a medida que lo permitas, el vacío y el silencio para lo creativo, para lo genuino que hay naturalmente en un cuerpo escuchado." },
			{ type: "signature", text: "Atto" },
		],
		media: [
			{
				type: "image",
				src: "/bitacora/tomarse-el-tiempo-01.jpeg",
				alt: "Participantes y docentes de la clase Me Di Te Tango reunidos para una fotografía.",
				caption: "Clase Me Di Te Tango (Mecánicas, Dinámicas y Técnicas). Clases de Impro en el @estudiodinzel.arg. Docentes: @Adrianabamazzotta y @atto_numpaque.",
			},
		],
	},
	{
		slug: "tango-necesita-ternura",
		category: "Reflexión",
		title: "¿Por qué el tango necesita más ternura?",
		intro: "Con este título pareciera ser que el tango necesita, que al tango le falta algo. Creo, sin embargo, que ocurre al contrario: una vez que logra inspirarnos, nace una necesidad imperiosa de sentirlo cerca, aunque de vez en cuando parece alejarse, silenciarse… un susurro lo trae de vuelta al senti-pensamiento: *“Crecé, crecé, pibe, el tango te espera”*, en palabras del Polaco Goyeneche, también vociferadas entre colegas y danzantes: palabras sentidas, vivas y por siempre vibrantes.",
		content: [
			{ type: "paragraph", text: "Necesitar del tango, sabiendo que me espera de diferentes maneras: ese lugar donde afloran emociones, vivencias, anonimatos, rivalidades, exaltaciones, audacias; todo tan perfectamente humano y vivo." },
			{ type: "paragraph", text: "¿Y la ternura? Qué estado más extraño, ¿acercarme a la milonga con ternura? Me pregunto qué es lo primero que siente este cuerpecito lector. ¿Qué le pasa a esas articulaciones, a esas musculaturas danzantes?" },
			{ type: "paragraph", text: "Terneza, que también significa ternura, me remite más a la carne tierna usada, por ejemplo, en gastronomía. Me resulta palpable, “acuerpizable” en la danza: ¿cómo es ablandar las carnes de nuestros cuerpos? ¿Cómo es enternecerlas?" },
			{ type: "paragraph", text: "Ternura, para mí, da un paso más: me gusta pensar que el sufijo “-ura” la familiariza con dulzura y me transporta al terreno de lo sensible, donde la ternura ablanda la carne, el sentir y el pensamiento." },
			{ type: "paragraph", text: "Abracémonos con ternura, con un ablandamiento íntegro." },
			{ type: "paragraph", text: "El tango nos espera también desde acá, desde aquello que se va ablandando, no como un objetivo, más bien como una exploración constante: dejarnos sumergir tiernamente, con curiosidad." },
			{ type: "paragraph", text: "Ternura y curiosidad pueden ser, a mi consideración, un motor para el disfrute. Los límites emergen naturalmente en la exploración de lo genuino. Por eso, explorar en la blandura puede ser un camino alternativo frente a las empinadas luchas de la dureza, de lo hermético que puede significarnos el “deber ser”." },
			{ type: "paragraph", text: "*“Quizás el tango no necesite más ternura, sino que quienes danzamos incluyamos la blandura para escucharlo en sus capas más sentidas.”*" },
			{ type: "signature", text: "**Atto 2026**" },
		],
		media: [
			{
				type: "image",
				src: "/bitacora/contacto-01.jpeg",
				alt: "Dos personas abrazadas en una exploración de contacto cercano.",
				caption: "@lucasmarquesdepaiva y @carolinaotharan",
			},
			{
				type: "image",
				src: "/bitacora/contacto-02.jpeg",
				alt: "Detalle de un abrazo y el contacto de las manos.",
				caption: "@lucasmarquesdepaiva y @carolinaotharan",
			},
			{
				type: "image",
				src: "/bitacora/abrazo-01.jpeg",
				alt: "Dos personas compartiendo un abrazo de pie.",
				caption: "@lucasmarquesdepaiva y @carolinaotharan",
			},
		],
	},
	{
		slug: "la-anticipacion",
		category: "Notas de clase",
		title: "La anticipación",
		intro: "La anticipación es un tema recurrente en nuestras clases: “siempre me acelero”, “hice un movimiento de más”, “debí escuchar más”, “me equivoqué”. Es muy cotidiano en los estudiantes: la preocupación por no poder seguir de la manera “correcta”, o por que suceda lo que quiero que suceda y, si no sale, entonces “me equivoqué”.",
		content: [
			{ type: "paragraph", text: "Mi pregunta es: si estoy pre-ocupadx, ¿quién se está ocupando de la danza?" },
			{ type: "heading", text: "Dónde está mi cuerpo" },
			{ type: "paragraph", text: "Lo primero que abordamos en estos casos es explorar dónde está mi cuerpo. No solo traerlo a este espacio físico, donde estás leyendo esto o donde estás danzando, sino explorarlo para reconocerlo y permitirle estar cómodo, disfrutando de simplemente estar. Quizás me digan que eso no es tango, y puede ser que no. Pero ¿quién más que un cuerpo cómodo podría ofrecerme la oportunidad de disfrutar una buena tanda? El pensamiento constante de estar acelerado, de estar equivocándome, nos mantiene en una alerta que, en la experiencia de la danza, nos aleja del disfrute." },
			{ type: "heading", text: "Aterrizar" },
			{ type: "paragraph", text: "Una vez que reconocemos esa comodidad que de a poco se va asomando, exploramos cómo es dejarse aterrizar al piso. Parece sencillo, pero podés probarlo ahora mismo: ¿cómo es ponerte de pie y dejar que todo el peso de tu cuerpo caiga realmente sobre las plantas de tus pies? Mi propuesta es relajar parte por parte. Podés empezar por los tobillos, las rodillas, las caderas, y seguir por cada articulación; luego, por las fibras musculares." },
			{ type: "heading", text: "El abrazo como pretexto" },
			{ type: "paragraph", text: "Armá después el abrazo de tango, sin que te atrape todavía lo que “debe pasar en el tango”. Tomalo más bien como un pretexto para percibir cómo es mantenerse en esa comodidad, en ese aterrizaje, mientras los contactos con otro cuerpo nos abren a la exploración en pareja. Por ejemplo, mantenete atentx a:" },
			{ type: "list", items: [
				"el contacto de las manos en la espalda del otrx;",
				"el contacto entre los brazos del abrazo cerrado (fijate que sean los brazos, no los antebrazos);",
				"el contacto entre las manos del abrazo abierto.",
			] },
			{ type: "paragraph", text: "Percibí su temperatura, su tono, sus formas en quietud." },
			{ type: "heading", text: "Micromovimientos y escucha" },
			{ type: "paragraph", text: "Cuando te sientas preparadx, comenzá con micromovimientos, cuidando lo más importante: tu comodidad. Mantenete dentro de tu cuerpo, en tranquilidad, y desde ahí ofrecé la escucha más que la pulsión de moverte; eso viene después. Por ahora se abre un mundo de percepciones, que se manifiesta en la escucha mientras mi peso sigue aterrizando al suelo." },
			{ type: "heading", text: "La música y la danza" },
			{ type: "paragraph", text: "Dejate inundar por la música. Tomate el tiempo de respirarla, de frasearla en la mente y en el cuerpo. Naturalmente se entra en un ritmo presente, porque estamos conectados en cada cuerpo y en cada contacto, dados principalmente por el abrazo." },
			{ type: "paragraph", text: "Lo que sigue requiere la flexibilidad de esta comodidad que, lejos de apagarse, se acentúa a medida que aparece la danza del tango. Cada cuerpo puede probar distintas velocidades y distintas direcciones, siempre que se cuiden los contactos cómodos del abrazo y del aterrizaje." },
			{ type: "heading", text: "Lo que se anticipa" },
			{ type: "paragraph", text: "En esto consiste para mí la exploración de “lo que se anticipa”: quizás una primera capa de complejidades mayores cuando profundizamos en el baile. Abrirse a la posibilidad de complementarnos en movimientos, velocidades y pausas." },
			{ type: "paragraph", text: "Quizás estas exploraciones te abran posibilidades donde se apague la sensación de “error”. Pensá que esta es una danza de la oportunidad: cada movimiento, en el devenir de la improvisación, abre puertas para disfrutar de lo inesperado, de lo auténtico que la pausa y la relajación pueden ofrecernos." },
			{ type: "signature", text: "*Atto, 2026*" },
		],
		media: [
			{
				type: "image",
				src: "/bitacora/anticipacion-01.jpeg",
				alt: "Grupo al terminar una clase de tango en Estudio Dinzel.",
				caption: "Clase Me Di Te Tango (Mecánicas, Dinámicas y Técnicas). Clases de Impro en el @estudiodinzel.arg. Docentes: @Adrianabamazzotta y @atto_numpaque.",
			},
			{
				type: "image",
				src: "/bitacora/anticipacion-02.jpeg",
				alt: "Participantes de una clase de tango en Estudio Dinzel.",
				caption: "Clase Me Di Te Tango (Mecánicas, Dinámicas y Técnicas). Clases de Impro en el @estudiodinzel.arg. Docentes: @Adrianabamazzotta y @atto_numpaque.",
			},
			{
				type: "image",
				src: "/bitacora/anticipacion-03.jpeg",
				alt: "Grupo de una clase de tango en Estudio Dinzel, reunido para una foto.",
				caption: "Clase Me Di Te Tango (Mecánicas, Dinámicas y Técnicas). Clases de Impro en el @estudiodinzel.arg. Docentes: @Adrianabamazzotta y @atto_numpaque.",
			},
		],
	},
	{
		slug: "construir-la-base",
		category: "Notas de clase",
		title: "Construir la base",
		intro: "En esta clase exploramos la construcción de la base: cómo es amasar la planta del pie, aprovechando el peso del cuerpo para masajear cada parte de nuestros pies en su contacto con el suelo. Esta exploración permite acentuar el peso en diferentes zonas; por ejemplo, investigar cómo es elevar el talón sin separar el calzado del piso. Sutil, mínimo, específico. Luego, verificar cómo se acomoda el cuerpo de la manera más eficiente para sostener esa posición: relajar las caderas, relajar el pecho, soltar la lengua y, con ella, los conductos que pasan por el cuello.",
		content: [
			{ type: "paragraph", text: "Este tipo de exploraciones son parte de la preparación para abordar técnicas de danza improvisada, un camino que requiere blandura y tono a la vez. La primera hace evidente la escucha: la percepción de estímulos que provienen de la música, de otros cuerpos, de los apoyos en el suelo. El segundo nos permite ser receptores activos: todo lo externo, al tocar mi percepción, habilita movimientos como respuesta, y así integramos los cuerpos en un diálogo constante de escucha." },
			{ type: "paragraph", text: "Después elegimos un motor de movimiento que, en ese universo de escucha continua, ofrece un punto focal desde el cual aparece un eco-movimiento: un estímulo que nace de lo genuino de mi cuerpo. No se trata de proponer un paso para que el otro haga tal o cual cosa, sino de traer al espacio una pulsión propia, personal, que modifica lo que está ocurriendo y genera nuevas direcciones, pausas, cadencias." },
			{ type: "paragraph", text: "Este es uno de los juegos que proponemos en las experiencias de la improvisación: la danza como oportunidad de diálogo, basada en el mínimo esfuerzo y en el descubrir lo genuino que de mí se ofrece hacia afuera." },
			{ type: "signature", text: "*Atto, 2026*" },
		],
		media: [
			{
				type: "image",
				src: "/bitacora/construir-la-base-01.jpeg",
				alt: "Grupo de una clase de tango en Estudio Dinzel.",
				caption: "Clase Me Di Te Tango (Mecánicas, Dinámicas y Técnicas). Clases de Impro en el @estudiodinzel.arg. Docentes: @Adrianabamazzotta y @atto_numpaque.",
			},
		],
	},
];
