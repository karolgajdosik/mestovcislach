import sys, json, os
from PIL import Image
w = sys.argv[1]; P = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'plan.json'))); ch = []; n = b = 0
for z, x, y, R in P['dlazdice'] + [(12, x, y, 512) for x, y in P['dal']]:
    p = f"{w}/{z}/{x}/{y}{'-2' if R == 2048 else ''}.webp"
    try:
        assert Image.open(p).size == (R, R); n += 1; b += os.path.getsize(p)
    except Exception: ch.append(p)
print(n, 'dlaždíc', round(b / 1e6), 'MB, chýba', len(ch), ch[:20])
# mimo hraníc štátu hárky nie sú, tam dlaždica chýbať smie
bez = {i for h in P['harky'].values() for i in h['t']}; zle = [t for i, t in enumerate(P['dlazdice']) if i in bez and f"{w}/{t[0]}/{t[1]}/{t[2]}{'-2' if t[3] == 2048 else ''}.webp" in ch]
sys.exit(f'chýbajú dlaždice s hárkom: {len(zle)}' if zle else 0)
