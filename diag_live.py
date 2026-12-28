# jednorazová kontrola po PR 117 (28. 12. 2026): stĺpec pohlavie v tabuľkách Košíc na živom webe – len počty, žiadne osobné údaje
import json, urllib.request
W = 'https://mestovcislach.sk/data/tabulky-kosice/'
UA = 'mestovcislach.sk (info@mestovcislach.sk)'
ids = "0514d9e4151b420a855f4837c7a282ef.json 13d091b46ddd4a31a5256a7697d8a977.json 19bbccd15de844ab818291605cdaadba.json 230ac1b997aa4784a6f5ddc3acbaf0a2.json 23ea6a21a1d648169722b37c21aa25f0.json 25267dab3e8a46d6b1fc24d365a28b95.json 2a785f5c4dd14601a2ac284d56e83014.json 33fc61f8fd924ff6b5795f091ff6a551.json 45082ed67c8e48b284f5b8d76f4e460b.json 4a4ea753ff1a4ea8949bb9c93c1e1034.json 52248c5a80b5437bbcbea3d955c77e78.json 5340daabbaa741a987cc208bee0c799b.json 53b6c55f625f463bbfc467760132c4f2.json 599eb4b7aa5f4773beefe1c577360b67.json 5d92585171ae4390ad98d0d73130b552.json 60e2e6efd9d54536833f3f186bb6aedd.json 7284816f927e464082c0fdadec9b9333.json 72fdc6dc7a7c498a885409c26c913185.json 73436738b703420f8f49878e30da4cf4.json 76717095010543fb9f28320ea010f1cd.json 85b4440eaf1041f8b654fd4d72ee8032.json 88b218a789ad4bc291cffc1470b23633.json 90efeec604a74e9aa4574f3757c9ad59.json 9961c8a9cd8e461d8bee1414833746b9.json 9980ed41b73047f2838d0844c855cd30.json 9dcf05e343c6481599fe96d03183777a.json 9f56d6b2f1e743f4bd5d3eea6f45df7e.json a449ba1b833d495db0e7cf2dbe340f3c.json ba744610f1454534ae82a01041507c4f.json bc9687a359444ca4a9e4222b39a38982.json c391763d5e964fcf8fdfab5d0f78bc72.json c4bd9bea786d4431a2001873db5dacff.json c7fb0cafb20c409da52971502f544974.json cf615272b9124fb69b35be94879f70b8.json d0869cf2b5784d91a1d4593ce2060ca4.json e14621b3e8ff40ebbddf065abfd20442.json e88d914c920b44d99255e28011f112d0.json f72240a1397f4321a95c0e12919cf88a.json fd2d30bc0ffe4059886f5cf33d884e3a.json ".split()
s_pohlavim = chyby = 0
for f in ids:
    try:
        d = json.load(urllib.request.urlopen(urllib.request.Request(W + f, headers={'User-Agent': UA}), timeout=60))
        ma = any(c.get('k') == 'pohlavie' for c in d.get('stlpce', []))
        s_pohlavim += ma
        if ma: print('S POHLAVIM', f)
    except Exception as e:
        chyby += 1; print('CHYBA', f, type(e).__name__)
print('suborov', len(ids), '| so stlpcom pohlavie', s_pohlavim, '| chyby', chyby)
print('HOTOVO')
