// Krátke videá pre Videozónu: zmenšená verzia zo socialne/web (scripts/videa_na_web.py), ak chýba, pôvodné video
import fs from 'node:fs';
import type { APIRoute } from 'astro';
import { KRATKE } from '../../lib/videa';

export const getStaticPaths = () => KRATKE.map((v) => ({ params: { reel: v.id }, props: { subor: v.subory.mp4 } }));

export const GET: APIRoute = ({ props }) => new Response(new Uint8Array(fs.readFileSync(props.subor)), { headers: { 'Content-Type': 'video/mp4' } });
