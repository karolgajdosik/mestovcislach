// Súbory filmových preletov zo socialne/prelety: veľký film je v častiach po 8 sekúnd (Cloudflare Pages dovolí súbor najviac 25 MiB)
import fs from 'node:fs';
import type { APIRoute } from 'astro';
import { PRELETY } from '../../../lib/prelety';

const DIR = 'socialne/prelety', TYP: Record<string, string> = { m3u8: 'application/vnd.apple.mpegurl', m4s: 'video/iso.segment', mp4: 'video/mp4', jpg: 'image/jpeg' };
export const getStaticPaths = () => PRELETY.flatMap((p) => fs.readdirSync(`${DIR}/${p.slug}`).map((f) => ({ params: { subor: `${p.slug}/${f}` } })));

export const GET: APIRoute = ({ params }) => new Response(new Uint8Array(fs.readFileSync(`${DIR}/${params.subor}`)), { headers: { 'Content-Type': TYP[params.subor!.split('.').pop()!] ?? 'application/octet-stream' } });
