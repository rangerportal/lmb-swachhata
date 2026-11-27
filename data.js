/* Shared data for LMB Swachhata apps (citizen/office app and worker app).
   Both apps live on the same site, so they share this browser storage on one device.
   Sample data only — a live version needs a server database. */
const LMB_KEY='lmb-state-v4';
const pad2=n=>String(n).padStart(2,'0');
const isoDate=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
async function hashPw(email,pw){const t=email+':'+pw;
 try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
 catch(e){let h=5381;for(const c of t)h=(h*33^c.charCodeAt(0))>>>0;return 'x'+h.toString(16)}}
function LMB_DEF(NOW){const CUR=NOW.getMonth();
 const NAMES=['Ratan Das','Fatema Begum','Bikash Nath','Anjali Sinha','Abdul Karim','Sumi Paul','Prodip Roy','Nasrin Laskar','Gopal Debnath','Mitali Dey','Jamal Uddin','Rina Singha','Sanjib Barman','Moumita Chanda','Hasan Ali','Dipali Kar','Manoj Nath','Shahana Barbhuiya','Tapan Sutradhar','Puja Sharma','Rafiq Ahmed','Lakshmi Rajbongshi','Utpal Malakar','Sabina Yasmin'];
const DEF={pickups:[],workMonths:[],
 wards:[[1,'Sample: Smt. Rina Paul'],[2,'Sample: Shri Abdul Hannan'],[3,'Sample: Shri Biplab Nath'],[4,'Sample: Smt. Mamata Sinha'],[5,'Sample: Shri Joydeep Das'],[6,'Sample: Smt. Rehana Begum']].map(([n,wc])=>({n,wc})),
 settings:{fee:50,upi:'lmb.demo@notreal',payee:'Lakhipur Municipal Board'},
 users:[
  {email:'ratan@demo.in',hash:'54922572f5bd9b8a9a0d49ba09a5fd842737e752cbf71080774c99ea85bb4513',role:'cit',hh:'LMB-0101'},
  {email:'sakhi@lmb.demo',hash:'b166b6cce027b1e9bf5e4f1f8ca0f8a72b597bb062ded01d2e7f4c97806903bc',role:'sak',name:'Rumi Das',ward:1},
  {email:'wc1@lmb.demo',hash:'9efb3bbdf6f2a70d7bbfc3790c4e0f830fc860b0398fd2b1c9e633debfa2a571',role:'wc',name:'Sample: Smt. Rina Paul',ward:1},
  {email:'worker1@lmb.demo',hash:'376cc8c4db694d0dcc6907c37a46fd5007d956980b3ead58d40a6544ae5154b8',role:'wrk',name:'Sample: Bablu Das',phone:'9864000001',ward:1,active:true},
  {email:'worker2@lmb.demo',hash:'fbff72c08a55137fcae8c7c1294e7188e4c1d54a98b344a7bca83f2290c3d723',role:'wrk',name:'Sample: Rahim Uddin',phone:'9864000002',ward:2,active:true},
  {email:'office@lmb.demo',hash:'e5e7ac3c1a73c047e4c3dc6ca2d183ffbf436656456fd4df03fe8cd952660063',role:'adm',name:'LMB Office'}],session:null,
 households:NAMES.map((n,i)=>({id:'LMB-'+String(101+i).padStart(4,'0'),name:n,ward:1+(i%6),phone:'98'+String(54012300+i*731).slice(0,8),
  loc:{lat:+(24.79+((i*37)%40)/2000).toFixed(5),lng:+(93.02+((i*53)%40)/2000).toFixed(5),src:'Sample'},paid:[...Array(12)].map((_,m)=>m<=CUR-(i%4===0?3:i%3===0?2:i%2?0:1)),picked:i%5===0})),
 payments:[],complaints:[
  {id:'C-2041',hh:'LMB-0103',type:'Missed pickup',text:'Vehicle did not come on Tuesday.',ward:3,status:'Open',date:'24 Nov'},
  {id:'C-2038',hh:'LMB-0110',type:'Overflowing bin',text:'Bin near Lakhipur bazaar overflowing.',ward:4,status:'In progress',date:'22 Nov'},
  {id:'C-2031',hh:'LMB-0115',type:'Sakhi not visited',text:'Fee not collected for two months.',ward:3,status:'Resolved',date:'18 Nov'}],
 me:'LMB-0101',sakhiWard:1,collectedToday:0};
 /* sample pickup history for the demo workers: last month (submitted) and this month up to yesterday */
 const start=new Date(NOW.getFullYear(),CUR-1,1),end=new Date(NOW.getFullYear(),CUR,NOW.getDate()-1);
 DEF.users.filter(u=>u.role==='wrk').forEach((w,wi)=>{const homes=DEF.households.filter(h=>h.ward===w.ward);
  for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)){if(d.getDay()===0)continue;
   homes.forEach((h,hi)=>{const r=(d.getDate()*7+hi*13+wi*5)%23;if(r===0)return;
    DEF.pickups.push({w:w.email,hh:h.id,d:isoDate(d),s:r===1?'na':'done',at:pad2(7+hi%3)+':'+pad2((hi*11+d.getDate())%60)})})}
  const pm=start.getFullYear()+'-'+pad2(start.getMonth()+1);
  DEF.workMonths.push({w:w.email,m:pm,at:new Date(NOW.getFullYear(),CUR,1,18,30).toISOString(),note:''})});
 return DEF}
function lmbLoad(NOW){let S=null;try{S=JSON.parse(localStorage.getItem(LMB_KEY))}catch(e){}
 if(!S||!S.users||!S.wards||!S.pickups)S=LMB_DEF(NOW);return S}
function lmbSave(S){try{localStorage.setItem(LMB_KEY,JSON.stringify(S))}catch(e){}}
