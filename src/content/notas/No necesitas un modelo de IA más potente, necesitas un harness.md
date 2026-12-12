---
Tipo: Entretenimiento
Categoria_Entre: Predeterminada
Url: https://www.youtube.com/watch?v=OA3s1OSXFBc
description: ¿Sabes que puedes tener el mismo modelo y el mismo prompt y obtener un resultado completamente diferente?Es el harness (o arnés de tu modelo de IA).En este vídeo te explico qué es el harness engin
Imagen: https://i.ytimg.com/vi/OA3s1OSXFBc/maxresdefault.jpg
Host: "youtube.com "
Etiquetas:
  - clippings
Idiomas:
tags:
---

[Ver video](https://www.youtube.com/watch?v=OA3s1OSXFBc)

¿Sabes que puedes tener el mismo modelo y el mismo prompt y obtener un resultado completamente diferente?  
  
Es el harness (o arnés de tu modelo de IA).  
  
En este vídeo te explico qué es el harness engineering (ingeniería de harness o de arnés) en cuatro niveles:  
🔹 Nivel 1: qué es el harness,  
🔹 Nivel 2: Piezas del harness,  
🔹 Nivel 3: El harness de OpenAI (Codex) y Anthropic (Claude Code),  
🔹 Nivel 4: Cómo elegir el harness para tu agente de IA.  
  
⏱️ Capítulos  
00:00 Mismo modelo, mismo prompt: La diferencia  
00:32 ¿Qué es un harness?  
01:05 Nivel 1 · ¿Qué hace el modelo y qué hace el harness?  
03:53 Nivel 2 · ¿Cuáles son las partes de un harness?  
08:42 Nivel 3 · Los harnesses de OpenAI y Anthropic explicados  
12:38 Nivel 4 · ¿Qué harness necesita tu agente?  
16:51 Elige un harness  
  
📌 Lo que vas a ver  
• Cómo funciona el bucle agéntico  
• Las piezas de un harness: herramientas, permisos y sandbox, gestión del contexto, memoria y estado, verificación y observabilidad  
• Guías y sensores, y la diferencia entre controles computacionales e inferenciales (nivel pro 😎)  
• Opciones de harness: Claude Code, Codex, Cursor, Pi, DeepSeek Harness y LangGraph  
• Cómo decidir cuánto harness necesita tu agente  
  
📚 Fuentes  
• OpenAI, Harness engineering: leveraging Codex in an agent-first world  
https://openai.com/index/harness-engineering/  
• Anthropic, Harness design for long-running application development  
https://www.anthropic.com/engineering/harness-design-long-running-apps  
• LangChain, Improving Deep Agents with harness engineering  
https://blog.langchain.com/improving-deep-agents-with-harness-engineering  
• Endor Labs, GPT-5.5 en Cursor y en Codex (Agent Security League)  
https://endorlabs.com/learn/gpt-5-5-sets-a-new-code-security-record-with-cursor-not-codex-in-agent-security-league  
  
👋 Soy Marta Arroyo, consultora de datos e IA y creadora de datos.ninja, la comunidad de aprendizaje donde aprendemos sobre data & IA.  
📩 Newsletter: https://datos.ninja/#empieza  
💼 LinkedIn: https://www.linkedin.com/in/arroyomarta  
  
#Harness #AgentesIA #ClaudeCode #Codex

## Recomendacion

Desde el minuto ([14:50](https://www.youtube.com/watch?t=890s)) en adelante, el vídeo profundiza en cómo diseñar la estructura de un _harness_ mediante una **escala de cinco niveles** de complejidad:

1. **Instrucciones escritas ([14:55](https://www.youtube.com/watch?t=895s)):** Utilizar un archivo como `agents.md` para definir procedimientos, tecnologías y reglas de trabajo. como (como se trabaja, tecnologia, test y que no se toca)
2. **Procedimientos fijos ([15:07](https://www.youtube.com/watch?t=907s)):** Documentar tareas repetitivas en _skills_ para evitar que el agente improvise pasos.
3. **Tests y hooks ([15:18](https://www.youtube.com/watch?t=918s)):** Implementar bloqueos automáticos para asegurar que no se salten reglas o se finalicen tareas con errores.
4. **Agentes especializados ([15:27](https://www.youtube.com/watch?t=927s)):** Dividir el trabajo entre varios agentes con roles definidos (planificador, constructor y revisor), como en el ejemplo de _Anthropic_.
5. **Autonomía total ([15:37](https://www.youtube.com/watch?t=937s)):** Agentes que operan solos utilizando trazabilidad, presupuestos de _tokens_ y alertas.

El vídeo concluye explicando por qué el segundo intento de _Anthropic_ tuvo éxito ([15:45](https://www.youtube.com/watch?t=945s)): implementaron planificación previa, división de tareas y una validación externa por parte de otro agente. Finalmente, se destaca que cada pieza del _harness_ es una suposición sobre las carencias del modelo ([16:27](https://www.youtube.com/watch?t=987s)), por lo que estas suposiciones caducan a medida que los modelos mejoran, obligando a **revisar el _harness_ cada vez que se cambia de modelo** ([16:38](https://www.youtube.com/watch?t=998s)).

## Transcript

### Mismo modelo, mismo prompt: La diferencia

**0:00** · Mismo modelo, Claude Opus, mismo prompt, crea un editor de videojuegos retro.

**0:05** · Anthropic lo puso a trabajar de dos formas distintas. La primera tardó 20 minutos y costó 9 dólares. El juego no funcionaba. La segunda tardó 6 horas y costó 200 dólares. El juego se podía jugar. Mismo modelo, mismo prompt. ¿Cuál es la diferencia? Cuando un agente falla, lo normal es pensar que necesitas un modelo mejor o un prompt mejor, pero aquí no cambió ninguna de las dos cosas, cambió el harness. Es decir, el arnés.

### ¿Qué es un harness?

**0:32** · ¿Qué es el arnés? El harness es todo lo que rodea al modelo, qué ve, qué puede ejecutar y dónde, qué información tiene disponible, cómo se comprueba lo que hace. Un agente es un modelo más su arnés. En este vídeo te voy a explicar en qué consiste la ingeniería de harness o de arnés y al final te cuento qué hizo Anthropic en el segundo intento para conseguir un videojuego que funcionaba.

**0:55** · Te lo voy a explicar en cuatro niveles.

**0:57** · El primero lo entiende cualquiera que haya usado ChatGPT. En el último vas a saber qué harness necesita tu agente.

**1:04** · Dime en comentarios hasta qué nivel llegas.

### Nivel 1 · ¿Qué hace el modelo y qué hace el harness?

**1:06** · Un modelo de lenguaje recibe texto, el prompt, y genera texto, nada más. No abre ficheros, no ejecuta nada, no tiene memoria de ninguna otra conversación y no sabe si lo que ha escrito funciona o no funciona. Para convertirlo en un agente le vamos a dar acceso a herramientas. A herramientas como leer un archivo, un fichero o buscar en la web. El modelo sigue sin ejecutar nada él mismo. Lo que hace es decidir qué herramienta necesita y escribe la llamada a esa herramienta. Un programa que envuelve al modelo hace la llamada de verdad.

**1:36** · Abre el navegador, busca y le devuelve los resultados y con esos resultados el modelo decide el siguiente paso, usar otra herramienta o dar la tarea a y responder al usuario. Tú. Ese ciclo de analizar la instrucción, llamar a una herramienta, ver el resultado y elegir si seguir o terminar es el bucle agéntico. Y ese programa que ejecuta las llamadas a las herramientas y mantiene el bucle en marcha es harness. La palabra viene de los arneses de los caballos. El modelo es el caballo.

**2:04** · Puedes tener un modelo pequeño, un pony o un pura sangre. Da igual. Siempre podrás manejar mejor tu caballo si además tienes las riendas, la silla y el bocado. El caballo pone la fuerza, pero con el arnés puedes decidir hacia dónde va. Con un modelo pasa lo mismo. La capacidad la va a poner el modelo. Lo que consigues con ella depende del harness. ¿Pero de verdad tiene tanto impacto el harness en los resultados de un modelo?

**2:27** · Pues LangChain cogió un modelo de OpenAI, no lo tocó y cambió solo el harness y con eso consiguió que su agente pasara de puntuar un 52.8 al 66.5 en el benchmark Terminal Bench, que sirve para hacer tareas reales en la terminal. Así que elegir bien el harness puede mejorar el resultado tanto como elegir un modelo mejor. El harness es software, un programa. Cuando usas Cloud Code o Codex en tu terminal, el modelo está en un servidor de Anthropic o de OpenAI y el harness es el programa que tienes instalado en tu ordenador.

**2:59** · Es el que lee tus ficheros, monta el prompt con tus instrucciones, le dice al modelo qué herramientas tiene, ejecuta los comandos que pide el modelo y te pregunta antes de ejecutar alguna cosa para la que no tiene permisos. Así que cuando dices que usas Cloud Code estás usando un harness con un modelo dentro.

**3:18** · En este caso, normalmente Claude. Pero esto no pasa solo con agentes de desarrollo de código. Shopify, por ejemplo, tiene un asistente que ayuda a los comerciantes a gestionar su tienda.

**3:28** · Le preguntas qué clientes tienes en Toronto y te los filtra. Le pides la descripción de un producto y la escribe directamente en la ficha. El modelo no toca la tienda. El harness, que es el programa que Shopify ha construido a su alrededor, es el que consulta los datos de clientes, aplica el filtro y rellena el formulario. El esquema es el mismo.

**3:46** · El modelo decide y el harness ejecuta.

**3:48** · Ahora ya sabes qué es un harness, pero todavía no sabes cuáles son sus piezas.

**3:52** · Vamos al siguiente nivel. La pieza fundamental del harness son las herramientas. Ya hemos visto que el modelo no ejecuta nada, solo escribe la llamada a la herramienta que ha decidido de todas las que tiene disponibles, como por ejemplo podría ser leer este fichero. El harness lo lee de verdad el fichero y le devuelve el contenido al modelo y el modelo decide siguiente paso y vuelta a empezar. Es un bucle que continúa hasta que la tarea termina.

### Nivel 2 · ¿Cuáles son las partes de un harness?

**4:17** · Ahora el agente actúa, pero puede hacer cualquier cosa, puede borrar un directorio, podría leer tus credenciales y enviarlas por correo. Hay que ponerle límites, ¿pero cómo? Porque si lo escribes en el prompt el modelo puede olvidarlo o no hacerle caso. La mayoría de los harnesses tienen hooks, que es un trozo de código que se ejecuta antes de cada acción y la bloquea si no hay aprobación. Entonces un hook puede ejecutarse antes de llamar a una herramienta y comprobar que no se quiere borrar nada importante. Por tanto, la segunda pieza son los permisos y el sandbox.

**4:49** · El harness decide qué herramientas puede usar el agente, cuáles necesitan tu aprobación y dónde se ejecuta. Ese dónde es el sandbox, que es un entorno con límites que define las carpetas en las que puede escribir, qué puede leer y a qué webs puede conectarse. Bien configurado el agente trabaja con los ficheros del proyecto y no llega a tus contraseñas y solo se va a conectar a las webs que tú permites.

**5:13** · Si se equivoca y borra algo lo borra dentro de esa capa, no en tu ordenador.

**5:18** · No va a borrar algo que está fuera de tu proyecto. Así que ya tenemos un agente que actúa porque tiene acceso a herramientas y que tiene límites, pero las tareas largas lo desbordan. Cada fichero que lee y cada resultado que recibe se queda en su contexto, es decir, en el texto que el modelo tiene delante en cada paso. Cuando ese contexto se llena el modelo pierde el hilo y empieza a fallar en sus respuestas. Por tanto, la tercera pieza \[carraspeo\] es la gestión del contexto.

**5:45** · El harness decide qué ve el modelo en cada momento en su contexto, carga instrucciones solo cuando hacen falta, resume lo antiguo o manda a otro agente a explorar cierta información o hacer una investigación y que vuelva solo con un resumen. Y junto a eso que planifique. Antes de tocar nada el agente escribe un plan corto y luego lo va ejecutando por pasos, pero tarde o temprano la sesión se acaba y la siguiente sesión empieza de cero sin saber que se había hecho hasta ese momento.

**6:13** · Anthropic lo compara un poco como un equipo que trabaja por turnos y en el que cada ingeniero llega sin recordar nada del turno anterior. Por tanto, cuarta pieza, \[carraspeo\] memoria y estado. Esto queda fuera del modelo.

**6:25** · En la práctica son tres cosas. La primera es una lista de tareas, por ejemplo, un JSON con cada funcionalidad marcada como hecha. Eh, la agente ha planificado la tarea que tiene que hacer con una serie de pasos y cuando los va haciendo, pues los va marcando y ya están marcados como hechos o pendientes.

**6:41** · Luego hay un fichero de progreso donde la gente apunta qué ha hecho en la sesión y qué falta. Y tenemos Git que guarda cada cambio, incluidos esos dos ficheros. En el agents.md, el fichero de instrucciones que el harness carga siempre, pondrías una regla para que al empezar la sesión lea la lista de cosas que tiene por hacer y el progreso y elija una tarea pendiente. Y al terminar marca esa tarea como hecha, actualiza el progreso y hace un commit y ya está. El agente ahora tiene acceso a herramientas, tiene memoria y tiene límites. Muy importante poner límites en la vida.

**7:14** · Pero aún puede decir que ha terminado y devolver una Por tanto, quinta pieza, hace falta verificar que el resultado que está devolviendo la gente está bien. La verificación son las comprobaciones que el harness ejecuta para dar una tarea por buena. Y todo esto consume tokens, es decir, cuesta dinero y a veces falla sin avisar. Por tanto, la séptima pieza del harness es la observabilidad.

**7:35** · La observabilidad es un registro de todo lo que ha pasado, qué le llegó al modelo, qué herramienta pidió, qué devolvió esa herramienta y cuántos tokens ha gastado en todo este ciclo. Esto permite que si algo sale mal tenemos una especie de caja negra como la de los aviones en la que podemos ver qué ha pasado y qué ha hecho el modelo.

**7:56** · Y junto a la traza tenemos un presupuesto, un máximo número de pasos que permitimos al bucle agéntico y también un número máximo de tokens. Para que un agente pues no se quede atascado en un bucle sin fin gastando todos tus tokens sin que te enteres. Fíjate en cómo hemos llegado hasta aquí. Ninguna pieza del harness estaba al principio, las hemos ido añadiendo según veíamos las limitaciones del modelo. Ya sabes de qué está hecho un harness, pero dos equipos de ingenieros aplicaron esta misma regla y llegaron a harnesses casi opuestos.

**8:26** · Uno apostó por preparar el terreno antes de que la gente empiece a trabajar y el otro apostó por revisar todo lo que hace la gente después. ¿Por qué? Vamos a ello. Si has llegado a este punto del vídeo ya estás pensando como alguien que va a diseñar un harness. Vas a diseñar tu propio harness para tu agente de inteligencia artificial. Vamos a analizar dos harnesses reales, el de OpenAI y el de Anthropic. Que el de OpenAI está dentro de Codex y el de Anthropic está dentro de Claude Code.

### Nivel 3 · Los harnesses de OpenAI y Anthropic explicados

**8:55** · Cualquier control sobre el modelo se puede dividir en dos tipos. El primer tipo son las guías que actúan antes de que la gente haga nada para que acierte a la primera. Por ejemplo, una skill con la plantilla con la que arranca el proyecto sería hm una guía. Ahí le vas poniendo todas las instrucciones con lo que quieres que haga la gente. Y luego, por otro lado, están los sensores que actúan después de que la gente ha hecho un paso para detectar si el modelo se ha equivocado o no. Por ejemplo, un sensor sería un hook que revisa la acción y la bloquea si no tiene aprobación.

**9:25** · Y cada uno de los dos, tanto las guías como los sensores, pueden ser de dos clases. La primera es computacional, es decir, es código normal y corriente, nada que ver con el modelo de inteligencia artificial, esta manera es rápida y barata, o puede ser inferencial, es decir, hay otro modelo aparte que lee y juzga si el resultado es bueno. Este caso es más flexible, pero también es más lento y más caro. Necesitas las dos cosas.

**9:51** · Solo con sensores el agente repite los mismos errores y solo con guías nunca vas a saber si las guías han funcionado o si el modelo se las ha saltado. Por ejemplo, el equipo de tres ingenieros que desarrolló Sora en OpenAI no escribió el código, sino que preparó el entorno para que los agentes pudieran hacer trabajo útil. Su apuesta fuerte estuvo en las guías. El repositorio del proyecto era la única fuente de verdad y si algo no estaba en el repo, para el agente no existía.

**10:17** · Lo que antes estaba especificado en Google Docs, en Slack o en la cabeza de alguien que pasaba por ahí dentro de OpenAI, pasaba a ficheros dentro de una carpeta del repositorio.

**10:29** · Así que los ficheros agents.md funcionaban como un mapa que indicaba a la gente dónde tenía que mirar. Era un fichero corto de unas 100 líneas que la gente recibe siempre y que funciona como un índice. Le dice qué hay en los documentos del repositorio y dónde buscar cada cosa. Y después las reglas de arquitectura se comprobaban con test en cada cambio. Por ejemplo, una de sus reglas limita el tamaño de los ficheros.

**10:52** · Si el agente escribe uno demasiado largo, se detectaba de manera automática y el mensaje de error le explicaba a la gente qué tenía que hacer para arreglarlo. Con eso llegaron a tareas de más de 6 horas muchas veces mientras ellos dormían. El agente ya no necesitaba que una persona le confirmara si estaba por el buen camino. Todo lo que tenía que saber estaba en el repositorio y las reglas le avisaban en cuanto se equivocaba. Además, OpenAI le dio forma de comprobar su propio trabajo. El agente podía arrancar la aplicación, usarla en un navegador y consultar sus registros y métricas.

**11:21** · Así era capaz de detectar un fallo, corregirlo y volver a probar. El segundo caso de Harness es el de Anthropic y volvemos al editor de videojuegos. Aquí la apuesta fuerte estaba en los sensores. En Anthropic montaron tres agentes, un planificador que convierte el prompt en una especificación completa, un generador que escribe el código por partes y un evaluador que no escribe código, solo lo comprueba. Antes de cada parte, el agente generador y evaluador acuerdan qué significa terminar una tarea. ¿Te acuerdas del primer intento en el que el juego no funcionaba?

**11:52** · Pues en ese intento los \[carraspeo\] personajes aparecían en pantalla, pero no respondían a los controles y el agente que lo había hecho no se dio cuenta. Ese es justo el tipo de fallo que el agente evaluador está ahí para encontrar. El agente evaluador es parte del Harness. Ahora seguro que estás pensando una cosa. El segundo intento costó 200 dólares, más de 20 veces Y el planificador implementó 16 funcionalidades cuando el prompt pedía solo cuatro, el prompt original. ¿No será simplemente que el harness hizo que se gastara más?

**12:22** · Pues es una buena pregunta y la respuesta depende de tu caso, que es justo lo que toca ahora, en el nivel cuatro. Hasta aquí has visto qué es un harness, de qué está hecho y cómo lo plantean las empresas top. Ahora toca decidir el tuyo. La primera decisión, de dónde partes. Tienes tres opciones. Usar un harness que ya esté hecho y configurarlo. Puedes usar Cloud Code, puedes usar Codex, puedes usar Cursor. Ya traen el bucle, ya traen las herramientas, los permisos y la gestión del contexto. Tú lo adaptas con tus instrucciones, tus procedimientos y tus hooks según te vaya bien.

### Nivel 4 · ¿Qué harness necesita tu agente?

**12:52** · También tienes la opción de construir tu propio harness a mano sobre un SDK, como el Cloud Agent SDK o el LangGraph. Esto tiene sentido cuando el agente vive dentro de tu producto y necesitas controlar cada pieza. Y si partes de uno hecho, ¿cuál eliges? Para empezar a elegir, coge una hoja de papel y apúntate dos preguntas.

**13:12** · ¿Qué trae de serie cada harness y cuánto vas a reconstruir tú? En una esquina están Cloud Code, Codex y Cursor, que traen casi todas las piezas que has visto hasta aquí y tú solo tienes que ajustarla. Aun así, el harness se nota.

**13:27** · Según un análisis de Encord Labs, el mismo GPT 5.5, mismo modelo, sacó un 61,5% en funcionalidad dentro de Codex y un 87,2% dentro de Cursor. O sea, que el harness importa. Y luego en la esquina contraria tenemos harnesses más minimalistas. Está Pi, que trae cuatro herramientas, leer, escribir, editar y ejecutar, y unas instrucciones de menos de 1000 tokens.

**13:53** · Todo lo demás lo tienes que ir añadiendo tú con extensiones. Por otro lado, DeepSeek Harness, de código abierto, trae un agente completo, pero se puede cambiar cada pieza. Su lema es que todo es un plugin, incluido el propio bucle agéntico. Y si tu agente no programa, sino que, por ejemplo, prepara y publica contenido en redes, lo habitual es construirlo con algo como LangChain o LangGraph, que te dan un harness mínimo y piezas para añadir.

**14:17** · Ninguno gana en todo, así que tienes que elegir el harness que va contigo según cuánto control vayas a necesitar y cuánto mantenimiento quieres asumir. Y luego tenemos la segunda decisión, cuántas riendas le vas a poner a tu caballo, porque lo suyo es empezar con poco e ir añadiendo una pieza solo cuando hayas visto fallar algo del modelo que usas.

**14:38** · También es importante que lo que no puede fallar bajo ningún concepto lo especifiques en código y no en un prompt, porque las instrucciones orientan al modelo, pero los hooks y los tests obligan a cumplir algo, porque si no dan fallo y no puede continuar.

**14:52** · Piensa en una escalera de cinco escalones. En el primer escalón tienes las instrucciones escritas, un agents.md que explica cómo se trabaja en tu proyecto, qué tecnologías usas, cómo se lanzan los tests y qué es lo que no se va a tocar. Y en el segundo están los procedimientos fijos. Si el agente hace algo siempre igual, como por ejemplo preparar una versión nueva, se lo das escrito en una skill para que no improvise los pasos. En el tercer escalón tienes los tests, los hooks y todo lo que bloquee. Aquí el agente ya no puede saltarse una regla ni dar algo por terminado si los tests fallan.

**15:24** · En el cuarto escalón tendrías varios agentes con papeles distintos, un agente que planifica, otro agente que construye y otro que revisa, como en el editor de videojuegos de Anthropic. Y en el último escalón están los agentes que trabajan solos con trazas, presupuesto y alertas para que te enteres solo si algo falla.

**15:44** · Y ahora seguro que ya sabéis por qué el segundo agente de Anthropic consiguió un videojuego funcional. El segundo agente planificó antes de construir, dividió el trabajo en partes, acordó qué significaba terminado y, sobre todo, alguien distinto, otro agente, comprobó cada parte como lo haría un usuario. ¿Y los 200 dólares? Pues la historia tiene un final. Poco después salió una nueva versión de de Claude Opus y Anthropic volvió a probar su harness con el modelo nuevo.

**16:12** · Quitaron partes que el modelo ya no necesitaba y vieron que el agente evaluador, en este caso, solo compensaba cuando la tarea estaba más allá de lo que el modelo hacía bien el solo. En el resto de casos era coste de más.

**16:25** · Realmente cada pieza del harness lleva dentro una suposición sobre lo que el modelo no sabe hacer bien el solo y esas suposiciones van caducando cuando las versiones nuevas de los modelos van mejorando. Es decir, cada vez que cambies de modelo tendrás que revisar tu harness. Ahora ya sabes que el modelo pone la capacidad y el harness decide cuánta de esa capacidad llega a funcionar. Y si te has quedado pensando cuál de estos harnesses te conviene a ti, ese puede ser el próximo vídeo, una comparativa de Cloud Code, Codex, Cursor, P, DeepSeek harness.

### Elige un harness

**16:55** · Si te interesa, dale me gusta a este vídeo y déjame un comentario diciendo cuál usas tú y a cuál te plantearías cambiar. O si quieres un vídeo específico sobre un harness concreto, solo tienes que pedirlo.