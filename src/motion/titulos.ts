/**
 * Cómo aparecen los títulos. Cada uno elige su efecto con data-titulo="…", según lo que dice y lo que tiene alrededor:
 * donde hay poco, el efecto es fuerte; donde hay mucho (tarjetas, textos, fotos), es suave.
 *
 *   o         Nosotros: la palabra se abre por un círculo que nace en su O, como la O del inicio.
 *   giro      Cuánto sale tu web: cada letra sube desde atrás de una línea, girando.
 *   codigo    lo que invita a escribirnos (Contanos qué buscás, ¿Hacemos la tuya?, ¿Querés una así…?): las letras
 *             pasan por signos en rosa hasta quedar escritas.
 *   desorden  Ninguna igual a otra: cada palabra llega desde otro lado y con otro giro.
 *   estirar   títulos de sección con aire alrededor: las letras crecen desde la base con un rebote.
 *   palabras  títulos con mucho alrededor (imágenes, tarjetas, textos): las palabras suben desde atrás de una línea, sin más.
 *             Va en Trabajos, Proyectos y el nombre de cada caso: ahí mandan las imágenes, no el título.
 *
 * Lo que los une: la curva de la web, una sola vez cada uno, menos de un segundo y medio, y solo transform, opacity y
 * clip-path. Sin movimiento (o sin JS) los títulos están quietos y completos: el estado oculto solo existe con JS.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SIGNOS = 'RODA#/<>{}01_';

type Partes = { palabras: HTMLElement[]; letras: HTMLElement[] };

/**
 * Parte el texto del título en palabras (con su máscara) y, si hace falta, en letras. Lo que está en .sr-only queda como está.
 * Sin letras, cada palabra conserva su kerning.
 */
const partir = (h: HTMLElement, conLetras = true): Partes => {
  if (!h.querySelector('.sr-only') && !h.hasAttribute('aria-label')) h.setAttribute('aria-label', h.textContent!.replace(/\s+/g, ' ').trim());
  const recorrer = (n: Node) => {
    if (n.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      n.textContent!.split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
        const pal = document.createElement('span');
        pal.className = 't-pal';
        pal.setAttribute('aria-hidden', 'true');
        const dentro = document.createElement('span');
        dentro.className = 't-dentro';
        if (conLetras) [...t].forEach((c) => { const l = document.createElement('span'); l.className = 't-letra'; l.textContent = c; dentro.appendChild(l); });
        else dentro.textContent = t;
        pal.appendChild(dentro);
        frag.appendChild(pal);
      });
      n.parentNode!.replaceChild(frag, n);
    } else if (n instanceof HTMLElement && !n.classList.contains('sr-only')) {
      [...n.childNodes].forEach(recorrer);
    }
  };
  [...h.childNodes].forEach(recorrer);
  return { palabras: [...h.querySelectorAll<HTMLElement>('.t-dentro')], letras: [...h.querySelectorAll<HTMLElement>('.t-letra')] };
};

const azar = (a: number, b: number) => a + Math.random() * (b - a);

const efectos: Record<string, (h: HTMLElement) => gsap.core.Timeline> = {
  o(h) {
    // El centro de la primera O (o de la palabra, si no tiene)
    const r = document.createRange();
    const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    let x = h.offsetWidth / 2, y = h.offsetHeight / 2;
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.parentElement?.closest('.sr-only')) continue;
      const i = n.textContent!.search(/[oO]/);
      if (i >= 0) {
        r.setStart(n, i); r.setEnd(n, i + 1);
        const b = r.getBoundingClientRect(), c = h.getBoundingClientRect();
        x = b.left - c.left + b.width / 2; y = b.top - c.top + b.height / 2;
        break;
      }
    }
    const radio = Math.hypot(Math.max(x, h.offsetWidth - x), Math.max(y, h.offsetHeight - y)) + 20;
    return gsap.timeline({ onComplete: () => gsap.set(h, { clearProps: 'clipPath' }) })
      .fromTo(h, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${radio}px at ${x}px ${y}px)`, duration: 1.2, ease: 'expo.inOut' });
  },

  giro(h) {
    const { letras } = partir(h);
    h.classList.add('t-mascara');
    return gsap.timeline().fromTo(letras, { yPercent: 118, rotate: 14 }, { yPercent: 0, rotate: 0, duration: 0.9, ease: 'expo.out', stagger: 0.026 });
  },

  palabras(h) {
    const { palabras } = partir(h, false);
    h.classList.add('t-mascara');
    return gsap.timeline().fromTo(palabras, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06 });
  },

  codigo(h) {
    const { letras } = partir(h);
    const estado = { p: 0 };
    // Cuántas letras van cifradas a la vez delante de las que ya quedaron escritas
    const COLA = 5;
    const total = letras.length + COLA;
    // Los signos cambian cada 70 ms (no en cada cuadro): así se alcanzan a ver
    let ultimo = 0;
    return gsap.timeline().fromTo(estado, { p: 0 }, {
      // Más largo en títulos largos, hasta 2,4 s
      p: 1, duration: Math.min(2.4, 1.2 + letras.length * 0.045), ease: 'power1.inOut',
      onUpdate: () => {
        const ahora = performance.now();
        const cambiar = ahora - ultimo > 70;
        if (cambiar) ultimo = ahora;
        letras.forEach((l, i) => {
          const fijo = estado.p * total - COLA > i;
          const vivo = estado.p * total > i;
          // El ancho de cada letra queda fijo (la final, invisible) para que la palabra no tiemble
          if (fijo || !vivo) l.dataset.signo = '';
          else if (cambiar || !l.dataset.signo) l.dataset.signo = SIGNOS[(Math.random() * SIGNOS.length) | 0];
          l.classList.toggle('t-cifrada', !fijo);
        });
      },
      onComplete: () => letras.forEach((l) => l.classList.remove('t-cifrada')),
    });
  },

  desorden(h) {
    const { palabras } = partir(h, false);
    // Cuánto viajan depende del ancho: en celu, menos
    const lejos = Math.min(260, innerWidth * 0.3);
    return gsap.timeline().from(palabras, {
      x: () => azar(-lejos, lejos), y: () => azar(-lejos * 0.6, lejos * 0.6), rotate: () => azar(-35, 35), opacity: 0,
      duration: 1, ease: 'back.out(1.4)', stagger: 0.09,
    });
  },

  estirar(h) {
    const { letras } = partir(h);
    return gsap.timeline().fromTo(letras, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.8, ease: 'back.out(2.2)', stagger: 0.035 });
  },
};

export function iniciarTitulos() {
  gsap.utils.toArray<HTMLElement>('[data-titulo]').forEach((h) => {
    const efecto = efectos[h.dataset.titulo!];
    if (!efecto) { h.classList.add('t-listo'); return; }
    ScrollTrigger.create({
      trigger: h,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        h.classList.add('t-listo');
        efecto(h);
      },
    });
  });
}
