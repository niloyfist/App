const C=window.APP_CONFIG;
const $=id=>document.getElementById(id);
let token=null, user=null, signup=false, rows=[];
const ready=()=>C.SUPABASE_URL.startsWith('https://')&&!C.SUPABASE_URL.includes('YOUR-PROJECT')&&C.SUPABASE_ANON_KEY&&!C.SUPABASE_ANON_KEY.includes('YOUR_');
function msg(t){$('authMsg').textContent=t}
async function api(path, opts={}) {
 const h=Object.assign({'apikey':C.SUPABASE_ANON_KEY,'Content-Type':'application/json'},opts.headers||{});
 if(token) h.Authorization='Bearer '+token;
 const r=await fetch(C.SUPABASE_URL+path,{...opts,headers:h});
 const txt=await r.text(); let d; try{d=JSON.parse(txt)}catch{d=txt}
 if(!r.ok) throw new Error(d.msg||d.message||d.error_description||d.error||txt||('HTTP '+r.status));
 return d;
}
$('switch').onclick=()=>{signup=!signup;$('authTitle').textContent=signup?'Create Account':'Sign In';$('submit').textContent=signup?'Sign Up':'Sign In';$('confirm').classList.toggle('hidden',!signup);$('switch').textContent=signup?'Back to Sign In':'Create account';msg('');};
$('submit').onclick=async()=>{
 if(!ready()){msg('প্রথমে app/src/main/assets/config.js ফাইলে Supabase URL ও anon key বসাও।');return;}
 const email=$('email').value.trim(), password=$('password').value;
 if(!email||!password){msg('Gmail এবং password দাও।');return;}
 if(signup&&password!==$('confirm').value){msg('দুটি password মেলেনি।');return;}
 try{
  msg('Please wait...');
  const path=signup?'/auth/v1/signup':'/auth/v1/token?grant_type=password';
  const data=await api(path,{method:'POST',body:JSON.stringify({email,password})});
  if(signup){msg('অ্যাকাউন্ট তৈরি হয়েছে। ইমেইল verification চালু থাকলে Gmail inbox থেকে verify করে Sign In করো।');return;}
  token=data.access_token;user=data.user;showHome();
 }catch(e){msg(e.message);}
};
$('forgot').onclick=async()=>{
 if(!ready()){msg('আগে Supabase config বসাও।');return;}
 const email=$('email').value.trim();if(!email){msg('প্রথমে Gmail address দাও।');return;}
 try{await api('/auth/v1/recover',{method:'POST',body:JSON.stringify({email})});msg('Password reset email পাঠানো হয়েছে।');}catch(e){msg(e.message);}
};
$('logout').onclick=()=>{token=null;user=null;$('home').classList.add('hidden');$('auth').classList.remove('hidden');msg('Signed out');};
function showHome(){$('auth').classList.add('hidden');$('home').classList.remove('hidden');$('who').textContent=user.email||'';if((user.email||'').toLowerCase()===C.ADMIN_EMAIL.toLowerCase())$('admin').classList.remove('hidden');loadVideos();}
async function loadVideos(){
 if(!ready())return;
 try{rows=await api('/rest/v1/'+C.VIDEO_TABLE+'?select=id,title,description,storage_path,created_at&order=created_at.desc');render(rows);}
 catch(e){$('videos').innerHTML='<p class="notice">Video list unavailable. Check Supabase table and RLS setup. '+e.message+'</p>';}
}
function render(list){
 $('videos').innerHTML='';
 if(!list.length){$('videos').innerHTML='<p class="muted">এখনো কোনো ভিডিও যোগ করা হয়নি।</p>';return;}
 list.forEach(v=>{
  const el=document.createElement('div');el.className='video';
  const title=document.createElement('h3');title.textContent=v.title||'Untitled video';el.appendChild(title);
  if(v.description){const p=document.createElement('p');p.className='muted';p.textContent=v.description;el.appendChild(p);}
  const path=encodeURIComponent(v.storage_path||'').replace(/%2F/g,'/');
  const url=C.SUPABASE_URL+'/storage/v1/object/public/'+encodeURIComponent(C.STORAGE_BUCKET)+'/'+path;
  const player=document.createElement('video');player.controls=true;player.preload='metadata';player.src=url;el.appendChild(player);
  const a=document.createElement('a');a.href=url;a.download='';a.textContent='Download video';a.style.display='inline-block';a.style.marginTop='10px';el.appendChild(a);
  $('videos').appendChild(el);
 });
}
$('search').oninput=()=>{const q=$('search').value.toLowerCase();render(rows.filter(v=>(v.title||'').toLowerCase().includes(q)||(v.description||'').toLowerCase().includes(q)));};
