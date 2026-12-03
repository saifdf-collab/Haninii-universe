
'use strict';

const $ = (selector) => document.querySelector(selector);
const game = $('#game');
const progressFill = $('#progressFill');
const progressText = $('#progressText');
const toast = $('#toast');
const STORAGE_KEY = 'littleUniverseHaneenAnswers_v1';

const stageNames = ['البداية','أثرج بكل تفصيلة','أشياء ما تنشاف','بين النجوم','عالمج الصغير','رسائل ما انحچت','إلج وحدج'];
let currentStage = 0;
let stage2Order = [];
let stage4StarOrder = [];
let stage4Puzzle3Solved = false;
let mazePosition = {r:0,c:0};
let openedObjects = new Set();
let openedEnvelopes = new Set();
let answers = loadAnswers();

function loadAnswers(){
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return Array.isArray(saved) ? saved : {};
  } catch { return {}; }
}
function saveAnswers(){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(answers)); }
  catch { showToast('تعذر الحفظ بهذا المتصفح، بس تكدرين تكملين الرحلة'); }
}
function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(()=>toast.classList.remove('show'),2200);
}
function updateProgress(){
  const pct = currentStage === 0 ? 0 : currentStage === 8 ? 100 : Math.round((currentStage/7)*100);
  progressFill.style.width = pct+'%';
  progressText.textContent = currentStage === 8 ? 'وصلنه للنهاية' : stageNames[Math.max(0,currentStage-1)] || 'البداية';
}
function setScreen(html){
  game.innerHTML = `<article class="screen">${html}</article>`;
  updateProgress();
  window.scrollTo({top:0,behavior:'smooth'});
}
function go(stage){ currentStage=stage; render(); }
function button(label, action, secondary=false){
  return `<button class="btn ${secondary?'secondary':''}" onclick="${action}">${label}</button>`;
}
function start(){ go(1); }

function render(){
  switch(currentStage){
    case 0: renderIntro(); break;
    case 1: renderStage1(); break;
    case 2: renderStage2(); break;
    case 3: renderStage3(); break;
    case 4: renderStage4(); break;
    case 5: renderStage5(); break;
    case 6: renderStage6(); break;
    case 7: renderStage7(); break;
    case 8: renderEnding(); break;
    case 9: renderAnswers(); break;
    default: renderIntro();
  }
}

function renderIntro(){
  setScreen(`<div class="eyebrow">A LITTLE UNIVERSE, JUST FOR YOU</div><div class="star-mark">✦</div><h1>The Little Universe<br>of Haneen</h1><p class="lead">سبع نجوم، وكل نجمة مخبّية إلج حكاية صغيرة.</p><div class="ornament">☾ ✧</div><p class="center tiny">03.12.2026</p><div class="btn-row">${button('نبلّش رحلتنه ✨','start()')}</div>`);
}

function renderStage1(){
  const message='هليو يروحي شلونج؟ سويتلج مكان هيج صغير على كدنه مايكفي الشعور هذا مستحيل بس عالاقل يكفي شوي من الذكريات بس صدكيني كل تفصيله بالعالم هي الج. راح نمشي سوه بين النجوم و راح تكتشفين اشياء يمكن تعرفيها بس عندي طلب صغير لاتستعجلين بالنهايه لان ضاملج شي اريدج تقرينه على راحتج يله باباتي نبلش';
  setScreen(`<div class="eyebrow">STAR 01 · THE BEGINNING</div><div class="star-mark">✦</div><h2>أول خطوة بين النجوم</h2><p>${message}</p><div class="btn-row">${button('يلا باباتي','go(2)')}</div>`);
}

function renderStage2(){
  const message='تدرين گلبي؟ مرات أكو أشخاص يدخلون حياتنه ويصيرون جزء من تفاصيلها بدون ما نحس، حتى أبسط الأشياء تصير تذكرنه بيهم. أغنية نسمعها، نجمة نشوفها، أو حتى لحظة عادية من يومنه.\n\nوأني صار يومي عباره عنج ، ولهذا أريدج بهالمحطة تكتشفين شكد وجودج تارك أثر بكلشي حولي';
  const tiles=[{id:0,size:1,label:'صغيرة جداً'},{id:1,size:2,label:'صغيرة'},{id:2,size:3,label:'متوسطة'},{id:3,size:4,label:'كبيرة'},{id:4,size:5,label:'الأكبر'}];
  if(!stage2Order.length) stage2Order=[...tiles].sort(()=>Math.random()-.5).map(x=>x.id);
  setScreen(`<div class="eyebrow">STAR 02 · YOUR TRACE</div><h2>أثرج بكل تفصيلة</h2><p>${message}</p><div class="puzzle-box"><h3>رتّبي النجوم من الأصغر إلى الأكبر</h3><p class="tiny center">اضغطي على النجمة حتى تضيفيها للترتيب الصحيح</p><div class="star-order">${stage2Order.map((id)=>{const t=tiles[id];return `<button class="star-tile" onclick="pickStage2(${id})" aria-label="${t.label}">✦<small>${t.label}</small></button>`}).join('')}</div><div id="stage2Picked" class="picked-list">اختياراتج: —</div><div class="btn-row"><button class="btn secondary" onclick="resetStage2()">إعادة الترتيب</button><button class="btn" onclick="checkStage2()">تأكيد الترتيب</button></div><div id="stage2Feedback" class="feedback"></div></div>`);
  window.stage2Picked=[];
}
function pickStage2(id){
  if(!window.stage2Picked) window.stage2Picked=[];
  if(window.stage2Picked.includes(id)) return;
  window.stage2Picked.push(id);
  $('#stage2Picked').textContent='اختياراتج: '+window.stage2Picked.map(i=>['✦','✦✦','✦✦✦','✦✦✦✦','✦✦✦✦✦'][i]).join('  →  ');
}
function resetStage2(){window.stage2Picked=[];$('#stage2Picked').textContent='اختياراتج: —';$('#stage2Feedback').textContent='';}
function checkStage2(){
  const correct=[0,1,2,3,4];
  if((window.stage2Picked||[]).length!==5){$('#stage2Feedback').textContent='اختاري النجوم الخمسة أولاً';return;}
  if(window.stage2Picked.every((v,i)=>v===correct[i])){
    setScreen(`<div class="eyebrow">STAR 02 · UNLOCKED</div><div class="star-mark">✦</div><h2>عرفتي الترتيب!</h2><div class="phrase">مو صدفة حلوة بحياتي، إنتي أحلى شي صار بيها</div><p class="center">هاي النجمة صارت تلمع لأنج وصلتي إلها.</p><div class="btn-row">${button('للنجمة الجاية','go(3)')}</div>`);
  }else $('#stage2Feedback').textContent='مو هذا الترتيب حبيبتي، جرّبي مرة ثانية 🌙';
}

function renderStage3(){
  const message='تعرفين شنو الحلو بالذكريات؟ مو شرط تكون أشياء كبيرة حتى تبقى ببالنه، مرات أبسط اللحظات تصير أقرب شي لقلوبنه، وتفاصيل يمكن ما تذكرينها إنتي بس تبقى عايشة بداخلي.\n\nوأني أكو هواي أشياء صغيرة منج أحبها، ويمكن حتى ما تعرفين شكد تعنيلي، ولهذا خليت هالمحطة حتى نكتشف سوه شوية من هالتفاصيل.';
  setScreen(`<div class="eyebrow">STAR 03 · LITTLE THINGS</div><h2>أشياء ما تنشاف</h2><p>${message}</p><p class="center tiny">اضغطي على كل شي حتى تكتشفين شنو مخبّي إلج</p><div class="object-grid">
  <button class="object-card" onclick="openObject('cherry')"><span class="emoji">🍒</span><strong>كرزايتي</strong></button>
  <button class="object-card" onclick="openObject('penguin')"><span class="emoji">🐧</span><strong>بطريقَتي</strong></button>
  <button class="object-card" onclick="openObject('song')"><span class="emoji">♫</span><strong>أغنيتنا</strong></button>
  <button class="object-card" onclick="openObject('box')"><span class="emoji">🎁</span><strong>الصندوق الصغير</strong></button>
</div><div id="objectMessage"></div><div class="btn-row">${button('نكمل للنجمة الجاية','go(4)')}</div>`);
}
function openObject(which){
  const messages={
    cherry:'تدرين كرزايتي؟ يمكن لهل سبب أحب الكرز، لأن كل ما أشوفه أتذكرج، وحتى اسمه صار مرتبط بيج بس مو هذا السبب الوحيد، أحب كلشي يخصج، حتى التفاصيل الصغيرة اللي يمكن إنتي ما تنتبهين إلها وحيل حاب انو عندي أشياء بسيطة بالعالم، بس مجرد انو أشوفها تجين ببالي وتخليني أبتسم. يمكن الكرز مجرد فاكهة بالنسبة للعالم، بس بالنسبة إلي صار شي ثاني صرت اشوفه اكبر نعمة بحياتي لان اتذكرج وانتي اكبر نعمه بحياتي اعشقج',
    penguin:'حنيني تدرين من الأشياء اللي أحبها بالبطاريق غير انو على حبج الهم انو رغم كل البرد و المكان الجبير الي هم بيه ، يظلون قريبين من بعض. ودائماً أتمنى أكون إلج هيج، مو بس شخص تحچين وياه من تكونين فرحانة، لا، أريد أكون الشخص اللي تلجئين إله من تتعبين، واللي تكدرين تحچين وياه عن أي شي بدون خوف أو تردد. أريدج تحسين إنو عندج دائماً مكان ترتاحين بيه، وإنو مهما صار بالدنيا أكو شخص يحبج ويريد يشوفج بخير. أحبج يا أحلى بطريق بالكون و بحياتي بطريقتي محح',
    song:'الأغنية اللي اخترتها إلج هي <strong>Slow Dancing in the Dark — Joji</strong>. خليتها هنا حتى تتذكرين هاللحظة كل ما تسمعيها. <br><br><span class="tiny">تكدرين تسمعينها من منصتج الموسيقية المعتادة.</span>',
    box:'بابي يمكن شفتي بهالصندوق أشياء بسيطة، كرز وبطريق وأغنية، بس كل وحدة منهن وراها شعور أكبر من مجرد شي نشوفه أو نسمعه. يمكن ما أكدر أحط كل اللي بگلبي داخل صندوق، ولا أكدر أوصفلج شكد أحبج مهما حاولت، بس أتمنى من كل تفصيلة صغيرة هنا تعرفين شكد إنتي كبيرة بداخلي. وأتمنى كل مرة تشوفين بيها كرز أو بطريق أو تسمعين هالأغنية، تتذكرين أكو شخص يحبج حب ما تكفيه كل كلمات العالم ولله مهووس بيج مح'
  };
  openedObjects.add(which);
  $('#objectMessage').innerHTML=`<div class="message-card"><p>${messages[which]}</p></div>`;
}

function renderStage4(){
  const intro='وصلنا لمكان جديد يروحي ، وهالمرة ما راح أساعدج هواي، لأن أريد أشوف شكد شاطرة وتكدرين تكتشفين الأشياء بنفسج. بس لا تخافين، حتى لو ضيعتي الطريق، النجوم راح تدليج عليه. يلا نشوف شطارتج باباتي';
  setScreen(`<div class="eyebrow">STAR 04 · THROUGH THE STARS</div><h2>بين النجوم</h2><p>${intro}</p><div class="puzzle-box"><h3>اللغز الأول · ترتيب النجوم</h3><p class="tiny center">اضغطي على النجوم من الأصغر إلى الأكبر</p><div class="star-order">${[1,4,2,5,3].map((n)=>`<button class="star-tile" onclick="pickStage4Star(${n})">${'✦'.repeat(n)}<small>؟</small></button>`).join('')}</div><div id="stage4StarPicked" class="picked-list">اختياراتج: —</div><div class="btn-row"><button class="btn" onclick="checkStage4Star()">تأكيد</button></div><div id="stage4StarFeedback" class="feedback"></div></div>`);
  stage4StarOrder=[];
}
function pickStage4Star(n){if(stage4StarOrder.includes(n))return;stage4StarOrder.push(n);$('#stage4StarPicked').textContent='اختياراتج: '+stage4StarOrder.map(x=>'✦'.repeat(x)).join(' → ');}
function checkStage4Star(){
  if(stage4StarOrder.length!==5){$('#stage4StarFeedback').textContent='اختاري النجوم كلها';return;}
  if(stage4StarOrder.join(',')==='1,2,3,4,5'){
    setScreen(`<div class="eyebrow">PUZZLE 01 · SOLVED</div><div class="star-mark">✦</div><h2>أحسنتي!</h2><div class="phrase">تفنوسة</div><p class="center">أول كلمة من السر صارت إلج.</p><div class="btn-row">${button('اللغز الثاني','renderStage4Puzzle2()')}</div>`);
  }else $('#stage4StarFeedback').textContent='قريبتي، رتبيهن من الأصغر للأكبر';
}
function renderStage4Puzzle2(){
  setScreen(`<div class="eyebrow">PUZZLE 02 · THE ODD ONE</div><h2>واحد مو مثل الباقين</h2><p class="center">تلاثه من ذول شفتيهم بالصندوق و وحده چانت وياج من بدايه العالم</p><div class="choices">
    <button class="choice" onclick="answerOdd('cherry')"><span class="big">🍒</span>كرز</button>
    <button class="choice" onclick="answerOdd('penguin')"><span class="big">🐧</span>بطريق</button>
    <button class="choice" onclick="answerOdd('star')"><span class="big">✦</span>نجمة</button>
    <button class="choice" onclick="answerOdd('song')"><span class="big">♫</span>أغنية</button>
  </div><div id="oddFeedback" class="feedback"></div>`);
}
function answerOdd(value){
  if(value==='star') setScreen(`<div class="eyebrow">PUZZLE 02 · SOLVED</div><div class="star-mark">✦</div><h2>بالضبط!</h2><div class="phrase">سيف</div><p class="center">ثاني كلمة من السر.</p><div class="btn-row">${button('اللغز الثالث','renderStage4Puzzle3()')}</div>`);
  else $('#oddFeedback').textContent='فكري شوية… شنو الشي اللي جان موجود من أول الرحلة؟';
}
function renderStage4Puzzle3(){
  const cipher='ب ي ح ا ر د ي ل ب ع ا ي چ د ب ي';
  setScreen(`<div class="eyebrow">PUZZLE 03 · DECODE</div><h2>رسالة مبعثرة</h2><p class="center">الحروف متفرقة، رتّبيها حتى تطلع الجملة اللي مخبّيتها إلج.</p><div class="puzzle-box"><div class="phrase" style="letter-spacing:5px">${cipher}</div><p class="tiny center">اقري الحروف من اليمين لليسار، وخلي المسافات بمكانها الصحيح.</p><div class="question"><label for="decodeAnswer">شنو الجملة؟</label><input id="decodeAnswer" type="text" placeholder="اكتبي الجملة هنا" autocomplete="off" style="width:100%;padding:12px;border-radius:12px;background:rgba(3,8,30,.42);border:1px solid var(--line);color:white;font:14px Cairo;text-align:center" /></div><div class="btn-row"><button class="btn" onclick="checkDecode()">كشف الرسالة</button></div><div id="decodeFeedback" class="feedback"></div></div>`);
}
function checkDecode(){
  const val=($('#decodeAnswer').value||'').replace(/[\sـ]/g,'').replace(/[أإآ]/g,'ا');
  const acceptable=['اريدچبابيبعدحيلي','اريدجبابيبعدحيلي'];
  if(acceptable.includes(val)){
    stage4Puzzle3Solved=true;
    setScreen(`<div class="eyebrow">PUZZLE 03 · SOLVED</div><div class="star-mark">✦</div><h2>وصلتيها!</h2><div class="phrase">اريدچ بابي بعدحيلي</div><div class="phrase">اليعشقها</div><p class="center">ثالث كلمة من السر صارت إلج.</p><div class="btn-row">${button('اللغز الأخير','renderMaze()')}</div>`);
  }else $('#decodeFeedback').textContent='مو بعيدة، جرّبي ترتبين الحروف مرة ثانية';
}

const mazeMap=[
  [0,0,1,0,0,0,0],
  [1,0,1,0,1,1,0],
  [0,0,0,0,0,1,0],
  [0,1,1,1,0,1,0],
  [0,0,0,1,0,0,0],
  [1,1,0,1,1,1,0],
  [0,0,0,0,0,0,0]
];
function renderMaze(){
  mazePosition={r:0,c:0};
  setScreen(`<div class="eyebrow">PUZZLE 04 · FIND THE MOON</div><h2>دربي للگمر</h2><p class="center">ساعدي النجمة توصل للقمر. تحركي بالأسهم، وتجنبي المربعات الغامقة.</p><div class="maze-wrap"><div id="maze" class="maze"></div><div class="maze-controls"><button onclick="moveMaze(-1,0)" aria-label="فوك">↑</button><button onclick="moveMaze(0,-1)" aria-label="يسار">←</button><button onclick="moveMaze(1,0)" aria-label="جوه">↓</button><button onclick="moveMaze(0,1)" aria-label="يمين">→</button></div></div><div id="mazeFeedback" class="feedback">النجمة تنتظرج ✦</div><p class="tiny center">تگدرين تستخدمين أسهم الكيبورد همين.</p>`);
  drawMaze();
}
function drawMaze(){
  const maze=$('#maze'); if(!maze)return;
  maze.innerHTML='';
  for(let r=0;r<7;r++)for(let c=0;c<7;c++){
    const cell=document.createElement('div');cell.className='cell'+(mazeMap[r][c]?' wall':'');
    if(r===mazePosition.r&&c===mazePosition.c){cell.classList.add('player');cell.textContent='✦';}
    else if(r===6&&c===6){cell.classList.add('goal');cell.textContent='☾';}
    maze.appendChild(cell);
  }
}
function moveMaze(dr,dc){
  const nr=mazePosition.r+dr,nc=mazePosition.c+dc;
  if(nr<0||nr>6||nc<0||nc>6||mazeMap[nr][nc]){showToast('هذا الطريق مسدود، جرّبي طريق ثاني');return;}
  mazePosition={r:nr,c:nc};drawMaze();
  if(nr===6&&nc===6){setScreen(`<div class="eyebrow">THE GATE IS OPEN</div><div class="star-mark">☾</div><h2>وصلتي للقمر!</h2><p class="center">جمعتي الكلمات كلها، وفتحتي آخر بوابة.</p><div class="phrase">تفنوسة سيف اليعشقها</div><div class="btn-row">${button('نروح لعالمج الصغير','go(5)')}</div>`);}
}
window.addEventListener('keydown',(e)=>{
  if(currentStage!==4)return;
  const map={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]};
  if(map[e.key]){e.preventDefault();moveMaze(...map[e.key]);}
});

function renderStage5(){
  const intro='وصلنا لهنا يحلوه ، وأعتقد تستاهلين استراحة صغيرة من كل هالألغاز. هالمرة ما أريدج تفكرين هواي، أريدج تتونسين وتجاوبين على راحتج. عندي شوية أشياء أريد أعرف اختياراتج بيها، ويمكن بعضها أعرف جوابه من قبل، بس أحب أسمعه منج إنتي. ميت عليج مح';
  const qs=['لو عندج ليلة كاملة إلج وحدج، شنو تختارين؟','شنو أكثر شي يغيّر مزاجج للأحسن؟','لو تكدرين توقفين الزمن بلحظة وحدة، شنو اللحظة اللي تختارينها؟','لو تكدرين تحتفظين بشي واحد من كل أيام عمرج، شنو تختارين؟','لو عندج أمنية وحدة تتحقق هسه، شنو تتمنين؟'];
  setScreen(`<div class="eyebrow">STAR 05 · YOUR LITTLE WORLD</div><h2>عالمج الصغير</h2><p>${intro}</p><div id="questions">${qs.map((q,i)=>`<div class="question"><label for="answer${i}">${i+1}. ${q}</label><textarea id="answer${i}" placeholder="اكتبي جوابج براحتج..." oninput="saveAnswer(${i},this.value)">${escapeHtml(answers[i]||'')}</textarea></div>`).join('')}</div><p class="tiny center">أجوبتج تنحفظ تلقائياً بهذا المتصفح وعلى نفس الجهاز.</p><div class="btn-row">${button('حفظت أجوبتي ونكمل','go(6)')}</div>`);
}
function saveAnswer(i,value){answers[i]=value;saveAnswers();}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function renderAnswers(){
  const qs=['لو عندج ليلة كاملة إلج وحدج، شنو تختارين؟','شنو أكثر شي يغيّر مزاجج للأحسن؟','لو تكدرين توقفين الزمن بلحظة وحدة، شنو اللحظة اللي تختارينها؟','لو تكدرين تحتفظين بشي واحد من كل أيام عمرج، شنو تختارين؟','لو عندج أمنية وحدة تتحقق هسه، شنو تتمنين؟'];
  setScreen(`<div class="eyebrow">A LITTLE MEMORY TO KEEP</div><h2>أجوبة حنين</h2><p class="center">هاي الأجوبة تبقى محفوظة بهذا المتصفح وعلى نفس الجهاز اللي انكتبت بيه.</p>${qs.map((q,i)=>`<div class="answer-item"><strong>${i+1}. ${q}</strong><p>${escapeHtml(answers[i]||'ماكو جواب مكتوب هنا بعد.')}</p></div>`).join('')}<div class="btn-row">${button('رجوع للنهاية','go(8)')}</div>`);
}

function renderStage6(){
  const intro='باقي شوية ونوصل للنهاية بابي، بس قبل لا نوصل عندي إلج كم شغلة صغيرة. أكو كلام مرات أحسه أكبر من إني أحچيه بوقته، وأكو مشاعر أحب أوصلها إلج حتى لو ما أعرف شلون أرتبها بكلمات. ولهذا خليت لج هالظروف، كل واحد بيه شي من گلبي.';
  setScreen(`<div class="eyebrow">STAR 06 · UNSENT WORDS</div><h2>رسائل ما انحچت</h2><p>${intro}</p><div class="envelope-grid"><button class="envelope" onclick="openEnvelope(0)"><span>✉</span>شنو أحب بيج</button><button class="envelope" onclick="openEnvelope(1)"><span>✉</span>شنو أتمنى أكون إلج</button><button class="envelope" onclick="openEnvelope(2)"><span>✉</span>شنو أتمنى نعيشه سوه</button></div><div id="envelopeMessage"></div><div class="btn-row">${button('للنجمة الأخيرة','go(7)')}</div>`);
}
function openEnvelope(index){
  const letters=[
    'مرات أحاول أفكر شنو أكثر شي أحبه بيج، وأكتشف إني ما أكدر أختار شي واحد. أحب ضحكتج، سوالفج، طريقتج بالحچي، وحتى أبسط تصرفاتج أحب شخصيتج بكل تفاصيلها، وحتى الأشياء اللي يمكن إنتي تشوفينها عادية، أني أشوفها مميزة لأن هي جزء منج. وأحلى شي عندي إني كل يوم أكتشف سبب جديد يخليني أحبج أكثر لان انتي مو شي عادي حنونتي انتي عالمي و مساحتي و كل حياتي و ميت عليج ولله واريدج مااريد غيرج و ولله العظيم اعشقج و هايم بيج و بكل تفاصيلج يروحي من الدنيه انتي',
    'بابي، أتمنى من كل گلبي أكون الشخص اللي تحسين وياه إن الدنيا بعدها بخير، الشخص اللي تكدرين تحچين وياه عن أي شي يخطر ببالج بدون ما تخافين من حكم أو زعل. أريد أفرح لفرحتج، و اوكف وياج بأيامج الصعبة، وأكون أول شخص تحبين تشاركينه الأشياء الحلوة اللي تصير وياج و حتى المو حلوه اتمنى اكون اول شخص تفكرين تكليله. مو لأن لازم أكون موجود بكل لحظة بس أتمنى دائماً اكون الشخص الي دائماًيريح گلبج ويطمنج و اتمنى اصيرلج السند التتمنينه و جاي احاول اصيرلج كلشي و مااخليج تحتاجين ايشي بهل دنيه و ولله العظيم اصيرلج الي تردينه اعشقج بنيتي حبيبة روحي',
    'تدرين شنو أكثر شي أحبه من أفكر بالمستقبل؟ مو الأشياء الجبيره ولا الأماكن البعيدة، أكثر شي أتخيله هو التفاصيل الصغيرة اللي نعيشها سوه. نضحك على أشياء تافهة، نسولف بالساعات، نطلع لمكان جديد، و نسوي ذكريات نرجعلها بعد سنين ونبتسم. أتمنى يجي يوم تصير كل هاي الأشياء مو مجرد أمنيات نحچي عنها، وإنما تصير هيه تفاصيل من حياتنه، وأكدر أشوفج وأگول بيني وبين نفسي: الحمدلله لأن كل هالطريق وصلني إلج.'
  ];
  openedEnvelopes.add(index);
  $('#envelopeMessage').innerHTML=`<div class="message-card"><div class="eyebrow">رسالة ${index+1}</div><p>${letters[index]}</p></div>`;
}

function renderStage7(){
  const dedication='لحبيبة روحي و بنوتة ابوها و روحه و مرتي و احلى ايامي و احلى صدفه بعمري';
  const letter='حنين حبيبتي، تدري مرات من أفكر شلون صرت أحبج لهالدرجة، أستغرب من نفسي شلون إنسانة وحدة كدرت تصير بهالأهمية كلها عندي، وشلون وجودج صار يدخل بكل تفصيلة من يومي حتى بالأوقات اللي ما نحچي بيها. يمكن إنتي ما تنتبهين، بس أكو هواي لحظات عادية تمر عليّ وأول شخص يجي ببالي بيها هو إنتي، وأكو أشياء أشوفها وأتمنى لو كنتي وياي حتى أشاركج إياها، وأكو سوالف تصير وياي وأظل أفكر شلون أحچيلج عنها لأن رأيج وتفاصيل يومج وحتى أبسط رد منج صارت أشياء أحبها وأنتظرها. مرات أتخيل شلون جانت حياتي قبل لا أعرفج، وأحاول أتذكر شنو جان يفرحني بنفس الطريقة، بس أحس وجودج ضاف لحياتي شعور ما جنت أعرفه من قبل، مو لأن كلشي صار مثالي، وإنما لأن صار عندي شخص أتمنى أشاركه كلشي. أحب فكرة إن أكو إنسانة بالدنيا أگدر أفكر بيها وأحس گلبي صار أخف، وأحب إنج إنتي بالذات صرتي هالإنسانة. وأعرف إن الأيام مو كلها راح تكون سهلة، وراح تجي أوقات نكون بيها متعبين أو مشغولين أو حتى ما نعرف شلون نوصل اللي بداخلنه، بس أتمنى بهالأوقات نتذكر إن وجودنه بحياة بعض مو حتى نعيش اللحظات الحلوة وبس، وإنما حتى نتعلم شلون نعدي الصعب سوه، ونفهم بعض أكثر، وننطي بعض مساحة حتى نكبر ونتغير بدون ما نخاف من هالتغيير. أني ما أريد منج تكونين بصورة معينة حتى أبقى أحبج، أريد أعرفج مثل ما إنتي، وأتعرف على أفكارج اللي تتبدل، وعلى الأشياء اللي راح تحبينها بالمستقبل، وعلى أحلام يمكن لحد هسه ما فكرتي بيها. أريد بعد سنين أسمعج تحچين عن شي جديد تحمستي إله، وأشوفج تحققين أشياء يمكن هسه تحسينها بعيدة، وأكون فرحان لأن عندي فرصة أشوف كل هالتطور بحياتج. وأتمنى بالمقابل أبقى إنسان تتغيرين وياه للأحسن، مو إنسان يوكفج بمكانج، وأكون سبب يخليج تبتسمين من تتذكرين إن أكو أحد يتمنى يشوفج ناجحة ومرتاحة وفرحانه أكثر من أي شي ثاني. يمكن أكثر صورة أحب أتخيلها هي إحنه بالمستقبل، مو بصورة مثالية ولا حياة بدون المشاكل، وإنما إحنا بعد ما عشنا هواي تفاصيل، عدنه مواقف ما يعرفها غيرنه، ونظرات تكفي حتى نفهم شنو يقصد الثاني، وضحكات على سوالف يمكن غيرنه ما يشوف بيها شي مضحك. أتخيل شكد راح تتغير أشياء بحياتنه، وشكد راح نتعلم، وشكد راح تصير عدنه ذكريات جديدة، وأتمنى من كل گلبي أشوف كل هذا يصير. وأريدج تعرفين إن طموحج وأحلامج مو أشياء بعيدة عني، بالعكس أحب أشوفج توصلين إلها وتعيشين الحياة اللي تتمنينها، وحتى لو الطريق يحتاج صبر وتعب، أتمنى تحسين إن عندج شخص يشجعج ويؤمن بقدرتج وما يقلل من أي حلم تحچين عنه. وأني هم عندي هواي أشياء أتمنى أحققها، ومن بين كل هالأشياء أكو أمنية تتكرر بدعائي، وهي إن ربي يكتب إلنه الخير ويجمعنه بالطريقة اللي ترضيه، ويخلينا نعيش الأيام اللي هسه بس نكدر نتخيلها. ما أعرف شنو ضاملنه المستقبل، ولا أعرف شكد راح تتبدل تفاصيل حياتنه، بس أعرف إن هالفترة من عمري راح تبقى إلها مكانة خاصة عندي، لأن بيها عرفتج وصرت أشوف أشياء هواي بطريقة مختلفة. وإذا يوم من الأيام رجعتي قريتي هالرسالة بعد مدة طويلة، أتمنى تكونين مبتسمة، وتتذكرين إن أكو شخص يتمنى إلج كل الخير، و يشوف وجودج من أجمل الأشياء اللي صارت بحياته، و عنده فضول يعرف شنو راح تصيرين بعد سنة وخمس وعشر سنين، مو لأن النسخة الحالية منج ناقصها شي، وإنما لأن كل مرحلة جديدة من عمرج تستحق تنعاش وتنحب. وأتمنى من أرجع أقرأها وياج بالمستقبل نضحك على بعض الأمنيات اللي تحققت، ونحچي عن أشياء ما جانت على بالنه، ونحمد الله على كل خطوة وصلتنا لهاللحظة. حنين، يمكن ما أگدر أضمن شنو راح يصير بكل يوم جاي، بس أگدر أگلج إن مشاعري تجاهج مو شي أتعامل وياه بخفة، وإني أريد أحافظ على هالشي الحلو اللي بيناتنه، وأتعلم من أخطائي وأصير أحسن، وأخلي أفعالي بالمستقبل تحچي عن أشياء يمكن اليوم ما أعرف أعبر عنها. الله يحفظج إلي ويحفظ قلبج وأحلامج، ويخلي الفرح يعرف طريقه إلج بكل مرحلة من عمرج، ويكتب إلنه نصيب حلو يجمع كل هالأمنيات بمكان واحد. أحبج حنين، وإذا جان عندي اختيار أرجع أعيش هالفترة من جديد، بكل تفاصيلها وبكل اللحظات اللي عرفتج بيها، راح أختار أتعرف عليج مرة ثانية، لأن معرفتج مو مجرد فصل حلو بحياتي، هي من الأشياء اللي أتمنى تبقى وياي بكل الفصول الجاية. اعشقج بابا حبيبة روحي و دنياي و ديني لو ماعندي دين و جنتي و ملاكي و حياتي و فرحتي و فرحة سنيني و عمري و حياتي و بنيتي و وحيدة گلبي و مرتي و امي و اختي و صديقتي و سندي و كلشي بحياتي انتيي';
  setScreen(`<div class="eyebrow">STAR 07 · THE LAST LETTER</div><div class="star-mark">✧</div><h2>إلج وحدج</h2><p class="dedication">${dedication}</p><div class="muted-line"></div><p class="letter">${letter}</p><div class="btn-row">${button('وصلنه للنهاية ♡','go(8)')}</div>`);
}

function renderEnding(){
  setScreen(`<div class="eyebrow">OUR LITTLE UNIVERSE</div><div class="star-mark" style="font-size:64px">✦ ✧ ✦</div><h2>كل النجوم صارت تلمع</h2><p class="ending-line">وهيچ خلصت رحلتنه بين النجوم بس قصتنه بعدها بالبداية كرزايتي</p><div class="ornament">☾ ♡ ✦</div><div class="btn-row">${button('أشوف أجوبتي','go(9)',true)}${button('أعيد الرحلة من البداية','restartGame()')}</div>`);
}
function restartGame(){
  currentStage=0;stage2Order=[];stage4StarOrder=[];stage4Puzzle3Solved=false;openedObjects.clear();openedEnvelopes.clear();render();
}

// Small star field, generated locally with no external data.
(function makeStars(){
  const layer=$('#starsLayer');
  for(let i=0;i<95;i++){
    const star=document.createElement('i');star.className='sky-star';
    star.style.left=(Math.random()*100)+'%';star.style.top=(Math.random()*100)+'%';
    star.style.animationDelay=(Math.random()*4)+'s';star.style.opacity=(.25+Math.random()*.65).toFixed(2);
    layer.appendChild(star);
  }
})();

renderIntro();
