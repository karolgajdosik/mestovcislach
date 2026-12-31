// Prehrá filmový prelet: na väčšej obrazovke film v plnej kvalite po častiach (HLS), na mobile a ako náhradu jeden menší súbor.
type Cast = { url: string; od: number; do: number };
const TYP = 'video/mp4; codecs="avc1.640028, mp4a.40.2"';

/** Vráti funkciu, ktorá prehrávanie uprace. */
export function pustPrelet(video: HTMLVideoElement, hls: string, mp4: string, vPlnej: boolean): () => void {
  let koniec = false, uprac = () => {};
  const maly = () => { if (koniec) return; const t = video.currentTime; uprac(); uprac = () => {}; video.src = mp4; if (t > 0.1) video.currentTime = t; void video.play().catch(() => {}); };
  const MS = (window as any).ManagedMediaSource ? null : window.MediaSource;
  if (!vPlnej) video.src = mp4;
  else if (MS?.isTypeSupported(TYP)) uprac = poCastiach(video, hls, MS, maly);
  else if (video.canPlayType('application/vnd.apple.mpegurl')) { video.addEventListener('error', maly, { once: true }); video.src = hls; uprac = () => video.removeEventListener('error', maly); }
  else video.src = mp4;
  void video.play().catch(() => {});
  return () => { koniec = true; uprac(); video.pause(); video.removeAttribute('src'); video.load(); };
}

function poCastiach(video: HTMLVideoElement, hls: string, MS: typeof MediaSource, chyba: () => void) {
  const ms = new MS(), adresa = URL.createObjectURL(ms), stop = new AbortController(); let casti: Cast[] = [], sb: SourceBuffer, beh = false, zlyhalo = false;
  const zle = (e: unknown) => { if (stop.signal.aborted || zlyhalo) return; zlyhalo = true; console.warn(e); chyba(); };
  const cakaj = () => new Promise<void>((ok, nie) => { sb.addEventListener('updateend', () => ok(), { once: true }); sb.addEventListener('error', () => nie(new Error('film')), { once: true }); });
  const vloz = async (b: ArrayBuffer) => { const p = cakaj(); sb.appendBuffer(b); await p; };
  const subor = (u: string) => fetch(u, { signal: stop.signal }).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${r.status} ${u}`))));
  const mame = (t: number) => { for (let i = 0; i < video.buffered.length; i++) if (video.buffered.start(i) <= t + 0.15 && video.buffered.end(i) > t + 0.15) return true; return false; };
  // drží načítaných asi 30 sekúnd dopredu, staršie časti púšťa z pamäte
  const dopln = async () => {
    if (beh || zlyhalo || !casti.length || stop.signal.aborted) return; beh = true;
    try {
      for (;;) {
        const t = video.currentTime, c = casti.find((x) => x.do > t + 0.01 && x.od < t + 30 && !mame(Math.max(x.od, Math.min(t, x.do - 0.3))) );
        if (!c) { if (ms.readyState === 'open' && mame(casti[casti.length - 1].do - 0.5)) ms.endOfStream(); break; }
        const b = await subor(c.url);
        if (video.buffered.length && video.buffered.start(0) < t - 40 && t > 45) { const p = cakaj(); sb.remove(0, t - 30); await p; }
        await vloz(b);
      }
    } catch (e) { zle(e); } finally { beh = false; }
  };
  ms.addEventListener('sourceopen', async () => {
    URL.revokeObjectURL(adresa);
    try {
      const text = await fetch(hls, { signal: stop.signal }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status))))), zaklad = hls.replace(/[^/]*$/, ''); let t = 0, d = 0;
      for (const r of text.split('\n')) { if (r.startsWith('#EXTINF:')) d = parseFloat(r.slice(8)); else if (r && !r.startsWith('#')) { casti.push({ url: zaklad + r.trim(), od: t, do: t + d }); t += d; } }
      sb = ms.addSourceBuffer(TYP); ms.duration = t; await vloz(await subor(zaklad + /#EXT-X-MAP:URI="([^"]+)"/.exec(text)![1])); await dopln();
    } catch (e) { zle(e); }
  }, { once: true });
  for (const u of ['timeupdate', 'seeking', 'waiting']) video.addEventListener(u, dopln, { signal: stop.signal });
  video.addEventListener('error', () => zle(video.error), { signal: stop.signal });
  video.src = adresa;
  return () => stop.abort();
}
