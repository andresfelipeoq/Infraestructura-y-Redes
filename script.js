// Cada tema: [nombre, explicación, conceptos, horizonte 2027+, código, resultado]
const temas = [
["Linux","Sistema operativo de código abierto cuyo núcleo administra hardware, procesos, memoria, usuarios, permisos y archivos. Es multiusuario y multitarea, se automatiza con scripts y se administra a distancia. Ubuntu, Debian, Fedora, Red Hat y Arch son distribuciones conocidas. Mueve servidores web, bases de datos, contenedores, supercomputadores y dispositivos integrados.","Núcleo|Permisos|Scripts|SSH|Distribuciones","Base de la nube y de la computación para IA, con partes del núcleo escritas en Rust y observabilidad profunda con eBPF.",`chmod 750 respaldo.sh
./respaldo.sh`,"Copia de seguridad creada correctamente."],
["Git","Control de versiones distribuido: registra cada cambio y permite que varias personas trabajen sin perder el historial. Con él creas repositorios, haces commits, abres ramas, comparas versiones, recuperas estados anteriores y resuelves conflictos. Una función nueva nace en su rama y luego se integra a la principal.","Repositorio|Commit|Rama|Merge|Conflictos","Asistentes que resumen cambios, sugieren mensajes y detectan errores antes de integrar.",`git switch -c nueva-funcion
git add .
git commit -m "Agrega formulario"`,"[nueva-funcion a1b2c3d] Agrega formulario"],
["GitHub","Plataforma que aloja repositorios Git y organiza el trabajo en equipo: repositorios públicos y privados, Pull Requests para revisar código, Issues para tareas, Actions para automatizar, wikis, proyectos y permisos. Además es tu portafolio profesional.","Pull Request|Issues|Actions|Wikis|Permisos","Agentes de IA que proponen Pull Requests y revisión humana como control de calidad indispensable.",`git remote add origin URL_DEL_REPOSITORIO
git push -u origin main`,"Rama main publicada en GitHub."],
["Docker","Empaqueta una aplicación con sus dependencias en un contenedor que se comporta igual en distintos equipos. Comparte el núcleo del anfitrión, por eso es más liviano que una máquina virtual. La imagen es la plantilla, el Dockerfile la describe, el volumen conserva datos, la red comunica y Compose une varios servicios.","Imagen|Contenedor|Dockerfile|Volumen|Red|Compose","Imágenes mínimas y firmadas, y modelos de IA empaquetados como cualquier otro servicio.",`FROM nginx:alpine
COPY . /usr/share/nginx/html`,"Imagen construida: el sitio queda servido por Nginx."],
["Kubernetes","Plataforma abierta que despliega, escala y recupera contenedores. El Pod agrupa contenedores, el Node los ejecuta y el Cluster reúne los nodos. Deployment define actualizaciones, Service da acceso estable, ConfigMap guarda configuración y Secret datos sensibles.","Pod|Node|Cluster|Deployment|Service|Secret","Entornos híbridos, reparto inteligente de GPU para IA y escalamiento predictivo.",`kubectl scale deployment tienda --replicas=5`,"deployment.apps/tienda scaled"],
["Integración continua (CI)","Práctica de unir con frecuencia el trabajo de todos en un repositorio compartido. Cada cambio compila, ejecuta pruebas, revisa dependencias y mide calidad. Así los errores aparecen pronto, cuando son fáciles y baratos de corregir.","Compilación|Pruebas|Calidad|Detección temprana","Pruebas generadas y priorizadas con IA que anticipan fallos antes de producción.",`on: [push]
jobs:
  pruebas:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm test`,"Todas las pruebas aprobadas."],
["Entrega y despliegue continuo (CD)","La entrega continua mantiene el software siempre listo para publicarse; el despliegue continuo publica automáticamente lo que cumple las condiciones. Administran versiones, preparan entornos y reducen tareas manuales sin perder estabilidad.","Versiones|Entornos|Automatización|Reversión","Lanzamientos graduales vigilados por sistemas que revierten solos al detectar anomalías.",`pruebas -> staging -> aprobación -> producción`,"Versión 2.0 publicada sin interrupciones."],
["Amazon Web Services (AWS)","Plataforma de nube para ejecutar aplicaciones sin comprar servidores. EC2 ofrece máquinas virtuales, S3 almacena objetos, RDS administra bases de datos, Lambda ejecuta funciones, VPC aísla redes, CloudFront entrega contenido, EKS gestiona Kubernetes, CloudWatch supervisa e IAM controla permisos.","EC2|S3|RDS|Lambda|VPC|CloudFront|EKS|CloudWatch|IAM","Servicios de IA generativa y agentes, chips propios y mayor atención al consumo energético y al costo.",`aws s3 cp foto.jpg s3://mi-bucket/`,"upload: foto.jpg to s3://mi-bucket/foto.jpg"],
["Computación en la nube","Acceso por red a servidores, almacenamiento, bases de datos, herramientas e IA según la necesidad. Ofrece acceso remoto, escalabilidad, aprovisionamiento bajo demanda, automatización, administración central, pago por consumo y distribución geográfica.","Bajo demanda|Escalabilidad|Pago por uso|Regiones","Computación en el borde, nubes soberanas, gestión de costos (FinOps) y sostenibilidad.",`usuarios = 5000
servidores = ceil(usuarios / 1000)`,"Se aprovisionan 5 servidores."],
["Modelos de servicio en la nube","Definen quién administra qué. En IaaS recibes servidores, redes y almacenamiento y gestionas sistema y aplicaciones. En PaaS recibes un entorno listo para desplegar tu código. En SaaS usas una aplicación terminada y solo la configuras.","IaaS|PaaS|SaaS|Responsabilidad compartida","Plataformas internas de desarrollo y modelos de IA ofrecidos como servicio.",`IaaS: máquina virtual
PaaS: plataforma de despliegue
SaaS: correo web`,"A más servicio administrado, menos control y menos tareas operativas."],
["Modelos de implementación de nube","La nube pública pertenece a un proveedor y se contrata; la privada se dedica a una organización con controles propios; la híbrida combina ambas según la carga; la multinube usa varios proveedores para aprovechar capacidades y reducir dependencia.","Pública|Privada|Híbrida|Multinube","Interoperabilidad y una sola consola para gobernar entornos distribuidos.",`datos_sensibles -> nube privada
sitio_web -> nube pública`,"Arquitectura híbrida configurada."],
["Redes informáticas","Conectan computadores, servidores, teléfonos, impresoras y sensores para compartir información. Usan tarjetas de red, switches, routers, puntos de acceso, medios cableados o inalámbricos, direcciones IP y protocolos. Según su alcance son PAN, LAN, MAN o WAN.","Switch|Router|IP|LAN|WAN","Wi-Fi 7, 5G avanzado, camino hacia 6G, redes definidas por software y más Internet de las cosas.",`ip 192.168.1.10/24`,"Red 192.168.1.0 con 254 direcciones para equipos."],
["Servidores","Sistemas que entregan recursos a otros equipos, físicos, virtuales o en la nube. Hay servidores web, de aplicaciones, de bases de datos, de archivos, DNS, de correo y proxy. Administrarlos exige conocer sistemas, redes, seguridad, almacenamiento, rendimiento y supervisión.","Web|Aplicaciones|Datos|Archivos|DNS|Correo|Proxy","Servidores con aceleradores para IA, refrigeración líquida y gestión predictiva de fallos.",`systemctl status nginx`,"nginx.service: active (running)"],
["Tecnologías web","HTML estructura el contenido, CSS le da estilo y JavaScript comportamiento. HTTP y HTTPS comunican cliente y servidor, DNS traduce nombres, JSON intercambia datos y WebSockets permite conversación en tiempo real. Así nacen plataformas educativas y tiendas virtuales.","HTML|CSS|JavaScript|HTTPS|JSON|WebSockets","Aplicaciones progresivas, WebAssembly, interfaces inteligentes y servicios distribuidos.",`const s = new WebSocket("wss://ejemplo.com/chat");
s.onopen = () => s.send("Hola");`,"Conexión abierta: mensaje enviado."],
["Modelo OSI","Marco de referencia en siete capas para entender cómo viaja la información y diagnosticar fallos. Toca cada capa para explorarla.","Siete capas|Diagnóstico|Referencia","Sigue vigente como lenguaje común para diseñar y proteger redes.",`diagnóstico: cable -> IP -> puerto -> aplicación`,"Se revisa de la capa 1 hacia la capa 7."],
["Modelo TCP/IP","Base de Internet en cuatro capas: acceso a la red (medio físico), Internet (direcciona paquetes con IP), transporte (TCP y UDP) y aplicación (HTTP, DNS, SMTP, FTP). TCP se orienta a conexión y confirma la entrega; UDP prioriza la rapidez y tolera pérdidas.","Acceso|Internet|Transporte|Aplicación","Más adopción de IPv6 y de QUIC, que transporta HTTP/3 sobre UDP.",`SYN -> SYN-ACK -> ACK`,"Conexión TCP establecida."],
["Protocolos de red","Reglas de comunicación: HTTP transfiere recursos y HTTPS los cifra con TLS; TCP entrega ordenado y UDP sin conexión; IP direcciona; DNS resuelve nombres; DHCP asigna configuración; SSH administra de forma segura; SMTP envía correo y FTP transfiere archivos, con opciones más seguras como SFTP.","HTTP|HTTPS|TCP|UDP|IP|DNS|DHCP|SSH|SMTP|FTP","Baja latencia, cifrado poscuántico y protocolos ligeros para dispositivos conectados.",`nslookup ejemplo.com`,"El DNS devuelve la dirección IP del dominio."],
["Seguridad informática de infraestructura","Protege servidores, redes, sistemas, aplicaciones y datos contra accesos indebidos y pérdidas: identidades y mínimo privilegio, autenticación multifactor, cifrado, segmentación, firewalls, parches, copias de seguridad, monitoreo, detección de intrusos y gestión de vulnerabilidades, también en contenedores y nube.","Zero Trust|MFA|Cifrado|Firewall|Backups","Zero Trust, claves de acceso sin contraseña, criptografía poscuántica y detección de anomalías con IA.",`ufw default deny incoming
ufw allow 443/tcp
ufw enable`,"Firewall activo: solo entra HTTPS."],
["Virtualización y contenedores","Una máquina virtual ejecuta su propio sistema operativo sobre un hipervisor; un contenedor comparte el núcleo del anfitrión. La primera consolida servidores; el segundo transporta aplicaciones. Juntos forman centros de datos flexibles y eficientes.","Hipervisor|Máquina virtual|Contenedor|Consolidación","MicroVM que combinan aislamiento fuerte y arranque veloz, y WebAssembly en el servidor.",`1 servidor físico = 4 VM = 40 contenedores (ejemplo)`,"Mejor aprovechamiento del hardware."],
["Infraestructura como código (IaC)","Servidores y redes se describen en archivos en lugar de crearse a mano. Terraform, Ansible y AWS CloudFormation aportan repetibilidad, menos errores, control de versiones, despliegues automáticos, auditoría y varios entornos idénticos.","Terraform|Ansible|CloudFormation|Auditoría","Plataformas que detectan desviaciones y proponen correcciones con aprobación humana.",`resource "aws_s3_bucket" "datos" {
  bucket = "curso-datos-ejemplo"
}`,"Plan: 1 recurso por crear."]
];

const $ = (id) => document.getElementById(id);
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const limpiar = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

$("lista").innerHTML = temas.map(([nombre, texto, chips, futuro, codigo], i) => `
<article class="modulo">
  <button class="titulo" aria-expanded="false">${nombre}</button>
  <div class="panel"><div><div class="contenido">
    <p>${texto}</p>
    <div class="chips">${chips.split("|").map((c) => `<span>${c}</span>`).join("")}</div>
    <p class="futuro"><strong>Horizonte 2027:</strong> ${futuro}</p>
    <pre><code>${esc(codigo)}</code></pre>
    <button class="boton ejecutar" data-i="${i}">Ver resultado</button>
    <p class="salida" hidden></p>
  </div></div></div>
</article>`).join("");

const modulos = [...document.querySelectorAll(".modulo")];
function abrir(m, si) {
  m.classList.toggle("abierto", si);
  m.querySelector(".titulo").setAttribute("aria-expanded", si);
}

$("lista").addEventListener("click", (e) => {
  const titulo = e.target.closest(".titulo");
  if (titulo) {
    const m = titulo.parentElement;
    abrir(m, !m.classList.contains("abierto"));
  }
  const boton = e.target.closest(".ejecutar");
  if (boton) {
    const salida = boton.nextElementSibling;
    salida.hidden = !salida.hidden;
    salida.textContent = temas[boton.dataset.i][5];
    boton.textContent = salida.hidden ? "Ver resultado" : "Ocultar resultado";
  }
});

$("todos").addEventListener("click", () => {
  const si = modulos.some((m) => !m.classList.contains("abierto"));
  modulos.forEach((m) => abrir(m, si));
  $("todos").textContent = si ? "Cerrar todas" : "Abrir todas";
});

$("buscar").addEventListener("input", (e) => {
  const q = limpiar(e.target.value);
  modulos.forEach((m) => (m.hidden = !limpiar(m.textContent).includes(q)));
  $("vacio").hidden = modulos.some((m) => !m.hidden);
});

const frases = ["Sistemas que nunca se detienen", "Redes que conectan el mundo", "Nube, contenedores y automatización"];
let frase = 0, letra = 0, paso = 1;
(function escribir() {
  letra += paso;
  $("escritura").textContent = frases[frase].slice(0, letra);
  let espera = paso > 0 ? 70 : 35;
  if (letra === frases[frase].length) { paso = -1; espera = 1600; }
  if (letra === 0) { paso = 1; frase = (frase + 1) % frases.length; }
  setTimeout(escribir, espera);
})();

addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progreso").style.width = (scrollY / max) * 100 + "%";
});

// Explorador de capas del modelo OSI
const capas = [["7 Aplicación","Servicios para las apps: web, correo y archivos."],["6 Presentación","Codifica, transforma y representa la información."],["5 Sesión","Abre, administra y cierra sesiones."],["4 Transporte","Comunicación entre extremos con TCP y UDP."],["3 Red","Direcciona y mueve paquetes con IP."],["2 Enlace de datos","Direcciones físicas dentro del mismo enlace."],["1 Física","Señales por cable, fibra o aire."]];
const osi = modulos[temas.findIndex((t) => t[0] === "Modelo OSI")];
osi.querySelector(".chips").insertAdjacentHTML("afterend", `<div class="capas">${capas.map((c) => `<button>${c[0]}</button>`).join("")}</div><p class="salida">Selecciona una capa.</p>`);
const botones = [...osi.querySelectorAll(".capas button")];
botones.forEach((b, i) => b.addEventListener("click", () => {
  botones.forEach((x) => x.classList.toggle("activo", x === b));
  osi.querySelector(".capas + .salida").textContent = capas[i][1];
}));

// Terminal de práctica
const respuestas = {
  ayuda: "Comandos: ls, git status, docker ps, ping, deploy, limpiar",
  ls: "apuntes  proyecto  Dockerfile  README.md",
  "git status": "En la rama main. No hay cambios pendientes.",
  "docker ps": "web   nginx:alpine   en ejecución   puerto 8080",
  ping: "Respuesta recibida: 64 bytes, tiempo=12 ms",
  deploy: "Compilando...\nEjecutando pruebas...\nPublicando en la nube...\nDespliegue exitoso."
};
function ejecutar(texto) {
  const orden = texto.trim().toLowerCase();
  const pantalla = $("pantalla");
  if (orden === "limpiar") { pantalla.textContent = ""; return; }
  pantalla.textContent += "\n$ " + orden + "\n" + (respuestas[orden] || "Comando no reconocido. Escribe ayuda.");
  pantalla.scrollTop = pantalla.scrollHeight;
}
document.querySelector(".comandos").addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") ejecutar(e.target.textContent);
});
$("comando").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.value.trim()) { ejecutar(e.target.value); e.target.value = ""; }
});

// Red de nodos animada
const lienzo = $("red");
const ctx = lienzo.getContext("2d");
const nodos = Array.from({ length: 45 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) / 900, vy: (Math.random() - 0.5) / 900 }));
const quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function dibujar() {
  const w = (lienzo.width = lienzo.offsetWidth), h = (lienzo.height = lienzo.offsetHeight);
  ctx.fillStyle = ctx.strokeStyle = "#2cff7a";
  nodos.forEach((n, i) => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > 1) n.vx *= -1;
    if (n.y < 0 || n.y > 1) n.vy *= -1;
    ctx.fillRect(n.x * w - 2, n.y * h - 2, 4, 4);
    nodos.slice(i + 1).forEach((m) => {
      if (Math.hypot((n.x - m.x) * w, (n.y - m.y) * h) < 130) {
        ctx.beginPath(); ctx.moveTo(n.x * w, n.y * h); ctx.lineTo(m.x * w, m.y * h); ctx.stroke();
      }
    });
  });
  if (!quieto) requestAnimationFrame(dibujar);
}
if (ctx) dibujar();
