// Počet obyvateľov všetkých obcí po štyroch rokoch pre ulicu na /podklady-pre-samospravy/ (jeden súbor, limit Cloudflare Pages).
import { zoznam } from '../../lib/obce';
import { odclenenieObce } from '../../lib/odclenene';
import { radUlice, rokyUlice } from '../../lib/ulica';

export const GET = () => {
  const nazvy = new Map(zoznam().map((o) => [o.kod, o.nazov]));
  const obce = zoznam().flatMap((o) => {
    const r = radUlice(o.kod);
    return r ? [[o.nazov, o.okres, r, (odclenenieObce(o.kod)?.nove ?? []).map((n) => nazvy.get(n.kod))]] : [];
  });
  return new Response(JSON.stringify({ roky: rokyUlice(), obce }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
