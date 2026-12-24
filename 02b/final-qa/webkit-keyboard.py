import time
from selenium import webdriver
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.webkitgtk.options import Options;from selenium.webdriver.webkitgtk.service import Service
o=Options();o.binary_location="/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser";o.add_argument("--automation");d=webdriver.WebKitGTK(options=o,service=Service("/usr/bin/WebKitWebDriver"));d.set_window_size(1500,1000)
J="const e=document.activeElement,s=getComputedStyle(e);return [e.dataset.testid||e.getAttribute('href')||e.tagName,s.outlineStyle,s.outlineWidth]"
for n,p in(("main 5689490",3101),("final 5b69130",3100)):
    d.get(f"http://localhost:{p}/");time.sleep(1.5);s=[]
    for _ in range(16): ActionChains(d).send_keys(Keys.TAB).perform();time.sleep(.12);s.append(d.execute_script(J))
    print(n,"distinct stops",len({x[0] for x in s}),"ring on all",all(x[1]!="none" for x in s if x[0]!="BODY"));print("  ",s)
d.quit()
