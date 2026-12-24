import sys,time,json,os
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
E=sys.argv[1];O="/mnt/project-files/home-ux-02b/final-qa/"
def mk():
    if E=="firefox":
        from selenium.webdriver.firefox.options import Options;from selenium.webdriver.firefox.service import Service
        o=Options();o.binary_location="/tmp/ff/env/bin/firefox";o.add_argument("-headless");return webdriver.Firefox(options=o,service=Service("/tmp/ff/env/bin/geckodriver"))
    from selenium.webdriver.webkitgtk.options import Options;from selenium.webdriver.webkitgtk.service import Service
    o=Options();o.binary_location="/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser";o.add_argument("--automation");return webdriver.WebKitGTK(options=o,service=Service("/usr/bin/WebKitWebDriver"))
d=mk();print(E,d.capabilities.get("browserVersion"));fail=0
def ck(n,ok,x=""):
    global fail
    if not ok: fail+=1
    print("PASS" if ok else "FAIL",n,x,flush=True)
B="http://localhost:3100";d.set_window_size(1500,1000);d.get(B+"/robots.txt");time.sleep(1)
def load(w,path,lang):
    d.switch_to.default_content();d.execute_script("localStorage.setItem('tw-lang',arguments[2]);document.body.innerHTML='';document.body.style.margin=0;const f=document.createElement('iframe');f.style.cssText=`width:${arguments[0]}px;height:${arguments[0]<700?844:900}px;border:0;display:block`;f.id='t';window.__l=0;f.onload=()=>window.__l=1;f.src=arguments[1];document.body.append(f)",w,B+path,lang)
    for _ in range(100):
        if d.execute_script("return window.__l"): break
        time.sleep(.1)
    d.switch_to.frame(d.find_element(By.ID,"t"));time.sleep(.9)
M="""const s=e=>getComputedStyle(e),q=x=>document.querySelector(x),r=x=>{const b=q(x)?.getBoundingClientRect();return b&&[b.x,b.y,b.right,b.bottom].map(Math.round)};
return{w:innerWidth,over:document.documentElement.scrollWidth-document.documentElement.clientWidth,lang:document.documentElement.lang,h1:q('h1').innerText.slice(0,60),clip:[...document.querySelectorAll('main h1,main h2,main h3,main dt,main dd')].filter(e=>!e.closest('.sr-only')&&!e.classList.contains('sr-only')&&s(e).display!=='inline'&&e.scrollWidth>e.clientWidth+1).length}"""
H="""const s=e=>getComputedStyle(e),q=x=>document.querySelector(x),r=x=>{const b=q(x).getBoundingClientRect();return [b.x,b.y,b.right,b.bottom].map(Math.round)};
return{weight:s(q('h1')).fontWeight,lines:[...document.querySelectorAll('h1 .mask-line')].map(e=>Math.round(e.getBoundingClientRect().height/parseFloat(s(e).lineHeight)*10)/10),num:s(q('[data-testid=hero-metrics] dd')).color,div:s(document.querySelectorAll('[data-testid=hero-metrics]>div')[1],).position,metrics:r('[data-testid=hero-metrics]'),img:r('[data-testid=hero-image-frame]'),h3:[...document.querySelectorAll('[data-testid=featured-projects-section] article h3')].map(e=>s(e).fontSize),iw:[...document.querySelectorAll('[data-testid=featured-projects-section] article img')].map(e=>Math.round(e.getBoundingClientRect().width))}"""
P=["/","/hr","/projects","/toolkit","/practice","/about","/contact","/planner","/insights/ld-career-roadmap","/projects/ojt-onboarding-coaching-support"]
for w in(390,1440):
    for l in("en","th"):
        for p in P:
            load(w,p,l);m=d.execute_script(M);ck(f"{w} {l} {p}",m["w"]==w and m["over"]<=0 and m["lang"]==l and m["h1"] and not m["clip"],json.dumps(m,ensure_ascii=False) if m["over"]>0 or m["clip"] else "")
            if p=="/":
                h=d.execute_script(H);ok=h["weight"]==("500" if l=="th" else "700") and h["num"].replace(" ","")=="rgb(0,95,96)" and float(h["h3"][1][:-2])>float(h["h3"][0][:-2]) and (h["metrics"][3]<=h["img"][1] if w==390 else h["iw"][1]>1.5*h["iw"][0] and h["metrics"][3]<=900)
                ck(f"{w} {l} home 02B layout",ok,json.dumps(h));d.switch_to.default_content();d.save_screenshot(O+f"{E}-{w}-{l}.png")
for w in(768,1024):
    for l in("en","th"):
        load(w,"/",l);m=d.execute_script(M);ck(f"{w} {l} /",m["w"]==w and m["over"]<=0 and not m["clip"])
f=lambda c:d.find_element(By.CSS_SELECTOR,c)
def click(e): d.execute_script("arguments[0].scrollIntoView({block:'center',behavior:'instant'})",e);time.sleep(.4);e.click()
def case(n,fn):
    try: ck(n,bool(fn()))
    except Exception as e: ck(n,False,type(e).__name__+str(e)[:160])
def sw(): load(1440,"/","en");click(f("[data-testid=lang-switch-desktop-th]"));time.sleep(.6);return d.execute_script("return document.documentElement.lang")=="th"
def menu():
    load(390,"/","en");b=f("[data-testid=mobile-menu-toggle]");b.click();time.sleep(.5);a=b.get_attribute("aria-expanded");d.execute_script("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))");time.sleep(.5);return a=="true" and f("[data-testid=mobile-menu-toggle]").get_attribute("aria-expanded")=="false"
def cta(): load(1440,"/","en");f("[data-testid=hero-explore-work-button]").click();time.sleep(1.5);return "/projects" in d.execute_script("return location.pathname")
def ojt(): load(390,"/","th");click(f("[data-testid=project-card-link-ojt-onboarding-coaching-support]"));time.sleep(1.5);return "ojt" in d.execute_script("return location.pathname")
def dlg(): load(1440,"/toolkit","en");click(f('main li button[aria-haspopup="dialog"]'));time.sleep(.6);return any(x.is_displayed() for x in d.find_elements(By.CSS_SELECTOR,"[role=dialog]"))
def flt(): load(1440,"/hr","en");n=len([x for x in d.find_elements(By.CSS_SELECTOR,"main li,main tr") if x.is_displayed()]);d.execute_script("arguments[0].click()",f("[data-testid=hr-filter-trainer]"));time.sleep(.6);return f("main").is_displayed() and len([x for x in d.find_elements(By.CSS_SELECTOR,"main li,main tr") if x.is_displayed()])!=n
def tab():
    load(1440,"/","en");d.execute_script("arguments[0].focus()",f("[data-testid=hero-recruiter-button]"));d.switch_to.active_element.send_keys(Keys.TAB);time.sleep(.3)
    r=d.execute_script("const e=document.activeElement,s=getComputedStyle(e);return [e.dataset.testid,s.outlineStyle,s.outlineWidth]");print("   focus",r);return r[0]=="hero-explore-work-button" and r[1]!="none"
for n,x in(("language switch",sw),("mobile menu opens and closes",menu),("Explore Work navigates",cta),("OJT card navigates",ojt),("toolkit dialog opens",dlg),("HR filter works",flt),("Tab moves with focus ring",tab)): case(n,x)
print("failures",fail);d.quit()
