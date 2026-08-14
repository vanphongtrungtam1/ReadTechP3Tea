"use strict";
const TEST_SECONDS = 15 * 60;
const PASSAGES = [{"id":3,"level":"B1","title":"Passage 3: Using Technology While Travelling","wordCountTarget":400,"paragraphs":["Lan enjoys travelling, but she has learned that a little technology planning can make a trip much easier. Before leaving home, she uses the internet to compare train times, read hotel reviews, and check a map website. She also downloads a file with her tickets so she can open it when she is offline. On her smartphone, she keeps a travel app with maps, addresses, and emergency numbers. She also carries a portable charger because a phone with an empty battery is not very useful.","During a recent trip to Da Nang, Lan arrived at her hotel before her room was ready. She wanted to connect to Wi-Fi, but she could not find the password. The receptionist showed her where it was written and explained how to log in. That information allowed Lan to have internet access immediately. While she waited, she used her tablet to browse the internet and look for a quiet café near the beach.","Lan does not want to spend her whole holiday looking at a screen. She uses technology mainly when it helps her move around, communicate, or save memories. In the morning, she may use a search engine to find a museum. At lunch, she may send a text message to a friend. In the evening, she sometimes makes a video call to her parents. They like hearing about her day, but they also remind her to enjoy the place she is visiting.","Photos are another part of Lan’s travel routine. She may take several pictures, choose one, and post a photo on social media. However, she waits until she returns to the hotel before she uploads large files. This saves mobile data and gives her time to choose what she really wants to share. She also avoids showing private information such as ticket numbers.","Before going to sleep, Lan checks the next day’s plan, charges the battery in her phone, and puts her charger beside her bag. If an app asks for an update, she usually waits until she has a strong wireless connection. She may watch online videos for a few minutes, but she does not surf the web late into the night. For Lan, good travel technology should reduce stress, not create more of it. By using each device with a clear purpose, she can stay organized, stay connected, and still give most of her attention to travel itself each day."],"questions":[{"n":1,"text":"Why does Lan carry a portable charger when she travels?","options":{"A":"To charge the hotel’s tablet","B":"Because a phone with an empty battery is not very useful","C":"To connect to the hotel Wi-Fi","D":"Because her laptop has no battery"},"answer":"B","type":"Factual","evidencePhrases":[{"p":0,"text":"She also carries a portable charger because a phone with an empty battery is not very useful"}],"evidenceExplanation":"The highlighted wording directly supports the correct answer: Because a phone with an empty battery is not very useful"},{"n":2,"text":"The phrase “That information” refers to ______.","options":{"A":"the café address","B":"the emergency numbers in the app","C":"the hotel room number","D":"the Wi-Fi password shown by the receptionist"},"answer":"D","type":"Reference","evidencePhrases":[{"p":1,"text":"The receptionist showed her where it was written and explained how to log in"},{"p":1,"text":"That information"}],"evidenceExplanation":"The bold reference term points back to the highlighted idea immediately before it.","referenceTerm":"That information"},{"n":3,"text":"Which of the following did Lan NOT do while waiting for her hotel room?","options":{"A":"Print a document","B":"Connect to Wi-Fi","C":"Use her tablet","D":"Look for a café"},"answer":"A","type":"Negative factual","evidencePhrases":[{"p":1,"text":"she could not find the password"},{"p":1,"text":"she used her tablet to browse the internet and look for a quiet café"}],"evidenceExplanation":"The highlighted details are stated in the passage; the correct option is the one that is NOT stated: Print a document"},{"n":4,"text":"According to the passage, why does Lan mainly use technology during a trip?","options":{"A":"To play games whenever she has free time","B":"To share every moment online","C":"To move around, communicate, and save memories","D":"To avoid speaking to local people"},"answer":"C","type":"Factual","evidencePhrases":[{"p":2,"text":"She uses technology mainly when it helps her move around, communicate, or save memories"}],"evidenceExplanation":"The highlighted wording directly supports the correct answer: To move around, communicate, and save memories"},{"n":5,"text":"The word “They” refers to ______.","options":{"A":"Lan’s parents","B":"Lan’s friends","C":"museum workers","D":"hotel staff"},"answer":"A","type":"Reference","evidencePhrases":[{"p":2,"text":"she sometimes makes a video call to her parents"},{"p":2,"text":"They like hearing about her day"}],"evidenceExplanation":"The bold reference term points back to the highlighted idea immediately before it.","referenceTerm":"They"},{"n":6,"text":"Which of the following is NOT part of Lan’s photo-sharing routine?","options":{"A":"Taking several pictures","B":"Choosing one photo","C":"Waiting for hotel Wi-Fi before large uploads","D":"Uploading all large files immediately with mobile data"},"answer":"D","type":"Negative factual","evidencePhrases":[{"p":3,"text":"She may take several pictures, choose one, and post a photo on social media"},{"p":3,"text":"she waits until she returns to the hotel before she uploads large files"}],"evidenceExplanation":"The highlighted details are stated in the passage; the correct option is the one that is NOT stated: Uploading all large files immediately with mobile data"},{"n":7,"text":"What does Lan do before going to sleep?","options":{"A":"She deletes her travel app.","B":"She charges the battery in her phone.","C":"She posts every photo online.","D":"She resets her Wi-Fi password."},"answer":"B","type":"Factual","evidencePhrases":[{"p":4,"text":"Before going to sleep, Lan checks the next day’s plan, charges the battery in her phone"}],"evidenceExplanation":"The highlighted wording directly supports the correct answer: She charges the battery in her phone."},{"n":8,"text":"Which activity does Lan avoid late at night?","options":{"A":"Checking the next day’s plan","B":"Using a strong wireless connection","C":"Surfing the web for a long time","D":"Putting her charger beside her bag"},"answer":"C","type":"Negative factual","evidencePhrases":[{"p":4,"text":"she does not surf the web late into the night"}],"evidenceExplanation":"The highlighted details are stated in the passage; the correct option is the one that is NOT stated: Surfing the web for a long time"},{"n":9,"text":"What is the main idea of the passage?","options":{"A":"Travellers should avoid all online services.","B":"Hotels should provide better wireless internet.","C":"Social media is the most important part of travel.","D":"Technology can support travel when it is used with clear limits and purposes."},"answer":"D","type":"Main idea","evidencePhrases":[{"p":2,"text":"She uses technology mainly when it helps her move around, communicate, or save memories"},{"p":4,"text":"good travel technology should reduce stress, not create more of it"}],"evidenceExplanation":"The highlighted ideas capture the central message developed across the passage."},{"n":10,"text":"What is the main purpose of the passage?","options":{"A":"To show how one traveller uses technology wisely before and during trips","B":"To compare different hotels in Da Nang","C":"To explain how to buy a portable charger","D":"To advertise a travel app"},"answer":"A","type":"Purpose","evidencePhrases":[{"p":0,"text":"a little technology planning can make a trip much easier"},{"p":4,"text":"By using each device with a clear purpose, she can stay organized, stay connected"}],"evidenceExplanation":"The highlighted ideas show what the writer mainly describes or explains in the passage."}]}];
const TECH_DICTIONARY = {"advanced":{"term":"advanced","pos":"Adj","meaning":"tiên tiến"},"app":{"term":"app","pos":"N","meaning":"ứng dụng"},"automatic":{"term":"automatic","pos":"Adj","meaning":"tự động"},"broken":{"term":"broken","pos":"Adj","meaning":"bị hỏng"},"charger":{"term":"charger","pos":"N","meaning":"bộ sạc điện"},"computer":{"term":"computer","pos":"N","meaning":"máy tính"},"digital":{"term":"digital","pos":"Adj","meaning":"kỹ thuật số"},"download":{"term":"download","pos":"V","meaning":"tải xuống"},"email":{"term":"email","pos":"N","meaning":"thư điện tử"},"helpful":{"term":"helpful","pos":"Adj","meaning":"hữu ích, giúp ích"},"keyboard":{"term":"keyboard","pos":"N","meaning":"bàn phím"},"laptop":{"term":"laptop","pos":"N","meaning":"máy tính xách tay"},"log in":{"term":"log in","pos":"Phr.V","meaning":"đăng nhập"},"online":{"term":"online","pos":"Adj/Adv","meaning":"trực tuyến"},"password":{"term":"password","pos":"N","meaning":"mật khẩu"},"portable":{"term":"portable","pos":"Adj","meaning":"có thể mang theo, xách tay"},"remote control":{"term":"remote control","pos":"N.phr","meaning":"điều khiển từ xa"},"robot":{"term":"robot","pos":"N","meaning":"rô-bốt"},"screen":{"term":"screen","pos":"N","meaning":"màn hình"},"search engine":{"term":"search engine","pos":"N.phr","meaning":"công cụ tìm kiếm"},"smartphone":{"term":"smartphone","pos":"N","meaning":"điện thoại thông minh"},"social media":{"term":"social media","pos":"N.phr","meaning":"mạng xã hội"},"tablet":{"term":"tablet","pos":"N","meaning":"máy tính bảng"},"text message":{"term":"text message","pos":"N.phr","meaning":"tin nhắn văn bản"},"internet":{"term":"internet","pos":"N","meaning":"mạng Internet"},"update":{"term":"update","pos":"V","meaning":"cập nhật"},"upload":{"term":"upload","pos":"V","meaning":"tải lên"},"useful":{"term":"useful","pos":"Adj","meaning":"hữu ích"},"video call":{"term":"video call","pos":"N.phr","meaning":"cuộc gọi video"},"website":{"term":"website","pos":"N","meaning":"trang web"},"wireless":{"term":"wireless","pos":"Adj","meaning":"không dây"},"browse the internet":{"term":"browse the internet","pos":"Phrase","meaning":"lướt mạng, duyệt Internet"},"charge the battery":{"term":"charge the battery","pos":"Phrase","meaning":"sạc pin"},"connect to wi-fi":{"term":"connect to Wi-Fi","pos":"Phrase","meaning":"kết nối với Wi-Fi"},"download a file":{"term":"download a file","pos":"Phrase","meaning":"tải một tệp xuống"},"fix a technical problem":{"term":"fix a technical problem","pos":"Phrase","meaning":"sửa lỗi kỹ thuật"},"have internet access":{"term":"have internet access","pos":"Phrase","meaning":"có kết nối mạng, có quyền truy cập Internet"},"install software":{"term":"install software","pos":"Phrase","meaning":"cài đặt phần mềm"},"make a video call":{"term":"make a video call","pos":"Phrase","meaning":"thực hiện cuộc gọi video"},"play video games":{"term":"play video games","pos":"Phrase","meaning":"chơi trò chơi điện tử"},"post a photo":{"term":"post a photo","pos":"Phrase","meaning":"đăng ảnh"},"print a document":{"term":"print a document","pos":"Phrase","meaning":"in tài liệu"},"reset a password":{"term":"reset a password","pos":"Phrase","meaning":"đặt lại mật khẩu"},"send an email":{"term":"send an email","pos":"Phrase","meaning":"gửi thư điện tử"},"store data":{"term":"store data","pos":"Phrase","meaning":"lưu trữ dữ liệu"},"surf the web":{"term":"surf the web","pos":"Phrase","meaning":"lướt web"},"turn on a device":{"term":"turn on a device","pos":"Phrase","meaning":"bật một thiết bị"},"turn off a device":{"term":"turn off a device","pos":"Phrase","meaning":"tắt một thiết bị"},"update an app":{"term":"update an app","pos":"Phrase","meaning":"cập nhật ứng dụng"},"use social media":{"term":"use social media","pos":"Phrase","meaning":"sử dụng mạng xã hội"},"watch online videos":{"term":"watch online videos","pos":"Phrase","meaning":"xem video trực tuyến"},"artificial":{"term":"artificial","pos":"Adj","meaning":"nhân tạo"},"accurate":{"term":"accurate","pos":"Adj","meaning":"chính xác"},"estimate":{"term":"estimate","pos":"V","meaning":"ước tính"},"electric":{"term":"electric","pos":"Adj","meaning":"chạy bằng điện"},"electronic":{"term":"electronic","pos":"Adj","meaning":"điện tử"},"innovation":{"term":"innovation","pos":"N","meaning":"sự đổi mới, sáng tạo"},"discovery":{"term":"discovery","pos":"N","meaning":"sự khám phá"},"experiment":{"term":"experiment","pos":"N","meaning":"thí nghiệm"},"research":{"term":"research","pos":"N/V","meaning":"nghiên cứu"},"methodology":{"term":"methodology","pos":"N","meaning":"phương pháp nghiên cứu"},"development":{"term":"development","pos":"N","meaning":"sự phát triển"},"malfunction":{"term":"malfunction","pos":"N","meaning":"trục trặc kỹ thuật"},"occur":{"term":"occur","pos":"V","meaning":"xảy ra"},"automated":{"term":"automated","pos":"Adj","meaning":"được tự động hoá"},"progress":{"term":"progress","pos":"N/V","meaning":"sự tiến bộ / tiến bộ"},"reward":{"term":"reward","pos":"N","meaning":"phần thưởng"},"cutting-edge":{"term":"cutting-edge","pos":"Adj","meaning":"tiên tiến nhất"},"user-friendly":{"term":"user-friendly","pos":"Adj","meaning":"dễ sử dụng"},"privacy":{"term":"privacy","pos":"N","meaning":"quyền riêng tư"},"algorithm":{"term":"algorithm","pos":"N","meaning":"thuật toán"},"breach":{"term":"breach","pos":"N","meaning":"sự vi phạm / rò rỉ"},"technological":{"term":"technological","pos":"Adj","meaning":"thuộc công nghệ"},"breakthrough":{"term":"breakthrough","pos":"N","meaning":"bước đột phá"}};

const MODE = document.body.dataset.mode;
const IS_TEACHER = MODE === "teacher";
const IS_EASY = MODE === "easy";
const EASY_GROUPS = {"1":[{"paragraphs":[0],"questions":[1,2]},{"paragraphs":[1],"questions":[3,4]},{"paragraphs":[2],"questions":[5,6]},{"paragraphs":[3,4],"questions":[7,8,9,10]}],"2":[{"paragraphs":[0],"questions":[1]},{"paragraphs":[1],"questions":[2,3,4]},{"paragraphs":[2],"questions":[5,6,7]},{"paragraphs":[3],"questions":[8]},{"paragraphs":[4],"questions":[9]},{"paragraphs":[5],"questions":[10]}],"3":[{"paragraphs":[0],"questions":[1]},{"paragraphs":[1],"questions":[2,3,4]},{"paragraphs":[2],"questions":[5,6,7]},{"paragraphs":[3],"questions":[8]},{"paragraphs":[4,5],"questions":[9,10]}],"4":[{"paragraphs":[0],"questions":[1]},{"paragraphs":[1],"questions":[2,3]},{"paragraphs":[2],"questions":[4,5]},{"paragraphs":[3],"questions":[6,7]},{"paragraphs":[4,5],"questions":[8]},{"paragraphs":[6],"questions":[9,10]}]};
const STORAGE_KEY = `vstep-b1-technology-passage3-${MODE}-v1`;

const pages = IS_EASY ? PASSAGES.flatMap(p => (EASY_GROUPS[String(p.id)] || []).map((g, i) => ({
  passageId:p.id, passageTitle:p.title, pageNo:i+1, paragraphIndexes:g.paragraphs, questionNumbers:g.questions
}))) : [];

function newTimer(){ return {remaining:TEST_SECONDS,running:false,lastTick:null}; }
function defaultTimers(){ return Object.fromEntries(PASSAGES.map(p=>[`p${p.id}`,newTimer()])); }
const defaultState = () => ({
  activeIndex:0, answers:{}, checked:{}, showKey:{}, highlights:{}, dictionaryOn:false,
  dictionaryCache:{}, timers:defaultTimers()
});
let state = defaultState();
let ticker = null;
let currentDictTerm = "";
let dictRequestToken = 0;
const el = {};


document.addEventListener("DOMContentLoaded", init);
function init(){ cacheElements(); loadState(); attachEvents(); renderAll(); if(currentTimer().running) startTicker(); }
function cacheElements(){
  ["passageTabs","passageTitle","passageText","questionForm","answeredCount","scoreText","checkBtn","showKeyBtn","resultBox","prevPassageBtn","nextPassageBtn","highlightToggle","clearHighlightsBtn","dictionaryToggle","timerLabel","timerDisplay","startPauseBtn","resetTimerBtn","resetAllBtn","guideBtn","guideDialog","closeGuideBtn","dictPopup","dictCloseBtn","dictMeaning","dictSpeakBtn","workspace"].forEach(id=>el[id]=document.getElementById(id));
}
function loadState(){
  try{ const raw=localStorage.getItem(STORAGE_KEY); if(raw) state={...defaultState(),...JSON.parse(raw)}; }catch(e){ state=defaultState(); }
  state.timers={...defaultTimers(),...(state.timers||{})};
  Object.keys(state.timers).forEach(k=>{ state.timers[k]={...newTimer(),...state.timers[k]}; });
  // Only the active passage timer may keep running after reload. Other passage timers are paused.
  const activeKey=passageKey();
  Object.entries(state.timers).forEach(([k,t])=>{
    if(k!==activeKey){ t.running=false; t.lastTick=null; return; }
    if(t.running && t.lastTick){ const elapsed=Math.max(0,Math.floor((Date.now()-t.lastTick)/1000)); t.remaining=Math.max(0,t.remaining-elapsed); if(t.remaining===0)t.running=false; t.lastTick=t.running?Date.now():null; }
  });
  state.dictionaryCache=state.dictionaryCache||{};
  document.body.classList.toggle("dict-mode",Boolean(state.dictionaryOn));
}
function saveState(){ try{ localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); }catch(e){} }
function clamp(v,min,max,f){ const n=Number(v); return Number.isFinite(n)?Math.min(max,Math.max(min,n)):f; }
function activePassage(){ return IS_EASY ? PASSAGES.find(p=>p.id===pages[state.activeIndex].passageId) : PASSAGES[state.activeIndex]; }
function activePage(){ return IS_EASY ? pages[state.activeIndex] : null; }
function passageKey(p=activePassage()){ return `p${p.id}`; }
function checkKey(){ if(!IS_EASY) return passageKey(); const pg=activePage(); return `p${pg.passageId}-page-${pg.pageNo}`; }
function questionsForView(){ const p=activePassage(); if(!IS_EASY) return p.questions; const nums=new Set(activePage().questionNumbers); return p.questions.filter(q=>nums.has(q.n)); }
function paragraphsForView(){ const p=activePassage(); if(!IS_EASY) return p.paragraphs.map((text,i)=>({i,text})); return activePage().paragraphIndexes.map(i=>({i,text:p.paragraphs[i]})); }
function globalQuestionNumber(passage,qOrN){ const n=typeof qOrN==="number"?qOrN:qOrN.n; return n; }
function questionColor(globalNo){ const hue=Math.round((globalNo*137.508)%360); return `hsl(${hue} 78% 84%)`; }
function currentTimer(p=activePassage()){ const k=passageKey(p); state.timers[k]=state.timers[k]||newTimer(); return state.timers[k]; }
function renderAll(){ renderTabs(); renderPassage(); renderQuestions(); updateProgress(); updateNav(); updateTimer(); updateToolLabels(); renderResult(); }

function renderTabs(){
  if(IS_EASY){ el.passageTabs.innerHTML=pages.map((pg,i)=>{ const label=`${pg.passageId}.${pg.pageNo}`; const key=`p${pg.passageId}-page-${pg.pageNo}`; const qs=PASSAGES.find(p=>p.id===pg.passageId).questions.filter(q=>pg.questionNumbers.includes(q.n)); const score=state.checked[key]?` • ${getScore(qs,`p${pg.passageId}`)}/${qs.length}`:""; return `<button class="tab-btn ${i===state.activeIndex?'active':''}" data-index="${i}" type="button">${label}${score}</button>`; }).join("");
  } else {
    el.passageTabs.innerHTML=PASSAGES.map((p,i)=>{ const k=`p${p.id}`; const score=state.checked[k]?` • ${getScore(p.questions,k)}/10`:""; return `<button class="tab-btn ${i===state.activeIndex?'active':''}" data-index="${i}" type="button">Passage ${p.id}${score}</button>`; }).join("");
  }
}
function renderPassage(){
  const p=activePassage(), pg=activePage();
  el.passageTitle.textContent = IS_EASY ? `${p.title} — Page ${pg.pageNo}` : p.title;
  const showKey = IS_TEACHER && Boolean(state.showKey[passageKey(p)]);
  const html = paragraphsForView().map(({i,text})=>`<div class="passage-paragraph"><div class="paragraph-number">P${i+1}</div><div class="paragraph-content" data-paragraph-index="${i}">${renderAnnotated(text,i,p,showKey)}</div></div>`).join("");
  el.passageText.innerHTML = `<h3>${escapeHtml(p.title)}</h3>${html}`;
}
function wordIntervals(text){
  const out=[]; const re=/[A-Za-z]+(?:[-’'][A-Za-z]+)*/g; let m;
  while((m=re.exec(text))) out.push({start:m.index,end:m.index+m[0].length,kind:"dict",term:m[0]});
  return out;
}
function renderAnnotated(text, paragraphIndex, passage, showKey){
  const intervals=[];
  passage.questions.filter(q=>q.type==="Reference" && q.referenceTerm && q.evidencePhrases.some(ep=>ep.p===paragraphIndex && ep.text.includes(q.referenceTerm))).forEach(q=> addTermIntervals(intervals,text,q.referenceTerm,{kind:"reference"}));
  wordIntervals(text).forEach(r=>intervals.push(r));
  const manual=(state.highlights[passageKey(passage)]||[]).filter(h=>h.p===paragraphIndex); manual.forEach(h=>intervals.push({start:h.start,end:h.end,kind:"manual"}));
  if(showKey){ passage.questions.forEach(q=>{ const gq=globalQuestionNumber(passage,q); q.evidencePhrases.forEach(ep=>{ if(ep.p===paragraphIndex) addTermIntervals(intervals,text,ep.text,{kind:"evidence",q:gq}); }); }); }
  const boundaries=new Set([0,text.length]); intervals.forEach(r=>{boundaries.add(r.start);boundaries.add(r.end)}); const pts=[...boundaries].sort((a,b)=>a-b);
  let out="";
  for(let x=0;x<pts.length-1;x++){
    const a=pts[x],b=pts[x+1]; if(a===b)continue; const seg=text.slice(a,b); const active=intervals.filter(r=>r.start<=a && r.end>=b);
    const classes=["annot-segment"]; let attrs="";
    if(active.some(r=>r.kind==="manual"))classes.push("manual-highlight");
    if(active.some(r=>r.kind==="reference"))classes.push("reference-term");
    const dictRange=active.find(r=>r.kind==="dict"); if(dictRange){classes.push("dict-hit"); attrs+=` data-dict-word="${escapeAttr(dictRange.term)}"`;}
    const evid=active.filter(r=>r.kind==="evidence").sort((u,v)=>u.q-v.q);
    if(evid.length){ const q=evid[0].q; classes.push("evidence-segment"); attrs+=` style="--evidence-color:${questionColor(q)}"`; const ending=evid.filter(r=>r.end===b).map(r=>r.q); if(ending.length){classes.push("evidence-end");attrs+=` data-evidence-label="${escapeAttr(ending.map(n=>'Q'+n).join('/'))}"`;} }
    out+=`<span class="${classes.join(' ')}"${attrs}>${escapeHtml(seg)}</span>`;
  }
  return out;
}
function addTermIntervals(arr,text,term,meta){
  const low=text.toLowerCase(),needle=term.toLowerCase();let from=0;
  while(true){const i=low.indexOf(needle,from);if(i<0)break;const before=i>0?low[i-1]:"",after=i+needle.length<low.length?low[i+needle.length]:"";const okBefore=!before||!/[a-z0-9]/i.test(before),okAfter=!after||!/[a-z0-9]/i.test(after);if(okBefore&&okAfter)arr.push({start:i,end:i+needle.length,...meta});from=i+Math.max(1,needle.length);}
}
function wrapDictionaryWords(text){
  const s=String(text), re=/[A-Za-z]+(?:[-’'][A-Za-z]+)*/g; let out="",last=0,m;
  while((m=re.exec(s))){ out+=escapeHtml(s.slice(last,m.index)); out+=`<span class="dict-hit" data-dict-word="${escapeAttr(m[0])}">${escapeHtml(m[0])}</span>`; last=m.index+m[0].length; }
  return out+escapeHtml(s.slice(last));
}
function renderQuestions(){
  const p=activePassage(),qs=questionsForView(),answers=state.answers[passageKey(p)]||{},checked=Boolean(state.checked[checkKey()]),showKey=IS_TEACHER&&Boolean(state.showKey[passageKey(p)]);
  el.questionForm.innerHTML=qs.map(q=>{
    const gq=globalQuestionNumber(p,q), chosen=answers[q.n]||"";
    const options=Object.entries(q.options).map(([letter,text])=>{const cls=["option-row"];if(checked&&chosen===letter)cls.push(letter===q.answer?"selected-correct":"selected-wrong");if(showKey&&letter===q.answer)cls.push("correct-key");return `<label class="${cls.join(' ')}"><input type="radio" name="q${q.n}" value="${letter}" ${chosen===letter?'checked':''}><span class="option-letter">${letter}.</span><span>${wrapDictionaryWords(text)}</span></label>`;}).join("");
    let feedback="";if(checked){if(!chosen)feedback=`<div class="check-feedback unanswered">Not answered.</div>`;else if(chosen===q.answer)feedback=`<div class="check-feedback correct">✓ Correct</div>`;else feedback=`<div class="check-feedback wrong">✗ Incorrect</div>`;}
    const evidence=showKey?`<div class="evidence-box"><strong>Answer: ${q.answer}</strong><br><strong>Evidence:</strong> ${wrapDictionaryWords(q.evidenceExplanation)}</div>`:"";
    return `<section class="question-card" style="--q-color:${questionColor(gq)}"><div class="question-meta"><span class="question-number">${gq}</span><span class="question-type">${escapeHtml(q.type)}</span></div><p class="question-text">${wrapDictionaryWords(q.text)}</p>${options}${feedback}${evidence}</section>`;
  }).join("");
}
function attachEvents(){
  el.passageTabs.addEventListener("click",e=>{const b=e.target.closest("[data-index]");if(!b)return;goToIndex(Number(b.dataset.index));});
  el.questionForm.addEventListener("change",e=>{if(e.target.type!=="radio")return;const p=activePassage(),k=passageKey(p),qn=Number(e.target.name.slice(1));state.answers[k]=state.answers[k]||{};state.answers[k][qn]=e.target.value;state.checked[checkKey()]=false;saveState();renderQuestions();updateProgress();renderResult();});
  el.checkBtn.addEventListener("click",()=>{state.checked[checkKey()]=true;saveState();renderQuestions();renderTabs();updateProgress();renderResult();scrollToIssue();});
  if(el.showKeyBtn)el.showKeyBtn.addEventListener("click",()=>{const k=passageKey();state.showKey[k]=!state.showKey[k];saveState();renderPassage();renderQuestions();updateToolLabels();renderResult();});
  el.highlightToggle.addEventListener("click",()=>{document.body.classList.toggle("highlight-mode");updateToolLabels();});
  el.clearHighlightsBtn.addEventListener("click",()=>{state.highlights[passageKey()]=[];saveState();renderPassage();});
  el.passageText.addEventListener("mouseup",handleSelectionHighlight); el.passageText.addEventListener("touchend",()=>setTimeout(handleSelectionHighlight,30));
  el.dictionaryToggle.addEventListener("click",()=>{state.dictionaryOn=!state.dictionaryOn;document.body.classList.toggle("dict-mode",state.dictionaryOn);if(!state.dictionaryOn)closeDict();saveState();updateToolLabels();});
  el.workspace.addEventListener("click",e=>{if(!state.dictionaryOn)return;const t=e.target.closest("[data-dict-word]");if(!t)return;e.preventDefault();e.stopPropagation();openDict(t.dataset.dictWord,t.getBoundingClientRect());},true);
  el.dictCloseBtn.addEventListener("click",closeDict);el.dictSpeakBtn.addEventListener("click",speakCurrent);document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDict();});
  el.startPauseBtn.addEventListener("click",toggleTimer);el.resetTimerBtn.addEventListener("click",resetTimer);
  el.prevPassageBtn.addEventListener("click",()=>changeIndex(-1));el.nextPassageBtn.addEventListener("click",()=>changeIndex(1));
  el.resetAllBtn.addEventListener("click",()=>{if(!confirm("Reset all answers, checks, evidence, highlights, dictionary mode, and all passage timers?"))return;stopTicker();state=defaultState();localStorage.removeItem(STORAGE_KEY);document.body.classList.remove("dict-mode","highlight-mode");closeDict();renderAll();});
  el.guideBtn.addEventListener("click",()=>{if(typeof el.guideDialog.showModal==="function")el.guideDialog.showModal();});el.closeGuideBtn.addEventListener("click",()=>el.guideDialog.close());
}
function handleSelectionHighlight(){
  if(!document.body.classList.contains("highlight-mode"))return;const sel=window.getSelection();if(!sel||sel.isCollapsed||sel.rangeCount===0)return;const range=sel.getRangeAt(0),startBox=getParagraphContainer(range.startContainer),endBox=getParagraphContainer(range.endContainer);if(!startBox||!endBox||startBox!==endBox){sel.removeAllRanges();return;}
  const pIndex=Number(startBox.dataset.paragraphIndex);let start=getTextOffset(startBox,range.startContainer,range.startOffset),end=getTextOffset(startBox,range.endContainer,range.endOffset);if(start>end)[start,end]=[end,start];if(end-start<1){sel.removeAllRanges();return;}
  const k=passageKey();state.highlights[k]=state.highlights[k]||[];state.highlights[k].push({p:pIndex,start,end});state.highlights[k]=mergeRanges(state.highlights[k]);saveState();sel.removeAllRanges();renderPassage();
}
function getParagraphContainer(node){const e=node.nodeType===1?node:node.parentElement;return e?.closest?.(".paragraph-content")||null;}
function getTextOffset(container,node,offset){let total=0,found=false;const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;if(n===node){total+=offset;found=true;break;}total+=n.nodeValue.length;}return found?total:0;}
function mergeRanges(items){const byP={};items.forEach(h=>(byP[h.p]??=[]).push({...h}));const out=[];Object.entries(byP).forEach(([p,arr])=>{arr.sort((a,b)=>a.start-b.start);let cur=null;arr.forEach(h=>{if(!cur)cur={...h};else if(h.start<=cur.end)cur.end=Math.max(cur.end,h.end);else{out.push(cur);cur={...h};}});if(cur)out.push(cur);});return out;}

function normalizeLookupWord(term){
  let w=String(term).trim().replace(/’/g,"'").toLowerCase();
  w=w.replace(/^['-]+|['-]+$/g,""); if(w.endsWith("'s"))w=w.slice(0,-2); return w;
}
function localDictionaryEntry(term){
  const key=normalizeLookupWord(term); const entry=TECH_DICTIONARY[key]; if(entry && !entry.term.includes(" "))return entry; return null;
}
async function openDict(term,rect){
  const token=++dictRequestToken,currentTerm=String(term);currentDictTerm=currentTerm;positionDict(rect);el.dictPopup.hidden=false;el.dictMeaning.textContent="Đang tra nghĩa…";el.dictSpeakBtn.disabled=false;
  const local=localDictionaryEntry(currentTerm);if(local){el.dictMeaning.textContent=local.meaning;return;}
  const key=normalizeLookupWord(currentTerm),cached=state.dictionaryCache[key];
  if(cached){if(token!==dictRequestToken)return;el.dictMeaning.textContent=typeof cached==="string"?cached:(cached.meaning||"");return;}
  const meaning=await fetchVietnameseMeaning(key);if(token!==dictRequestToken)return;
  const finalMeaning=meaning||"Không tìm thấy nghĩa tiếng Việt lúc này.";state.dictionaryCache[key]={meaning:finalMeaning};saveState();el.dictMeaning.textContent=finalMeaning;
}
function positionDict(rect){const w=340,margin=12;let left=Math.min(window.innerWidth-w-margin,Math.max(margin,rect.left)),top=rect.bottom+8;if(top+190>window.innerHeight)top=Math.max(margin,rect.top-185);el.dictPopup.style.left=`${left}px`;el.dictPopup.style.top=`${top}px`;}
async function fetchWithTimeout(url,ms=6000){const controller=new AbortController(),id=setTimeout(()=>controller.abort(),ms);try{return await fetch(url,{signal:controller.signal});}finally{clearTimeout(id);}}
async function fetchVietnameseMeaning(word){
  if(!word)return "";const url=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=en%7Cvi`;const r=await fetchWithTimeout(url);if(!r.ok)return "";const data=await r.json();const t=String(data?.responseData?.translatedText||"").trim();return t&&t.toLowerCase()!==word.toLowerCase()?t:"";
}
function closeDict(){if(el.dictPopup)el.dictPopup.hidden=true;currentDictTerm="";dictRequestToken++;}
function speakCurrent(){if(!currentDictTerm||!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(currentDictTerm);u.lang="en-US";u.rate=.85;window.speechSynthesis.speak(u);}

function toggleTimer(){const t=currentTimer();if(t.remaining<=0)return;if(t.running){pauseTimer(activePassage().id);}else{pauseOtherTimers(activePassage().id);t.running=true;t.lastTick=Date.now();saveState();startTicker();}updateTimer();}
function resetTimer(){stopTicker();const k=passageKey();state.timers[k]=newTimer();saveState();updateTimer();}
function pauseOtherTimers(keepId){PASSAGES.forEach(p=>{if(p.id!==keepId)pauseTimer(p.id,false);});}
function pauseTimer(passageId,shouldSave=true){const k=`p${passageId}`,t=state.timers[k];if(!t)return;if(t.running&&t.lastTick){const elapsed=Math.max(0,Math.floor((Date.now()-t.lastTick)/1000));t.remaining=Math.max(0,t.remaining-elapsed);}t.running=false;t.lastTick=null;if(shouldSave)saveState();if(activePassage().id===passageId)stopTicker();}
function startTicker(){stopTicker();ticker=setInterval(()=>{const t=currentTimer();if(!t.running)return;const now=Date.now(),elapsed=Math.max(1,Math.floor((now-(t.lastTick||now))/1000));t.lastTick=now;t.remaining=Math.max(0,t.remaining-elapsed);if(t.remaining===0){t.running=false;t.lastTick=null;stopTicker();}saveState();updateTimer();},1000);}
function stopTicker(){if(ticker){clearInterval(ticker);ticker=null;}}
function updateTimer(){const t=currentTimer(),m=String(Math.floor(t.remaining/60)).padStart(2,"0"),s=String(t.remaining%60).padStart(2,"0");el.timerLabel.textContent=`Passage ${activePassage().id} timer`;el.timerDisplay.textContent=`${m}:${s}`;const action=t.running?"Pause timer":(t.remaining===0?"Time up":"Start timer");el.startPauseBtn.textContent=t.running?"Ⅱ":"▶";el.startPauseBtn.setAttribute("aria-label",action);el.startPauseBtn.title=action;el.startPauseBtn.disabled=t.remaining===0;const card=el.timerDisplay.closest(".timer-card");card.classList.toggle("timer-warning",t.remaining<=300&&t.remaining>60);card.classList.toggle("timer-danger",t.remaining<=60);}
function targetPassageId(index){return IS_EASY?pages[index].passageId:PASSAGES[index].id;}
function goToIndex(index){const max=IS_EASY?pages.length:PASSAGES.length;if(index<0||index>=max||index===state.activeIndex)return;const oldId=activePassage().id,newId=targetPassageId(index);if(oldId!==newId)pauseTimer(oldId);state.activeIndex=index;closeDict();saveState();renderAll();if(currentTimer().running)startTicker();else stopTicker();}
function changeIndex(d){goToIndex(state.activeIndex+d);}
function updateNav(){const max=IS_EASY?pages.length:PASSAGES.length;el.prevPassageBtn.disabled=state.activeIndex===0;el.nextPassageBtn.disabled=state.activeIndex===max-1;el.prevPassageBtn.textContent=IS_EASY?"← Previous page":"← Previous passage";el.nextPassageBtn.textContent=IS_EASY?"Next page →":"Next passage →";}
function updateProgress(){const qs=questionsForView(),ans=state.answers[passageKey()]||{},done=qs.filter(q=>ans[q.n]).length;el.answeredCount.textContent=`${done}/${qs.length} answered`;el.scoreText.textContent=state.checked[checkKey()]?`Score: ${getScore(qs)}/${qs.length}`:"Score: --";}
function getScore(qs,key=passageKey()){const ans=state.answers[key]||{};return qs.reduce((n,q)=>n+(ans[q.n]===q.answer?1:0),0);}
function renderResult(){const p=activePassage(),qs=questionsForView();if(!state.checked[checkKey()]&&!(IS_TEACHER&&state.showKey[passageKey()])){el.resultBox.hidden=true;return;}el.resultBox.hidden=false;let msg=state.checked[checkKey()]?`Checked: <strong>${getScore(qs)}/${qs.length}</strong>.`:"";if(IS_TEACHER&&state.showKey[passageKey()])msg+=` Answer key: <strong>${qs.map(q=>globalQuestionNumber(p,q)+'.'+q.answer).join(' · ')}</strong>. Evidence is highlighted in matching question colors.`;el.resultBox.innerHTML=msg;}
function updateToolLabels(){const h=document.body.classList.contains("highlight-mode");el.highlightToggle.classList.toggle("active",h);el.highlightToggle.setAttribute("aria-label",h?"Highlight on":"Highlight off");el.highlightToggle.title=h?"Highlight: On":"Highlight: Off";el.dictionaryToggle.classList.toggle("active",Boolean(state.dictionaryOn));el.dictionaryToggle.setAttribute("aria-label",state.dictionaryOn?"Dictionary on":"Dictionary off");el.dictionaryToggle.title=state.dictionaryOn?"Dictionary: On":"Dictionary: Off";if(el.showKeyBtn){const on=Boolean(state.showKey[passageKey()]);el.showKeyBtn.textContent=on?"Hide answer key & evidence":"Show answer key & evidence";}}
function scrollToIssue(){const x=el.questionForm.querySelector(".check-feedback.wrong,.check-feedback.unanswered");if(x)x.scrollIntoView({behavior:"smooth",block:"center"});}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));}
function escapeAttr(v){return escapeHtml(v);}
