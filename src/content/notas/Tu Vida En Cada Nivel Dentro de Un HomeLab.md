---
Tipo: "Entretenimiento"
Categoria_Entre: "Predeterminada"
Url: "https://www.youtube.com/watch?v=XHbQjSMYNbg"
description: "En algún armario de tu casa hay un portátil viejo que no vale nada. En unos años puede ser el origen de un rack lleno de servidores, y de una factura de luz que te hace dudar de tus decisiones. En e"
Imagen: "https://i.ytimg.com/vi/XHbQjSMYNbg/maxresdefault.jpg"
Host: "youtube.com "
Etiquetas:
  - "clippings"
Idiomas:
  - "Español"
tags:
  - "#Entretenimiento/youtube/Nivel_Tech"
---

![](https://www.youtube.com/watch?v=XHbQjSMYNbg)

En algún armario de tu casa hay un portátil viejo que no vale nada. En unos años puede ser el origen de un rack lleno de servidores, y de una factura de luz que te hace dudar de tus decisiones.  
  
En este vídeo recorremos los 10 niveles de un homelab, del primer servidor improvisado a una infraestructura que sobrevive aunque falle un disco, un switch o un servidor entero.  
  
Cada nivel tiene tres partes: qué haces, el error que casi todos cometen y qué te empuja al siguiente nivel.  
  
# Capítulos  
  
0:00 Un portátil olvidado y una factura de luz  
0:26 Cómo funcionan los 10 niveles  
0:53 Nivel 1: El principiante  
2:45 Nivel 2: El manitas (Docker)  
4:18 Nivel 3: El dueño de un servidor (almacenamiento y 3-2-1)  
5:52 Nivel 4: El nerd de la virtualización  
7:02 Nivel 5: El ingeniero de redes (VLAN)  
8:24 Nivel 6: El paranoico de la seguridad  
9:48 Nivel 7: El que lo autoaloja todo  
10:48 Nivel 8: El mini centro de datos  
12:04 Nivel 9: El ingeniero de homelab (automatización)  
13:11 Nivel 10: La leyenda  
14:12 Cierre y siguiente vídeo  
  
¿En qué nivel estás ahora mismo y cuál fue tu último error en el homelab?  
  
Cuéntamelo en los comentarios con el número del nivel.  
  
Leo casi todos.  
  
Si este contenido te sirve, suscríbete para no perderte el siguiente nivel de esta serie.  
  
#HomeLab #Linux #Docker


# Resumen IA

El video recorre los **10 niveles de evolución de un homelab**, explicando en cada etapa qué haces, el error más común y qué te impulsa a avanzar ([0:26](https://www.youtube.com/watch?t=26s)-[0:44](https://www.youtube.com/watch?t=44s)):

- **Nivel 1 – El principiante:** Empiezas con hardware viejo o un portátil reciclado usando Linux (como Ubuntu Server o Debian), SSH, IP estática, puertos y servicios básicos como Pi-hole o Jellyfin; el error típico es instalar todo sin anotar nada ([0:51](https://www.youtube.com/watch?t=51s)-[2:38](https://www.youtube.com/watch?t=158s)).
- **Nivel 2 – El manitas:** Introduces _Docker_ y _Docker Compose_ para aislar servicios y usar paneles como Homer o Homepage, pero suele fallar guardar datos dentro del contenedor sin volúmenes ([2:43](https://www.youtube.com/watch?t=163s)-[3:42](https://www.youtube.com/watch?t=222s)).
- **Nivel 3 – El dueño de un servidor:** Das el salto a mejor hardware y almacenamiento con RAID, ZFS, TrueNAS o Unraid, cometiendo el error de confundir redundancia con respaldos en lugar de aplicar la regla 3-2-1 ([4:16](https://www.youtube.com/watch?t=256s)-[5:45](https://www.youtube.com/watch?t=345s)).
- **Nivel 4 – El nerd de la virtualización:** Instalas un hipervisor como Proxmox para ejecutar máquinas virtuales y usar instantáneas, con el error habitual de crear máquinas sin orden ni nombres claros ([5:50](https://www.youtube.com/watch?t=350s)-[6:56](https://www.youtube.com/watch?t=416s)).
- **Nivel 5 – El ingeniero de redes:** Sumas un switch gestionable y _VLANs_ para segmentar redes, donde el fallo común es crear demasiadas sin dibujar ni entender su arquitectura ([7:02](https://www.youtube.com/watch?t=422s)-[8:07](https://www.youtube.com/watch?t=487s)).
- **Nivel 6 – El paranoico de la seguridad:** Endureces el acceso con claves SSH, 2FA, proxy inverso, túneles, VPNs como WireGuard y monitoreo de logs, descuidando a veces mantener el sistema actualizado ([8:23](https://www.youtube.com/watch?t=503s)-[9:48](https://www.youtube.com/watch?t=588s)).
- **Nivel 7 – El que lo autoaloja todo:** Sustituyes servicios en la nube por alternativas propias como Nextcloud, Immich o Vaultwarden, cometiendo el error de migrar todo de golpe en lugar de hacerlo poco a poco ([9:48](https://www.youtube.com/watch?t=588s)-[10:48](https://www.youtube.com/watch?t=648s)).
- **Nivel 8 – El mini centro de datos:** Pasas a un rack y enfrentas retos físicos como consumo eléctrico, calor, ruido y SAI, perdiendo de vista el costo anual de mantenerlo encendido ([10:48](https://www.youtube.com/watch?t=648s)-[12:04](https://www.youtube.com/watch?t=724s)).
- **Nivel 9 – El ingeniero de homelab:** Automatizas mediante infraestructura como código con Ansible, Terraform u OpenTofu y GitOps, cayendo a veces en automatizar procesos que aún no dominas a mano ([12:04](https://www.youtube.com/watch?t=724s)-[13:11](https://www.youtube.com/watch?t=791s)).
- **Nivel 10 – La leyenda:** Construyes un entorno redundante con alta disponibilidad, pruebas reales de restauración de copias de seguridad y simulación de fallos ([13:11](https://www.youtube.com/watch?t=791s)-[14:11](https://www.youtube.com/watch?t=851s)).

## Terminos

### Homer o homepage

En un _homelab_ o servidor casero, esta combinación es el estándar para que servicios como **Homer** o **Homepage** (y las aplicaciones que enlazan, como Jellyfin, Immich, AdGuard Home o Uptime Kuma) no se pisen entre sí por dependencias, versiones o puertos.

En el ecosistema de contenedores y _self-hosting_, los paneles tipo **Homepage** o **Homer** (conocidos como _application dashboards_ o lanzadores) se dividen según su nivel de automatización, gestión de usuarios y capacidad de integración.

#### 1. Los más utilizados en el ámbito personal (_Homelab_)

En entornos personales se prioriza la rapidez, la configuración declarativa (YAML/Git) o la edición visual rápida sin necesidad de gestionar múltiples roles corporativos:

- **Homepage (`gethomepage/homepage`):** Actualmente es el estándar de facto para configuración por archivos YAML. Consume muy poca memoria (~60–150 MB de RAM), se integra con más de 100 servicios mediante _widgets_ en tiempo real (Docker, Proxmox, Jellyfin, Home Assistant, Pi-hole, etc.) y permite autodescubrimiento mediante etiquetas (_labels_) en Docker Compose.
    
- **Homarr:** Es el principal rival de Homepage, enfocado en configuración 100 % visual (_drag-and-drop_ desde el navegador). Incluye base de datos propia, sistema de autenticación integrado y _widgets_ interactivos, aunque consume más RAM (~250+ MB) que Homepage.
    
- **Homer:** El más ligero y minimalista. Genera una página estática a partir de un único archivo `config.yml`. No consulta APIs ni requiere acceso al _socket_ de Docker, lo que lo hace muy seguro y rápido si solo buscas un directorio limpio de enlaces.
    
- **Dashy:** Muy popular por su nivel de personalización visual, temas, pestañas y comprobación de estado (_healthchecks_ HTTP/ping por tarjeta). Permite editar tanto por YAML como desde su interfaz web.
    
- **Glance:** Un binario ligero en Go orientado a combinar accesos directos con información diaria en una sola vista (estado de contenedores Docker, RSS, clima, monitoreo de servidores y métricas).
    
- **Heimdall y Flame:** Clásicos lanzadores minimalistas. Heimdall destaca por su sencillez visual desde la interfaz web, mientras que Flame permite ocultar enlaces detrás de autenticación y autodescubrir contenedores vía etiquetas de Docker.
    

#### 2. Los más utilizados en el ámbito empresarial (Intranets, DevOps y Operaciones)

En empresas, los paneles tipo Homer/Homepage suelen evolucionar hacia **portales internos con control de acceso (SSO/RBAC)** o **paneles operativos** donde distintos equipos (desarrollo, soporte, administración) ven únicamente las herramientas autorizadas:

- **Homarr (con SSO / OIDC):** Muy usado en pymes y equipos técnicos porque soporta gestión de usuarios, permisos por tablero e integración con proveedores de identidad (Authentik, Authelia, Keycloak) sin montar un portal complejo.
    
- **Organizr:** Pensado para centralizar múltiples aplicaciones web dentro de una misma interfaz con pestañas (_iframes_) y control de acceso por niveles de usuario (administrador, usuario, invitado), útil en equipos pequeños o entornos de soporte interno.
    
- **Portainer / Dockge / Dokploy (gestión + panel operativo):** Cuando el equipo necesita no solo abrir las apps sino administrar los contenedores y pilas de Docker Compose desde una interfaz web con auditoría y roles, se recurre a Portainer (en entornos empresariales con RBAC) o alternativas ligeras como Dockge y Dokploy.
    
- **Backstage (CNCF / Spotify):** Es el equivalente empresarial a gran escala (un _Internal Developer Portal_). Centraliza microservicios, documentación técnica, APIs (Swagger/OpenAPI), plantillas de despliegue y catálogos de servicios bajo autenticación corporativa.
    
- **LinkStack / Heimdall en intranets departamentales:** Usados en oficinas o áreas no técnicas como página de inicio del navegador corporativo para agrupar ERP, CRM, mesa de ayuda, documentación interna y herramientas web sin exponer métricas de infraestructura.
#### Comparativa rápida para elegir

| **Herramienta** | **Configuración**            | **Autenticación / Roles** | **Consumo**           | **Uso ideal**                               |
| --------------- | ---------------------------- | ------------------------- | --------------------- | ------------------------------------------- |
| **Homer**       | Archivo YAML estático        | Externa (proxy inverso)   | Mínimo (~15–30 MB)    | Directorio rápido y ultraseguro             |
| **Homepage**    | YAML + Docker labels         | Externa (proxy inverso)   | Bajo (~64–150 MB)     | Homelab técnico con métricas y Git          |
| **Homarr**      | Interfaz web (_drag & drop_) | Integrada + SSO/OIDC      | Medio (~250+ MB)      | Uso personal visual o equipos/pymes         |
| **Dashy**       | Web UI o YAML                | Integrada / Keycloak      | Medio (~150–250 MB)   | Monitoreo visual de estado + temas          |
| **Glance**      | Archivo YAML                 | Externa (proxy inverso)   | Muy bajo (binario Go) | Panel diario (servicios + feeds + host)     |
| **Backstage**   | Catálogos YAML + plugins     | SSO corporativo + RBAC    | Alto (Node + DB)      | Portales internos de ingeniería en empresas |

# Enlaces externos
[[¿Qué es Proxmox - Curso Proxmox desde 0 (Cap. 1)]]
[[comparativo_omv_truenas_casaos]]