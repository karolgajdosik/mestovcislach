// Zmenšený úvodný obrázok videa pre web a mobilnú appku
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { VIDEA } from '../../lib/videa';

export const getStaticPaths = () => VIDEA.map((v) => ({ params: { reel: v.reel } }));

export const GET: APIRoute = async ({ params }) => {
  const jpg = await sharp(`socialne/reels/${params.reel}/obal.jpg`).resize({ width: 480 }).jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
