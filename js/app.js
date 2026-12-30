// ══════════════ 상수 / 초기 데이터 ══════════════
const DEFAULT_GENRES=[
  {id:'현대물',name:'현대물',color:'#3a8060',locked:true},
  {id:'실존역사물',name:'실존역사물',color:'#7a5030',locked:true},
  {id:'가상시대물',name:'가상시대물',color:'#5a4080',locked:true},
  {id:'판타지물',name:'판타지물',color:'#3a5fa0',locked:true},
  {id:'동양풍',name:'동양풍',color:'#c07820',locked:true},
  {id:'서양풍',name:'서양풍',color:'#9b4f6a',locked:true},
  {id:'신화물',name:'신화물',color:'#2a8090',locked:true},
  {id:'궁정로맨스',name:'궁정로맨스',color:'#b04060',locked:true},
  {id:'캠퍼스물',name:'캠퍼스물',color:'#3a9040',locked:true},
  {id:'학원물',name:'학원물',color:'#4a70c0',locked:true},
  {id:'무협물',name:'무협물',color:'#8a3020',locked:true},
  {id:'아카데미',name:'아카데미',color:'#6040a0',locked:true},
  {id:'헌터물',name:'헌터물',color:'#505050',locked:true}
];
// 감정 태그는 label로 책에 저장되므로 기존 라벨은 바꾸지 않는다. group은 입력 화면에서 묶어 보여주는 용도.
const MOOD_GROUPS=['감정','전개','분위기','아쉬움'];
const MOOD_OPTIONS=[
  {emoji:'😭',label:'울었어요',color:'#4a7fc0',bg:'#e8f0fa',group:'감정'},
  {emoji:'🥰',label:'설렜어요',color:'#c05070',bg:'#fce8ef',group:'감정'},
  {emoji:'😂',label:'웃겼어요',color:'#b06a00',bg:'#fdf4e7',group:'감정'},
  {emoji:'🥺',label:'여운남아요',color:'#2e7d52',bg:'#edf7f2',group:'감정'},
  {emoji:'💔',label:'마음 아팠어요',color:'#8a3a5a',bg:'#f8e8ee',group:'감정'},
  {emoji:'😳',label:'충격받았어요',color:'#9040b0',bg:'#f4e8fc',group:'감정'},
  {emoji:'😤',label:'화났어요',color:'#b04040',bg:'#fdf0f0',group:'감정'},
  {emoji:'🥤',label:'사이다였어요',color:'#22675e',bg:'#e3f3f1',group:'전개'},
  {emoji:'🍠',label:'고구마였어요',color:'#7a4a24',bg:'#f4ece4',group:'전개'},
  {emoji:'🌙',label:'밤새 읽었어요',color:'#3a4a8a',bg:'#e9ecf8',group:'전개'},
  {emoji:'😰',label:'조마조마했어요',color:'#5a5a2a',bg:'#f3f2e2',group:'전개'},
  {emoji:'🔥',label:'아찔했어요',color:'#b0441e',bg:'#fdeee6',group:'전개'},
  {emoji:'🍯',label:'달달했어요',color:'#9a6a00',bg:'#fdf6dc',group:'분위기'},
  {emoji:'☕',label:'힐링됐어요',color:'#4a6a3a',bg:'#eef5e8',group:'분위기'},
  {emoji:'🥀',label:'피폐했어요',color:'#5a3a4a',bg:'#f1e9ed',group:'분위기'},
  {emoji:'😪',label:'아쉬웠어요',color:'#808080',bg:'#f0eeeb',group:'아쉬움'},
  {emoji:'🤯',label:'스트레스받았어요',color:'#c04030',bg:'#fdf0f0',group:'아쉬움'},
  {emoji:'🙄',label:'오글거렸어요',color:'#7a5a8a',bg:'#f3edf6',group:'아쉬움'},
  {emoji:'😑',label:'지루했어요',color:'#6a6a6a',bg:'#efefef',group:'아쉬움'}
];
const STAR_LABELS=['','★ 별로였어요','★★ 보통이에요','★★★ 괜찮았어요','★★★★ 좋았어요','★★★★★ 최고였어요!'];

// ══════════════ 리디북스 키워드 마스터 목록 (빠른 선택용) ══════════════
const RIDI_GENRES=['현대물','실존역사물','가상시대물','판타지물','동양풍','서양풍','신화물','궁정로맨스','캠퍼스물','학원물','무협물','아카데미','헌터물'];
const RIDI_SOJAI=['차원이동','회귀/타임슬립','전생/환생','영혼체인지/빙의','초능력','초월적존재','왕족/귀족','외국인/혼혈','남장여자','바람둥이','역하렘','동거','맞선','속도위반','베이비메신저','조직/암흑가','법조계','메디컬','전문직','군대물','경찰/형사/수사관','연예인','스포츠물','기억상실','오해','복수','시월드','신데렐라','권선징악','천재','가이드버스','게임빙의','공포/괴담','인외존재','오메가버스'];
const RIDI_REL=['재회물','오래된연인','첫사랑','친구>연인','라이벌/앙숙','사제지간','나이차커플','키잡물','사내연애','비밀연애','삼각관계','갑을관계','신분차이','계약연애/결혼','정략결혼','선결혼후연애','원나잇','몸정>맘정','소유욕/독점욕/질투','여공남수','금단의관계','운명적사랑','애증'];
const RIDI_ML_TYPES=['츤데레남','조신남','평범남','뇌섹남','능력남','재벌남','사이다남','직진남','계략남','능글남','다정남','애교남','유혹남','절륜남','집착남','나쁜남자','후회남','상처남','짝사랑남','순정남','철벽남','동정남','순진남','까칠남','냉정남','무심남','오만남','카리스마남','존댓말남','대형견남','연하남','사차원남'];
const RIDI_FL_TYPES=['평범녀','뇌섹녀','능력녀','재벌녀','사이다녀','직진녀','계략녀','능글녀','다정녀','애교녀','유혹녀','절륜녀','집착녀','나쁜여자','후회녀','상처녀','짝사랑녀','순정녀','철벽녀','동정녀','순진녀','까칠녀','냉정녀','무심녀','도도녀','외유내강','우월녀','걸크러시','털털녀','엉뚱녀','쾌활발랄녀'];
let books=[];
let appSettings={yearlyGoal:30};
// 장르 색상 조회용 고정 맵 (DEFAULT_GENRES 기반, 수정 불필요)
const GENRE_COLOR_MAP=Object.fromEntries(DEFAULT_GENRES.map(g=>[g.name,g.color]));

// ══════════════ Supabase 설정 ══════════════
// ⚠️ 아래 두 값을 본인의 Supabase 프로젝트 정보로 반드시 바꿔주세요.
// Supabase 대시보드 → Project Settings → API 에서 Project URL / anon public key 확인
const SUPABASE_URL='https://gnwdcjdmtrwnbjbpswuh.supabase.co';
const SUPABASE_ANON_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdud2RjamRtdHJ3bmJqYnBzd3VoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4NDE3OTMsImV4cCI6MjEwNTQxNzc5M30.ruGk6emBXdz4PCif06ZGX8zx0vC6rrBdfSpHK_Rdz40';
const SUPABASE_TABLE='library_data';
// 회원마다 자기 UID 행에 서재를 저장하고, 보여주기용 사본은 'public:UID' 행에 둔다.
// 'main'은 1인용 시절의 예전 서재(처음 로그인할 때 주인 계정으로 옮김).
const LEGACY_ROW_ID='main';
function publicRowId(uid){return 'public:'+uid;}
// 보여주기 링크(?view=UID)로 열면 그 사람의 공개용 사본만 읽고, 아무것도 저장하지 않는다
const VIEW_PARAM=new URLSearchParams(location.search).get('view')||'';
const VIEW_MODE=!!VIEW_PARAM;
let _viewLib=null;
const RIDI_PROXY_URL=SUPABASE_URL+'/functions/v1/ridifetch';
let sb=null;
function getSupabase(){
  if(sb)return sb;
  if(!window.supabase){console.error('Supabase 라이브러리가 로드되지 않았어요.');return null;}
  if(SUPABASE_URL.includes('YOUR-PROJECT')||SUPABASE_ANON_KEY.includes('YOUR-ANON')){
    showToast('⚠️ Supabase URL/키가 설정되지 않았어요. 코드 상단 SUPABASE_URL/SUPABASE_ANON_KEY를 채워주세요.');
    return null;
  }
  sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
  return sb;
}

// ══════════════ 로그인 / 회원가입 ══════════════
let _loginResolve=null,_userEmail='',_userId='';
const UUID_RE=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function backupKey(){return 'library_backup:'+_userId;}
function setUser(user){_userEmail=user?.email||'';_userId=user?.id||'';}
async function ensureLogin(){
  const client=getSupabase();if(!client)return;
  const{data}=await client.auth.getSession();
  if(data&&data.session){setUser(data.session.user);return;}
  document.getElementById('loginOv').classList.add('open');
  setAuthStep('login');
  return new Promise(res=>{_loginResolve=res;});
}
function setAuthStep(step){
  ['login','signup'].forEach(s=>{const f=document.getElementById('auth-'+s);if(f)f.hidden=s!==step;});
  document.querySelectorAll('#authTabs .pill').forEach(b=>b.classList.toggle('on',b.dataset.tab===step));
  document.querySelectorAll('.login-error').forEach(e=>e.textContent='');
  const first={login:'loginEmail',signup:'signupCode'}[step];
  setTimeout(()=>document.getElementById(first)?.focus(),50);
}
function finishLogin(user){
  setUser(user);
  document.getElementById('loginOv').classList.remove('open');
  document.querySelectorAll('#loginOv input[type=password]').forEach(i=>i.value='');
  if(_loginResolve){_loginResolve();_loginResolve=null;}
}
async function withBusy(btnId,label,fn){
  const btn=document.getElementById(btnId);const orig=btn.textContent;
  btn.disabled=true;btn.textContent=label;
  try{return await fn();}finally{btn.disabled=false;btn.textContent=orig;}
}
async function submitLogin(ev){
  ev.preventDefault();
  const client=getSupabase();if(!client)return;
  const email=document.getElementById('loginEmail').value.trim();
  const password=document.getElementById('loginPassword').value;
  const err=document.getElementById('loginError');err.textContent='';
  const{data,error}=await withBusy('loginBtn','로그인 중...',()=>client.auth.signInWithPassword({email,password}));
  if(error){err.textContent=authErrorText(error);return;}
  finishLogin(data.user);
}
async function submitSignup(ev){
  ev.preventDefault();
  const client=getSupabase();if(!client)return;
  const code=document.getElementById('signupCode').value.trim();
  const email=document.getElementById('signupEmail').value.trim();
  const pw=document.getElementById('signupPassword').value,pw2=document.getElementById('signupPassword2').value;
  const err=document.getElementById('signupError');err.textContent='';
  if(!code){err.textContent='가입 코드를 입력해주세요.';return;}
  if(pw.length<8){err.textContent='비밀번호는 8자 이상으로 정해주세요.';return;}
  if(pw!==pw2){err.textContent='비밀번호 확인이 일치하지 않아요.';return;}
  // 가입 코드는 서버(auth.users 트리거)에서 확인한다. 틀리면 계정이 만들어지지 않는다.
  const{data,error}=await withBusy('signupBtn','가입하는 중...',()=>client.auth.signUp({email,password:pw,options:{data:{invite_code:code}}}));
  if(error){err.textContent=authErrorText(error);return;}
  if(data.user&&Array.isArray(data.user.identities)&&!data.user.identities.length){err.textContent='이미 가입된 이메일이에요. 로그인 탭에서 로그인해주세요.';return;}
  if(!data.session){err.textContent='가입은 됐지만 이메일 인증이 켜져 있어서 바로 들어갈 수 없어요. 서재 주인에게 알려주세요.';return;}
  showToast('가입을 환영해요! 📚');
  finishLogin(data.user);
}
function isNotConfirmed(error){return error.code==='email_not_confirmed'||/not confirmed/i.test(error.message||'');}
function authErrorText(error){
  const code=error.code||'',msg=(error.message||'').toLowerCase();
  if(isNotConfirmed(error))return '이메일 인증이 안 된 계정이에요. 서재 주인에게 알려주세요.';
  if(msg.includes('database error saving new user'))return '가입 코드가 맞지 않아요.';
  if(code==='invalid_credentials'||msg.includes('invalid login'))return '이메일 또는 비밀번호가 맞지 않아요.';
  if(code==='user_already_exists'||msg.includes('already registered'))return '이미 가입된 이메일이에요. 로그인 탭에서 로그인해주세요.';
  if(code==='signup_disabled'||msg.includes('signups not allowed'))return '지금은 회원가입을 받지 않고 있어요.';
  if(code==='weak_password'||msg.includes('password should'))return '비밀번호가 너무 약해요. 더 길고 복잡하게 정해주세요.';
  if(code==='email_address_invalid'||msg.includes('invalid format'))return '이메일 주소 형식이 맞지 않아요.';
  if(code==='over_email_send_rate_limit'||msg.includes('email rate'))return '메일을 너무 자주 보냈어요. 잠시 후 다시 시도해주세요.';
  if(code==='over_request_rate_limit'||error.status===429)return '시도가 너무 많아요. 잠시 후 다시 해주세요.';
  if(msg.includes('fetch')||msg.includes('network'))return '서버에 연결하지 못했어요. 인터넷 연결을 확인해주세요.';
  return '처리하지 못했어요: '+(error.message||'알 수 없는 오류');
}
async function logout(){
  const ok=await showConfirm('로그아웃','이 기기에서 로그아웃할까요? 이 기기에 저장된 백업도 함께 지워져요.','로그아웃');
  if(!ok)return;
  try{await getSupabase()?.auth.signOut({scope:'local'});}catch(e){console.warn('signOut',e);}
  try{Object.keys(localStorage).filter(k=>(k.startsWith('sb-')&&k.endsWith('-auth-token'))||k.startsWith('library_backup')).forEach(k=>localStorage.removeItem(k));}catch(e){}
  location.reload();
}

function normalizeBook(b){
  if(!b) return b;
  if(b.genres!==undefined&&b.genre===undefined){b.genre=b.genres;delete b.genres;}
  if(b.dateStart!==undefined&&b.datestart===undefined){b.datestart=b.dateStart;delete b.dateStart;}
  if(b.dateEnd!==undefined&&b.dateend===undefined){b.dateend=b.dateEnd;delete b.dateEnd;}
  if(b.sojai!==undefined&&b.sojaiTags===undefined){b.sojaiTags=b.sojai.map(t=>t.startsWith('#')?t:'#'+t);delete b.sojai;}
  if(b.rel!==undefined&&b.relTags===undefined){b.relTags=b.rel.map(t=>t.startsWith('#')?t:'#'+t);delete b.rel;}
  if(!b.genre) b.genre=[];
  else if(typeof b.genre==='string') b.genre=b.genre?[b.genre]:[];
  if(!b.createdAt) b.createdAt=b.created||new Date().toISOString();
  if(b.created){delete b.created;}
  if(b.status==='읽고싶은') b.status='읽고싶어요';
  return b;
}

async function saveData(){
  if(VIEW_MODE)return;
  const payload={books,appSettings};
  const client=getSupabase();if(!client||!_userId)return;
  try{localStorage.setItem(backupKey(),JSON.stringify(payload));}catch(e){}
  try{
    const{error}=await client.from(SUPABASE_TABLE).upsert({id:_userId,value:payload,updated_at:new Date().toISOString()});
    if(error)throw error;
    if(appSettings.shareEnabled)await publishPublic(client);
  }catch(e){console.error('saveData(Supabase) 오류:',e);showToast('저장 중 오류가 발생했어요. Supabase 연결/테이블 설정을 확인해주세요.');}
}

// ══════════════ 보여주기 모드 (공개용 사본) ══════════════
const PUBLIC_HIDDEN_FIELDS=['memo','price','purchases','datebuy'];
function buildPublicSnapshot(){
  return{
    books:books.map(b=>{const c={...b};PUBLIC_HIDDEN_FIELDS.forEach(k=>delete c[k]);return c;}),
    appSettings:{profile:appSettings.profile||{},yearlyGoal:appSettings.yearlyGoal||0,readDays:appSettings.readDays||[]},
    libName:getLibName(),
    libEmoji:getLibEmoji()
  };
}
async function publishPublic(client){
  const{error}=await client.from(SUPABASE_TABLE).upsert({id:publicRowId(_userId),value:buildPublicSnapshot(),updated_at:new Date().toISOString()});
  if(error)throw error;
}
async function unpublishPublic(){
  const client=getSupabase();if(!client||!_userId)return;
  const{error}=await client.from(SUPABASE_TABLE).upsert({id:publicRowId(_userId),value:null,updated_at:new Date().toISOString()});
  if(error){console.error('unpublish 오류:',error);showToast('공개 사본을 지우지 못했어요.');}
}
function shareLink(){return location.origin+location.pathname+'?view='+_userId;}
function renderShareSettings(){
  const on=!!appSettings.shareEnabled;
  const t=document.getElementById('shareToggle');if(t)t.checked=on;
  const row=document.getElementById('shareLinkRow');if(row)row.hidden=!on;
  const inp=document.getElementById('shareLinkInput');if(inp)inp.value=shareLink();
}
async function toggleShare(on){
  appSettings.shareEnabled=on;
  renderShareSettings();
  await saveData();
  if(!on)await unpublishPublic();
  showToast(on?'보여주기 링크를 켰어요. 링크를 복사해서 보내보세요.':'보여주기 링크를 껐어요. 이제 링크로 열어도 서재가 보이지 않아요.');
}
function copyShareLink(){
  const inp=document.getElementById('shareLinkInput');
  navigator.clipboard.writeText(shareLink()).then(()=>showToast('링크를 복사했어요!')).catch(()=>{if(inp){inp.focus();inp.select();}showToast('링크를 길게 눌러 복사해주세요.');});
}

async function loadFromDB(){
  const client=getSupabase();
  if(!client){books=[];return;}
  if(VIEW_MODE){
    if(!UUID_RE.test(VIEW_PARAM)){books=[];showToast('링크가 올바르지 않아요. 서재 주인에게 링크를 다시 받아주세요.');return;}
    try{
      const{data,error}=await client.from(SUPABASE_TABLE).select('value').eq('id',publicRowId(VIEW_PARAM)).maybeSingle();
      if(error)throw error;
      const v=data&&data.value;
      if(!v){books=[];showToast('공개된 서재가 없어요.');return;}
      books=(v.books||[]).map(normalizeBook);
      appSettings={...appSettings,...(v.appSettings||{})};
      _viewLib={name:v.libName||'나의 서재',emoji:v.libEmoji||'📚'};
    }catch(e){console.error('공개 서재 불러오기 오류:',e);books=[];showToast('서재를 불러오지 못했어요.');}
    return;
  }
  try{
    const{data,error}=await client.from(SUPABASE_TABLE).select('value').eq('id',_userId).maybeSingle();
    if(error)throw error;
    if(data&&data.value){
      books=(data.value.books||[]).map(normalizeBook);
      if(data.value.appSettings) appSettings={...appSettings,...data.value.appSettings};
    }else{
      // 내 행이 없으면: 예전 1인용 서재(main)가 이 계정에 보이면 옮겨오고, 아니면 새 회원
      const legacy=await client.from(SUPABASE_TABLE).select('value').eq('id',LEGACY_ROW_ID).maybeSingle();
      const lv=!legacy.error&&legacy.data&&legacy.data.value;
      if(lv&&Array.isArray(lv.books)){
        books=lv.books.map(normalizeBook);
        appSettings={...appSettings,...(lv.appSettings||{})};
        if(!appSettings.libName){try{const n=localStorage.getItem('myLib_libName'),e=localStorage.getItem('myLib_libEmoji');if(n)appSettings.libName=n;if(e)appSettings.libEmoji=e;}catch(e){}}
        await saveData();
        showToast('기존 서재를 내 계정으로 옮겼어요 ✅');
      }else{books=[];}
    }
  }catch(e){
    console.error('loadFromDB(Supabase) 오류:',e);
    try{
      const backup=localStorage.getItem(backupKey());
      if(backup){
        const d=JSON.parse(backup);
        books=(d.books||[]).map(normalizeBook);
        if(d.appSettings) appSettings={...appSettings,...d.appSettings};
        showToast('로컬 백업에서 데이터를 불러왔어요.');
        return;
      }
    }catch(e2){}
    showToast('⚠️ Supabase에서 데이터를 불러오지 못했어요. URL/키/테이블 설정을 확인해주세요.');
    books=[];
  }
}

// ══════════════ 상태 ══════════════
let currentFilter='전체',currentStatusFilter='',editId=null,currentCover=null,currentStar=0,currentStatusVal='완독';
let excerptsData=[],currentShareId=null,shareTheme='cream',showFavOnly=false;
let currentCtagsSojai=[],currentCtagsRel=[],currentFlTypeTags=[],currentGenreTags=[],currentMoods=[];
let mlData=[],rereadData=[],purchasesData=[];
let customOrder=null;
try{customOrder=JSON.parse(sessionStorage.getItem('myLib_customOrder')||'null');}catch(e){}

// ── sessionStorage 필터 복원 ──
function saveFilterState(){try{sessionStorage.setItem('myLib_filter',JSON.stringify({q:document.getElementById('searchInput')?.value||'',status:currentStatusFilter,sort:document.getElementById('sortSelect')?.value||'newest',fav:showFavOnly}));}catch(e){}}
function loadFilterState(){try{const s=JSON.parse(sessionStorage.getItem('myLib_filter')||'null');if(!s)return;if(s.q){const el=document.getElementById('searchInput');if(el)el.value=s.q;}if(s.status!==undefined){currentStatusFilter=s.status;document.querySelectorAll('.sp').forEach(p=>p.classList.toggle('sp-on',p.dataset.sv===s.status));}if(s.sort){const el=document.getElementById('sortSelect');if(el)el.value=s.sort;}if(s.fav){showFavOnly=true;document.getElementById('favPill')?.classList.add('active');}}catch(e){}}

// ── 다크모드 ──
function initDark(){const dark=localStorage.getItem('myLib_dark')==='1';document.body.classList.toggle('dark',dark);const btn=document.getElementById('themeBtn');if(btn)btn.textContent=dark?'☀️':'🌙';}
function toggleDark(){const isDark=document.body.classList.toggle('dark');localStorage.setItem('myLib_dark',isDark?'1':'0');const btn=document.getElementById('themeBtn');if(btn)btn.textContent=isDark?'☀️':'🌙';}
async function toggleFav(id){if(VIEW_MODE)return;const b=books.find(x=>x.id===id);if(!b)return;b.fav=!b.fav;await saveData();render();}
function toggleFavFilter(){showFavOnly=!showFavOnly;document.getElementById('favPill')?.classList.toggle('active',showFavOnly);render();}

// ══════════════ roundRect 폴리필 ══════════════
function canvasRoundRect(ctx,x,y,w,h,r){
  if(typeof ctx.roundRect==='function'){ctx.roundRect(x,y,w,h,r);return;}
  ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.arcTo(x+w,y,x+w,y+r,r);ctx.lineTo(x+w,y+h-r);ctx.arcTo(x+w,y+h,x+w-r,y+h,r);ctx.lineTo(x+r,y+h);ctx.arcTo(x,y+h,x,y+h-r,r);ctx.lineTo(x,y+r);ctx.arcTo(x,y,x+r,y,r);ctx.closePath();
}

// ══════════════ 유틸 ══════════════
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2);}
function getGenre(name){const color=GENRE_COLOR_MAP[name]||'#808080';return{name:name||'기타',color};}
function hexToRgba(hex,a){if(!hex||hex.length<7)return`rgba(128,128,128,${a})`;return`rgba(${parseInt(hex.slice(1,3),16)},${parseInt(hex.slice(3,5),16)},${parseInt(hex.slice(5,7),16)},${a})`;}
function fmtPrice(n){return n?Number(n).toLocaleString('ko-KR')+'원':'-';}
function bookSpend(b){return(Number(b.price)||0)+(b.purchases||[]).reduce((s,p)=>s+(Number(p.amount)||0),0);}
function localDate(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function daysBetween(a,b){if(!a||!b)return null;const diff=new Date(b)-new Date(a);return diff>0?Math.round(diff/86400000):null;}
function escHtml(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function highlight(text,q){if(!q||!text)return escHtml(text||'');const esc=q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return escHtml(text).replace(new RegExp(esc,'gi'),m=>`<mark class="search-hl">${escHtml(m)}</mark>`);}


// ══════════════ 태그 자동완성 ══════════════
function getTagsByType(type){
  const set=new Set();
  books.forEach(b=>{
    if(type==='sojai')(b.sojaiTags||b.tags||[]).forEach(t=>set.add(t));
    else if(type==='rel')(b.relTags||b.themes||[]).forEach(t=>set.add(t));
    else if(type==='ml'){const mlArr=Array.isArray(b.ml)?b.ml:(b.ml&&b.ml.name?[b.ml]:[]);mlArr.forEach(m=>(m.typeTags||[]).forEach(t=>set.add(t)));}
    else if(type==='fl'){if(b.fl)(b.fl.typeTags||[]).forEach(t=>set.add(t));if(b.flTypeTags)b.flTypeTags.forEach(t=>set.add(t));}
    else if(type==='genre')(b.genre||[]).forEach(t=>set.add(t));
  });
  return [...set].sort();
}
let _acDropdown=null,_acTarget=null;
function showTagAC(inp,addFn,type){
  hideTagAC();
  const q=inp.value.trim().replace(/^#/,'');
  if(!q)return;
  const all=getTagsByType(type||'sojai');
  const matches=all.filter(t=>t.replace(/^#/,'').toLowerCase().includes(q.toLowerCase())).slice(0,8);
  if(!matches.length)return;
  const dd=document.createElement('div');
  dd.className='tag-autocomplete';
  matches.forEach(tag=>{
    const item=document.createElement('div');
    item.className='tag-ac-item';
    item.textContent=tag;
    item.onmousedown=e=>{e.preventDefault();inp.value=tag.replace(/^#/,'');hideTagAC();addFn();};
    dd.appendChild(item);
  });
  inp.parentNode.appendChild(dd);
  _acDropdown=dd;_acTarget=inp;
}
function hideTagAC(){if(_acDropdown){_acDropdown.remove();_acDropdown=null;_acTarget=null;}}
document.addEventListener('click',e=>{if(_acDropdown&&!_acDropdown.contains(e.target)&&e.target!==_acTarget)hideTagAC();});
// ══════════════ 태그 헬퍼 ══════════════
function _renderTagsToWrap(arr,wrapId,removeFn){const wrap=document.getElementById(wrapId);if(!wrap)return;wrap.innerHTML='';arr.forEach(tag=>{const span=document.createElement('span');span.className='stag';const txt=document.createTextNode(tag+' ');const del=document.createElement('button');del.className='stag-del';del.textContent='✕';del.onclick=(t=>()=>removeFn(t))(tag);span.appendChild(txt);span.appendChild(del);wrap.appendChild(span);});}
function renderTagsSojai(){_renderTagsToWrap(currentCtagsSojai,'selectedTagsSojai',t=>{currentCtagsSojai=currentCtagsSojai.filter(x=>x!==t);renderTagsSojai();});renderQuickTagsSojai();}
function renderTagsRel(){_renderTagsToWrap(currentCtagsRel,'selectedTagsRel',t=>{currentCtagsRel=currentCtagsRel.filter(x=>x!==t);renderTagsRel();});renderQuickTagsRel();}
function renderFlTypeTags(){_renderTagsToWrap(currentFlTypeTags,'selectedFlTypeTags',t=>{currentFlTypeTags=currentFlTypeTags.filter(x=>x!==t);renderFlTypeTags();});renderQuickTagsFlType();}
function addCtagFromInputSojai(directVal){const inp=document.getElementById('ctagInputSojai');let v=directVal!==undefined?directVal:(inp?inp.value.trim():'');if(!v)return;if(!v.startsWith('#'))v='#'+v;if(!currentCtagsSojai.includes(v)){currentCtagsSojai.push(v);renderTagsSojai();}if(inp&&directVal===undefined)inp.value='';}
function addCtagFromInputRel(directVal){const inp=document.getElementById('ctagInputRel');let v=directVal!==undefined?directVal:(inp?inp.value.trim():'');if(!v)return;if(!v.startsWith('#'))v='#'+v;if(!currentCtagsRel.includes(v)){currentCtagsRel.push(v);renderTagsRel();}if(inp&&directVal===undefined)inp.value='';}
function addCtagFlType(directVal){const inp=document.getElementById('ctagInputFlType');let v=directVal!==undefined?directVal:(inp?inp.value.trim():'');if(!v)return;if(!v.startsWith('#'))v='#'+v;if(!currentFlTypeTags.includes(v)){currentFlTypeTags.push(v);renderFlTypeTags();}if(inp&&directVal===undefined)inp.value='';}
function renderGenreTags(){_renderTagsToWrap(currentGenreTags,'selectedGenreTags',t=>{currentGenreTags=currentGenreTags.filter(x=>x!==t);renderGenreTags();});renderQuickTagsGenre();if(typeof updateCallnoHint==='function')updateCallnoHint();}
async function addGenreTag(directVal){const inp=document.getElementById('genreInput');const val=directVal!==undefined?directVal:(inp?inp.value.trim():'');if(!val)return;if(!currentGenreTags.includes(val)){currentGenreTags.push(val);renderGenreTags();}if(inp&&directVal===undefined)inp.value='';}

// ══════════════ 자주 쓰는 태그(quick-pick) ══════════════
function renderQuickTagRow(wrapId,allTop,selectedArr,onClickFn){
  const wrap=document.getElementById(wrapId);if(!wrap)return;
  const avail=allTop.filter(t=>!selectedArr.includes(t));
  if(!avail.length){wrap.innerHTML='';return;}
  wrap.innerHTML='<span class="quick-tags-label">빠른 선택</span>'+avail.map(t=>`<button type="button" class="quick-tag-chip" data-tag="${encodeURIComponent(t)}">+ ${escHtml(t)}</button>`).join('');
  wrap.querySelectorAll('.quick-tag-chip').forEach(btn=>{btn.onclick=()=>onClickFn(decodeURIComponent(btn.dataset.tag));});
}
function renderQuickTagsGenre(){renderQuickTagRow('quickTagsGenre',RIDI_GENRES,currentGenreTags,tag=>addGenreTag(tag));}
function renderQuickTagsSojai(){renderQuickTagRow('quickTagsSojai',RIDI_SOJAI,currentCtagsSojai.map(t=>t.replace(/^#/,'')),tag=>addCtagFromInputSojai(tag));}
function renderQuickTagsRel(){renderQuickTagRow('quickTagsRel',RIDI_REL,currentCtagsRel.map(t=>t.replace(/^#/,'')),tag=>addCtagFromInputRel(tag));}
function renderQuickTagsFlType(){renderQuickTagRow('quickTagsFlType',RIDI_FL_TYPES,currentFlTypeTags.map(t=>t.replace(/^#/,'')),tag=>addCtagFlType(tag));}
function renderQuickTagsMl(mid,typeTagsWrap){
  const quickWrap=document.getElementById('mlQuickTags-'+mid);if(!quickWrap)return;
  const m=mlData.find(x=>x.id===mid);if(!m)return;
  const selected=(m.typeTags||[]).map(t=>t.replace(/^#/,''));
  const top=RIDI_ML_TYPES.filter(t=>!selected.includes(t));
  if(!top.length){quickWrap.innerHTML='';return;}
  quickWrap.innerHTML='<span class="quick-tags-label">빠른 선택</span>'+top.map(t=>`<button type="button" class="quick-tag-chip" data-tag="${encodeURIComponent(t)}">+ ${escHtml(t)}</button>`).join('');
  quickWrap.querySelectorAll('.quick-tag-chip').forEach(btn=>{
    btn.onclick=()=>{
      const tag=decodeURIComponent(btn.dataset.tag);
      let val=tag.startsWith('#')?tag:'#'+tag;
      if(!m.typeTags)m.typeTags=[];
      if(!m.typeTags.includes(val)){m.typeTags.push(val);_renderMlTypeTag(mid,val,typeTagsWrap);renderQuickTagsMl(mid,typeTagsWrap);}
    };
  });
}

// ══════════════ 감정 태그 ══════════════
function renderMoodSelector(){const wrap=document.getElementById('moodSelector');if(!wrap)return;wrap.innerHTML='';MOOD_GROUPS.forEach(g=>{const row=document.createElement('div');row.className='mood-group';const lbl=document.createElement('span');lbl.className='mood-group-label';lbl.textContent=g;row.appendChild(lbl);MOOD_OPTIONS.filter(m=>m.group===g).forEach(m=>{const btn=document.createElement('button');btn.type='button';btn.className='mood-opt'+(currentMoods.includes(m.label)?' mood-on':'');btn.textContent=m.emoji+' '+m.label;if(currentMoods.includes(m.label)){btn.style.background=m.bg;btn.style.color=m.color;btn.style.borderColor=m.color+'60';}btn.onclick=()=>toggleMood(m.label);row.appendChild(btn);});wrap.appendChild(row);});}
function toggleMood(label){if(currentMoods.includes(label))currentMoods=currentMoods.filter(m=>m!==label);else currentMoods.push(label);renderMoodSelector();}

// ══════════════ 남주 아코디언 ══════════════
function addMlEntry(){mlData.push({id:uid(),name:'',age:'',typeTags:[],intro:'',sub:false,open:true});renderMlAcc();}
function removeMlEntry(id){mlData=mlData.filter(m=>m.id!==id);renderMlAcc();}
function toggleMlEntry(id){const m=mlData.find(x=>x.id===id);if(m)m.open=!m.open;renderMlAcc();}
function syncMl(id,field,val){const m=mlData.find(x=>x.id===id);if(m)m[field]=val;}
function renderMlAcc(){
  const wrap=document.getElementById('mlAccWrap');if(!wrap)return;wrap.innerHTML='';
  mlData.forEach(m=>{
    const isSub=!!m.sub;const item=document.createElement('div');item.className='ml-acc-item';
    const head=document.createElement('div');head.className='ml-acc-head';head.onclick=()=>toggleMlEntry(m.id);
    const arrow=document.createElement('span');arrow.className='ml-acc-arrow'+(m.open?' open':'');arrow.innerHTML='&#9654;';
    const lbl=document.createElement('span');lbl.className='ml-acc-label'+(isSub?' sub':'');lbl.textContent=isSub?'서브남':'남주';
    const smry=document.createElement('span');smry.className='ml-acc-summary';smry.textContent=m.name||'(이름 없음)';
    const del=document.createElement('button');del.type='button';del.className='ml-acc-del';del.setAttribute('aria-label',(isSub?'서브남':'남주')+' 지우기');del.textContent='✕';del.onclick=e=>{e.stopPropagation();removeMlEntry(m.id);};
    head.appendChild(arrow);head.appendChild(lbl);head.appendChild(smry);head.appendChild(del);
    const body=document.createElement('div');body.className='ml-acc-body'+(m.open?' open':'');
    const inner=document.createElement('div');inner.style.cssText='display:flex;flex-direction:column;gap:8px';
    const photoRow=document.createElement('div');photoRow.className='photo-row';photoRow.innerHTML=photoSlotHtml(m.id,m.photo);
    const checkRow=document.createElement('label');checkRow.className='ml-sub-check-row';checkRow.innerHTML=`<input type="checkbox" ${isSub?'checked':''} onchange="syncMl('${m.id}','sub',this.checked);renderMlAcc()"> <span>서브남이에요</span>`;
    const fields=document.createElement('div');fields.className='row2';
    const mkFg=(lbl,val,field)=>{const d=document.createElement('div');d.className='fg';const l=document.createElement('label');l.textContent=lbl;const i=document.createElement('input');i.type='text';i.value=val||'';i.oninput=(function(mid,f){return function(){syncMl(mid,f,this.value);};})(m.id,field);d.appendChild(l);d.appendChild(i);return d;};
    fields.appendChild(mkFg('이름',m.name,'name'));fields.appendChild(mkFg('나이·신분',m.age,'age'));
    const typeWrap=document.createElement('div');typeWrap.className='fg';typeWrap.innerHTML=`<span class="flabel">${isSub?'서브남':'남주'} 유형</span>`;
    const typeCtag=document.createElement('div');typeCtag.className='ctag-wrap';
    const typeInputRow=document.createElement('div');typeInputRow.className='ctag-input-row';
    const typeInput=document.createElement('input');typeInput.type='text';typeInput.placeholder='#연하남, #집착남 ...';
    const typeTagsWrap=document.createElement('div');typeTagsWrap.className='selected-tags';typeTagsWrap.id='mlTypeTags-'+m.id;
    const mlQuickWrap=document.createElement('div');mlQuickWrap.className='quick-tags';mlQuickWrap.id='mlQuickTags-'+m.id;
    const addFn=(function(mid,inp,wrap){return function(){let val=inp.value.trim();if(!val)return;if(!val.startsWith('#'))val='#'+val;const m=mlData.find(x=>x.id===mid);if(!m)return;if(!m.typeTags)m.typeTags=[];if(!m.typeTags.includes(val)){m.typeTags.push(val);_renderMlTypeTag(mid,val,wrap);renderQuickTagsMl(mid,wrap);}inp.value='';};})(m.id,typeInput,typeTagsWrap);
    typeInput.oninput=function(){showTagAC(this,addFn,'ml');};typeInput.onblur=function(){setTimeout(hideTagAC,150);};typeInput.onkeydown=function(ev){if(ev.key==='Enter'){ev.preventDefault();addFn();hideTagAC();}};
    const typeAddBtn=document.createElement('button');typeAddBtn.type='button';typeAddBtn.setAttribute('aria-label','유형 추가');typeAddBtn.className='ctag-add-btn';typeAddBtn.textContent='+';typeAddBtn.onclick=addFn;
    typeInputRow.appendChild(typeInput);typeInputRow.appendChild(typeAddBtn);typeCtag.appendChild(typeTagsWrap);typeCtag.appendChild(typeInputRow);typeCtag.appendChild(mlQuickWrap);typeWrap.appendChild(typeCtag);
    (m.typeTags||[]).forEach(tag=>_renderMlTypeTag(m.id,tag,typeTagsWrap));
    const introWrap=document.createElement('div');introWrap.className='fg';const introLabel=document.createElement('label');introLabel.textContent='소개';const introTa=document.createElement('textarea');introTa.rows=1;introTa.value=m.intro||'';introTa.oninput=(function(mid){return function(){syncMl(mid,'intro',this.value);autosizeEl(this);};})(m.id);introWrap.appendChild(introLabel);introWrap.appendChild(introTa);
    inner.appendChild(photoRow);inner.appendChild(checkRow);inner.appendChild(fields);inner.appendChild(typeWrap);inner.appendChild(introWrap);
    body.appendChild(inner);item.appendChild(head);item.appendChild(body);wrap.appendChild(item);
    autosizeEl(introTa);
    renderQuickTagsMl(m.id,typeTagsWrap);
  });
}
function _renderMlTypeTag(id,tag,wrap){const span=document.createElement('span');span.className='stag';const txt=document.createTextNode(tag+' ');const del=document.createElement('button');del.className='stag-del';del.textContent='✕';del.onclick=(t=>()=>{const m=mlData.find(x=>x.id===id);if(m)m.typeTags=(m.typeTags||[]).filter(x=>x!==t);span.remove();renderQuickTagsMl(id,wrap);})(tag);span.appendChild(txt);span.appendChild(del);wrap.appendChild(span);}

// ══════════════ PAGE SWITCH ══════════════
let _currentPage='home',_prevPage='home';
function switchPage(id){
  if(VIEW_MODE&&id==='ledger')id='home';
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+id));
  const navId=id==='detail'?_prevPage:id;
  document.querySelectorAll('.nav-tab').forEach(t=>t.classList.toggle('active',t.dataset.page===navId));
  _currentPage=id;
  renderPage(id);
  window.scrollTo(0,0);
  updateLogo();
  pushRoute(id);
}

// ══════════════ 뒤로가기 (브라우저 히스토리) ══════════════
// 페이지를 옮길 때마다 히스토리에 남겨서 뒤로가기로 이전 페이지로 돌아가게 한다.
// 창(모달)이 열려 있을 때 뒤로가기를 누르면 페이지는 그대로 두고 창만 닫는다.
const ROUTE_PAGES=['home','library','excerpts','stats','ledger','calendar'];
let _routing=false,_navDepth=0,_routeState=null;
function routeHash(page,book){return page==='detail'?'#book/'+encodeURIComponent(book):'#'+page;}
function routeUrl(st){return location.pathname+location.search+routeHash(st.page,st.book);}
function pushRoute(id){
  if(_routing)return;
  const st={page:id,book:id==='detail'?_detailId:null,prev:_prevPage};
  if(_routeState&&_routeState.page===st.page&&_routeState.book===st.book)return;
  _routeState=st;_navDepth++;
  history.pushState(st,'',routeUrl(st));
}
function goRoute(st){
  _routing=true;
  try{
    if(st.page==='detail'&&st.book&&books.some(b=>b.id===st.book)){_prevPage=st.prev||'library';_detailId=st.book;renderDetail(st.book);switchPage('detail');}
    else switchPage(ROUTE_PAGES.includes(st.page)?st.page:'home');
  }finally{_routing=false;}
  _routeState={page:_currentPage,book:_currentPage==='detail'?_detailId:null,prev:_prevPage};
}
function initRoute(){
  const h=decodeURIComponent(location.hash.slice(1));
  const m=h.match(/^book\/(.+)$/);
  goRoute(m?{page:'detail',book:m[1],prev:'library'}:{page:h||'home'});
  history.replaceState(_routeState,'',routeUrl(_routeState));
}
window.addEventListener('popstate',e=>{
  _navDepth=Math.max(0,_navDepth-1);
  const open=[...document.querySelectorAll('.ov.open')].filter(o=>o.id!=='loginOv');
  if(open.length){
    const crop=open.find(o=>o.id==='cropOv');
    if(crop)closeCrop();else open.forEach(o=>o.classList.remove('open'));
    if(_routeState){_navDepth++;history.pushState(_routeState,'',routeUrl(_routeState));}
    return;
  }
  if(e.state&&e.state.page){goRoute(e.state);return;}
  // 주소창에서 #부분만 직접 바꾼 경우
  const h=decodeURIComponent(location.hash.slice(1)),m=h.match(/^book\/(.+)$/);
  if(h.startsWith('ridi='))return;
  goRoute(m?{page:'detail',book:m[1],prev:_currentPage==='detail'?_prevPage:_currentPage}:{page:h||'home'});
  history.replaceState(_routeState,'',routeUrl(_routeState));
});
function renderPage(id){
  if(id==='home')renderHome();
  else if(id==='library')render();
  else if(id==='excerpts')renderExcerptBox();
  else if(id==='stats')renderStats();
  else if(id==='calendar')renderCalendar();
  else if(id==='ledger')renderLedger();
}
// 데이터가 바뀐 뒤 지금 보고 있는 페이지를 다시 그린다
function refreshActivePage(){
  if(_currentPage==='detail'){if(!renderDetail(_detailId))switchPage(_prevPage==='detail'?'library':_prevPage);}
  else if(_currentPage!=='library')renderPage(_currentPage);
}

// ══════════════ SHARE CARD ══════════════
const SHARE_THEMES={cream:{bg:'#fdf6ee',bg2:'#f0e8d8',accent:'#8a5a36',text:'#2a1a0a',star:'#c09050',line:'#e0d0b8'},navy:{bg:'#1a2440',bg2:'#233060',accent:'#c0d0f0',text:'#e8eeff',star:'#f5c518',line:'#3a4a70'},rose:{bg:'#fdf0f4',bg2:'#f0d8e4',accent:'#9b4f6a',text:'#2a1020',star:'#c06080',line:'#e8c8d4'},dark:{bg:'#13121a',bg2:'#1e1c28',accent:'#9ab5e0',text:'#f0eef8',star:'#f5c518',line:'#2e2c3e'}};
function openShare(id){currentShareId=id;shareTheme='cream';document.getElementById('shareMsg').value='';document.getElementById('shareOv').classList.add('open');setTimeout(()=>drawCard(id),50);}
function closeShare(){document.getElementById('shareOv').classList.remove('open');}
function setShareTheme(t){shareTheme=t;['cream','navy','rose','dark'].forEach(n=>{const btn=document.getElementById('thm-'+n);if(btn)btn.style.fontWeight=n===t?'700':'400';});drawCard(currentShareId);}
function downloadCard(){
  const c=document.getElementById('shareCanvas');
  try{
    const url=c.toDataURL('image/png');
    const a=document.createElement('a');a.download='book-card.png';a.href=url;a.click();
  }catch(err){
    showToast('이미지 저장에 실패했어요. 외부 URL 표지는 브라우저 보안 정책으로 저장이 막힐 수 있어요 — 표지를 파일로 업로드해서 다시 시도해보세요.');
  }
}
function drawCard(id){
  const b=books.find(x=>x.id===id);if(!b)return;
  const canvas=document.getElementById('shareCanvas');const ctx=canvas.getContext('2d');
  const W=720,H=960,P=48;ctx.clearRect(0,0,W,H);
  const th=SHARE_THEMES[shareTheme]||SHARE_THEMES.cream;
  // 배경 그라디언트
  const grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,th.bg);grad.addColorStop(1,th.bg2);ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  // 표지 영역
  const cW=260,cH=390,cX=(W-cW)/2,cY=P+20;
  ctx.shadowColor='rgba(0,0,0,.2)';ctx.shadowBlur=24;ctx.shadowOffsetY=8;
  canvasRoundRect(ctx,cX,cY,cW,cH,10);ctx.fillStyle=th.bg2;ctx.fill();ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;
  if(b.cover){const coverImg=new Image();
    // 주의: crossOrigin을 설정하면 CORS 헤더가 없는 외부 이미지 URL은 로드 자체가 막혀 표지가 아예 안 보였음.
    // crossOrigin 없이 로드하면 화면 표시는 정상적으로 되고, 다운로드(toDataURL) 시에만 캔버스가 오염되어 실패할 수 있음 (downloadCard의 try/catch로 안내).
    if(b.cover.startsWith('data:'))coverImg.crossOrigin=null;
    coverImg.onload=()=>{ctx.save();canvasRoundRect(ctx,cX,cY,cW,cH,10);ctx.clip();ctx.drawImage(coverImg,cX,cY,cW,cH);ctx.restore();_drawCardText(ctx,b,th,W,H,P,cY,cH);};coverImg.onerror=()=>{_drawCardText(ctx,b,th,W,H,P,cY,cH);};coverImg.src=b.cover;}else{_drawCardText(ctx,b,th,W,H,P,cY,cH);}
}
function _drawCardText(ctx,b,th,W,H,P,cY,cH){
  const textY=cY+cH+36;
  const genreTxt=(b.genre||[]).join(' · ')||'';
  ctx.font='bold 18px "Noto Sans KR",sans-serif';ctx.fillStyle=th.accent;ctx.textAlign='center';if(genreTxt)ctx.fillText(genreTxt,W/2,textY);
  ctx.font='bold 36px "DM Serif Display",serif';ctx.fillStyle=th.text;ctx.textAlign='center';const title=b.title||'';if(title.length>16){ctx.font='bold 28px "DM Serif Display",serif';}ctx.fillText(title,W/2,textY+44);
  if(b.author){ctx.font='400 20px "Noto Sans KR",sans-serif';ctx.fillStyle=th.accent;ctx.fillText(b.author,W/2,textY+82);}
  if(b.rating){const starX=W/2-(b.rating*22)/2;ctx.font='24px serif';ctx.fillStyle=th.star;ctx.textAlign='left';for(let i=0;i<b.rating;i++)ctx.fillText('★',starX+i*22,textY+118);}
  const msg=document.getElementById('shareMsg')?.value.trim()||'';
  if(msg){ctx.font='italic 22px "Noto Serif KR",serif';ctx.fillStyle=th.text;ctx.globalAlpha=.75;ctx.textAlign='center';ctx.fillText('"'+msg+'"',W/2,textY+160);ctx.globalAlpha=1;}
  ctx.strokeStyle=th.line;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(P*2,H-56);ctx.lineTo(W-P*2,H-56);ctx.stroke();
  ctx.font='500 15px "Noto Sans KR",sans-serif';ctx.fillStyle=th.accent;ctx.globalAlpha=.5;ctx.textAlign='center';ctx.fillText('나의 서재',W/2,H-30);ctx.globalAlpha=1;
}


// ══════════════ JSON ══════════════
function exportJSON(){const data={exportVersion:6,exportedAt:new Date().toISOString(),libName:getLibName(),libEmoji:getLibEmoji(),books};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`mylibrary-v6-${localDate()}.json`;a.click();URL.revokeObjectURL(a.href);showToast('내보내기 완료! ✅');}
function openJsonMenu(){document.getElementById('jsonOv').classList.add('open');}
function closeJsonMenu(){document.getElementById('jsonOv').classList.remove('open');}
let _pendingImportData=null;
function importJSON(e){
  const file=e.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=ev=>{
    try{
      const data=JSON.parse(ev.target.result);
      if(!data.books||!Array.isArray(data.books))throw new Error('books 배열 없음');
      data.books=data.books.map(normalizeBook);
      _pendingImportData=data;
      document.getElementById('importChoiceInfo').textContent=`불러올 파일에 책 ${data.books.length}권이 들어있어요. 현재 서재에는 ${books.length}권이 있어요.`;
      document.getElementById('importChoiceOv').classList.add('open');
    }catch(err){showToast('JSON 파일 오류: '+err.message);}
  };
  reader.readAsText(file);e.target.value='';
}
function cancelImportChoice(){_pendingImportData=null;document.getElementById('importChoiceOv').classList.remove('open');}
async function confirmImportChoice(mode){
  const data=_pendingImportData;if(!data)return;
  document.getElementById('importChoiceOv').classList.remove('open');
  if(mode==='overwrite'){
    books=data.books;
    if(data.libName)appSettings.libName=data.libName;
    if(data.libEmoji)appSettings.libEmoji=data.libEmoji;
    await saveData();updateLogo();render();closeJsonMenu();showToast('덮어쓰기 완료! ✅ '+books.length+'권');
  }else{
    const existingIds=new Set(books.map(b=>b.id));
    const newBooks=data.books.filter(b=>!existingIds.has(b.id));
    const skipped=data.books.length-newBooks.length;
    books=books.concat(newBooks);
    await saveData();render();closeJsonMenu();
    showToast(`병합 완료! ✅ 새 책 ${newBooks.length}권 추가${skipped?` (중복 ${skipped}권 건너뜀)`:''}`);
  }
  _pendingImportData=null;
}

// ══════════════ 랜덤 책 ══════════════
function openRandomBook(){const wishBooks=books.filter(b=>b.status==='읽고싶어요');const list=wishBooks.length?wishBooks:books;if(!list.length)return showToast('책이 없어요!');const b=list[Math.floor(Math.random()*list.length)];openDetail(b.id);showToast('🎲 오늘의 책: '+b.title);}

// ══════════════ 리디북스 자동 입력 ══════════════
function decodeHtmlEntities(str){
  return str.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&#x27;/g,"'").replace(/&nbsp;/g,' ');
}
// 리디 책 페이지 HTML에서 책 정보를 뽑는다. __NEXT_DATA__의 gridPageMeta를 먼저 쓰고, 없으면 메타 태그.
function parseRidiHtml(html){
  const info={title:'',author:'',image:'',desc:'',keywords:[],adult:false,gate:false};
  const nd=html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if(nd){
    try{
      const pp=JSON.parse(nd[1]).props.pageProps;
      info.gate=pp.kind==='adultGate'||!!pp.adultBridge;
      if(pp.adultBridge&&pp.adultBridge.title)info.title=pp.adultBridge.title;
      const grid=pp.sectionProps?.gridQuery?.riGrid?.grid;
      const g=grid?.meta?.gridPageMeta;
      if(g){info.title=g.metaTitle||info.title;info.author=g.author||'';info.image=g.image||'';info.desc=g.description||'';info.keywords=Array.isArray(g.keywords)?g.keywords:[];}
      info.adult=!!grid?.meta?.context?.isAdultOnly;
    }catch(e){console.warn('__NEXT_DATA__ 파싱 실패',e);}
  }
  const meta=p=>{
    const esc=p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const res=[new RegExp(`<meta[^>]+(?:property|name)=["']${esc}["'][^>]+content="([^"]*)"`,'i'),new RegExp(`<meta[^>]+content="([^"]*)"[^>]+(?:property|name)=["']${esc}["']`,'i')];
    for(const re of res){const m=html.match(re);if(m&&m[1])return decodeHtmlEntities(m[1]);}
    return'';
  };
  if(!info.gate){
    if(!info.title)info.title=meta('og:title');
    if(!info.image)info.image=meta('og:image');
    if(!info.desc)info.desc=meta('og:description')||meta('description');
    if(!info.keywords.length)info.keywords=meta('keywords').split(',');
  }
  return info;
}

// 뽑은 책 정보로 책 추가/수정 폼을 채운다 (URL 불러오기와 북마크 버튼이 함께 사용)
function applyRidiInfo(info,url){
  const kws=(info.keywords||[]).map(k=>String(k).trim()).filter(Boolean);
  const title=String(info.title||'').replace(/\s*-\s*리디\s*$/,'').replace(/\s*-\s*(최신권.*|완결.*|독점.*|\d+권.*|무료.*|리디에만.*)/gi,'').trim();
  const desc=String(info.desc||'').replace(/^[\s\S]{0,80}?작품소개\s*:\s*/,'').replace(/\s*\.\.\.\s*$/,'').trim();
  const cover=/^https:\/\/img\.ridicdn\.net\/cover\//.test(info.image||'')?info.image:'';
  const pick=list=>kws.filter(k=>list.includes(k));
  const genres=pick(RIDI_GENRES),sojai=pick(RIDI_SOJAI),rel=pick(RIDI_REL),mlT=pick(RIDI_ML_TYPES),flT=pick(RIDI_FL_TYPES);
  const age=info.gate||info.adult||kws.includes('19+')?'19세':kws.includes('15+')?'15세':'';
  const bookType=kws.includes('웹소설')?'웹소설':kws.includes('단행본')?'단행본':'';
  const set=(id,v,force)=>{const el=document.getElementById(id);if(el&&v&&(force||!el.value))el.value=v;};
  set('f-title',title);set('f-author',info.author);
  if(desc){const s=document.getElementById('f-summary');if(s&&!s.value){s.value=desc;autosizeEl(s);}}
  set('f-platform','리디');set('f-platformurl',url,true);set('f-agerating',age,true);set('f-booktype',bookType,true);if(typeof renderChoices==='function')renderChoices();
  if(cover&&!currentCover){currentCover=cover;document.getElementById('coverBox').innerHTML=`<img src="${escHtml(cover)}" alt="">`;}
  genres.forEach(g=>{if(!currentGenreTags.includes(g))currentGenreTags.push(g);});renderGenreTags();
  sojai.forEach(t=>{const tag='#'+t;if(!currentCtagsSojai.includes(tag))currentCtagsSojai.push(tag);});renderTagsSojai();
  rel.forEach(t=>{const tag='#'+t;if(!currentCtagsRel.includes(tag))currentCtagsRel.push(tag);});renderTagsRel();
  if(mlT.length){if(!mlData.length)mlData.push({id:uid(),name:'',age:'',typeTags:[],intro:'',sub:false,open:true});mlT.forEach(t=>{const tag='#'+t;if(!mlData[0].typeTags.includes(tag))mlData[0].typeTags.push(tag);});renderMlAcc();}
  if(flT.length){flT.forEach(t=>{const tag='#'+t;if(!currentFlTypeTags.includes(tag))currentFlTypeTags.push(tag);});renderFlTypeTags();}
  if(info.gate){showToast('19세 작품은 리디가 로그인 없이는 정보를 보여주지 않아서 제목만 가져왔어요. 리디 책 페이지에서 "서재로 보내기" 버튼을 쓰면 전부 불러올 수 있어요 (⚙ 설정 참고).');return;}
  const filled=[title&&'제목',info.author&&'작가',cover&&'표지',genres.length&&'장르',age&&'이용가',bookType&&'책 종류',desc&&'줄거리'].filter(Boolean);
  const tagCnt=sojai.length+rel.length+mlT.length+flT.length;
  if(tagCnt)filled.push(`태그 ${tagCnt}개`);
  showToast(filled.length?`✅ ${filled.join(', ')} 자동 입력!`:'책 정보를 찾지 못했어요. 직접 입력해주세요.');
}

async function fetchRidiBook(){
  const inp=document.getElementById('ridiUrlInput');
  const btn=document.getElementById('ridiUrlBtn');
  const url=(inp?.value||'').trim();
  if(!/^https?:\/\/(?:www\.)?ridibooks\.com\/books\/\d+/.test(url)){showToast('올바른 리디북스 책 URL을 입력해주세요.');return;}
  if(btn){btn.textContent='불러오는 중...';btn.disabled=true;}
  try{
    const resp=await fetch(RIDI_PROXY_URL+'?url='+encodeURIComponent(url),{headers:{'Authorization':'Bearer '+SUPABASE_ANON_KEY}});
    if(!resp.ok) throw new Error('프록시 오류: '+resp.status);
    const html=await resp.text();
    if(!html||!html.includes('og:title')) throw new Error('페이지를 불러오지 못했어요');
    applyRidiInfo(parseRidiHtml(html),url.split('?')[0]);
    if(inp)inp.value='';
  }catch(e){
    console.error('Ridi fetch 오류:',e);
    showToast('불러오기 실패. 잠시 후 다시 시도해주세요.');
  }finally{
    if(btn){btn.textContent='불러오기';btn.disabled=false;}
  }
}

// ── 리디 → 서재로 보내기 (북마크 버튼) ──
// 리디 책 페이지에서 실행되어, 로그인된 상태로 그 페이지를 다시 읽고 정보를 #ridi= 로 서재에 넘긴다
// 북마클릿 본문: 리디 책 페이지에서 실행된다. 이 함수만으로 동작해야 하므로 바깥 변수를 쓰지 않는다.
// 순서: 지금 페이지의 __NEXT_DATA__ → 다시 받은 페이지의 __NEXT_DATA__ → 화면에 보이는 제목·저자·키워드
// 북마크에 넣을 때 줄바꿈이 사라져도 되도록 안에는 주석을 두지 않는다
function ridiGrab(A){(async()=>{
  const id=(location.pathname.match(/\/books\/(\d+)/)||[])[1];
  if(!/(^|\.)ridibooks\.com$/.test(location.hostname)||!id){alert('리디 책 상세 페이지에서 눌러주세요. (서재로 보내기 v2)');return;}
  const txt=e=>(e&&e.textContent||'').replace(/\s+/g,' ').trim();
  const fromNext=doc=>{try{
    const el=doc.getElementById('__NEXT_DATA__');if(!el)return null;
    const p=JSON.parse(el.textContent).props.pageProps;
    if(p.kind==='adultGate'||p.adultBridge)return{gate:1};
    const r=p.sectionProps.gridQuery.riGrid.grid,g=r.meta.gridPageMeta||{};
    if(!g.metaTitle)return null;
    return{t:g.metaTitle,a:g.author||'',i:g.image||'',s:g.description||'',k:g.keywords||[],x:(r.meta.context||{}).isAdultOnly?1:0};
  }catch(e){return null;}};
  const fromDom=doc=>{
    const meta=n=>{const m=doc.querySelector('meta[property="'+n+'"],meta[name="'+n+'"]');return m?m.getAttribute('content')||'':'';};
    let t=meta('og:title')||txt(doc.querySelector('h1'))||'',a='',i=meta('og:image'),s=meta('og:description')||meta('description'),k=[];
    doc.querySelectorAll('script[type="application/ld+json"]').forEach(sc=>{try{const j=JSON.parse(sc.textContent);(Array.isArray(j)?j:[j]).forEach(o=>{if(!o||!/Book|Product/.test(String(o['@type']||'')))return;t=o.name||t;const au=o.author;a=a||(Array.isArray(au)?au.map(x=>x&&x.name||x).join(', '):(au&&au.name)||(typeof au==='string'?au:''));i=i||(Array.isArray(o.image)?o.image[0]:o.image)||'';s=s||o.description||'';});}catch(e){}});
    if(!a){const al=doc.querySelector('a[href*="/author/"]');if(al)a=txt(al);}
    if(!a){const m=txt(doc.body).match(/([^\s>]+(?: [^\s>]+)?) 저자/);if(m)a=m[1];}
    doc.querySelectorAll('a[href*="/category/"]').forEach(x=>{const v=txt(x);if(v&&v.length<20)k.push(v);});
    let box=[...doc.querySelectorAll('h1,h2,h3,h4,h5,strong,p,span,div')].find(e=>!e.childElementCount&&txt(e)==='이 작품의 키워드')||null;
    for(let n=0;n<6&&box&&!/#/.test(txt(box));n++)box=box.parentElement;
    (box||doc).querySelectorAll('a,button,span,li').forEach(x=>{if(x.childElementCount)return;const v=txt(x);if(/^#\S{1,20}$/.test(v))k.push(v.slice(1));});
    k=[...new Set(k)];
    return t?{t,a,i,s,k,x:k.includes('19+')?1:0}:null;
  };
  let d=fromNext(document),gate=!!(d&&d.gate);
  if(!d||d.gate){try{const h=await(await fetch('/books/'+id,{credentials:'include'})).text();const n=fromNext(new DOMParser().parseFromString(h,'text/html'));if(n&&n.gate)gate=true;else if(n)d=n;}catch(e){}}
  if(!d||d.gate){const v=fromDom(document);d=v&&(v.k.length||v.a||!gate)?v:null;}
  if(!d){alert((gate?'19세 작품이에요. 리디에 로그인하고 성인 인증을 한 뒤 다시 눌러주세요.':'리디 페이지를 읽지 못했어요.')+' (서재로 보내기 v2)');return;}
  d={u:'https://ridibooks.com/books/'+id,t:d.t,a:d.a,i:d.i,s:d.s,k:d.k,x:d.x};
  const u=A+'#ridi='+encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(d)))));
  if(!window.open(u,'_blank'))location.href=u;
})();}
function ridiBookmarkletCode(){
  const app=location.origin+location.pathname;
  const body=ridiGrab.toString().split('\n').map(l=>l.trim()).join('');
  return 'javascript:'+encodeURIComponent(`(${body})(${JSON.stringify(app)})`);
}
function renderRidiBookmarklet(){
  const a=document.getElementById('ridiBookmarklet');if(a)a.href=ridiBookmarkletCode();
  const t=document.getElementById('ridiBookmarkletCode');if(t)t.value=ridiBookmarkletCode();
}
function copyRidiBookmarklet(){
  const t=document.getElementById('ridiBookmarkletCode');
  navigator.clipboard.writeText(ridiBookmarkletCode()).then(()=>showToast('버튼 코드를 복사했어요!')).catch(()=>{if(t){t.focus();t.select();}showToast('코드를 길게 눌러 복사해주세요.');});
}
// 북마크 버튼이 넘긴 #ridi= 데이터를 받아 책 추가 폼을 연다
function handleRidiHash(){
  const m=location.hash.match(/^#ridi=(.+)$/);if(!m)return;
  history.replaceState(null,'',location.pathname+location.search);
  if(VIEW_MODE)return;
  let d;
  try{d=JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1])))));}catch(e){showToast('리디에서 보낸 정보를 읽지 못했어요.');return;}
  const url=/^https:\/\/ridibooks\.com\/books\/\d+$/.test(d.u||'')?d.u:'';
  if(url&&books.some(b=>(b.platformurl||'').split('?')[0]===url)){showToast('이미 서재에 있는 책이에요.');}
  openAdd();
  applyRidiInfo({title:d.t,author:d.a,image:d.i,desc:d.s,keywords:Array.isArray(d.k)?d.k:[],adult:!!d.x,gate:false},url);
}
function searchByTag(tag){const inp=document.getElementById('searchInput');if(inp)inp.value=tag;currentStatusFilter='';currentFilter='전체';showFavOnly=false;document.querySelectorAll('.sp').forEach(p=>p.classList.toggle('sp-on',p.dataset.sv===''));document.getElementById('favPill')?.classList.remove('active');switchPage('library');}

// ══════════════ 설정 (테마/폰트) ══════════════
const BG_THEMES=[{id:'default',name:'누런 종이',colors:['#efe5cc','#e2d5b4']},{id:'cream',name:'흰 종이',colors:['#f6efdc','#f8f2e2']},{id:'rose',name:'분홍 카드',colors:['#f1dfd6','#f6e8e0']},{id:'mint',name:'연두 카드',colors:['#dfe6d2','#ebefe0']},{id:'lavender',name:'보라 카드',colors:['#e2dde8','#ece8f0']},{id:'sky',name:'하늘 카드',colors:['#dbe3ea','#e8edf2']}];
const BUILTIN_FONTS=[{id:'typewriter',name:'타자기 (기본)',css:"'Courier Prime','Gowun Batang',serif",sample:'나의 서재 — 813.1 김54ㅅ',builtin:true},{id:'gowun',name:'고운바탕',css:"'Gowun Batang',serif",sample:'나의 서재 — 독서 기록',builtin:true},{id:'noto-sans',name:'Noto Sans KR',css:"'Noto Sans KR',sans-serif",sample:'나의 서재 — 독서 기록',builtin:true},{id:'noto-serif',name:'Noto Serif KR',css:"'Noto Serif KR',serif",sample:'나의 서재 — 독서 기록',builtin:true},{id:'dm-serif',name:'DM Serif Display',css:"'DM Serif Display',serif",sample:'My Library — Book Log',builtin:true}];
let currentBgTheme=localStorage.getItem('myLib_bgTheme')||'default',currentFont=(localStorage.getItem('myLib_fontV2')?localStorage.getItem('myLib_font'):null)||'typewriter',userFonts=[];
function initBgTheme(){
  try{userFonts=JSON.parse(localStorage.getItem('myLib_userFonts')||'[]');}catch(e){userFonts=[];}
  // 저장된 폰트 FontFace 재등록 (새로고침 후 복원)
  userFonts.forEach(f=>{
    if(f.src){
      try{const ff=new FontFace(f.name,f.src);ff.load().then(loaded=>document.fonts.add(loaded)).catch(()=>{});}catch(e){}
    }
  });
  applyBgTheme(currentBgTheme);applyFont(currentFont);
}
function applyBgTheme(id){document.body.className=document.body.className.replace(/theme-\S+/g,'').trim();if(id!=='default')document.body.classList.add('theme-'+id);}
function applyFont(id){const all=[...BUILTIN_FONTS,...userFonts];const f=all.find(x=>x.id===id)||BUILTIN_FONTS[0];document.body.style.setProperty('--font-body',f.css);}
function openSettings(){renderThemeGrid();renderFontList();renderShareSettings();renderRidiBookmarklet();const ae=document.getElementById('accountEmail');if(ae)ae.textContent=_userEmail||'로그인 정보 없음';document.getElementById('settingsOv').classList.add('open');}
function closeSettings(){document.getElementById('settingsOv').classList.remove('open');}
function renderThemeGrid(){const el=document.getElementById('themeGrid');el.innerHTML=BG_THEMES.map(t=>`<div class="theme-swatch${t.id===currentBgTheme?' active':''}" onclick="selectBgTheme('${t.id}')"><div class="theme-circle" style="background:linear-gradient(135deg,${t.colors[0]},${t.colors[1]})"></div><span class="theme-name">${t.name}</span></div>`).join('');}
function selectBgTheme(id){currentBgTheme=id;localStorage.setItem('myLib_bgTheme',id);applyBgTheme(id);renderThemeGrid();}
function renderFontList(){const el=document.getElementById('fontList');const all=[...BUILTIN_FONTS,...userFonts];el.innerHTML=all.map(f=>`<div class="font-item${f.id===currentFont?' active':''}" onclick="selectFont('${f.id}')"><div style="flex:1"><div class="font-item-name" style="font-family:${f.css}">${f.name}</div><div class="font-item-sample" style="font-family:${f.css}">${f.sample||'나의 서재'}</div></div>${!f.builtin?`<button class="font-del" onclick="event.stopPropagation();deleteUserFont('${f.id}')">✕</button>`:''}</div>`).join('');}
function selectFont(id){currentFont=id;localStorage.setItem('myLib_font',id);localStorage.setItem('myLib_fontV2','1');applyFont(id);renderFontList();}
async function handleFontUpload(e){
  const files=Array.from(e.target.files);
  let added=0;
  for(const file of files){
    const name=file.name.replace(/\.[^.]+$/,'');
    const id='uf-'+uid();
    const ext=file.name.split('.').pop().toLowerCase();
    const mime={ttf:'font/truetype',otf:'font/opentype',woff:'font/woff',woff2:'font/woff2'}[ext]||'font/truetype';
    const fmt=ext==='woff2'?'woff2':ext==='woff'?'woff':'truetype';
    try{
      const ab=await file.arrayBuffer();
      // 큰 파일도 안전한 base64 변환 (스택오버플로우 방지)
      const bytes=new Uint8Array(ab);
      let b64='';
      const chunk=8192;
      for(let i=0;i<bytes.length;i+=chunk){
        b64+=String.fromCharCode(...bytes.subarray(i,i+chunk));
      }
      const base64=btoa(b64);
      const src=`url('data:${mime};base64,${base64}') format('${fmt}')`;
      const fontFace=new FontFace(name,src);
      await fontFace.load();
      document.fonts.add(fontFace);
      userFonts.push({id,name,css:`'${name}',sans-serif`,sample:'가나다라마바사 ABC 123',src});
      added++;
    }catch(err){showToast('폰트 로드 실패: '+name+' ('+err.message+')');continue;}
  }
  if(!added){e.target.value='';return;}
  // localStorage에 src(base64)까지 저장해서 새로고침 후 복원 가능
  try{
    localStorage.setItem('myLib_userFonts',JSON.stringify(userFonts));
  }catch(err){
    // 용량 초과 시 src 없이 저장 (새로고침 후 폰트 이름만 남음)
    try{
      localStorage.setItem('myLib_userFonts',JSON.stringify(userFonts.map(f=>({id:f.id,name:f.name,css:f.css,sample:f.sample}))));
      showToast('폰트 데이터가 너무 커서 새로고침 후 재업로드가 필요할 수 있어요.');
    }catch(e2){}
  }
  renderFontList();showToast(added+'개 폰트가 추가됐어요!');
  e.target.value='';
}
function deleteUserFont(id){userFonts=userFonts.filter(f=>f.id!==id);if(currentFont===id){currentFont='noto-sans';applyFont(currentFont);localStorage.setItem('myLib_font',currentFont);}try{localStorage.setItem('myLib_userFonts',JSON.stringify(userFonts));}catch(e){}renderFontList();showToast('폰트가 삭제됐어요.');}


// ══════════════ 서재 이름 ══════════════
const LIB_EMOJIS=['📚','🔖','📖','✨','💫','🌸','🌷','🌺','💐','🍀','🌿','☘️','🦋','🌙','⭐','💖','💜','💙','🩷','🍵','☕','🕯️','🎀'];
function getLibName(){return _viewLib?_viewLib.name:(appSettings.libName||'나의 서재');}
function getLibEmoji(){return _viewLib?_viewLib.emoji:(appSettings.libEmoji||'📚');}
let selectedLibEmoji='📚';
function openLibName(){
  if(VIEW_MODE)return;
  selectedLibEmoji=getLibEmoji();
  document.getElementById('libNameInput').value=getLibName();
  const grid=document.getElementById('emojiGrid');
  grid.innerHTML=LIB_EMOJIS.map(e=>`<button class="emoji-btn${e===selectedLibEmoji?' sel':''}" onclick="selectLibEmoji('${e}')">${e}</button>`).join('');
  updateLibPreview();document.getElementById('libNameOv').classList.add('open');
}
function closeLibName(){document.getElementById('libNameOv').classList.remove('open');}
function selectLibEmoji(e){selectedLibEmoji=e;document.querySelectorAll('.emoji-btn').forEach(btn=>btn.classList.toggle('sel',btn.textContent===e));updateLibPreview();}
function updateLibPreview(){document.getElementById('libNamePreviewEmoji').textContent=selectedLibEmoji;document.getElementById('libNamePreviewText').textContent=document.getElementById('libNameInput').value||'나의 서재';}
function saveLibName(){const name=document.getElementById('libNameInput').value.trim()||'나의 서재';appSettings.libName=name;appSettings.libEmoji=selectedLibEmoji;saveData();updateLogo();closeLibName();showToast('서재 이름이 바뀌었어요!');}
function updateLogo(){const emoji=getLibEmoji(),name=getLibName();const eEl=document.getElementById('logoEmoji'),nEl=document.getElementById('logoName');if(eEl)eEl.textContent=emoji;if(nEl){const parts=name.split(' ');if(parts.length>1){nEl.innerHTML=escHtml(parts.slice(0,-1).join(' '))+' <em>'+escHtml(parts[parts.length-1])+'</em>';}else nEl.innerHTML='<em>'+escHtml(name)+'</em>';}}

// ══════════════ 공통 ══════════════
function ovClick(e,ovId,closeFn){if(e.target.id===ovId)closeFn();}
let _toastTimer=null;
function showToast(msg){const existing=document.querySelector('.toast');if(existing)existing.remove();if(_toastTimer)clearTimeout(_toastTimer);const el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.appendChild(el);_toastTimer=setTimeout(()=>{el.remove();_toastTimer=null;},Math.max(2600,msg.length*70));}

// ══════════════ 커스텀 확인 모달 (native confirm 대체) ══════════════
let _confirmResolve=null;
function showConfirm(title,message,confirmLabel){
  return new Promise(resolve=>{
    document.getElementById('confirmTitle').textContent=title||'확인';
    document.getElementById('confirmMsg').textContent=message||'';
    document.getElementById('confirmOkBtn').textContent=confirmLabel||'확인';
    _confirmResolve=resolve;
    document.getElementById('confirmOv').classList.add('open');
  });
}
function confirmOk(){document.getElementById('confirmOv').classList.remove('open');if(_confirmResolve)_confirmResolve(true);_confirmResolve=null;}
function confirmCancel(){document.getElementById('confirmOv').classList.remove('open');if(_confirmResolve)_confirmResolve(false);_confirmResolve=null;}

// ══════════════ 자동 높이 조절 textarea ══════════════
function autosizeEl(el){if(!el)return;el.style.height='auto';el.style.height=el.scrollHeight+'px';}

// ══════════════ 헤더 더보기 메뉴 (모바일) ══════════════
function toggleMoreMenu(){document.getElementById('moreMenu')?.classList.toggle('open');}
function closeMoreMenu(){document.getElementById('moreMenu')?.classList.remove('open');}
document.addEventListener('click',e=>{
  const menu=document.getElementById('moreMenu'),btn=document.getElementById('moreBtn');
  if(menu&&menu.classList.contains('open')&&!menu.contains(e.target)&&e.target!==btn&&!btn?.contains(e.target)){closeMoreMenu();}
});
