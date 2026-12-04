# over zápis hlásení a počítadla na produkcii s bežným User-Agentom (test kľúč kraj:Test sa v prehľade nezobrazuje)
import subprocess, sys, json, urllib.request
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
W = 'https://mestovcislach.sk'
from playwright.sync_api import sync_playwright
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(user_agent=UA)
    pg.goto(W + '/datove-studio/?o=508217', wait_until='networkidle'); pg.wait_for_timeout(1500)
    print('POST nahlasit', pg.evaluate("""() => fetch('/api/nahlasit', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({o:'kraj:Test kraj', k:'kg', d:1})}).then(r => r.status)"""))
    print('POST studio', pg.evaluate("""() => fetch('/api/studio', {method:'POST', body: JSON.stringify({u:['akcia:test']})}).then(r => r.status)"""))
    print('zle data', pg.evaluate("""() => fetch('/api/nahlasit', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({o:'<script>', k:'kg', d:9})}).then(r => r.status)"""))
    print('GET studio', pg.evaluate("""() => fetch('/api/studio?mesiace=1&x=' + Date.now()).then(r => r.text())"""))
    b.close()
print('HOTOVO')
