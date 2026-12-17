/**
 * El cursor de Roda: un píxel de tinta (el cuadradito del video) que sigue al mouse con un poco de inercia.
 * Sobre links y botones se convierte en la O del logo (un anillo); al apretar se achica un poco.
 * Sobre una palabra que se toca dentro de un texto ([data-cursor="chico"]), el anillo es más chico.
 * En los campos de texto vuelve el cursor de siempre, para escribir.
 * Solo con mouse: en celulares y pantallas táctiles no existe. Sin movimiento, sigue al mouse sin demora.
 * Se mueve con transform (nada de top/left) y se dibuja en modo diferencia, así se ve sobre fotos claras y oscuras.
 */
const INTERACTIVO = 'a[href], button, [role="button"], [role="radio"], [role="checkbox"], [role="switch"], summary, label, [data-cursor="anillo"], .tarjeta, .panel';
const TEXTO = 'input:not([type="radio"]):not([type="checkbox"]), textarea, select, [contenteditable="true"]';

let listo = false;
export const iniciarCursor = () => {
  if (listo || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  listo = true;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cursor = document.createElement('div');
  cursor.className = 'cursor-roda';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<span class="cursor-pixel"></span><span class="cursor-anillo"></span>';
  document.body.appendChild(cursor);
  document.documentElement.classList.add('con-cursor');

  // Los modales (<dialog>) se abren en la capa superior del navegador, por encima de cualquier z-index.
  // Para que el cursor no quede debajo, también va a esa capa como popover, y cada vez que se abre un
  // modal se vuelve a subir: en la capa superior queda arriba el último que entró.
  if ('showPopover' in cursor) {
    cursor.popover = 'manual';
    const subir = () => { try { if (cursor.matches(':popover-open')) cursor.hidePopover(); cursor.showPopover(); } catch {} };
    subir();
    new MutationObserver((cambios) => {
      if (cambios.some((c) => (c.target as Element).matches?.('dialog[open]'))) subir();
    }).observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true });
  }

  let x = -100, y = -100, cx = -100, cy = -100, cuadro = 0, visto = false, espera = 0;
  // Si el mouse no se mueve, el píxel se esconde (al lado de un texto parecía un punto)
  const moverse = () => { clearTimeout(espera); cursor.classList.remove('parado'); espera = window.setTimeout(() => cursor.classList.add('parado'), 900); };
  const pintar = () => {
    // Inercia: cada cuadro recorre una parte del camino que falta (sin movimiento, llega de una)
    cx += (x - cx) * (quieto ? 1 : 0.28);
    cy += (y - cy) * (quieto ? 1 : 0.28);
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    cuadro = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(pintar) : 0;
  };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    moverse();
    if (!visto) { visto = true; cx = x; cy = y; cursor.classList.add('visible'); }
    const el = e.target as Element | null;
    const sobreTexto = !!el?.closest?.(TEXTO);
    cursor.classList.toggle('escribiendo', sobreTexto);
    // Donde la propia imagen dibuja la O (los retratos de Nosotros), el cursor se va para no duplicarla
    cursor.classList.toggle('escondido', !!el?.closest?.('[data-sin-cursor]'));
    cursor.classList.toggle('sobre', !sobreTexto && !!el?.closest?.(INTERACTIVO));
    // Sobre palabras dentro de un texto, el anillo es más chico (el grande tapaba la palabra)
    cursor.classList.toggle('chico', !!el?.closest?.('[data-cursor="chico"]'));
    if (!cuadro) cuadro = requestAnimationFrame(pintar);
  }, { passive: true });
  addEventListener('pointerdown', () => cursor.classList.add('apretado'), { passive: true });
  addEventListener('pointerup', () => cursor.classList.remove('apretado'), { passive: true });
  // Al scrollear, lo que estaba debajo cambió: deja de ser el anillo hasta el próximo movimiento
  addEventListener('scroll', () => cursor.classList.remove('sobre'), { passive: true });
  // Si el mouse sale de la ventana, el cursor se va con él
  document.addEventListener('pointerleave', () => cursor.classList.remove('visible'));
  document.addEventListener('pointerenter', () => { if (visto) cursor.classList.add('visible'); });
};
