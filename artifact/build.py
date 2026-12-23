import base64
s=open("template.html",encoding="utf-8").read()
P="portrait.webp"
s=s.replace("__PORTRAIT__","data:image/webp;base64,"+base64.b64encode(open(P,"rb").read()).decode())
s=s.replace("__FRAME0__","data:image/webp;base64,"+base64.b64encode(open("frames/f12.webp","rb").read()).decode())
open("index.html","w",encoding="utf-8").write(s); print(len(s)//1024,"KB")
