export const BUYING_GUIDES_ADMIN_HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Buying Guides | Truck Finder Admin</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f5f7;color:#253247;font-family:Arial,sans-serif}header{background:#182536;color:#fff;padding:18px 26px;font-weight:bold}main{max-width:1180px;margin:28px auto;padding:0 18px}.top,.actions,.toolbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between}.panel{background:#fff;border-radius:10px;padding:20px;margin:16px 0}.muted{color:#6b7280;font-size:13px}.primary,button{border:0;border-radius:6px;padding:10px 14px;background:#182536;color:#fff;cursor:pointer}.primary{background:#1677d2}.danger{background:#a82424}.item{padding:14px 0;border-bottom:1px solid #e5e7eb;display:flex;gap:12px;align-items:center;flex-wrap:wrap}.item-main{flex:1;min-width:220px}.item-actions{display:flex;gap:6px;flex-wrap:wrap}.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.field{min-width:0}.wide{grid-column:1/-1}.field label{display:block;font-weight:600;margin:0 0 6px}.field input,.field textarea{width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:6px;font:inherit}.field textarea{min-height:100px}.editor-wrap{border:1px solid #aeb9c8;border-radius:8px;overflow:hidden}.toolbar{justify-content:flex-start;padding:8px;background:#f3f5f8;border-bottom:1px solid #cbd5e1}.toolbar button{background:#fff;color:#253247;border:1px solid #cbd5e1;padding:7px 10px}.editor{min-height:360px;padding:14px;outline:0;line-height:1.65;overflow-wrap:anywhere}.editor img{max-width:100%;height:auto}.hidden{display:none}#msg{margin-top:12px}@media(max-width:650px){.grid{grid-template-columns:1fr}.wide{grid-column:auto}.panel{padding:14px}}
</style></head><body><header>TRUCK FINDER / BUYING GUIDES</header><main>
<div class="top"><div><h1 style="margin:0 0 6px">Buying Guides</h1><div class="muted">Create and manage independent buying guide articles.</div></div><a href="/admin" style="color:#1677d2">← Back to Dashboard</a></div>
<section class="panel"><div class="top"><h2 style="margin:0">Articles</h2><div><select id="filter"><option value="">All statuses</option><option value="draft">Draft</option><option value="published">Published</option></select> <button class="primary" onclick="newGuide()">+ Add Buying Guide</button></div></div><div id="items" class="muted">Loading...</div></section>
<section class="panel hidden" id="editorPanel"><h2 id="editorTitle">New Buying Guide</h2><form id="guideForm"><div class="grid">
<div class="field"><label>Article Title *</label><input id="title" required maxlength="200"></div>
<div class="field"><label>URL Slug *</label><input id="slug" required maxlength="180" pattern="[a-z0-9]+(-[a-z0-9]+)*"><small class="muted">Lowercase letters, numbers and hyphens.</small></div>
<div class="field wide"><label>Summary / Introduction</label><textarea id="summary"></textarea></div>
<div class="field wide"><label>Article Content</label><div class="editor-wrap"><div class="toolbar">
<button type="button" onclick="fmt('bold')"><b>B</b></button><button type="button" onclick="fmt('italic')"><i>I</i></button>
<button type="button" onclick="fmt('formatBlock','H2')">H2</button><button type="button" onclick="fmt('formatBlock','H3')">H3</button>
<button type="button" onclick="fmt('insertUnorderedList')">• List</button><button type="button" onclick="fmt('insertOrderedList')">1. List</button>
<button type="button" onclick="addLink()">Link</button><button type="button" onclick="document.getElementById('imageFile').click()">Insert Image</button>
<button type="button" onclick="toggleSource()">HTML Source</button>
<input id="imageFile" type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden>
</div><div id="bodyEditor" class="editor" contenteditable="true"></div><textarea id="sourceEditor" class="hidden" style="width:100%;min-height:360px;border:0;padding:14px;font-family:monospace"></textarea></div><small class="muted">Use the toolbar for formatting. Switch to HTML Source when you need to inspect or edit markup.</small></div>
<div class="field"><label>Cover Image</label><input id="cover" type="url" placeholder="Image URL"><input id="coverFile" type="file" accept="image/jpeg,image/png,image/webp,image/avif" style="margin-top:8px"><small class="muted">Upload a cover or paste an existing image URL.</small></div>
<div class="field"><label>Cover Image Alt</label><input id="imageAlt" maxlength="300"></div>
<div class="field"><label>Publication Status</label><select id="status"><option value="draft">Draft</option><option value="published">Published</option></select></div>
<div class="field"><label>Focus Keyword</label><input id="focusKeyword" maxlength="200"></div>
<div class="field"><label>SEO Title</label><input id="seoTitle" maxlength="255"></div>
<div class="field wide"><label>Meta Description</label><textarea id="metaDescription" maxlength="320"></textarea></div>
<div class="field wide"><label>Related Keywords</label><textarea id="relatedKeywords" placeholder="Separate keywords with commas"></textarea></div>
</div><div class="actions" style="margin-top:18px;justify-content:flex-start"><button class="primary" id="save" type="submit">Save Buying Guide</button><button type="button" onclick="closeEditor()">Cancel</button><button type="button" onclick="previewGuide()">Preview</button></div><p id="msg" class="muted"></p></form></section>
</main><script>
const $=id=>document.getElementById(id);let editingId=null,items=[],sourceMode=false;
async function api(url,options){const r=await fetch(url,Object.assign({credentials:"same-origin"},options||{}));const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||"Request failed ("+r.status+")");return d}
function esc(v){return String(v||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function sanitizePreviewHtml(input){
  const allowed=new Set(["p","h2","h3","h4","ul","ol","li","strong","b","em","i","blockquote","pre","code","table","thead","tbody","tr","th","td","a","img","figure","figcaption","hr","br"]);
  const parsed=new DOMParser().parseFromString("<body>"+String(input||"")+"</body>","text/html");
  const clean=node=>{for(const child of Array.from(node.childNodes)){
    if(child.nodeType===Node.COMMENT_NODE){child.remove();continue}
    if(child.nodeType!==Node.ELEMENT_NODE)continue;
    const tag=child.tagName.toLowerCase();
    if(["script","style","iframe","object","embed","form","svg","math","template"].includes(tag)){child.remove();continue}
    if(!allowed.has(tag)){
      clean(child);
      while(child.firstChild)child.parentNode.insertBefore(child.firstChild,child);
      child.remove();
      continue;
    }
    for(const attr of Array.from(child.attributes)){
      const name=attr.name.toLowerCase(),value=attr.value.trim();let keep=false;
      if(tag==="a"&&name==="href"){
        if((value.startsWith("/")&&!value.startsWith("//"))||value.startsWith("#"))keep=true;
        else{try{keep=new URL(value).protocol==="https:"}catch{}}
      }else if(tag==="img"&&name==="src"){
        try{const u=new URL(value);keep=u.protocol==="https:"&&u.hostname==="images.gotruckfinder.com"&&(u.pathname.startsWith("/buying-guides/")||u.pathname.startsWith("/vehicles/"))&&!u.search&&!u.hash;if(keep)child.setAttribute("src",u.href)}catch{}
      }else if((tag==="img"||tag==="a"||tag==="th"||tag==="td")&&(name==="alt"||name==="title"))keep=true;
      else if(["width","height","colspan","rowspan"].includes(name)&&/^\d{1,4}$/.test(value))keep=true;
      if(!keep)child.removeAttribute(attr.name);
    }
    if(tag==="img"&&!child.hasAttribute("src")){child.remove();continue}
    clean(child);
  }};
  clean(parsed.body);return parsed.body.innerHTML;
}
async function load(){ $("items").textContent="Loading...";try{const q=$("filter").value;const d=await api("/api/admin/buying-guides"+(q?"?status="+q:""));items=d.items||[];$("items").innerHTML=items.length?items.map(x=>'<div class="item"><div class="item-main"><strong>'+esc(x.title)+'</strong><div class="muted">/buying-guides/'+esc(x.slug)+'/ · '+esc(x.status)+' · Updated '+esc(x.updated_at)+'</div></div><div class="item-actions"><button onclick="editGuide('+x.id+')">Edit</button><button onclick="previewItem('+x.id+')">Preview</button><button class="danger" onclick="removeGuide('+x.id+')">Delete</button></div></div>').join(""):'<p class="muted">No buying guides yet.</p>'}catch(e){$("items").textContent=e.message}}
function newGuide(){editingId=null;sourceMode=false;$("guideForm").reset();$("bodyEditor").innerHTML="";$("sourceEditor").value="";$("sourceEditor").classList.add("hidden");$("bodyEditor").classList.remove("hidden");$("editorTitle").textContent="New Buying Guide";$("save").textContent="Save Buying Guide";$("msg").textContent="";$("editorPanel").classList.remove("hidden");$("editorPanel").scrollIntoView({behavior:"smooth"})}
function closeEditor(){$("editorPanel").classList.add("hidden");editingId=null}
async function editGuide(id){try{const d=await api("/api/admin/buying-guides/"+id),x=d.item;newGuide();editingId=id;$("title").value=x.title||"";$("slug").value=x.slug||"";$("summary").value=x.summary||"";$("bodyEditor").innerHTML=x.body||"";$("cover").value=x.cover_url||"";$("coverFile").value="";$("imageAlt").value=x.image_alt||"";$("status").value=x.status||"draft";$("focusKeyword").value=x.focus_keyword||"";$("seoTitle").value=x.seo_title||"";$("metaDescription").value=x.meta_description||"";$("relatedKeywords").value=x.related_keywords||"";$("editorTitle").textContent="Edit Buying Guide";$("save").textContent="Update Buying Guide"}catch(e){alert(e.message)}}
function fmt(command,value){$("bodyEditor").focus();document.execCommand(command,false,value||null)}
function addLink(){const u=prompt("Enter an HTTPS URL");if(!u)return;try{if(new URL(u).protocol!=="https:")throw 0;fmt("createLink",u)}catch(e){alert("Please enter a valid HTTPS URL.")}}
function toggleSource(){if(!sourceMode){$("sourceEditor").value=$("bodyEditor").innerHTML;$("bodyEditor").classList.add("hidden");$("sourceEditor").classList.remove("hidden");sourceMode=true}else{$("bodyEditor").innerHTML=$("sourceEditor").value;$("sourceEditor").classList.add("hidden");$("bodyEditor").classList.remove("hidden");sourceMode=false}}
$("coverFile").addEventListener("change",async()=>{const f=$("coverFile").files[0];if(!f)return;if(f.size>12*1024*1024){alert("Image must be 12 MB or smaller.");return}try{const fd=new FormData();fd.append("file",f);const d=await api("/api/admin/buying-guides/images",{method:"POST",body:fd});$("cover").value=d.url}catch(e){alert("Cover upload failed: "+e.message)}finally{$("coverFile").value=""}});
$("imageFile").addEventListener("change",async()=>{const f=$("imageFile").files[0];if(!f)return;if(f.size>12*1024*1024){alert("Image must be 12 MB or smaller.");return}try{const fd=new FormData();fd.append("file",f);const d=await api("/api/admin/buying-guides/images",{method:"POST",body:fd});const img='<img src="'+esc(d.url)+'" alt="" style="max-width:100%;height:auto">';if(sourceMode){$("sourceEditor").value+="<p>"+img+"</p>"}else{$("bodyEditor").focus();document.execCommand("insertHTML",false,img)}}catch(e){alert("Image upload failed: "+e.message)}finally{$("imageFile").value=""}});
$("title").addEventListener("input",()=>{if(!editingId)$("slug").value=$("title").value.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")});
$("filter").addEventListener("change",load);
$("guideForm").addEventListener("submit",async e=>{e.preventDefault();const b=$("save");b.disabled=true;const body=sourceMode?$("sourceEditor").value:$("bodyEditor").innerHTML;const data={title:$("title").value.trim(),slug:$("slug").value.trim().toLowerCase(),summary:$("summary").value,body,cover_url:$("cover").value.trim(),image_alt:$("imageAlt").value.trim(),status:$("status").value,focus_keyword:$("focusKeyword").value.trim(),seo_title:$("seoTitle").value.trim(),meta_description:$("metaDescription").value.trim(),related_keywords:$("relatedKeywords").value.trim()};try{if(editingId)await api("/api/admin/buying-guides/"+editingId,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});else await api("/api/admin/buying-guides",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});$("msg").textContent="Saved successfully.";closeEditor();await load()}catch(err){$("msg").textContent=err.message;alert("Save failed: "+err.message)}finally{b.disabled=false}});
async function removeGuide(id){const x=items.find(v=>v.id===id);if(!x||!confirm("Delete '"+x.title+"'?"))return;try{await api("/api/admin/buying-guides/"+id,{method:"DELETE"});await load()}catch(e){alert(e.message)}}
function previewGuide(){const html=sanitizePreviewHtml(sourceMode?$("sourceEditor").value:$("bodyEditor").innerHTML);const summary=esc($("summary").value).replace(/\\n/g,"<br>");const title=$("title").value;const w=window.open("","_blank");if(!w)return;w.document.write("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>"+esc(title)+"</title><main style='max-width:900px;margin:40px auto;padding:0 18px;font:17px/1.7 Arial;color:#26364a'><h1>"+esc(title)+"</h1>"+(summary?"<div>"+summary+"</div>":"")+"<article>"+html+"</article></main>");w.document.close()}
async function previewItem(id){try{const d=await api("/api/admin/buying-guides/"+id),x=d.item;const w=window.open("","_blank");if(!w)throw new Error("Allow pop-ups to preview this article.");const title=x.seo_title||x.title;const summary=esc(x.summary||"").replace(/\\n/g,"<br>");const safe=sanitizePreviewHtml(x.body||"");w.document.write("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>"+esc(title)+"</title><main style='max-width:900px;margin:40px auto;padding:0 18px;font:17px/1.7 Arial;color:#26364a'><h1>"+esc(x.title)+"</h1>"+(summary?"<div>"+summary+"</div>":"")+"<article>"+safe+"</article></main>");w.document.close()}catch(e){alert(e.message)}}
load();
</script></body></html>`;

/** Creates only the independent Buying Guides table; existing content tables are untouched. */
export async function ensureBuyingGuidesTable(db) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS buying_guides (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      summary TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '',
      cover_url TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
      seo_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      focus_keyword TEXT NOT NULL DEFAULT '',
      related_keywords TEXT NOT NULL DEFAULT '',
      image_alt TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      published_at TEXT
    )
  `).run();
}
