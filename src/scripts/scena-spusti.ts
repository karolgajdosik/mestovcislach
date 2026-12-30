// Kedy sa má stiahnuť 3D: až keď je stránka načítaná, prehliadač voľný a scéna blízko obrazovky.
// Pri zapnutom šetrení dát ostane obrázok.
export function scenaPoNacitani(host: HTMLElement, fn: () => void) {
  if ((navigator as any).connection?.saveData) { host.classList.add('sc-bez3d'); return; }
  const blizko = () => { const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: '200px' }); io.observe(host); };
  const volno = () => ('requestIdleCallback' in window ? requestIdleCallback(blizko, { timeout: 1500 }) : setTimeout(blizko, 250));
  if (document.readyState === 'complete') volno(); else addEventListener('load', volno, { once: true });
}
