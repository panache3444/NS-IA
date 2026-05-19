export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      return new Response(getHTML(), { headers: { "Content-Type": "text/html;charset=UTF-8" } });
    }
    if (url.pathname === "/api/chat" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const reply = "NS-IA: " + (body.message || "");
      return new Response(JSON.stringify({ reply }), {
        headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
      });
    }
    return new Response("Not Found", { status: 404 });
  },
};
function getHTML() {
  const html = [
    "<!DOCTYPE html>",
    "<html lang='fr'>",
    "<head><meta charset='UTF-8'><title>NS-IA</title>",
    "<style>",
    "body{font-family:sans-serif;background:#0f0f1a;color:#eee;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;margin:0}",
    "h1{color:#7c6af7;margin-bottom:10px}",
    "#chat{width:100%;max-width:600px;background:#1a1a2e;border-radius:12px;padding:20px;display:flex;flex-direction:column;gap:10px}",
    "#msgs{height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}",
    ".msg{padding:10px;border-radius:8px;max-width:80%}",
    ".u{background:#7c6af7;align-self:flex-end}.b{background:#2a2a3e;align-self:flex-start}",
    "#row{display:flex;gap:8px}",
    "input{flex:1;padding:10px;border:1px solid #333;border-radius:8px;background:#0f0f1a;color:#eee;font-size:1rem}",
    "button{padding:10px 18px;background:#7c6af7;color:#fff;border:none;border-radius:8px;cursor:pointer}",
    "</style></head><body>",
    "<h1>NS-IA</h1>",
    "<div id='chat'>",
    "  <div id='msgs'><div class='msg b'>Bonjour ! Je suis NS-IA.</div></div>",
    "  <div id='row'>",
    "    <input id='i' placeholder='Ton message...'>",
    "    <button onclick='s()'>Envoyer</button>",
    "  </div>",
    "</div>",
    "<script>",
    "const i=document.getElementById('i'),m=document.getElementById('msgs');",
    "i.onkeydown=e=>{if(e.key==='Enter')s()};",
    "async function s(){",
    "  const t=i.value.trim();if(!t)return;i.value='';add(t,'u');",
    "  try{",
    "    const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:t})});",
    "    const d=await r.json();add(d.reply||'Erreur','b');",
    "  }catch(e){add('Erreur connexion','b');}",
    "}",
    "function add(t,c){const d=document.createElement('div');d.className='msg '+c;d.textContent=t;m.appendChild(d);m.scrollTop=m.scrollHeight;}",
    "<\/script></body></html>"
  ].join("");
  return html;
}
