
const stage = document.getElementById("stage");
const progress = document.getElementById("progress");
const musicContainer = document.getElementById("musicContainer");

let currentStage = 1;
let musicStarted = false;

const openingMessage = `هليو يروحي شلونج؟ سويتلج مكان هيج صغير على كدنه مايكفي الشعور هذا مستحيل بس عالاقل يكفي شوي من الذكريات بس صدكيني كل تفصيله بالعالم هي الج. راح نمشي سوه بين النجوم و راح تكتشفين اشياء يمكن تعرفيها بس عندي طلب صغير لاتستعجلين بالنهايه لان ضاملج شي اريدج تقرينه على راحتج يله باباتي نبلش`;

const stage2Message = `تدرين گلبي؟ مرات أكو أشخاص يدخلون حياتنه ويصيرون جزء من تفاصيلها بدون ما نحس، حتى أبسط الأشياء تصير تذكرنه بيهم. أغنية نسمعها، نجمة نشوفها، أو حتى لحظة عادية من يومنه.

وأني صار يومي عباره عنج ، ولهذا أريدج بهالمحطة تكتشفين شكد وجودج تارك أثر بكلشي حولي`;

const stage3Message = `تعرفين شنو الحلو بالذكريات؟ مو شرط تكون أشياء كبيرة حتى تبقى ببالنه، مرات أبسط اللحظات تصير أقرب شي لقلوبنه، وتفاصيل يمكن ما تذكرينها إنتي بس تبقى عايشة بداخلي.

وأني أكو هواي أشياء صغيرة منج أحبها، ويمكن حتى ما تعرفين شكد تعنيلي، ولهذا خليت هالمحطة حتى نكتشف سوه شوية من هالتفاصيل.`;

const cherryMessage = `تدرين كرزايتي؟ يمكن لهل سبب أحب الكرز، لأن كل ما أشوفه أتذكرج، وحتى اسمه صار مرتبط بيج بس مو هذا السبب الوحيد، أحب كلشي يخصج، حتى التفاصيل الصغيرة اللي يمكن إنتي ما تنتبهين إلها وحيل حاب انو عندي أشياء بسيطة بالعالم، بس مجرد انو أشوفها تجين ببالي وتخليني أبتسم. يمكن الكرز مجرد فاكهة بالنسبة للعالم، بس بالنسبة إلي صار شي ثاني صرت اشوفه اكبر نعمة بحياتي لان اتذكرج وانتي اكبر نعمه بحياتي اعشقج`;

const penguinMessage = `حنيني تدرين من الأشياء اللي أحبها بالبطاريق غير انو على حبج الهم انو رغم كل البرد و المكان الجبير الي هم بيه ، يظلون قريبين من بعض. ودائماً أتمنى أكون إلج هيج، مو بس شخص تحچين وياه من تكونين فرحانة، لا، أريد أكون الشخص اللي تلجئين إله من تتعبين، واللي تكدرين تحچين وياه عن أي شي بدون خوف أو تردد. أريدج تحسين إنو عندج دائماً مكان ترتاحين بيه، وإنو مهما صار بالدنيا أكو شخص يحبج ويريد يشوفج بخير. أحبج يا أحلى بطريق بالكون و بحياتي بطريقتي محح`;

const boxMessage = `بابي يمكن شفتي بهالصندوق أشياء بسيطة، كرز وبطريق وأغنية، بس كل وحدة منهن وراها شعور أكبر من مجرد شي نشوفه أو نسمعه. يمكن ما أكدر أحط كل اللي بگلبي داخل صندوق، ولا أكدر أوصفلج شكد أحبج مهما حاولت، بس أتمنى من كل تفصيلة صغيرة هنا تعرفين شكد إنتي كبيرة بداخلي. وأتمنى كل مرة تشوفين بيها كرز أو بطريق أو تسمعين هالأغنية، تتذكرين أكو شخص يحبج حب ما تكفيه كل كلمات العالم ولله مهووس بيج مح`;

const stage4Message = `وصلنا لمكان جديد يروحي ، وهالمرة ما راح أساعدج هواي، لأن أريد أشوف شكد شاطرة وتكدرين تكتشفين الأشياء بنفسج. بس لا تخافين، حتى لو ضيعتي الطريق، النجوم راح تدليج عليه. يلا نشوف شطارتج باباتي`;

const stage5Message = `وصلنا لهنا يحلوه ، وأعتقد تستاهلين استراحة صغيرة من كل هالألغاز. هالمرة ما أريدج تفكرين هواي، أريدج تتونسين وتجاوبين على راحتج. عندي شوية أشياء أريد أعرف اختياراتج بيها، ويمكن بعضها أعرف جوابه من قبل، بس أحب أسمعه منج إنتي. ميت عليج مح`;

const stage6Message = `باقي شوية ونوصل للنهاية بابي، بس قبل لا نوصل عندي إلج كم شغلة صغيرة. أكو كلام مرات أحسه أكبر من إني أحچيه بوقته، وأكو مشاعر أحب أوصلها إلج حتى لو ما أعرف شلون أرتبها بكلمات. ولهذا خليت لج هالظروف، كل واحد بيه شي من گلبي.`;

const envelope1 = `مرات أحاول أفكر شنو أكثر شي أحبه بيج، وأكتشف إني ما أكدر أختار شي واحد. أحب ضحكتج، سوالفج، طريقتج بالحچي، وحتى أبسط تصرفاتج أحب شخصيتج بكل تفاصيلها، وحتى الأشياء اللي يمكن إنتي تشوفينها عادية، أني أشوفها مميزة لأن هي جزء منج. وأحلى شي عندي إني كل يوم أكتشف سبب جديد يخليني أحبج أكثر لان انتي مو شي عادي حنونتي انتي عالمي و مساحتي و كل حياتي و ميت عليج ولله واريدج مااريد غيرج و ولله العظيم اعشقج و هايم بيج و بكل تفاصيلج يروحي من الدنيه انتي`;

const envelope2 = `بابي، أتمنى من كل گلبي أكون الشخص اللي تحسين وياه إن الدنيا بعدها بخير، الشخص اللي تكدرين تحچين وياه عن أي شي يخطر ببالج بدون ما تخافين من حكم أو زعل. أريد أفرح لفرحتج، و اوكف وياج بأيامج الصعبة، وأكون أول شخص تحبين تشاركينه الأشياء الحلوة اللي تصير وياج و حتى المو حلوه اتمنى اكون اول شخص تفكرين تكليله. مو لأن لازم أكون موجود بكل لحظة بس أتمنى دائماً اكون الشخص الي دائماًيريح گلبج ويطمنج و اتمنى اصيرلج السند التتمنينه و جاي احاول اصيرلج كلشي و مااخليج تحتاجين ايشي بهل دنيه و ولله العظيم اصيرلج الي تردينه اعشقج بنيتي حبيبة روحي`;

const envelope3 = `تدرين شنو أكثر شي أحبه من أفكر بالمستقبل؟ مو الأشياء الجبيره ولا الأماكن البعيدة، أكثر شي أتخيله هو التفاصيل الصغيرة اللي نعيشها سوه. نضحك على أشياء تافهة، نسولف بالساعات، نطلع لمكان جديد، و نسوي ذكريات نرجعلها بعد سنين ونبتسم. أتمنى يجي يوم تصير كل هاي الأشياء مو مجرد أمنيات نحچي عنها، وإنما تصير هيه تفاصيل من حياتنه، وأكدر أشوفج وأگول بيني وبين نفسي: الحمدلله لأن كل هالطريق وصلني إلج.`;

const dedication = `لحبيبة روحي و بنوتة ابوها و روحه و مرتي و احلى ايامي و احلى صدفه بعمري`;

const finalLetter = `حنين حبيبتي، تدري مرات من أفكر شلون صرت أحبج لهالدرجة، أستغرب من نفسي شلون إنسانة وحدة كدرت تصير بهالأهمية كلها عندي، وشلون وجودج صار يدخل بكل تفصيلة من يومي حتى بالأوقات اللي ما نحچي بيها. يمكن إنتي ما تنتبهين، بس أكو هواي لحظات عادية تمر عليّ وأول شخص يجي ببالي بيها هو إنتي، وأكو أشياء أشوفها وأتمنى لو كنتي وياي حتى أشاركج إياها، وأكو سوالف تصير وياي وأظل أفكر شلون أحچيلج عنها لأن رأيج وتفاصيل يومج وحتى أبسط رد منج صارت أشياء أحبها وأنتظرها. مرات أتخيل شلون جانت حياتي قبل لا أعرفج، وأحاول أتذكر شنو جان يفرحني بنفس الطريقة، بس أحس وجودج ضاف لحياتي شعور ما جنت أعرفه من قبل، مو لأن كلشي صار مثالي، وإنما لأن صار عندي شخص أتمنى أشاركه كلشي. أحب فكرة إن أكو إنسانة بالدنيا أگدر أفكر بيها وأحس گلبي صار أخف، وأحب إنج إنتي بالذات صرتي هالإنسانة. وأعرف إن الأيام مو كلها راح تكون سهلة، وراح تجي أوقات نكون بيها متعبين أو مشغولين أو حتى ما نعرف شلون نوصل اللي بداخلنه، بس أتمنى بهالأوقات نتذكر إن وجودنه بحياة بعض مو حتى نعيش اللحظات الحلوة وبس، وإنما حتى نتعلم شلون نعدي الصعب سوه، ونفهم بعض أكثر، وننطي بعض مساحة حتى نكبر ونتغير بدون ما نخاف من هالتغيير. أني ما أريد منج تكونين بصورة معينة حتى أبقى أحبج، أريد أعرفج مثل ما إنتي، وأتعرف على أفكارج اللي تتبدل، وعلى الأشياء اللي راح تحبينها بالمستقبل، وعلى أحلام يمكن لحد هسه ما فكرتي بيها. أريد بعد سنين أسمعج تحچين عن شي جديد تحمستي إله، وأشوفج تحققين أشياء يمكن هسه تحسينها بعيدة، وأكون فرحان لأن عندي فرصة أشوف كل هالتطور بحياتج. وأتمنى بالمقابل أبقى إنسان تتغيرين وياه للأحسن، مو إنسان يوكفج بمكانج، وأكون سبب يخليج تبتسمين من تتذكرين إن أكو أحد يتمنى يشوفج ناجحة ومرتاحة وفرحانه أكثر من أي شي ثاني. يمكن أكثر صورة أحب أتخيلها هي إحنه بالمستقبل، مو بصورة مثالية ولا حياة بدون المشاكل، وإنما إحنا بعد ما عشنا هواي تفاصيل، عدنه مواقف ما يعرفها غيرنه، ونظرات تكفي حتى نفهم شنو يقصد الثاني، وضحكات على سوالف يمكن غيرنه ما يشوف بيها شي مضحك. أتخيل شكد راح تتغير أشياء بحياتنه، وشكد راح نتعلم، وشكد راح تصير عدنه ذكريات جديدة، وأتمنى من كل گلبي أشوف كل هذا يصير. وأريدج تعرفين إن طموحج وأحلامج مو أشياء بعيدة عني، بالعكس أحب أشوفج توصلين إلها وتعيشين الحياة اللي تتمنينها، وحتى لو الطريق يحتاج صبر وتعب، أتمنى تحسين إن عندج شخص يشجعج ويؤمن بقدرتج وما يقلل من أي حلم تحچين عنه. وأني هم عندي هواي أشياء أتمنى أحققها، ومن بين كل هالأشياء أكو أمنية تتكرر بدعائي، وهي إن ربي يكتب إلنه الخير ويجمعنه بالطريقة اللي ترضيه، ويخلينا نعيش الأيام اللي هسه بس نكدر نتخيلها. ما أعرف شنو ضاملنه المستقبل، ولا أعرف شكد راح تتبدل تفاصيل حياتنه، بس أعرف إن هالفترة من عمري راح تبقى إلها مكانة خاصة عندي، لأن بيها عرفتج وصرت أشوف أشياء هواي بطريقة مختلفة. وإذا يوم من الأيام رجعتي قريتي هالرسالة بعد مدة طويلة، أتمنى تكونين مبتسمة، وتتذكرين إن أكو شخص يتمنى إلج كل الخير، و يشوف وجودج من أجمل الأشياء اللي صارت بحياته، و عنده فضول يعرف شنو راح تصيرين بعد سنة وخمس وعشر سنين، مو لأن النسخة الحالية منج ناقصها شي، وإنما لأن كل مرحلة جديدة من عمرج تستحق تنعاش وتنحب. وأتمنى من أرجع أقرأها وياج بالمستقبل نضحك على بعض الأمنيات اللي تحققت، ونحچي عن أشياء ما جانت على بالنه، ونحمد الله على كل خطوة وصلتنا لهاللحظة. حنين، يمكن ما أگدر أضمن شنو راح يصير بكل يوم جاي، بس أگدر أگلج إن مشاعري تجاهج مو شي أتعامل وياه بخفة، وإني أريد أحافظ على هالشي الحلو اللي بيناتنه، وأتعلم من أخطائي وأصير أحسن، وأخلي أفعالي بالمستقبل تحچي عن أشياء يمكن اليوم ما أعرف أعبر عنها. الله يحفظج إلي ويحفظ قلبج وأحلامج، ويخلي الفرح يعرف طريقه إلج بكل مرحلة من عمرج، ويكتب إلنه نصيب حلو يجمع كل هالأمنيات بمكان واحد. أحبج حنين، وإذا جان عندي اختيار أرجع أعيش هالفترة من جديد، بكل تفاصيلها وبكل اللحظات اللي عرفتج بيها، راح أختار أتعرف عليج مرة ثانية، لأن معرفتج مو مجرد فصل حلو بحياتي، هي من الأشياء اللي أتمنى تبقى وياي بكل الفصول الجاية. اعشقج بابا حبيبة روحي و دنياي و ديني لو ماعندي دين و جنتي و ملاكي و حياتي و فرحتي و فرحة سنيني و عمري و حياتي و بنيتي و وحيدة گلبي و مرتي و امي و اختي و صديقتي و سندي و كلشي بحياتي انتيي`;

function makeProgress() {
  progress.innerHTML = "";
  for (let i = 1; i <= 7; i++) {
    const dot = document.createElement("span");
    if (i <= currentStage) dot.classList.add("active");
    progress.appendChild(dot);
  }
}

function card(title, message) {
  stage.innerHTML = `
    <div class="stage-card">
      <h2>${title}</h2>
      <div class="message" id="stageMessage"></div>
      <div id="stageContent"></div>
    </div>
  `;
  document.getElementById("stageMessage").textContent = message;
  makeProgress();
}

function showText(target, text) {
  const el = document.createElement("div");
  el.className = "reveal-box";
  el.textContent = text;
  target.appendChild(el);
}

function button(text, action, className = "main-button") {
  const b = document.createElement("button");
  b.className = className;
  b.textContent = text;
  b.addEventListener("click", action);
  return b;
}

function startMusic() {
  if (musicStarted) return;
  musicStarted = true;

  musicContainer.innerHTML = `
    <iframe
      src="https://open.spotify.com/embed/track/0rKtyWc8bvkriBthvHKY8d?utm_source=generator&theme=0&autoplay=1"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="eager">
    </iframe>
  `;
}

document.getElementById("startButton").addEventListener("click", () => {
  startMusic();
  renderStage1();
});

function renderStage1() {
  currentStage = 1;
  card("رحلتنه بين النجوم ✨", openingMessage);
  const content = document.getElementById("stageContent");
  content.appendChild(button("يلا نكتشف عالمنا", renderStage2));
}

function renderStage2() {
  currentStage = 2;
  card("أثرج بكل تفصيلة", stage2Message);
  const content = document.getElementById("stageContent");

  const hint = document.createElement("p");
  hint.className = "puzzle-hint";
  hint.textContent = "رتبي النجوم من الأصغر إلى الأكبر";
  content.appendChild(hint);

  const choices = document.createElement("div");
  choices.className = "choices";
  content.appendChild(choices);

  const values = [3, 1, 4, 2];
  const shuffled = [...values].sort(() => Math.random() - 0.5);
  let next = 1;

  shuffled.forEach(value => {
    const b = button("⭐".repeat(value), () => {
      if (value === next) {
        b.disabled = true;
        b.style.opacity = ".35";
        next++;
        if (next === 5) {
          showText(content, "مو صدفة حلوة بحياتي، إنتي أحلى شي صار بيها");
          content.appendChild(button("نكمل رحلتنه", renderStage3));
        }
      } else {
        b.style.transform = "translateX(5px)";
        setTimeout(() => b.style.transform = "", 200);
      }
    }, "choice-button");
    choices.appendChild(b);
  });
}

function renderStage3() {
  currentStage = 3;
  card("أشياء ما تنشاف", stage3Message);
  const content = document.getElementById("stageContent");
  const objects = document.createElement("div");
  objects.className = "objects";
  content.appendChild(objects);

  let opened = new Set();

  const items = [
    ["🍒", "الكرز", cherryMessage],
    ["🐧", "البطريق", penguinMessage],
    ["🎵", "الأغنية", "Slow Dancing in the Dark — Joji"]
  ];

  items.forEach(([emoji, name, message], index) => {
    objects.appendChild(button(`${emoji} ${name}`, () => {
      if (opened.has(index)) return;
      opened.add(index);
      showText(content, message);
      if (opened.size === 3) {
        showText(content, boxMessage);
        content.appendChild(button("إلى النجوم التالية", renderStage4));
      }
    }, "object-button"));
  });
}

function renderStage4() {
  currentStage = 4;
  card("بين النجوم", stage4Message);
  showPuzzle4_1();
}

function showPuzzle4_1() {
  const content = document.getElementById("stageContent");
  content.innerHTML = `
    <p class="puzzle-hint">اللغز الأول: اختاري النجوم من الأصغر إلى الأكبر</p>
    <div class="choices" id="starChoices"></div>
  `;

  const values = [3, 1, 4, 2];
  const shuffled = [...values].sort(() => Math.random() - .5);
  let expected = 1;
  const choices = document.getElementById("starChoices");

  shuffled.forEach(value => {
    const b = button("⭐".repeat(value), () => {}, "choice-button");
    choices.appendChild(b);

    b.addEventListener("click", () => {
      if (value === expected) {
        b.disabled = true;
        b.style.opacity = ".3";
        expected++;
        if (expected === 5) {
          showText(content, "الكلمة الأولى: تفنوسة");
          content.appendChild(button("اللغز التالي", showPuzzle4_2));
        }
      }
    });
  });
}

function showPuzzle4_2() {
  const content = document.getElementById("stageContent");
  content.innerHTML = `
    <p class="puzzle-hint">تلاثه من ذول شفتيهم بالصندوق و وحده چانت وياج من بدايه العالم</p>
    <div class="choices" id="oddChoices"></div>
  `;

  const choices = document.getElementById("oddChoices");
  const items = ["🍒", "🐧", "⭐", "🎵"];
  items.sort(() => Math.random() - .5);

  items.forEach(item => {
    choices.appendChild(button(item, () => {
      if (item === "⭐") {
        showText(content, "الكلمة الثانية: سيف");
        content.appendChild(button("اللغز التالي", showPuzzle4_3));
      } else {
        alert("مو هاي، جربي مرة ثانية");
      }
    }, "choice-button"));
  });
}

function showPuzzle4_3() {
  const content = document.getElementById("stageContent");
  content.innerHTML = `
    <p class="puzzle-hint">رتبي الكلمات حتى تطلع الجملة الصحيحة</p>
    <div class="choices" id="wordChoices"></div>
  `;

  const words = ["بعدحيلي", "بابي", "اريدچ"];
  const correct = ["اريدچ", "بابي", "بعدحيلي"];
  let selected = [];

  words.sort(() => Math.random() - .5);
  const choices = document.getElementById("wordChoices");

  words.forEach(word => {
    const b = button(word, () => {
      selected.push(word);
      b.disabled = true;

      if (selected.length === 3) {
        if (selected.join(" ") === correct.join(" ")) {
          showText(content, "اريدچ بابي بعدحيلي\n\nالكلمة الثالثة: اليعشقها");
          content.appendChild(button("اللغز الأخير", showPuzzle4_4));
        } else {
          selected = [];
          [...choices.children].forEach(x => x.disabled = false);
          alert("حاولي مرة ثانية");
        }
      }
    }, "choice-button");

    choices.appendChild(b);
  });
}

const mazeMap = [
  [0,0,1,0,0,0,0],
  [1,0,1,0,1,1,0],
  [0,0,0,0,0,1,0],
  [0,1,1,1,0,1,0],
  [0,0,0,1,0,0,0],
  [1,1,0,1,1,1,0],
  [0,0,0,0,0,0,0]
];

function showPuzzle4_4() {
  const content = document.getElementById("stageContent");
  content.innerHTML = `
    <p class="puzzle-hint">اللغز الأخير: وصلي النجمة للقمر بدون ما تلمسين الحواجز</p>
    <div class="maze" id="maze"></div>
    <div class="choices" id="mazeControls"></div>
  `;

  let position = [0, 0];
  const maze = document.getElementById("maze");

  function drawMaze() {
    maze.innerHTML = "";
    mazeMap.forEach((row, r) => {
      row.forEach((cell, c) => {
        const div = document.createElement("div");
        div.className = "maze-cell";
        if (cell === 1) div.classList.add("wall");
        if (r === position[0] && c === position[1]) {
          div.classList.add("current");
          div.textContent = "⭐";
        } else if (r === 6 && c === 6) {
          div.classList.add("finish");
          div.textContent = "🌙";
        }
        maze.appendChild(div);
      });
    });
  }

  function move(dr, dc) {
    const nr = position[0] + dr;
    const nc = position[1] + dc;

    if (nr < 0 || nr > 6 || nc < 0 || nc > 6) return;
    if (mazeMap[nr][nc] === 1) return;

    position = [nr, nc];
    drawMaze();

    if (nr === 6 && nc === 6) {
      showText(content, "فتحتي البوابة! ✨\nتفنوسة سيف اليعشقها");
      content.appendChild(button("ندخل لعالمج الصغير", renderStage5));
      document.getElementById("mazeControls").remove();
    }
  }

  const controls = document.getElementById("mazeControls");
  controls.appendChild(button("⬆️", () => move(-1, 0), "choice-button"));
  controls.appendChild(button("⬇️", () => move(1, 0), "choice-button"));
  controls.appendChild(button("➡️", () => move(0, 1), "choice-button"));
  controls.appendChild(button("⬅️", () => move(0, -1), "choice-button"));

  drawMaze();
}

const questions = [
  "لو عندج ليلة كاملة إلج وحدج، شنو تختارين؟",
  "شنو أكثر شي يغيّر مزاجج للأحسن؟",
  "لو تكدرين توقفين الزمن بلحظة وحدة، شنو اللحظة اللي تختارينها؟",
  "لو تكدرين تحتفظين بشي واحد من كل أيام عمرج، شنو تختارين؟",
  "لو عندج أمنية وحدة تتحقق هسه، شنو تتمنين؟"
];

function renderStage5() {
  currentStage = 5;
  card("عالمج الصغير", stage5Message);
  const content = document.getElementById("stageContent");

  questions.forEach((question, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "question";

    const label = document.createElement("label");
    label.textContent = `${index + 1}. ${question}`;

    const input = document.createElement("input");
    input.className = "answer-input";
    input.placeholder = "اكتبي جوابج هنا...";
    input.id = `answer${index}`;

    wrapper.appendChild(label);
    wrapper.appendChild(input);
    content.appendChild(wrapper);
  });

  content.appendChild(button("أحفظ أجوبتي", saveAnswers));
  content.appendChild(button("أشوف أجوبتي", showAnswers, "choice-button"));
}

function saveAnswers() {
  const answers = questions.map((_, index) => {
    return document.getElementById(`answer${index}`).value;
  });

  if (answers.some(answer => !answer.trim())) {
    alert("باقي أكو سؤال ما جاوبتي عليه يا باباتي ❤️");
    return;
  }

  localStorage.setItem("haneenAnswers", JSON.stringify(answers));

  alert("انحفظت أجوبتج يا حلوة ❤️");

  const content = document.getElementById("stageContent");
  let nextButton = document.getElementById("continueJourney");

  if (!nextButton) {
    nextButton = button("نكمل رحلتنه", renderStage6);
    nextButton.id = "continueJourney";
    content.appendChild(nextButton);
  }
}

function showAnswers() {
  const saved = JSON.parse(localStorage.getItem("haneenAnswers") || "null");
  const content = document.getElementById("stageContent");

  if (!saved) {
    alert("بعد ماكو أجوبة محفوظة");
    return;
  }

  const old = document.getElementById("savedAnswers");
  if (old) old.remove();

  const box = document.createElement("div");
  box.className = "reveal-box";
  box.id = "savedAnswers";

  questions.forEach((question, index) => {
    const q = document.createElement("p");
    q.textContent = `${index + 1}. ${question}\n${saved[index]}`;
    box.appendChild(q);
  });

  content.appendChild(box);
}

function renderStage6() {
  currentStage = 6;
  card("رسائل ما انحچت", stage6Message);

  const content = document.getElementById("stageContent");

  const envelopes = [
    ["الظرف الأول — شنو أحب بيج", envelope1],
    ["الظرف الثاني — شنو أتمنى أكون إلج", envelope2],
    ["الظرف الثالث — شنو أتمنى نعيشه سوه", envelope3]
  ];

  envelopes.forEach(([title, message]) => {
    const b = button(`✉️ ${title}`, () => {
      showText(content, message);
      b.disabled = true;
      b.style.opacity = ".4";

      if (document.querySelectorAll(".envelope:disabled").length === 3) {
        content.appendChild(button("وصلنا للنهاية يا حلوة", renderStage7));
      }
    }, "envelope");

    b.classList.add("envelope");
    content.appendChild(b);
  });
}

function renderStage7() {
  currentStage = 7;
  card("إلى حنين ❤️", dedication);

  const content = document.getElementById("stageContent");
  showText(content, finalLetter);

  content.appendChild(button("اقري آخر شي", renderEnding));
}

function renderEnding() {
  currentStage = 7;
  card("✨", "وهيچ خلصت رحلتنه بين النجوم بس قصتنه بعدها بالبداية كرزايتي");

  const content = document.getElementById("stageContent");
  content.appendChild(button("أرجع أعيش الرحلة من جديد", () => {
    currentStage = 1;
    renderStage1();
  }));
}

function createStars() {
  const background = document.getElementById("starsBackground");

  for (let i = 0; i < 65; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.textContent = "✦";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (Math.random() * 9 + 5) + "px";
    star.style.animationDelay = Math.random() * 4 + "s";
    background.appendChild(star);
  }
}

createStars();
makeProgress();
