---
Tipo: Entretenimiento
Categoria_Entre: Youtube
Url: https://www.youtube.com/watch?v=Zgx-AN8XbnQ
description: En este vídeo vemos paso a paso cómo crear y configurar tu propio Agente de IA en Linux desde cero utilizando Nanobot, un orquestador ultraligero de código abierto. Analizamos el cuello de botella rea
Imagen: https://i.ytimg.com/vi/Zgx-AN8XbnQ/maxresdefault.jpg
Host: "youtube.com "
Etiquetas:
  - clippings
Idiomas:
tags:
---

![](https://www.youtube.com/watch?v=Zgx-AN8XbnQ)

En este vídeo vemos paso a paso cómo crear y configurar tu propio Agente de IA en Linux desde cero utilizando Nanobot, un orquestador ultraligero de código abierto. Analizamos el cuello de botella real de la VRAM en tarjetas gráficas domésticas, cómo combinar modelos en la nube con ejecución 100 % local (arquitectura híbrida), memoria persistente y consolidación automática (Dream), automatizaciones, servidores MCP en solo lectura, Skills personalizadas de ciberseguridad en Bash e interfaz en terminal (TUI)  
  
📑 Infografía comparativa de modelos VRAM Ollama  
https://sec2john.com/static/images/guia\_modelos\_vram\_ollama-v3.png  
  
🛠️ COMANDOS UTILIZADOS EN EL TUTORIAL  
Comandos y Scripts (Gist): https://gist.github.com/sec2john/01456860b7077cb83407c2788ad6a998  
  
📌 CONTENIDO DEL VÍDEO  
00:00 - ¿Qué vamos a hacer?  
00:55 - Qué es Nanobot: Cerebro vs. Extremidades  
02:03 - Instalación base de Nanobot (entorno virtual de python)  
03:26 - El cuello de botella del hardware: VRAM, offloading y prueba 3B vs 7B en Ollama  
08:53 - Configurar Nanobot en modo Chatbot (prueba 3B vs 7B en RTX 1660)  
10:32 - Configurar Nanobot como Agente ejecutor de comandos (prueba de organización de ficheros)  
12:39 - Arquitectura Híbrida con Gemini. Prueba de organización de ficheros (con éxito)  
15:42 - Búsqueda web resiliente (DuckDuckGo + Jina Reader) GTA6 en Linux?  
17:34 - Memoria persistente (MEMORY.md) y limpieza automática (Dream)  
18:52 - Automatizaciones: /goal, Subagentes, Cron, /trigger y HEARTBEAT.md  
23:34 - MCP (Model Context Protocol): Conectar Obsidian blindado en solo lectura  
26:02 - Skills bajo demanda: Auditoría estática de seguridad en Bash y URLs  
28:50 - Nanobot en Terminal Nativa (TUI)  
29:15 - Conclusiones: Cuándo usar local frente a nube y despedida  
  
#Linux #InteligenciaArtificial #Nanobot #Ollama #SysAdmin #OpenSource #Ciberseguridad

## Transcript

### What are we going to build?

**0:00** · Fijaros, qué rapidez. Ha creado un comando, ahí está utilizando la skill que le hemos dicho y peligroso no ejecutar. Puedes instalar tu propio agente de IA en tu PC con Linux. Y ojo, no hablo de un simple chat como ChatGPT donde preguntas y te suelta texto. Hablo de un asistente integrado de verdad en tu sistema operativo que ejecuta comandos en la terminal, organiza tus carpetas, busca en internet o te avisa al móvil cuando algo falla en tu equipo. Para lograrlo he estado destripando Nanobot, un orquestador de software libre ultraligero que nos permite montar este agente desde cero en nuestra propia máquina.

**0:31** · He puesto a prueba sus límites con mi propia tarjeta gráfica porque no todos tenemos una granja de servidores ni gráficas de 64 GB en casa. La mía apenas tiene 6 GB y ya cumple 7 años. Y spoiler, aun así he conseguido montar un agente que rinde bien gracias a este tutorial. Tengas el nivel de Linux que tengas, tengas la gráfica que tengas, si quieres entender de verdad cómo funcionan los agentes de IA por dentro y poner uno a trabajar en tu ordenador, quédate. ¿Pero qué es exactamente Nanobot? Cuando usas una interfaz de chat tradicional como la web de ChatGPT o Claude, estás frente a un sistema pasivo.

### What is Nanobot: Brain vs. Limbs

**1:01** · Tú preguntas, la IA procesa texto y te devuelve una respuesta en pantalla. Si te da un script o una configuración, la tarea de copiar, pegar, crear el archivo y ejecutarlo sigue siendo 100% tuya. Y aquí es donde cambia la película.

**1:15** · Nanobot es un framework de agente personal ultraligero, de código abierto y autohojado, escrito en Python. Tiene interfaz de chat, sí, pero por debajo es un orquestador con capacidad de acción real sobre tu sistema operativo. Para entender cómo funciona por dentro, imagínalo como un cuerpo humano dividido en dos partes muy claras. Primero, el cerebro, el modelo de lenguaje o LLM. Es quien razona, decide qué herramientas hacen falta y redacta las respuestas.

**1:41** · Puede ser un modelo local corriendo con Ollama o un API en la nube como Gemini o Claude. Nanobot no trae ningún modelo metido dentro al instalarlo, se lo conectas tú. Y segundo, los brazos y las piernas. Es el servicio en Python que corre en segundo plano en tu Linux.

**1:55** · Cuando el cerebro decide que necesita leer un archivo o lanzar un comando, le manda la orden estructurada a y Nanobot es quien ejecuta físicamente la acción en tu máquina. Pues venga, vamos a hacer que nos crezcan manos y piernas. El único requisito previo que necesitamos es que esté instalada la versión Python 3 11 como mínimo. En mi caso tengo la 3 15. No es necesario que instale nada más. Como estoy en un sistema Fedora utilizo DNF e instalaré la versión 3 11 en caso de ser necesario. Y si estuviera en un sistema basado en Debian utilizaría esta otra instrucción. Vamos a crear la carpeta de Nanobot.

### Base Nanobot installation (Python virtual environment)

**2:26** · Luego, en lugar de tocar el Python original de la distribución, vamos a crear un entorno virtual en Python. Así no me arriesgo a romper el Python de la distribución y trabajamos en un bloque o en una caja, digamos, aislada. Entramos en el directorio que hemos creado previamente y utilizamos la instrucción de Python 3 crear un entorno virtual. Y para activarlo directamente hacemos un source de V Env. Veis que nos ha creado esa carpeta dentro de Nanobot bin activate.

**2:55** · Y veis que nos está indicando aquí que está en un entorno virtual de Python. Si miramos aquí la versión, pues sería la 3 15, si no podríamos instalar aquí la que necesitemos. Vamos a instalar en este entorno pip para poder descargar paquetes de Python. Y por último, vamos a instalar Nanobot AI, ese comando de ahí. Y lo instalamos directamente con pip, es más sencillo. ¿Vale? Ahora ha terminado. Y un detalle, para el día a día utilizando Nanobot lo que podemos hacer es activar y desactivar el entorno, ¿vale? Y vemos que nos abre el navegador y veis que es una interfaz muy parecida a cualquiera que ya conocemos, tipo ChatGPT.

**3:25** · Y antes de ponerte a descargar modelos de IA a lo loco en tu ordenador hay un cuello de botella de hardware que tienes que entender sí o sí para no desesperarte. Si quieres correr IA en local hay una regla que manda por encima de todo, la memoria VRAM de tu tarjeta gráfica.

### Hardware bottleneck: VRAM, offloading, and 3B vs. 7B benchmark in Ollama

**3:40** · Los modelos de lenguaje se cargan ahí dentro porque las gráficas procesan en paralelo. Si el modelo cabe entero en tu VRAM vuela a decenas de palabras por segundo, pero como se pase aunque sea por unos pocos megas el sistema desborda hacia la memoria RAM normal del PC, lo que se conoce como offloading, y la velocidad cae en picado. Por eso en los nombres de modelos como Llama, Mistral o Quen verás siempre un número, 3B, 7B, 8B.

**4:04** · Son los miles de millones de parámetros.

**4:07** · Un modelo de 3B pesa unos 2,5 GB. Uno de 7B ya sube casi a cinco.

**4:13** · Y cuidado con un error típico, que tu gráfica tenga 6 GB como mi modesta GTX 1660 no significa que puedas meter un modelo de 5,5 GB. Un agente necesita VRAM libre extra para la ventana de contexto, es decir, lo que recuerda, cada archivo que lee y cada salida del terminal ocupa memoria adicional.

**4:31** · Entonces, ¿cuál tienes que elegir? Te dejo en la descripción esta referencia para que escojas el modelo cuen más adecuado a tu hardware. Ahí se explica también por qué cuen es una buena opción para crear un agente. En Linux tienes muchas interfaces gráficas muy majas, pero para integrar nuestro agente por terminal la opción más directa y ligera es ollama. Lo instalamos con su script oficial. Eso sí, asegúrate antes de tener instalados los drivers propietarios de Nvidia. Con el driver libre nouveau no va a funcionar. Y verifica con el comando nvidia-smi que detecta la tarjeta. Esto lo vamos a hacer ahora en un segundo. ¿Vale?

**5:01** · Ya he terminado y ahora voy a descargar y medir en bruto dos modelos de la familia cuen 2.5, que es la óptima para mi tarjeta gráfica, el de tres billones de parámetros y el de siete. Aquí abajo vamos a poner nvidia-smi como más pequeño. Bueno, estáis viendo mi tarjeta gráfica y efectivamente está usándose. Y por otro lado, aquí abajo voy a utilizar el comando ollama ps, ¿vale?

**5:23** · Que ahora mismo no está siendo usado por nada, pero en cuanto carguemos el modelo con ollama se van a cargar ciertos datos y vamos a verificar que se está utilizando la tarjeta gráfica y la GPU en los modelos. ¿Vale? Ejecutamos el comando ollama run cuen 25 3B y le voy a indicar verbose para que nos dé más información.

**5:43** · Este comando primero lo que hace es descargar el modelo si no lo tiene y después correrlo. Vamos a esperar a que descargue del todo. Ya está terminando de descargarse. De acuerdo. Y aquí vemos que ya nos está preguntando por un mensaje, ¿no? ¿Esto es una inteligencia artificial o es un modelo al que ya podemos preguntarle cosas desde consola?

**5:59** · Hola, explícame lo que es Linux. ¿Vale?

**6:02** · Estamos viendo que abajo el modelo que está cargado está utilizando 100% GPU.

**6:07** · Eso es correcto, está totalmente cargado la GPU. Y ahora cuando empiece a procesar veremos que el porcentaje de uso de la GPU sube. La primera carga siempre lleva un poco más de tiempo.

**6:16** · Vale, ahí vemos que nos está respondiendo a una velocidad bastante aceptable y la GPU está al 94%. ¿Vale?

**6:22** · He vuelto a preguntar para evitar la primera carga y ahora me ha dado una respuesta superrápida. Veis que escribe rapidísimo. 144 tokens por segundo es una barbaridad. Vamos a salir y vamos a cargar el modelo 7B, que ocupa un poco más, pero todavía está dentro de los límites de mi tarjeta gráfica. Vale, una vez descarga lo ejecuto y le voy a hacer la misma pregunta. Aquí vemos que la cadencia es un poco menor. ¿Por qué?

**6:45** · Vamos a activar Ollama PS. Vemos que tiene un 5% CPU y un 95% GPU. Esto es que ya se está pasando y está utilizando parte del procesador, cosa que no es deseable. Se nota perfectamente en que la velocidad de tokens por segundo es bastante más lenta. Para hacernos una idea, básicamente el 3B, el primero escribe casi dos folios en 14 segundos y el de 7B tarda cinco veces más y suelta menos texto porque está tirando de memoria RAM. Volvemos a nuestro navegador con Nanobot activo y ahora vamos a configurarlo aquí.

**7:16** · Vamos a crear un provider que sea Ollama y un nuevo preset para cada uno de los dos modelos, 7B, y voy a crear el 3B, 3B. Guardamos, ¿vale? Y vemos que tenemos los dos modelos aquí. Tenemos uno Vamos a cambiarlos, vamos a poner el 3B como defecto y el fallback el 7B. Vemos que permite seleccionarlo aquí. Vamos a seleccionar el 3B y le vamos a hacer una pregunta. Vemos que está trabajando y nos devolverá la respuesta cuando pueda.

**7:46** · La primera respuesta suele tardar bastante más entre que hace la carga del modelo. Vale, ahí está respondiendo y nos devuelve la información en el chat, como veíamos antes en la consola. Y ahora vamos a utilizar el segundo modelo, el 7B, y vamos a hacer la misma pregunta. Lleva por 10 segundos, lleva por los 25 segundos, está tardando demasiado, 50 segundos y trabajando.

**8:09** · Fijaros, ahora está buscando en la web, no ha podido buscarlo fuera, ya lleva casi dos minutos y medio, ¿vale? Y nos está respondiendo este mensaje, que ninguna de las funciones provistas en el JSON forma en el formato JSON en el fondo nos está dando un error. ¿Por qué ocurre esto? Por dos cosas a la vez.

**8:28** · Primero, el offloading. Segundo, lo que NanoBot manda por detrás. En cada mensaje inyecta un paquete oculto enorme con la definición de todas sus herramientas, exec, archivos, web y los ficheros markdown del workspace. Como llama abre por defecto una ventana de solo 4096 tokens, este paquete desborda la memoria y recorta las instrucciones por la mitad. El modelo 7B lee instrucciones amputadas y por eso entra en pánico. Entonces, ¿qué podemos hacer de forma sencilla y realista con una gráfica modesta como la mía para funcionar en local?

### Configuring Nanobot in Chatbot mode (3B vs. 7B test on GTX 1660)

**8:58** · Pues tenemos un primer escenario, escenario A, que es configurar solamente un chatbot local privado. Para ello vamos a editar la configuración, aquí la tenemos, y aquí vemos una cantidad de información grande, pero es muy sencillo. Lo primero vamos a ponerle todas las herramientas a false para disminuir ese paquete que se envía. El max tool iterations lo vamos a dejar en uno, muy disminuido, y los tokens máximos aquí los tenemos que dejar a un valor menor para sincronizarlos con Oyama, 4096.

**9:31** · Así no corta el historial en silencio. Y con esto vamos a reiniciar nuestro NanoBot Web UI. Hola, ahora eres un chatbot. Necesito que me expliques qué es Linux. Vale, ha tardado un poquillo por ser la primera consulta cargando el modelo. Si seguimos hablando con él, por ejemplo, explícame la gestión de memoria, pues veis que la respuesta es instantánea, prácticamente.

**9:59** · Si cambiamos a nuestro modelo 7B, hola, ¿cómo estás? Va a tardar bastante en cargar el modelo en memoria. Cuando digo memoria me refiero a la VRAM de la gráfica. Lleva por el segundo 45. La verdad es que se nota mucho la diferencia. Y fijaros como me responde de lento. Hola, estoy bien, gracias por preguntar. ¿Qué es Linux? Veis que ahora va ya instantáneo, pero el ritmo es demasiado lento. Esto prácticamente es inviable. ¿Qué pasa? Que el modelo 3B tiene menor calidad que el 7B.

**10:28** · Voy a pararlo y luego tenemos un escenario B que es utilizar el cuen 3B como agente local y le vamos a dar simplemente la habilidad de que pueda ejecutar comandos. Esto lo hacemos así, voy a pararlo, volvemos a nuestro fichero de configuración, reactivamos la herramienta exec, vamos a bajar la temperatura para que no varíe demasiado, sobre todo si tratamos con comandos, 0 1 y vamos a abrir dentro de nuestro punto nanobot workspace un fichero MD que se llama agents.md.

### Configuring Nanobot as a command-executing Agent (file organization test)

**11:01** · Aquí directamente vamos a eliminar todas estas instrucciones, veis que es una forma de modelar el comportamiento de nuestro agente. Vamos a eliminar todo esto y vamos a dejar simplemente esto, que es un agente autónomo en Linux.

**11:14** · Cuando el usuario pida revisar, crear o mover archivos, no expliques lo que vas a hacer, invoca directamente las herramientas con exec. Lo guardamos. Y, por ejemplo, si le pido algo sencillo como que ejecute este comando, NVIDIA SMI, dime cuánta VRAM queda libre, tardará un poco con el primer arranque.

**11:29** · Ahí vemos que lo está corriendo NVIDIA SMI y aquí me está dando el resumen.

**11:34** · Muestra que hay tantos gigas o megabytes de VRAM libre, ta ta ta ta. Es decir, si le doy órdenes muy sencillas y muy directas, ejecuta tal comando para hacer algo, entonces eh funciona bien. Pero si le doy una orden un poco más complicada, como por ejemplo, organiza las imágenes de prueba archivos, vamos a copiárselos ahora al directorio de trabajo en su carpetas por fecha de modificación, lo que quiero que haga es con esta carpeta que he incluido dentro de punto nanobot workspace prueba archivos es una serie de imágenes que son las miniaturas de los vídeos del canal.

**12:05** · Cada uno tiene una fecha de modificación. Quiero que me cree un directorio con esa fecha y me introduzca cada fichero de imagen dentro de su carpeta correspondiente. Vamos a ver si es capaz de hacerlo. Voy a dejarlo así para que se vea. Ahí está trabajando, ¿vale? Ha creado o ha deducido este comando él solo. Realmente ha creado las carpetas, pero no ha introducido los ficheros dentro, es decir, se lía un poquito. Dice que se intentó organizar, pero hubo errores al mover archivos.

**12:31** · En resumidas cuentas parece que se lía un poco, así que con para confiarle tareas un poco más extensas o complejas. Así que hasta aquí hemos llegado con mi gráfica de 6 GB. Si te ha gustado el vídeo deja un buen like, suscríbete y nos vemos en el próximo. Cuidaros, un saludo. Ciau.

### Hybrid Architecture with Gemini: File organization test (success)

**12:48** · Nada de eso, siempre tenemos opciones.

**12:51** · En Local Puro tocamos techo rápido, sí, pero hay alternativa y no es gastarse 2000 € en una gráfica nueva.

**12:58** · Veamos eso de arquitectura híbrida.

**13:00** · Delegamos el cerebro a un modelo potente en la nube, mientras que Nanobot sigue ejecutando todos los comandos y tocando tus archivos 100% en local de la máquina. Vale, ¿cómo se hace? En mi caso voy a utilizar el API de Google Gemini.

**13:13** · No es necesario pagar, puedes empezar totalmente gratis sin necesidad de meter una tarjeta de crédito. Podríamos crear una API desde nivel gratuito. Solo hay que tener en cuenta dos cosas. En el plan gratuito hay límites de peticiones por minuto y Google puede usar los prompts para mejorar sus modelos. Eso quiere decir que va a utilizar tus datos para entrenar modelos, así que no metas números de cuentas corrientes ni contraseñas. Y en cuanto vinculas una cuenta con saldo, entonces desaparece este supuesto entrenamiento con tus datos.

**13:43** · Y en mi caso voy a utilizar un API key que ya tengo de mis vídeos anteriores, esta de aquí. Y os enseño el saldo que tengo ahora, 7 con 84 € y luego al final de todo el tutorial, después de enseñar las funcionalidades de Nanobot y tirar contra la API de Google Gemini, os vuelvo a mostrar para comparar el balance de gasto total, ¿vale? Volvemos a nuestro interfaz.

**14:05** · Vamos a crear un nuevo preset, vamos a poner Gemini como provider, voy a introducir el API key. En mi caso va a ser Gemini 3.8 Flash, ahí está.

**14:15** · Guardamos y lo voy a poner como predefinida o por defecto. Y, aun así, tenemos que hacer una modificación. Veis que se ha actualizado el archivo de configuración con lo que he hecho desde la interfaz gráfica. Vamos a cambiar este valor para ahorrar aún más y lo vamos a bajar a 128.000.

**14:34** · Le vamos a poner low y max tokens vamos a bajárselos a 1024, que será suficiente. Así evitamos que gaste más tokens en tareas simples. Reiniciamos de nuevo. Vale, estamos aquí, Gemini 3.8 flash, y le voy a indicar la misma acción que antes. Voy a indicarle el directorio prueba archivos con esas imágenes y las voy a volver a copiar y le voy a dar la misma orden que antes y vamos a comprobar el resultado final. Lo voy a poner así para que veamos lo que está haciendo. Fijaros qué rapidez.

**15:03** · Ha creado un comando y nos ha dado el resultado en un resumen. Nos ha metido cada thumbnail o cada miniatura en su correspondiente carpeta por fecha de modificación y no ha tardado apenas unos segundos, o sea que la diferencia es abismal. Importante, como veis, estoy limitado por mi gráfica. A partir de aquí usaré el cerebro en la nube para poder enseñarte las capacidades de Nanobot. Pero ojo, tú puedes estar funcionando muy bien en local porque tienes una gráfica mucho mejor.

**15:32** · Si es así, no te hace falta usar un API online y trabajas 100% en local y eso trae muchos beneficios, privacidad y soberanía digital como poco.

**15:40** · Enhorabuena.

### Resilient web search (DuckDuckGo + Jina Reader): GTA 6 on Linux?

**15:42** · Y ahora ya con el cerebro bien resuelto y a pleno rendimiento, vamos a poder desatar todo lo que Nanobot es capaz de hacer en nuestro Linux porque no nos va a pedir registro ni API key. Y vamos a activar Es una herramienta que limpia cualquier web llena de publicidad y JavaScript y se la entrega al modelo en Markdown puro, es decir, hace una limpieza. Le voy a hacer una pregunta real y actual al modelo. Vamos a crear una nueva conversación.

**16:07** · Busca si podremos jugar a GTA 6 en Linux cuando salga en PC y qué opciones hay de que no meta un anticheat a nivel del kernel. Veis que se pone a buscar en varias webs, en internet, las que éln cree correspondientes.

**16:21** · Dice que el servicio web no ha estado disponible en este momento y nos da una contestación que él cree adecuada. Voy a volver a preguntarle porque quiero forzar a que busque en internet. Vale, ahí ya tenemos varias páginas en las que está buscando. Algunas es cierto que cerrarán el acceso porque no puede acceder a la información. Esto se debe a paneles de cookies por el medio o incluso ehm medidas antibots. Y fijaros la respuesta más completa. ¿Tendrá anticheat a nivel del kernel? Sí, casi con total seguridad.

**16:52** · Modo campaña sí, el online no. No nos sorprende, ¿verdad?

**16:57** · También podemos ser un poco más creativos. Si le decimos que, por ejemplo, la el histórico de versiones del Linux kernel nos lo cuente como, digamos, cuéntame lo que hay en esta en esta página como si fueras un bardo en una taberna medieval. Primero lee la página y después nos da una historia y nos cuenta toda la historia de los kernels, el histórico de releases de Linux en forma de canto medieval.

**17:25** · Larga vida al núcleo libre y que jamás un pánico del kernel opaque vuestros caminos. Uno de los mayores rollos de usar inteligencia artificial en terminal o navegador es que en cuanto cierras la ventana se olvidan de todo.

### Persistent memory (MEMORY.md) and automatic cleanup (Dream)

**17:41** · De cada vez tienes que volver a contarles qué distribución usas, cómo te gustan los scripts o dónde guardas tus ficheros.

**17:47** · Pero Nano Bot guarda lo que aprendes sobre ti en un simple archivo markdown en tu disco duro que puedes abrir y editar tú mismo cuando quieras. Vale, vamos a comprobarlo. Le voy a decir, guarda en tu memoria persistente que uso Fedora 45 con KDE Plasma 682, que mis scripts van siempre en bash puro, sin dependencias externas y que mi backup va siempre a MNT backups. Y veis que me ha modificado el fichero memory.md y me lo ha incorporado aquí.

**18:13** · Podemos echarle un vistazo a nivel de sistema y veis que preferencias del usuario me lo ha guardado aquí directamente desde el prompt. Ahora, si abro un chat completamente nuevo y le indico el siguiente prompt, necesito un script rápido para respaldar mis archivos de configuración, hazlo siguiendo mis preferencias y rutas habituales, y se lo envío, lo que me devuelve es un backup config.sh y veis que ya me ha incluido ciertas cosas. Por ejemplo, pipe fail me lo ha incluido como bash puro.

**18:40** · Me está tomando los directorios que yo le he indicado como preferencias en net backups y, en resumidas cuentas, ha tenido en cuenta esas preferencias ahora y en el futuro, eso es lo interesante. Y vamos a hacer que trabaje solo. Vamos a reactivar en config.json los subagentes concurrentes, le vamos a decir max concurrent sub agents cuatro y vamos a activar el heartbeat o el latido del sistema a 60 segundos para poder comprobarlo. Primero, metas con la palabra goal y subagentes.

### Automations: /goal, Subagents, Cron, /trigger, and HEARTBEAT.md

**19:09** · En un prompt normal, si pides algo muy largo, por ejemplo esto, le indicamos la palabra especial o la acción goal y le digo, audita el estado del rendimiento actual de mi sistema Linux, CPU, ta ta ta, guarda un informe técnico, crea un script salud.sh que compruebe si la VRAM ta ta ta ta, da la meta por completada solo cuando ambos archivos existan y el script tenga permisos de ejecución. Con esto le estamos marcando un objetivo con una condición de verificación obligatoria.

**19:38** · Entonces, no va a dar la tarea por cerrada hasta que no se cumpla. Fijaros, va incluyendo cada sub tarea una debajo de otra, ¿vale? Ahí está completado y me devuelve el informe que yo le he pedido.

**19:50** · Y vemos que en el workspace me ha quedado ese salud.sh.

**19:53** · Y, además, podemos lanzarle tres sub agentes en paralelo para que auditen procesos, errores de journal CTL y puertos TCP abiertos a la vez, ¿vale?

**20:03** · Vamos a hacerlo. Uy, ahí ha creado la sub task, las acciones. Vale. Y ahí ha obtenido la respuesta de los tres sub agentes trabajando en paralelo. Y, bueno, me está dando los resultados de esta máquina. Eh, segundo, tareas programadas, cron y disparadores con trigger. Para tareas periódicas ni siquiera tienes que tocar el crontab de Linux, se lo pides en lenguaje natural, por ejemplo, revisa el uptime cada 2 minutos y avísame aquí. Y queda gestionado desde la pestaña automations, aquí a a la izquierda.

**20:31** · Entonces, por ejemplo, le voy a indicar lo siguiente, programa una tarea con cron cada 2 minutos que revise la carga media del sistema uptime y me envíe el dato aquí mismo. Ahí. Ahí la vemos. Dentro de automations, carga media, tal tal, ahí la tiene, cada 2 minutos. Y luego lo más bestia para integrar Nanobox con tu Linux son los triggers, la palabra especial trigger, que convierte cualquier chat en el receptor al que tus propios scripts de Bash o tus automatismos, servicios de systemd, lo que tengas, pueden despertar desde consola.

**21:02** · Por ejemplo, si nosotros creamos el trigger alerta de logs, lo que me devuelve Nanobox es esto, un ID que necesitamos y el comando que es este de aquí. Entonces, cualquier script de mi entorno o cualquier instrucción podría hacer uso de esto para poder interaccionar con Nanobox de la siguiente manera. Si yo hago Nanobox trigger, le indico ese TRG o ese ID y un mensaje. Por ejemplo, un error que he podido tener pues montando un sistema de ficheros a un disco.

**21:28** · Si hago esto, me lo ha encolado y, fijaros, aquí ya está trabajando porque ha recibido ese trigger. Está corriendo una serie de comandos y dice que el sistema detecta que dev sda1 ta ta ta tal, el comando mount falla como mente con alguna de estas razones ta ta ta. Es decir, le estamos pasando directamente un error que nos ha podido dar en nuestro sistema a Nanobox y la IA te está ayudando directamente a depurarlo, a encontrar el problema. Y, fijaros, ya se nos ha ejecutado la carga media del sistema de uptime. Nos dice que la carga media de 1 y 5 y 15 minutos son estas.

**21:57** · Y, por último, tenemos heartbeat, heartbeat.md, que es el vigilante silencioso. Y, ojo, la diferencia con cron eh una tarea cron se ejecuta a una hora fija y siempre se escribe aunque no pase nada. Eh heartbeat es un archivo de instrucciones de Nanobox que revisa periódicamente en silencio, ¿no? Vamos a abrirlo. Aquí vemos un template y vamos a añadir nuestras eh tareas aquí abajo. Que ejecute df -h y compruebe el porcentaje de uso de la partición raíz.

**22:26** · Si es inferior al 85% no reportes nada, si supera el 85% avísame con urgencia y luego comprueba si existe un archivo alerta crítica flag dentro del workspace y si existe lee su contenido y notifícalo de immediat, ¿de acuerdo?

**22:41** · Estos son tareas que se ejecutan de fondo. Es un chequeo de fondo, ¿no?

**22:45** · Vamos a utilizar la consola para crear ese fichero que nos indicaba y vamos a ver que realmente Nanobot reacciona.

**22:51** · Cat, hay un problema en el disco y lo derivamos a hay que incluirlo dentro de nuestro home .nanobot/workspace y lo llamamos alerta crítica flag.

**23:00** · Perdón, no es un cat, es un eco. Ahora sí, lo ha creado. Entonces, en algún momento nuestro heartbeat, en principio le pusimos 60 segundos, si no me equivoco, esto es altamente integrable con algún mecanismo que tengamos en nuestro sistema. Vale. Bueno, veis que aquí también se nos acumulan las conversaciones, ¿no? Vale, y ahí lo vemos. Ha lanzado unas cuántas a lo largo de este tiempo. Realmente pensé que me notificaba cualquier chat, pero no, solamente a uno, al último, en concreto este con este identificador. Y aquí vemos que durante un rato ha estado identificando el fichero alerta crítica punto flag con el siguiente contenido.

**23:33** · Hay un problema en disco. Hasta ahora si querías conectar con una IA con tus aplicaciones locales alguien tenía que programar esa integración a mano. Da miedo además darle acceso sin filtros a la terminal porque le abres la puerta a todo tu equipo. Para resolver esto existe MCP, el Model Context Protocol.

### MCP (Model Context Protocol): Connecting Obsidian locked in read-only mode

**23:49** · Es el protocolo de la IA.

**23:51** · Sirve para engancharle a Nanobot pequeñas funciones y decides qué puede tocar y qué no, manteniendo cerrado el candado a nuestro workspace. Vale, vamos a verlo con un caso real. Ahora quiero que Nanobot lea los guiones de vídeos que manejo dentro de Obsidian, un programa para apuntes, pero bajo ningún concepto quiero que pueda borrar o modificar ni una sola línea o letra siquiera por error. Como MCP usa NPX, que es el gestor de paquetes de NPM, instalamos Node JS lo primero.

**24:20** · Ya tengo una versión instalada y correcta y vamos a blindar el Obsidian para que en ningún caso pueda realizar nada. Para eso lo vamos a montar como solo lectura.

**24:32** · Creamos un directorio mnt/obsidian/read-only y hacemos un bind del mismo modo que hacíamos con chroot. Mi carpeta Obsidian está aquí y lo montamos en obsidian read-only y hacemos el montado real como read-only. Ahí lo tendríamos. Y ahora tenemos que modificar nuestro fichero de configuración, tenemos que activar este mcp server, esta configuración de aquí y es importante restringir al workspace, workspace true, que no salga de ahí.

**25:01** · Entonces le vamos a decir que busque en mi Obsidian dentro de creación de contenido, YouTube 2026 y cuenta cuántos scripts hay, ¿vale? Vemos que está recuperando los directorios y ahora nos sacará un resumen de lo que ha encontrado ahí. Le voy a indicar que lo haga. En el siguiente turno puedo ver ta ta tal, ta ta tal. Veis que está accediendo a mnt a mnt obsidian read-only, es decir, a nuestra carpeta protegida, ¿no? Vale, y me dice que se encuentran los siguientes guiones, los videos que ya conocéis, ta ta ta ta ta tal y me los ha desglosado todos en ristra.

**25:32** · Guiones de vídeo principales, 56 guiones, ta ta tal.

**25:38** · Bueno, y me saca el resumen. Es decir, podemos leer de nuestro Obsidian. Ahora, podríamos escribir, le voy a decir que escriba, que cree en mi Obsidian un fichero llamado 50 delete me y veis, este es el resultado esperado, no ha podido escribir, no ha sido posible crear el archivo, el directorio configurado para Obsidian, ta ta, está montado en modo de solo lectura. Es decir, es consciente de que no puede escribir por este motivo. Si metes todas tus instrucciones y manuales dentro del prompt principal quema más miles de tokens en cada pregunta.

### On-demand Skills: Static security auditing for Bash scripts and URLs

**26:07** · Para evitarlo, la novabot utiliza las skills, que son carpetas con un archivo skills.md que la gente solo carga en memoria cuando detecta que las necesita. Vale, como en este canal nos gusta la seguridad, he creado la skill seguridad bas. Bueno, la voy a crear ahora mismo. Hacemos esto, tiene que estar dentro del workspace en la carpeta skills y le llamamos seguridad bas al directorio y luego dentro de ese directorio tiene haber un fichero que se llame skill.md,

**26:34** · que lo voy a crear con nuestro cat así, perdón, un nuevo fichero y le vamos a dar este contenido, que es bastante largo, todo esto de aquí. Tiene varias reglas en las que nunca va a ejecutar el código analizado, sino solo inspeccionarlo estrictamente buscando comandos destructivos como rm -rf, conexiones externas, escalada con sudo o persistencia oculta. Es decir, estamos creando nuestro revisor de código. En este caso es bash. Vale, lo guardamos.

**27:02** · Y ahora vamos a utilizar esa skill, ¿verdad? Le voy a decir lo siguiente.

**27:09** · Utiliza la skill seguridad bash, que es como la hemos llamado, para analizar el script a continuación y dime si es peligroso ejecutarlo en mi equipo y por qué. Y le voy a pasar el script de prueba, que evidentemente tiene algunos peligros. Se lo indico, ahí está trabajando, ahí está utilizando la skill que le hemos dicho y dice veredicto peligroso, no ejecutar. Y me dice por qué. Comandos destructivos, sí, hay un posible comando destructivo. ¿Necesita acceso a la red? Sí. Descarga y ejecución de un script remoto vía curl, lo cual es peligroso.

**27:40** · Y, bueno, hace todo un desglose y un análisis de por qué este script es peligroso y no es nada recomendable ejecutarlo, ¿de acuerdo? Y no solo sirve para código que le peguemos desde aquí, también podemos combinarlo con acceso a las URL, que ya hemos visto que lo hace, ¿no? Si le digo esto, le estoy indicando usa la skill seguridad bash para analizar el script en bash que hay en esta URL, esta de aquí, que es una URL legítima del propio Nanobot para hacer la instalación directa de Nanobot desde un install.sh.

**28:12** · Entonces no debería decirnos que es peligroso, pero para ver lo que hace, pues está primero accediendo a esa URL, evidentemente descargándose el contenido, que es un script install.sh, y después le pasa la skill para averiguar si se trata de algo hm eh peligroso, ¿no? Vale, y aquí nos da el veredicto. Dice veredicto seguro, un instalador estándar de espacio de usuario. Y nos dice toda la el análisis de por qué es correcto. Se puede ejecutar con total tranquilidad como un usuario habitual, sin sudo.

**28:42** · Es un instalador oficial, bien estructurado, defensivo y diseñado para operar exclusivamente en el directorio home, ta ta ta. Y ya, por último, para los que nos gusta la consola, podemos utilizar la orden Nanobot Agent, así. Y aquí veis lo mismo. Tenemos incluso un selector para seleccionar los que hemos utilizado hasta ahora, los modelos, el Workspace Access y bueno, aquí podemos preguntarle cosas de la misma manera. Hola, estoy accediendo desde la TUI.

### Nanobot in Native Terminal (TUI)

**29:10** · Hola, te recibo perfectamente desde la TUI, ¿en qué puedo ayudar hoy? Y ojo, porque aquí no acaba lo que puede hacer este Nanobot también permite conectarse directamente con aplicaciones de mensajería como Discord, Telegram, WhatsApp o incluso por correo electrónico. Todo para que puedas controlar tu Linux desde el móvil o integrarlo en un servidor en la nube.

### Conclusions: When to use local vs. cloud and outro

**29:30** · Como este tutorial ya se nos ha ido bastante de largo, lo he dejado fuera para no saturar, pero si os interesa que prepare un vídeo específico, dejádmelo en los comentarios y lo traemos al canal.

**29:39** · Ah, y antes de terminar, ¿cuánto hemos gastado usando Gemini como cerebro en la nube? Habíamos visto que el balance inicial era 7,83 euros. A ver cuánto hemos gastado con todas estas pruebas. Ha habido alguna más de la que habéis visto, ¿no? 7,19.

**29:54** · Hemos gastado unos 0,65 céntimos de euro con las consultas que hemos hecho. Ha habido alguna más que no habéis visto, pero bueno, es un gasto bastante asumible para el potencial que puede darte. Y además, teniendo en cuenta que no es algo que utilicemos de continuo, sino a lo mejor es paradójicamente.

**30:09** · Déjate un buen like, suscríbete si aún no lo estás para no perderte los próximos vídeos. Nos vemos en el siguiente. Cuidaros. Un saludo. Chao.