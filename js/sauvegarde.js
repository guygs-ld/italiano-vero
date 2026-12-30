// Sauvegarde de la progression : télécharger un fichier, ou restaurer un fichier téléchargé avant.
// Le fichier contient les favoris, la révision espacée, le mot du jour, les grains et décors de la bottega, et le thème.

function backupSummary(d){
 const nf=d.fav.w.length,nr=Object.keys(d.srs).length;
 return `${nf} favori${nf>1?'s':''} · ${nr} mot${nr>1?'s':''} en révision · ${grains(d.bar.g)}`;
}

function showBackup(){
 jeu(false);palier(1);
 V.innerHTML=`<button class="ghost back" id="bb">${ic('left')}Retour</button><div class="card"><h2>Sauvegarde</h2>
 <p class="def">Ta progression est enregistrée dans ce navigateur. Télécharge une sauvegarde de temps en temps : tu pourras la restaurer si tu changes de téléphone ou si les données du navigateur sont effacées.</p>
 <p class="def"><b>Actuellement :</b> ${backupSummary(S)}.<br><b>Dernière sauvegarde :</b> ${S.bk?frDate(S.bk):'jamais'}.</p>
 <div class="row"><button class="go" id="bx">${ic('download')}Télécharger une sauvegarde</button><button class="ghost" id="bi">${ic('upload')}Restaurer…</button></div>
 <input type="file" id="bf" accept=".json,application/json" hidden>
 <div id="bm" role="status"></div></div>`;
 $('#bb').onclick=()=>{render();scrollTo(0,0)};
 $('#bx').onclick=backupExport;
 $('#bi').onclick=()=>$('#bf').click();
 $('#bf').onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)backupRead(f);e.target.value=''};
}

async function backupExport(){
 let theme=null;try{theme=localStorage.getItem('theme')}catch(e){}
 const t=today(),data={...S};delete data.wrong;
 const txt=JSON.stringify({app:'promemoria',version:1,date:new Date().toISOString(),theme,data},null,1);
 const name=`promemoria-sauvegarde-${t}.json`,blob=new Blob([txt],{type:'application/json'});
 const done=()=>{S.bk=t;save();showBackup();$('#bm').innerHTML=`<p class="def note">${ic('check')} Sauvegarde créée : ${name}. Garde ce fichier en lieu sûr (Fichiers, Drive, e-mail…).</p>`};
 // Sur téléphone, le menu de partage permet d’enregistrer le fichier où l’on veut.
 try{
  const file=new File([blob],name,{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[file]})&&matchMedia('(pointer:coarse)').matches){await navigator.share({files:[file],title:'Sauvegarde Promemoria'});done();return}
 }catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);done();
}

function backupRead(file){
 const r=new FileReader();
 r.onload=()=>{
  let o=null;try{o=JSON.parse(r.result)}catch(e){}
  if(!o||o.app!=='promemoria'||!o.data){$('#bm').innerHTML=`<p class="def note">Ce fichier n’est pas une sauvegarde de Promemoria.</p>`;return}
  const d=normState(o.data),when=o.date?new Date(o.date).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}):'date inconnue';
  $('#bm').innerHTML=`<div class="fb"><p><strong>Sauvegarde du ${when}</strong> : ${backupSummary(d)}.</p><p class="def">Elle remplacera ta progression actuelle (${backupSummary(S)}).</p><div class="row"><button class="go" id="by">Restaurer</button><button class="ghost" id="bn">Annuler</button></div></div>`;
  $('#bn').onclick=()=>{$('#bm').innerHTML=''};
  $('#by').onclick=()=>{
   const bar=S.bar;S=normState(o.data);if(!o.data.bar)S.bar=bar;   // sauvegarde d’avant la bottega : on garde grains et achats
   habille();srsMigrate();save();
   if(o.theme==='dark'||o.theme==='light'){try{localStorage.setItem('theme',o.theme)}catch(e){}setTheme(o.theme)}
   showBackup();$('#bm').innerHTML=`<p class="def note">${ic('check')} Progression restaurée.</p>`;
  };
 };
 r.readAsText(file);
}
