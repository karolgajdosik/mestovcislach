// Zmenšený úvodný obrázok videa pre web a mobilnú appku
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { S_OBRAZKOM } from '../../lib/videa';

export const getStaticPaths = () => S_OBRAZKOM.map((v) => ({ params: { reel: v.reel }, props: { subor: v.subor } }));

export const GET: APIRoute = async ({ props }) => {
  const jpg = await sharp(props.subor).resize({ width: 480 }).jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
