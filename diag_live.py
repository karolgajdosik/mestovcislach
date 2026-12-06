# over dátum aktualizácie na úvode (PR #31)
import urllib.request, re
h = urllib.request.urlopen(urllib.request.Request('https://mestovcislach.sk/', headers={'User-Agent': 'mestovcislach.sk (info@mestovcislach.sk)'})).read().decode()
print('úvod:', re.findall(r'aktualizované ([0-9. ]+)', h)[:1])
print('HOTOVO')
