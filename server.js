const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const root = __dirname;

async function scan(url) {
  let u;
  try { u = new URL(url); } catch { throw new Error("الرابط غير صالح"); }

  const response = await fetch(u, {redirect:"follow", signal:AbortSignal.timeout(12000)});
  const html = await response.text();
  const finalUrl = response.url || u.href;
  const base = new URL(finalUrl);
  const manifestMatch = html.match(/<link[^>]+rel=["'][^"']*manifest[^"']*["'][^>]+href=["']([^"']+)["']/i)
    || html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["'][^"']*manifest[^"']*["']/i);

  let manifest = false;
  if (manifestMatch) {
    try { const m = new URL(manifestMatch[1], base); const mr = await fetch(m, {redirect:"follow", signal:AbortSignal.timeout(8000)}); manifest = mr.ok; } catch {}
  }

  let serviceWorker = /navigator\.serviceWorker|serviceWorker\.register/i.test(html);
  return {
    reachable: response.ok,
    https: base.protocol === "https:",
    manifest,
    serviceWorker,
    recommendation: manifest
      ? "✅ الموقع لديه Manifest؛ يمكن تجهيز مسار PWA/TWA إذا استوفى بقية المتطلبات."
      : "ℹ️ لم يتم العثور على Manifest. يمكن لاحقًا استخدام مسار WebView أو إضافة تجهيز PWA."
  };
}

function send(res, code, type, body) {
  res.writeHead(code, {"Content-Type":type, "Access-Control-Allow-Origin":"*"});
  res.end(body);
}

const server = http.createServer(async (req,res)=>{
  if(req.method==="OPTIONS"){res.writeHead(204,{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"Content-Type"});return res.end();}
  if(req.method==="POST" && req.url==="/api/scan"){
    let raw=""; req.on("data",c=>raw+=c); req.on("end", async()=>{
      try{
        const {url}=JSON.parse(raw||"{}");
        if(!url) throw new Error("أدخل رابط الموقع");
        const data=await scan(url);
        send(res,200,"application/json; charset=utf-8",JSON.stringify(data));
      }catch(e){send(res,400,"application/json; charset=utf-8",JSON.stringify({error:e.message||"فشل الفحص"}));}
    }); return;
  }
  if(req.method==="GET"){
    const file = req.url==="/" ? "/index.html" : req.url.split("?")[0];
    const full = path.join(root,file);
    if(full.startsWith(root) && fs.existsSync(full)){
      const ext=path.extname(full); const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript"};
      return send(res,200,types[ext]||"application/octet-stream",fs.readFileSync(full));
    }
  }
  send(res,404,"text/plain; charset=utf-8","Not found");
});
server.listen(PORT,()=>console.log(`AppBuilder running on http://localhost:${PORT}`));
