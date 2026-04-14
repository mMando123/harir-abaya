import urllib.request
import re

url = "https://html.duckduckgo.com/html/?q=hijab+abaya+fashion+portrait"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})

response = urllib.request.urlopen(req).read().decode('utf-8')

for match in re.findall(r'src="(//external-content\.duckduckgo\.com/iu/\?u=[^"]+)"', response):
    print("https:" + match)
