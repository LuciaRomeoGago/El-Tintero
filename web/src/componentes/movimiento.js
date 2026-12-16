// Activa el movimiento de 06 · Movimiento. Las piezas se reconocen por el nombre de su capa en Figma.
import { activarReserva } from "./reserva.js";
import { activarAreas } from "./areas.js";
// Sin JavaScript o con "reducir movimiento" todo se ve quieto y completo.
import { respuesta } from "./respuestas.js";

const q = (raiz, sel) => [...raiz.querySelectorAll(sel)];
const texto = (p) => { const e = p.querySelector(".solo-escritorio") || p; return [...e.childNodes].map((n) => (n.nodeName === "BR" ? " " : n.textContent)).join("").trim(); };

// Lo que hace funcionar la página (no es movimiento): corre también con "reducir movimiento".
function funciones(raiz, limpiar) {
  // Preguntas frecuentes que se abren y cierran
  acordeones(raiz, limpiar);
  // Reserva simulada: opciones, campos y lugar guardado
  activarReserva(raiz, limpiar);
  // Áreas de la Home: ver / ocultar materias
  activarAreas(raiz, limpiar);
  // Carruseles (Quiénes enseñan): la fila se desliza con las flechas rojas
  q(raiz, "[class*='__anterior']").forEach((ant) => {
    const sec = ant.closest("section");
    const sig = sec && sec.querySelector("[class*='__siguiente']");
    const fila = sec && sec.querySelector("[class*='__grilla']");
    if (!sig || !fila || fila.dataset.carrusel) return;
    fila.dataset.carrusel = "1";
    fila.classList.add("carrusel");
    const estado = () => {
      ant.setAttribute("aria-disabled", fila.scrollLeft <= 2);
      sig.setAttribute("aria-disabled", fila.scrollLeft + fila.clientWidth >= fila.scrollWidth - 2);
    };
    [[ant, -1, "Ver anteriores"], [sig, 1, "Ver siguientes"]].forEach(([b, dir, txt]) => {
      b.tabIndex = 0;
      b.setAttribute("role", "button"); b.setAttribute("aria-label", txt); b.classList.add("carrusel__boton");
      const mover = () => fila.scrollBy({ left: dir * fila.clientWidth * 0.75 });
      const tecla = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); mover(); } };
      b.addEventListener("click", mover); b.addEventListener("keydown", tecla);
      limpiar.push(() => { b.removeEventListener("click", mover); b.removeEventListener("keydown", tecla); });
    });
    fila.addEventListener("scroll", estado, { passive: true });
    limpiar.push(() => fila.removeEventListener("scroll", estado));
    estado();
  });

}

export function activarMovimiento(raiz) {
  if (typeof window === "undefined" || !raiz || !("IntersectionObserver" in window)) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const l = []; funciones(raiz, l); return () => l.forEach((f) => f());
  }
  const limpiar = [];
  const alto = window.innerHeight;
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add("visto"); e.target.dispatchEvent(new Event("visto")); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  limpiar.push(() => io.disconnect());
  const visible = (el) => el.offsetParent !== null;
  // primero se mide todo y después se cambian las clases: medir y cambiar intercalado obliga a recalcular la página entera cada vez
  const cambios = [];
  const observar = (el, cls, esconderArriba = true) => {
    if (!visible(el)) return;
    if (esconderArriba === false || el.getBoundingClientRect().top > alto * 0.92) cambios.push(() => { el.classList.add(cls); io.observe(el); });
  };

  // Entrada de contenido: sube 18 px y aparece (solo lo que está más abajo de la primera pantalla)
  q(raiz, "main > section > *").forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.position !== "absolute" && cs.display !== "none" && !/__pista/.test(el.className)) observar(el, "mov-entra");
  });
  // Trazos rojos que se dibujan solos
  q(raiz, ".trazo").forEach((el) => observar(el, "mov-trazo", false));
  // Resaltador
  q(raiz, "[class*='__resaltador']").forEach((el) => observar(el, "mov-resaltador", false));
  cambios.forEach((f) => f());

  // Números que cuentan (1,2 s)
  q(raiz, "[class*='numeros'] p, main > section:first-child p").forEach((p) => {
    const m = p.textContent.trim().match(/^(\d+)(%?)$/);
    if (!m || !visible(p)) return;
    const fin = +m[1], suf = m[2];
    p.addEventListener("visto", () => {
      const t0 = performance.now();
      // mientras cuenta, la caja queda fija y aislada: cambiar el número no obliga a recalcular toda la página
      p.style.width = `${p.offsetWidth}px`; p.style.height = `${p.offsetHeight}px`; p.style.contain = "strict";
      const listo = () => { p.style.width = ""; p.style.height = ""; p.style.contain = ""; };
      const paso = (t) => { const k = Math.min(1, (t - t0) / 1200); const e = 1 - Math.pow(1 - k, 3); p.textContent = Math.round(fin * e) + suf; if (k < 1) requestAnimationFrame(paso); else listo(); };
      requestAnimationFrame(paso);
    }, { once: true });
    io.observe(p);
  });

  // Hojas apiladas: en escritorio cada hoja queda pegada abajo del encabezado mientras pasa la siguiente
  if (window.matchMedia("(min-width: 1024px)").matches) {
    const fondo = getComputedStyle(document.body).backgroundColor;
    const hojas = q(raiz, "main > section[class*='pila'] > *").filter((h) => getComputedStyle(h).position !== "absolute");
    hojas.forEach((h) => {
      h.style.position = "sticky";
      // la hoja de abajo queda tapada entera: si el degradé de Figma es translúcido, se le pone el papel detrás
      if (getComputedStyle(h).backgroundColor === "rgba(0, 0, 0, 0)") h.style.backgroundColor = fondo;
    });
    // una hoja más alta que la pantalla se pega recién cuando se ve su borde de abajo (si no, la siguiente la tapa antes)
    const pegar = () => {
      const e = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--escala")) || 1;
      hojas.forEach((h) => { h.style.top = Math.min(78, (innerHeight - h.getBoundingClientRect().height) / e) + "px"; });
    };
    pegar(); window.addEventListener("resize", pegar);
    limpiar.push(() => window.removeEventListener("resize", pegar));
  }

  // en otra tarea: juntas con lo de arriba hacían una sola tarea larga que traba la página
  const t = setTimeout(() => funciones(raiz, limpiar), 0);
  limpiar.push(() => clearTimeout(t));

  return () => limpiar.forEach((f) => f());
}

// Acordeón de preguntas: en Figma está abierta la primera y las demás cerradas, con su signo + / −.
function acordeones(raiz, limpiar) {
  const signos = q(raiz, "p").filter((p) => /^[+−–]$/.test(p.textContent.trim()));
  const grupos = new Map();
  for (const p of signos) {
    const signo = p.parentElement.children.length === 1 ? p.parentElement : p; // a veces el signo va suelto, sin círculo
    const fila = signo.parentElement, item = fila.parentElement;
    if (!fila.querySelector("p") || !texto(fila.querySelector("p")).endsWith("?")) continue;
    const lista = grupos.get(item.parentElement) || []; lista.push({ item, fila, signo, abierta: p.textContent.trim() !== "+" }); grupos.set(item.parentElement, lista);
  }
  // Los estilos de abierta/cerrada se copian del ejemplo más cercano (a veces Figma separa las preguntas en dos contenedores)
  const todos = [...grupos.values()].flat();
  const cercano = (cont, cond) => { for (let a = cont; a && a !== raiz; a = a.parentElement) { const x = todos.find((i) => cond(i) && a.contains(i.item)); if (x) return x; } return null; };
  let n = 0;
  for (const [cont, items] of grupos) {
    const modelo = cercano(cont, (i) => i.abierta && i.item.children.length > 1), cerrado = cercano(cont, (i) => !i.abierta && i.signo.tagName !== "P");
    if (!modelo || !cerrado) continue;
    const respModelo = modelo.item.querySelector(":scope > .acordeon__caja .acordeon__interior > *") || [...modelo.item.children].find((c) => c !== modelo.fila);
    if (!respModelo) continue;
    const clases = { abierta: [modelo.signo.className, modelo.signo.firstElementChild.className], cerrada: [cerrado.signo.className, cerrado.signo.firstElementChild.className] };
    for (const it of items) {
      if (it.item.dataset.acordeon) continue;
      let resp = [...it.item.children].find((c) => c !== it.fila);
      if (!resp) {
        const txt = respuesta(texto(it.fila.querySelector("p")));
        if (!txt) continue; // sin respuesta conocida: queda como en Figma
        resp = respModelo.cloneNode(true);
        (resp.tagName === "P" ? resp : resp.querySelector("p")).textContent = txt;
        it.item.appendChild(resp);
      }
      it.item.dataset.acordeon = "1";
      const caja = document.createElement("div"); caja.className = "acordeon__caja"; caja.id = `acordeon-${++n}`;
      const interior = document.createElement("div"); interior.className = "acordeon__interior";
      resp.replaceWith(caja); interior.appendChild(resp); caja.appendChild(interior);
      const hueco = parseFloat(getComputedStyle(it.item).rowGap) || 0; // cerrada, la pregunta no deja el espacio de la respuesta
      const poner = (abierta) => {
        it.abierta = abierta; caja.classList.toggle("acordeon__caja--abierta", abierta); caja.style.marginTop = abierta ? "0px" : `-${hueco}px`;
        const menos = (modelo.signo.tagName === "P" ? modelo.signo : modelo.signo.firstElementChild).textContent.trim(); // el guion que usó Figma
        if (it.signo.tagName === "P") it.signo.textContent = abierta ? menos : "+";
        else { const [cs, cp] = abierta ? clases.abierta : clases.cerrada; it.signo.className = cs; it.signo.firstElementChild.className = cp; it.signo.firstElementChild.textContent = abierta ? menos : "+"; }
        it.fila.setAttribute("aria-expanded", String(abierta));
      };
      Object.assign(it.fila, { role: "button", tabIndex: 0 }); it.fila.setAttribute("role", "button"); it.fila.setAttribute("aria-controls", caja.id); it.fila.style.cursor = "pointer";
      const alternar = () => poner(!it.abierta);
      const tecla = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternar(); } };
      it.fila.addEventListener("click", alternar); it.fila.addEventListener("keydown", tecla);
      limpiar.push(() => { it.fila.removeEventListener("click", alternar); it.fila.removeEventListener("keydown", tecla); });
      poner(it.abierta);
    }
  }
}
