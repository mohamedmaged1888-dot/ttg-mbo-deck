var SLIDES = [];

SLIDES.push({
  layout:'hero', ov:'Title',
  b:`
  <div class="eyebrow" style="margin-bottom:22px;color:#2563A6">TTG &nbsp;·&nbsp; The Translation Gate &nbsp;·&nbsp; Learning and Development</div>
  <div class="h1" style="font-size:70px">Management by Objectives<br><span style="color:#8496A8">From strategy to results</span></div>
  <div class="rule" style="margin:26px 0 20px"></div>
  <div class="lead" style="font-size:25px;max-width:980px">Three hours. Six concepts, six drills, one department scorecard, one capstone.</div>
  <div style="display:flex;gap:48px;margin-top:36px">
    <div><div style="font-size:14px;letter-spacing:.16em;text-transform:uppercase;color:#8496A8;font-weight:600;margin-bottom:5px">Duration</div><div class="h3">180 min</div></div>
    <div><div style="font-size:14px;letter-spacing:.16em;text-transform:uppercase;color:#8496A8;font-weight:600;margin-bottom:5px">Concepts</div><div class="h3">6</div></div>
    <div><div style="font-size:14px;letter-spacing:.16em;text-transform:uppercase;color:#8496A8;font-weight:600;margin-bottom:5px">Drills</div><div class="h3">6</div></div>
    <div><div style="font-size:14px;letter-spacing:.16em;text-transform:uppercase;color:#8496A8;font-weight:600;margin-bottom:5px">Hands-on</div><div class="h3">60%</div></div>
  </div>`,
  notes:`<p><b>Open cold. Do not read the title.</b> Say: "In the next three hours nobody is going to lecture you about goal setting. Six ideas, six drills, and by 15:00 your department has a scorecard you can take to your manager."</p>
  <p><b>Why this matters to this room:</b> TTG sells commitments - delivery dates, LQA scores, turnaround. Every one of those started as somebody's objective, or as nobody's. Today we make sure it is somebody's.</p>
  <p><b>Logistics in one breath:</b> 180 minutes, one break at 1:52, six drills and two builds, workbook on the table, laptops closed.</p>
  <p><b>Say the pre-work out loud:</b> "If you did the 20 minutes of pre-work, you will finish today. If you did not, borrow a neighbour's worksheet and work on your real department anyway."</p>`
});

SLIDES.push({
  k:'00:00 &nbsp;·&nbsp; OPENING', ov:'The contract',
  t:`Three rules for the next three hours.`,
  b:`
  <div class="grid g3" style="margin-top:2px">
    <div class="card" style="padding:30px">
      <div class="num-badge">1</div>
      <div class="h3" style="margin:18px 0 10px">Real work only</div>
      <div class="small" style="font-size:17px">Your department, your numbers, your year. No case studies, no fictional company.</div>
    </div>
    <div class="card" style="padding:30px">
      <div class="num-badge">2</div>
      <div class="h3" style="margin:18px 0 10px">Nothing ends without an artifact</div>
      <div class="small" style="font-size:17px">Six drills, six pages. If you have no page, the concept did not happen.</div>
    </div>
    <div class="card" style="padding:30px">
      <div class="num-badge">3</div>
      <div class="h3" style="margin:18px 0 10px">Disguise the number, not the work</div>
      <div class="small" style="font-size:17px">Confidential figures become X and Y. Nobody is asked to name a client.</div>
    </div>
  </div>
  <div class="split" style="margin-top:36px;gap:44px">
    <div class="body" style="color:#586B80">The clock is the discipline. Every concept is seven or eight minutes and every drill is timed, because the value is in what you produce, not in how long I talk.</div>
    <div class="tile accent" style="padding:20px 22px"><div class="small" style="color:#0A7D71"><b>Pre-test on your table.</b> Five questions, three minutes, no scores announced. We run the same five at the end.</div></div>
  </div>`,
  notes:`<p><b>Set the contract before anything else.</b> Three rules, said plainly, and then stop talking about rules for the rest of the day.</p>
  <p><b>Rule 3 protects the room.</b> Say it before anyone has to ask: "Work on the real objective and disguise the number. 'Reduce rework on our largest legal account from X to Y' is enough." If you do not say it, the commercial managers will write something safe and useless.</p>
  <p><b>Collect the pre-test sheets now</b> - during this slide, while people are settling. Scan them at the break. If the room already writes strong objectives, take a minute off Concept 4's teaching and give it to the drill.</p>
  <p><b>Also say:</b> "The day-14 follow-up is already booked - thirty minutes, scorecard in hand." Booking it out loud is what makes the follow-up happen.</p>`
});

SLIDES.push({
  k:'00:00 &nbsp;·&nbsp; THE 180 MINUTES', ov:'Run of show',
  t:`Six concepts, then the work.`,
  b:`
  <div style="display:flex;height:110px;border-radius:13px;overflow:hidden;border:1px solid #E3E9F0">
    <div style="width:58.9%;background:#0F294A;color:#fff;padding:18px 22px;display:flex;flex-direction:column;justify-content:space-between">
      <div style="font-size:12px;letter-spacing:.16em;opacity:.6;font-weight:700">0:00 – 1:52</div>
      <div><div style="font-size:20px;font-weight:600">Six concepts, six drills</div><div style="font-size:13.5px;opacity:.65;margin-top:3px">106 minutes · teach 7–8, drill 7–11</div></div></div>
    <div style="width:5.6%;background:#EDF1F6;color:#586B80;padding:18px 8px;display:flex;flex-direction:column;justify-content:space-between;align-items:center">
      <div style="font-size:10.5px;font-weight:700">1:52</div><div style="font-size:11px;font-weight:600;writing-mode:vertical-rl;transform:rotate(180deg)">Break 10</div></div>
    <div style="width:16.7%;background:#2563A6;color:#fff;padding:18px 22px;display:flex;flex-direction:column;justify-content:space-between">
      <div style="font-size:12px;letter-spacing:.16em;opacity:.75;font-weight:700">2:02</div>
      <div><div style="font-size:20px;font-weight:600">Department build</div><div style="font-size:13.5px;opacity:.8;margin-top:3px">30 min · every department</div></div></div>
    <div style="width:11.1%;background:#14B8A6;color:#04322D;padding:18px 20px;display:flex;flex-direction:column;justify-content:space-between">
      <div style="font-size:12px;letter-spacing:.16em;opacity:.7;font-weight:700">2:32</div>
      <div><div style="font-size:20px;font-weight:600">Capstone</div><div style="font-size:13.5px;opacity:.75;margin-top:3px">20 min</div></div></div>
    <div style="width:7.7%;background:#0F294A;color:#fff;padding:18px 18px;display:flex;flex-direction:column;justify-content:space-between">
      <div style="font-size:12px;letter-spacing:.16em;opacity:.6;font-weight:700">2:52</div>
      <div><div style="font-size:20px;font-weight:600">Close</div><div style="font-size:13.5px;opacity:.6;margin-top:3px">8 min</div></div></div>
  </div>
  <div class="grid g3" style="margin-top:26px;gap:14px">
    <div class="small"><b style="color:#2563A6">1 · 0:06</b> &nbsp;Management by objectives <span style="color:#8496A8">16 min</span></div>
    <div class="small"><b style="color:#2563A6">2 · 0:22</b> &nbsp;Strategic direction <span style="color:#8496A8">15 min</span></div>
    <div class="small"><b style="color:#2563A6">3 · 0:37</b> &nbsp;Strategy <span style="color:#8496A8">15 min</span></div>
    <div class="small"><b style="color:#2563A6">4 · 0:52</b> &nbsp;Objectives <span style="color:#8496A8">20 min</span></div>
    <div class="small"><b style="color:#2563A6">5 · 1:12</b> &nbsp;The balanced scorecard <span style="color:#8496A8">20 min</span></div>
    <div class="small"><b style="color:#2563A6">6 · 1:32</b> &nbsp;KPIs <span style="color:#8496A8">20 min</span></div>
  </div>`,
  notes:`<p><b>Point at the navy block and say:</b> "Two thirds of the day is six ideas, each one immediately practiced. Then the last hour is yours."</p>
  <p><b>Say the artifact at each stop</b> - it is how people pace themselves: three result statements, a direction card, a trade-off card, two scored objectives, a four-perspective draft, a KPI line, a department scorecard, a capstone one-pager.</p>
  <p><b>Break discipline:</b> 10 minutes at 1:52, hard stop at 2:02. Fix the department groups during the break, not at 2:02.</p>
  <p><b>If you are behind at the break:</b> cut Concept 6's teaching to five minutes and keep its drill. The KPI line is the artifact; the explanation is not.</p>`
});

SLIDES.push({
  k:'00:00 &nbsp;·&nbsp; PRE-TEST', ov:'Pre-test',
  t:`Five questions. Three minutes. No scores announced.`,
  b:`
  <div class="split" style="gap:60px;align-items:center">
    <div>
      <div class="rail">
        <div class="item on"><div class="n">Q1</div><div class="tx">What is management by objectives, in one sentence?</div></div>
        <div class="item on"><div class="n">Q2</div><div class="tx">What is the difference between a direction and a strategy?</div></div>
        <div class="item on"><div class="n">Q3</div><div class="tx">Name the four perspectives of the balanced scorecard.</div></div>
        <div class="item on"><div class="n">Q4</div><div class="tx">Write one objective that meets all five SMART criteria.</div></div>
        <div class="item on"><div class="n">Q5</div><div class="tx">What is a baseline, and why does every KPI need one?</div></div>
      </div>
    </div>
    <div>
      <div class="eyebrow" style="margin-bottom:14px">Quick poll</div>
      <div class="body" style="margin-bottom:18px">Right now, how many of the five could you answer in writing?</div>
      <div class="poll">
        <button class="po" data-v="18"><span class="lbl"><span>None, or one</span><span style="color:#8496A8">vote</span></span><span class="fill"></span></button>
        <button class="po" data-v="46"><span class="lbl"><span>Two or three</span><span style="color:#8496A8">vote</span></span><span class="fill"></span></button>
        <button class="po" data-v="36"><span class="lbl"><span>Four or five</span><span style="color:#8496A8">vote</span></span><span class="fill"></span></button>
      </div>
      <div class="small" style="margin-top:18px">Hands up, or tap. We come back to the same five at 2:52.</div>
    </div>
  </div>`,
  notes:`<p><b>Run it as a paper test, three minutes, silent.</b> The slide is the prompt, not the test. Hand out the sheet with the contract, collect it before Concept 1.</p>
  <p><b>The poll is for the room's benefit, not yours.</b> Ask for hands and count out loud: "four or five? about a third. Good - that third will be bored by 1:00 and will help their neighbour."</p>
  <p><b>Do not answer the questions now.</b> If someone asks, say: "Hold that. Question 3 is exactly Concept 5."</p>
  <p><b>What you are scanning for at the break:</b> whether the room can already write a SMART objective. If most can, Concept 4's teaching drops to five minutes and the goal doctor gets fourteen.</p>`
});

SLIDES.push({
  k:'CONCEPT 1 &nbsp;·&nbsp; 16 MIN', ov:'C1 opener',
  t:`Activity is comfortable. Results can be measured against you.`,
  b:`
  <div style="max-width:1250px">
    <div class="rule"></div>
    <div class="h1" style="font-size:58px;line-height:1.14">Activity is countable, so it feels safe.<br><span style="color:#8496A8">A result can be checked, so it feels like a risk.</span></div>
    <div class="body" style="margin-top:36px;color:#586B80;max-width:900px">That is the whole reason management by objectives is hard to start, and why a new team leader's first job is to move the team from "what did you do" to "what changed".</div>
  </div>`,
  notes:`<p><b>Say this one slowly and then shut up for three seconds.</b> It is the emotional centre of the whole day: people resist objectives because objectives can be failed, and activities cannot.</p>
  <p><b>Then normalise it:</b> "Every one of us does this. I do it. The habit is not laziness, it is self-protection."</p>
  <p><b>Bridge:</b> "Concept 1 gives you the vocabulary and the evidence. Then eight minutes of drill, and you will rewrite three of your own activities as results."</p>`
});

SLIDES.push({
  k:'CONCEPT 1 &nbsp;·&nbsp; MANAGEMENT BY OBJECTIVES', ov:'What MBO is',
  t:`Agree the objectives together. Judge the year by them.`,
  b:`
  <div class="split wide" style="gap:56px;align-items:start">
    <div>
      <div class="lead" style="font-size:23px">A manager and a team member agree specific objectives for a known period. Performance is judged by how far those objectives were reached, not by how busy the person looked.</div>
      <div class="tile" style="margin-top:26px;padding:20px 22px">
        <div class="small" style="margin-bottom:6px;color:#8496A8">The move that starts it</div>
        <div class="h3">"What did you achieve?"</div>
      </div>
    </div>
    <div class="rail">
      <div class="item on"><div class="n">1954</div><div class="tx"><b>Drucker</b>Sets out the idea in <i>The Practice of Management</i>.</div></div>
      <div class="item on"><div class="n">1965</div><div class="tx"><b>Odiorne</b>Turns it into a full system of planning, control and appraisal.</div></div>
      <div class="item on"><div class="n">1981</div><div class="tx"><b>Doran</b>Publishes the SMART criteria.</div></div>
      <div class="item on"><div class="n">1990</div><div class="tx"><b>Locke &amp; Latham</b>Explain why specific goals work.</div></div>
      <div class="item on"><div class="n">1996</div><div class="tx"><b>Kaplan &amp; Norton</b>Balance the four perspectives.</div></div>
    </div>
  </div>`,
  src:'<b>Sources:</b> Drucker (1954) <i>The Practice of Management</i> · Odiorne (1965) <i>Management by Objectives</i> · Doran (1981) · Locke &amp; Latham (1990) · Kaplan &amp; Norton (1996). Full list at the end.',
  notes:`<p><b>Two minutes, maximum.</b> The history exists to give the method authority, not to be examined. Read the timeline as one sentence: "Drucker named it, Odiorne systematised it, Doran gave us the test, Locke and Latham proved why it works, Kaplan and Norton kept it balanced."</p>
  <p><b>The definition to leave on the board:</b> agree objectives together, for a known period, then judge by results. Three parts. If any one is missing it is not MBO.</p>
  <p><b>Emphasise "together".</b> Objectives written for people and imposed on them are not MBO; they are a target letter, and the research on commitment in Concept 4 is about exactly this.</p>`
});

SLIDES.push({
  k:'CONCEPT 1 &nbsp;·&nbsp; RESULTS, NOT ACTIVITY', ov:'Activity to result',
  t:`Rewrite the activity as a result. Tap each one.`,
  b:`
  <div class="revgrid" style="grid-template-columns:repeat(3,1fr);gap:18px;margin-top:2px">
    <div class="rev" style="min-height:250px"><div class="q">What you did<br><br>"Chased the client for the missing reference files."</div><div class="a"><div class="h4" style="margin-bottom:10px">What changed</div><div class="small" style="font-size:16px;line-height:1.5">Three projects stopped waiting on source files and the delivery dates held.</div></div></div>
    <div class="rev" style="min-height:250px"><div class="q">What you did<br><br>"Reviewed forty files this month."</div><div class="a"><div class="h4" style="margin-bottom:10px">What changed</div><div class="small" style="font-size:16px;line-height:1.5">A terminology error was caught before it reached the client's site, in three languages.</div></div></div>
    <div class="rev" style="min-height:250px"><div class="q">What you did<br><br>"Ran twelve projects this month."</div><div class="a"><div class="h4" style="margin-bottom:10px">What changed</div><div class="small" style="font-size:16px;line-height:1.5">Eleven landed on time. The twelfth came back for rework and changed how we lock glossaries.</div></div></div>
  </div>
  <div class="body" style="margin-top:30px;color:#586B80">Same work, described differently. The right-hand version names a beneficiary and can be counted.</div>`,
  notes:`<p><b>Let three people tap, one each.</b> Read the activity out loud, ask "so what?", then reveal.</p>
  <p><b>The test that does the work:</b> who benefited? If nobody can be named, it is still an activity. In a localization team the beneficiary is usually the client, the end reader, or the next team in the workflow - and "the next team" is a legitimate answer.</p>
  <p><b>Watch for the objection:</b> "but chasing files is part of the job". Yes - and the result of chasing is that dates held. The task does not disappear; it gets attached to what it produced.</p>
  <p><b>Keep it to 90 seconds.</b> This is a demonstration, not the drill. The drill is next.</p>`
});

SLIDES.push({
  k:'CONCEPT 1 &nbsp;·&nbsp; THE CYCLE', ov:'The five-stage cycle',
  t:`Five stages, and the fifth one feeds the first.`,
  b:`
  <div class="flow" style="margin-top:4px">
    <div class="node st" data-s="1"><div class="lbl">Stage 1</div><div class="ttl">Set company objectives</div></div>
    <div class="node st" data-s="2"><div class="lbl">Stage 2</div><div class="ttl">Translate to department, team, person</div></div>
    <div class="node st" data-s="3"><div class="lbl">Stage 3</div><div class="ttl">Agree plans and resources</div></div>
    <div class="node st" data-s="4"><div class="lbl">Stage 4</div><div class="ttl">Review progress regularly</div></div>
    <div class="node st" data-s="5"><div class="lbl">Stage 5</div><div class="ttl">Evaluate, recognise, develop</div></div>
  </div>
  <div class="grid g2 st" data-s="6" style="margin-top:36px;gap:26px">
    <div class="tile bad"><div class="h4" style="margin-bottom:8px">Skip stage 4</div><div class="small">You are not running MBO. You are writing a wish list in January and reading it in December.</div></div>
    <div class="tile hot"><div class="h4" style="margin-bottom:8px">Stage 5 loops back</div><div class="small">What the year taught you is the input to next year's objectives. A cycle that does not feed itself is paperwork.</div></div>
  </div>`,
  notes:`<p>Reveal one stage per click. Say each in the room's language, not the textbook's.</p>
  <p><b>The diagnostic question, and you will use it in the drill:</b> "Which of the five stages does your team handle worst?" Most rooms name stage 4, review. That answer is the honest state of most companies, and it is why the scorecard and the review date matter later.</p>
  <p><b>Stage 2 is where this room lives.</b> Company objectives are set above you. Your job is the translation - and translation is not dividing a number by headcount, it is naming the real contribution.</p>
  <p><b>Stage 3 is the one managers skip:</b> agreeing resources. If you agree the objective and not the resources, you have agreed a wish.</p>`
});

SLIDES.push({
  k:'CONCEPT 1 &nbsp;·&nbsp; THE EVIDENCE', ov:'The evidence',
  t:`The system works when the leaders above the team use it.`,
  b:`
  <div class="split wide" style="gap:64px;align-items:center">
    <div>
      <div class="lead" style="font-size:22px;margin-bottom:20px">Rodgers and Hunter pooled seventy studies of MBO programmes. Productivity improved in sixty-eight of them. The average gain depended on one thing: whether senior managers were genuinely involved.</div>
      <div class="tile" style="padding:18px 22px"><div class="small">Your presence at the monthly review is the variable that decides whether this works. Not the template.</div></div>
    </div>
    <div class="bars" style="height:250px">
      <div class="bar" style="height:100%"><div class="fill t" data-h="100"></div><div class="val">56%</div><div class="cap">High commitment</div></div>
      <div class="bar" style="height:11%"><div class="fill" data-h="100" style="background:#8496A8"></div><div class="val" style="color:#586B80">6%</div><div class="cap">Low commitment</div></div>
    </div>
  </div>
  <div style="display:flex;gap:12px;margin-top:8px">
    <span class="pill blue">70 studies</span><span class="pill teal">68 improved</span><span class="pill">Rodgers &amp; Hunter, 1991</span>
  </div>`,
  src:'<b>Source:</b> Rodgers, R. &amp; Hunter, J. E. (1991). Impact of management by objectives on organizational productivity. <i>Journal of Applied Psychology</i>, 76(2), 322–336. Bars start at zero; both are average gains across the pooled studies.',
  notes:`<p><b>Say it plainly:</b> "Rodgers and Hunter pooled seventy studies of MBO programmes. Productivity improved in sixty-eight of them. The average gain was 56% where senior managers were genuinely involved, and 6% where they were not."</p>
  <p><b>Then land the personal consequence:</b> "Your presence at the monthly review is the variable that decides whether this works. Not the template. Not the workbook. You."</p>
  <p><b>Locke and Latham underneath:</b> specific, moderately difficult objectives beat "do your best", provided the person is committed, gets feedback, and the task is within their ability. Take any of those three away and the effect disappears - which is why Concepts 2 and 3 exist.</p>
  <p><b>Do not round up.</b> 56% and 6%; 68 of 70. If someone challenges the age of the study, agree with them: the finding has been replicated since, and the mechanism - leadership attention - has not changed.</p>`
});

SLIDES.push({
  k:'CONCEPT 1 &nbsp;·&nbsp; WHY THIS COMES FIRST', ov:'Why this comes first',
  t:`Everything else today is a tool inside this cycle.`,
  b:`
  <div class="grid g5" style="gap:14px;margin-top:2px">
    <div class="card st" data-s="1" style="padding:22px 20px"><div class="num">CONCEPT 2</div><div class="h4" style="margin-bottom:8px">Direction</div><div class="small">What the objectives are for.</div></div>
    <div class="card st" data-s="2" style="padding:22px 20px"><div class="num">CONCEPT 3</div><div class="h4" style="margin-bottom:8px">Strategy</div><div class="small">Where to aim, and what to stop.</div></div>
    <div class="card st" data-s="3" style="padding:22px 20px"><div class="num">CONCEPT 4</div><div class="h4" style="margin-bottom:8px">Objectives</div><div class="small">The commitment somebody owns.</div></div>
    <div class="card st" data-s="4" style="padding:22px 20px"><div class="num">CONCEPT 5</div><div class="h4" style="margin-bottom:8px">Scorecard</div><div class="small">Keeps four sides in balance.</div></div>
    <div class="card st" data-s="5" style="padding:22px 20px"><div class="num">CONCEPT 6</div><div class="h4" style="margin-bottom:8px">KPIs</div><div class="small">How progress is read.</div></div>
  </div>
  <div class="body st" data-s="6" style="margin-top:34px;color:#586B80">Without the cycle, those five become paperwork. I will say that again at 2:32, and you will know what it means.</div>`,
  notes:`<p><b>This slide is the map for the whole day.</b> Reveal the five, then say the closing line and move - do not explain each one, they get their own concept.</p>
  <p><b>Say:</b> "Six ideas in a fixed order, and the order is the argument. Direction without strategy is a poster. Strategy without objectives is an opinion. Objectives without a scorecard collapse into whichever number your manager shouts about. And KPIs without an objective are just reports."</p>
  <p><b>Plant the callback:</b> "At 2:32, in the capstone, you will build this chain on one page. If any link is missing, the page will show it."</p>`
});

SLIDES.push({
  k:'DRILL 1 &nbsp;·&nbsp; 8 MINUTES', ov:'Drill 1 · Activity or result',
  t:`Drill 1 — three things you did, rewritten as results.`,
  b:`
  <div class="timerwrap" data-min="8">
    <div class="ring">
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="176" fill="none" stroke="#EEF2F7" stroke-width="16"/>
        <circle class="p" cx="200" cy="200" r="176" fill="none" stroke="#14B8A6" stroke-width="16" stroke-linecap="round"/>
      </svg>
      <div class="digits"><div class="t">8:00</div><div class="u">remaining</div></div>
    </div>
    <div>
      <div class="rail" style="margin-bottom:8px">
        <div class="item on"><div class="n">4 min</div><div class="tx">Write three things you did last week. Rewrite each as a result: action verb, the result, who it was for.</div></div>
        <div class="item on"><div class="n">3 min</div><div class="tx">Mark the stage of the cycle your team handles worst, with one line of evidence.</div></div>
        <div class="item on"><div class="n">1 min</div><div class="tx">In pairs, read the one that was hardest. Your partner asks one question: who benefited?</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:20px;margin-top:18px">
        <div class="tbtns" style="margin:0">
          <button class="btn" data-act="start">Start timer</button>
          <button class="btn ghost" data-act="pause">Pause</button>
          <button class="btn ghost" data-act="reset">Reset</button>
        </div>
        <div class="small"><b>Artifact:</b> Worksheet 1</div>
      </div>
    </div>
  </div>`,
  notes:`<p><b>Start the timer and get out of the way.</b> Read over shoulders. You are looking for two things: statements that stayed as activity after the rewrite, and results with no beneficiary. Use one of each in the debrief without naming the author.</p>
  <p><b>The model to put on the flip chart:</b> "chased the client for missing reference files" becomes "unblocked three projects waiting on source files, so the delivery dates held".</p>
  <p><b>At four minutes:</b> announce the shift to the cycle question. <b>At one minute:</b> pairs.</p>
  <p><b>Do not rescue anyone.</b> The struggle to rewrite is the learning. If someone is stuck, ask "who benefited?" and walk away.</p>`
});

SLIDES.push({
  k:'DRILL 1 &nbsp;·&nbsp; DEBRIEF', ov:'Debrief 1',
  t:`Two questions. Two answers. Then we move.`,
  b:`
  <div style="max-width:1200px">
    <div style="display:flex;gap:34px;align-items:flex-start;margin-bottom:44px">
      <div class="num-badge teal" style="margin-top:6px">1</div>
      <div><div class="h2" style="font-size:40px">Which of your three was hardest to turn into a result, and why?</div></div>
    </div>
    <div style="display:flex;gap:34px;align-items:flex-start">
      <div class="num-badge teal" style="margin-top:6px">2</div>
      <div><div class="h2" style="font-size:40px">If a result has no beneficiary, is it a result at all?</div></div>
    </div>
  </div>`,
  notes:`<p><b>One minute, two answers, no more.</b> Take them from two different tables.</p>
  <p><b>Expected answers to question 1:</b> "the ones that are really admin", "the ones where I do not know what changed", "the ones where the client never told us". All three are useful - they show that the missing piece is usually information, not effort.</p>
  <p><b>Question 2 is the sharper one.</b> If nobody benefited, you were busy. That does not mean the work was worthless - internal maintenance counts - but it cannot be an objective, because nobody can judge it.</p>
  <p><b>Then move immediately.</b> Concept 2 starts at 0:22 and the clock does not care.</p>`
});

SLIDES.push({
  k:'CONCEPT 2 &nbsp;·&nbsp; 15 MIN', ov:'C2 opener',
  t:`Direction is the answer you give when someone asks: why this objective?`,
  b:`
  <div style="max-width:1300px">
    <div class="rule"></div>
    <div class="h1" style="font-size:56px;line-height:1.16">Direction is not a poster on the wall.<br><span style="color:#8496A8">It is the filter every later decision passes through.</span></div>
    <div class="grid g3" style="margin-top:44px;gap:20px">
      <div class="tile" style="padding:20px"><div class="small">An objective that does not serve the direction</div><div class="h4" style="margin-top:6px">is somebody's good idea.</div></div>
      <div class="tile" style="padding:20px"><div class="small">A KPI the direction does not care about</div><div class="h4" style="margin-top:6px">is a number optimized for nothing.</div></div>
      <div class="tile" style="padding:20px"><div class="small">A team with no direction</div><div class="h4" style="margin-top:6px">has eleven objectives and no focus.</div></div>
    </div>
  </div>`,
  notes:`<p><b>Say the first line and stop.</b> Then: "Every drill from here to the end of the day uses this filter. If you cannot pass it, the objective does not go on the scorecard."</p>
  <p><b>Why it comes second, not first:</b> Concept 1 told you what MBO is. Concept 2 tells you what the objectives are for. Without it, Concept 4 is a grammar exercise.</p>
  <p><b>The honest problem with most direction statements:</b> they are written to be agreeable. A direction you cannot disagree with cannot guide a decision. We fix that in Concept 3.</p>`
});

SLIDES.push({
  k:'CONCEPT 2 &nbsp;·&nbsp; MISSION AND VISION', ov:'Mission, vision, and the missing part',
  t:`Why we exist, where we are going, and what we chose to be good at.`,
  b:`
  <div style="display:flex;flex-direction:column;gap:14px;margin-top:2px">
    <div class="st" data-s="1" style="display:grid;grid-template-columns:180px 1fr;gap:26px;align-items:center;border:1px solid #E3E9F0;border-radius:13px;padding:24px 26px;background:#fff">
      <div class="eyebrow" style="color:#2563A6">Mission</div>
      <div><div class="h3" style="font-size:26px;line-height:1.3">We help organisations say the same thing, in the same voice, in every language their customers read.</div>
      <div class="small" style="margin-top:6px">Present tense. Who we serve and what we do for them.</div></div>
    </div>
    <div class="st" data-s="2" style="display:grid;grid-template-columns:180px 1fr;gap:26px;align-items:center;border:1px solid #E3E9F0;border-radius:13px;padding:24px 26px;background:#fff">
      <div class="eyebrow" style="color:#2563A6">Vision</div>
      <div><div class="h3" style="font-size:26px;line-height:1.3">The position TTG wants to hold in three to five years.</div>
      <div class="small" style="margin-top:6px">Future tense. Where we are going.</div></div>
    </div>
    <div class="st" data-s="3" style="display:grid;grid-template-columns:180px 1fr;gap:26px;align-items:center;border:1px solid #CFE6E2;border-radius:13px;padding:24px 26px;background:#F2FBF9">
      <div class="eyebrow" style="color:#0A7D71">The missing part</div>
      <div><div class="h3" style="font-size:26px;line-height:1.3">What the company has decided to be good at.</div>
      <div class="small" style="margin-top:6px">Most teams never hear this said out loud. It is the part that decides your objectives.</div></div>
    </div>
  </div>`,
  notes:`<p><b>Reveal all three, then make the point:</b> mission and vision are company-level and you cannot change them. The third line is the one your objectives live on.</p>
  <p><b>Ask:</b> "Who in this room can recite TTG's vision word for word?" Nobody. "Who can say which promise their team keeps?" Everybody. That second answer is what we are writing down today.</p>
  <p><b>Careful:</b> if TTG's vision statement is not in the room, do not invent one. Say: "Take the version from the company plan; if you cannot find it, use the four directions on the next slide as your working version and flag the gap to your manager."</p>`
});

SLIDES.push({
  k:'CONCEPT 2 &nbsp;·&nbsp; THE FOUR DIRECTIONS', ov:'The four directions',
  t:`Quality, speed, consistency, growth. Your department sits on one or two.`,
  b:`
  <div class="flipgrid" style="grid-template-columns:repeat(4,1fr);gap:18px;margin-top:2px">
    <div class="flip" style="height:290px"><div class="flip-in">
      <div class="face"><div class="L" style="font-size:30px">Quality</div><div><div class="hint">Tap for the measures</div></div></div>
      <div class="face b"><div><div class="t">Quality</div><div class="d">LQA score, error rates, complaints, terminology that holds across a project.</div></div><div class="hint" style="color:#7FD8CD">Direction 1</div></div>
    </div></div>
    <div class="flip" style="height:290px"><div class="flip-in">
      <div class="face"><div class="L" style="font-size:30px">Speed</div><div><div class="hint">Tap for the measures</div></div></div>
      <div class="face b"><div><div class="t">Speed</div><div class="d">Turnaround time, on-time delivery, query response time.</div></div><div class="hint" style="color:#7FD8CD">Direction 2</div></div>
    </div></div>
    <div class="flip" style="height:290px"><div class="flip-in">
      <div class="face"><div class="L" style="font-size:30px">Consistency</div><div><div class="hint">Tap for the measures</div></div></div>
      <div class="face b"><div><div class="t">Consistency</div><div class="d">Translation memory, termbases, style guides, the same term in every file.</div></div><div class="hint" style="color:#7FD8CD">Direction 3</div></div>
    </div></div>
    <div class="flip" style="height:290px"><div class="flip-in">
      <div class="face"><div class="L" style="font-size:30px">Growth</div><div><div class="hint">Tap for the measures</div></div></div>
      <div class="face b"><div><div class="t">Growth</div><div class="d">New accounts, new language pairs, new services: subtitling, MTPE, DTP.</div></div><div class="hint" style="color:#7FD8CD">Direction 4</div></div>
    </div></div>
  </div>
  <div class="body" style="margin-top:28px;color:#586B80">Pretending to sit on all four is how a team ends up with eleven objectives and no focus.</div>`,
  notes:`<p><b>Let them tap all four.</b> Then ask for a show of hands: "who is on quality? speed? consistency? growth?" The pattern in the room is the message - most delivery teams are on speed and quality, and growth is somebody else's.</p>
  <p><b>The cost of choosing:</b> naming one or two means you are explicitly not the other two this year. That is a decision, and it will be tested in Concept 3.</p>
  <p><b>Localization translation:</b> quality is LQA and error rates; speed is TAT and on-time delivery; consistency is TM, termbases and style guides; growth is new accounts and new services. Four directions, four different investment plans.</p>`
});

SLIDES.push({
  k:'CONCEPT 2 &nbsp;·&nbsp; THE FILTER', ov:'The three-question filter',
  t:`Three questions. Ten seconds. Keep, question, or stop.`,
  b:`
  <div class="split" style="gap:60px;align-items:center">
    <div class="rail">
      <div class="item on"><div class="n">01</div><div class="tx"><b>Does it serve a client or a promise we made?</b>If nobody outside the team notices, say so out loud.</div></div>
      <div class="item on"><div class="n">02</div><div class="tx"><b>Does it make us better at one of the four directions?</b>Name which one. "All of them" is not an answer.</div></div>
      <div class="item on"><div class="n">03</div><div class="tx"><b>Would we still do it if nobody asked us to report on it?</b>If no, the work is reporting, not direction.</div></div>
    </div>
    <div>
      <div class="tile bad" style="padding:26px">
        <div class="eyebrow" style="color:#AC3227;margin-bottom:10px">If question 3 is a no</div>
        <div class="h3" style="font-size:26px;line-height:1.3">It is reporting. Automate it, shorten it, or drop it.</div>
      </div>
      <div class="body" style="margin-top:22px;color:#586B80">Use this filter in every drill from here on, and in every conversation with your team next month.</div>
    </div>
  </div>`,
  notes:`<p><b>Run the filter on something in the room.</b> Ask for one recurring report or meeting. Apply the three questions out loud. It usually dies at question 3, and the room enjoys it.</p>
  <p><b>The point is not to cancel work.</b> The point is to separate the work that carries direction from the work that carries the appearance of control. Both exist; only one belongs on a scorecard.</p>
  <p><b>Say:</b> "You will use this on your own team next week, and someone will be annoyed. That is the filter working."</p>`
});

SLIDES.push({
  k:'DRILL 2 &nbsp;·&nbsp; 7 MINUTES', ov:'Drill 2 · The direction card',
  t:`Drill 2 — the direction card, one page.`,
  b:`
  <div class="timerwrap" data-min="7">
    <div class="ring">
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="176" fill="none" stroke="#EEF2F7" stroke-width="16"/>
        <circle class="p" cx="200" cy="200" r="176" fill="none" stroke="#14B8A6" stroke-width="16" stroke-linecap="round"/>
      </svg>
      <div class="digits"><div class="t">7:00</div><div class="u">remaining</div></div>
    </div>
    <div>
      <div class="rail" style="margin-bottom:8px">
        <div class="item on"><div class="n">2 min</div><div class="tx">Who your department serves, inside TTG and outside it, and the one promise you make to them.</div></div>
        <div class="item on"><div class="n">3 min</div><div class="tx">Choose one priority direction. Write the three things that must be true by year end for it to be real.</div></div>
        <div class="item on"><div class="n">2 min</div><div class="tx">Run three pieces of your current work through the filter. Mark each: keep, question, stop.</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:20px;margin-top:18px">
        <div class="tbtns" style="margin:0">
          <button class="btn" data-act="start">Start timer</button>
          <button class="btn ghost" data-act="pause">Pause</button>
          <button class="btn ghost" data-act="reset">Reset</button>
        </div>
        <div class="small"><b>Artifact:</b> Worksheet 2, the top row of your scorecard</div>
      </div>
    </div>
  </div>`,
  notes:`<p><b>The common failure is a promise nobody could break:</b> "we deliver excellent quality". Push for the promise a client could hold them to: "we return queries within four working hours", "no term reaches a client without an approved glossary entry".</p>
  <p><b>Circulate and push on exactly two things:</b> a promise that cannot be broken, and a direction choice of "all four".</p>
  <p><b>The stop list matters more than it looks.</b> It gets used again in Drill 3, where they have to write how they will actually stop one thing - whose approval, what date, what they say to the client.</p>`
});

SLIDES.push({
  k:'DRILL 2 &nbsp;·&nbsp; DEBRIEF', ov:'Debrief 2',
  t:`Two questions.`,
  b:`
  <div style="max-width:1200px">
    <div style="display:flex;gap:34px;align-items:flex-start;margin-bottom:44px">
      <div class="num-badge teal" style="margin-top:6px">1</div>
      <div><div class="h2" style="font-size:40px">Which of the four directions did you choose, and what did you give up by choosing it?</div></div>
    </div>
    <div style="display:flex;gap:34px;align-items:flex-start">
      <div class="num-badge teal" style="margin-top:6px">2</div>
      <div><div class="h2" style="font-size:40px">What did you mark stop, and what would it actually take to stop it?</div></div>
    </div>
  </div>`,
  notes:`<p><b>One minute.</b> Take one answer to each, from two tables.</p>
  <p><b>Question 1 is the real test of Concept 2.</b> If someone cannot say what they gave up, they have not chosen - they have described. Push once: "so what are you not doing this year?"</p>
  <p><b>Question 2 exposes the political reality.</b> Stopping something usually needs a manager's approval or a client conversation. That is why Concept 3 asks them to write the stopping plan, not just the stop list.</p>`
});

SLIDES.push({
  k:'CONCEPT 3 &nbsp;·&nbsp; 15 MIN', ov:'C3 opener',
  t:`If your strategy survives deleting any single sentence, it is not a strategy.`,
  b:`
  <div style="max-width:1300px">
    <div class="rule"></div>
    <div class="h1" style="font-size:56px;line-height:1.16">A strategy is a small set of choices that fit together,<br><span style="color:#8496A8">and that a colleague could disagree with.</span></div>
    <div class="split" style="margin-top:46px;gap:40px">
      <div class="tile bad" style="padding:24px"><div class="eyebrow" style="color:#AC3227;margin-bottom:8px">Not a strategy</div><div class="h4">"We will improve quality and speed while controlling cost."</div><div class="small" style="margin-top:8px">True of every department in the world. Costs nothing to say.</div></div>
      <div class="tile hot" style="padding:24px"><div class="eyebrow" style="color:#0A7D71;margin-bottom:8px">A strategy</div><div class="h4">"We will be the most reliable for regulated content, and we will stop bidding for rush marketing work."</div></div>
    </div>
  </div>`,
  notes:`<p><b>This is the concept people resist,</b> because a real strategy costs something and most teams are rewarded for agreeing with everyone.</p>
  <p><b>The test to teach:</b> delete a sentence. Does the strategy change? If it does not, the sentence was decoration.</p>
  <p><b>Second test:</b> could a neighbouring department disagree with it? If yes, it is a choice. If nobody could object, it is a description.</p>`
});

SLIDES.push({
  k:'CONCEPT 3 &nbsp;·&nbsp; THREE QUESTIONS', ov:'Three questions',
  t:`Where we play. How we win. What we stop.`,
  b:`
  <div class="grid g3" style="gap:20px;margin-top:2px">
    <div class="card st" data-s="1" style="padding:28px 24px">
      <div class="num">QUESTION 1</div>
      <div class="h3" style="margin-bottom:12px">Where do we play?</div>
      <div class="small" style="font-size:16.5px;line-height:1.5">Which clients, which languages, which service lines, which part of the workflow.</div>
    </div>
    <div class="card st" data-s="2" style="padding:28px 24px">
      <div class="num">QUESTION 2</div>
      <div class="h3" style="margin-bottom:12px">How do we win?</div>
      <div class="small" style="font-size:16.5px;line-height:1.5">What we are better at than the client's alternative: price, speed, quality, a niche, a technology we run better.</div>
    </div>
    <div class="card st" data-s="3" style="padding:28px 24px;border-color:#CFE6E2;background:linear-gradient(180deg,#F2FBF9,#fff 60%)">
      <div class="num">QUESTION 3</div>
      <div class="h3" style="margin-bottom:12px">What will we stop?</div>
      <div class="small" style="font-size:16.5px;line-height:1.5">The question that turns a plan into a strategy, and the one most teams skip.</div>
    </div>
  </div>
  <div class="body st" data-s="4" style="margin-top:32px;color:#586B80">A department that adds three priorities and removes none has not made a decision.</div>`,
  notes:`<p>Reveal in order. Spend most of the time on question 3 - it is the one nobody can answer.</p>
  <p><b>Ask:</b> "What did your department stop doing last year?" Usually silence. "Then what did it start doing? And with what capacity?" That is the arithmetic that makes the third question unavoidable.</p>
  <p><b>Note:</b> a stop list is not a wish list of things you dislike. It is a decision with a date and a person who agrees to it. Drill 3 makes them write that.</p>`
});

SLIDES.push({
  k:'CONCEPT 3 &nbsp;·&nbsp; THE TRADE-OFF', ov:'Match the strategy to the promise',
  t:`Three strategies, three promises. Match them.`,
  b:`
  <div class="matchwrap" style="margin-top:4px">
    <div class="mcol">
      <button class="mitem" data-pair="1">Fastest for small legal jobs</button>
      <button class="mitem" data-pair="2">Most reliable for regulated content</button>
      <button class="mitem" data-pair="3">Cheapest for high-volume marketing strings</button>
    </div>
    <div class="mcol">
      <button class="mitem" data-pair="2">Audit trail, LQA evidence, sign-off, and a reviewer who knows the sector</button>
      <button class="mitem" data-pair="3">Automation, templates, and a vendor bench that answers at night</button>
      <button class="mitem" data-pair="1">Twenty-four hour turnaround on a 1,500-word filing, no review cycle</button>
    </div>
  </div>
  <div class="body" style="margin-top:32px;color:#586B80">Choose one for an account, and the other two are off the table. You cannot promise four hours on a file that needs a glossary, a review and a sign-off.</div>`,
  notes:`<p><b>How to run it:</b> click a strategy on the left, then its promise on the right. A wrong pair shakes and stays put.</p>
  <p><b>After the match, ask the real question:</b> "Which of these three does TTG actually sell to its biggest client? And is that what the team is measured on?" The mismatch between the sold strategy and the measured strategy is usually the biggest finding of the day.</p>
  <p><b>The trade-off is the teaching:</b> these three need different teams, different vendor benches and different KPIs. Choosing the second rules out the first. Saying that out loud to a client is what makes the strategy usable.</p>
  <p><b>If someone argues you can do all three:</b> agree that you can do all three for different accounts, and then ask which one this team is built for this year.</p>`
});

SLIDES.push({
  k:'CONCEPT 3 &nbsp;·&nbsp; FIT', ov:'Fit',
  t:`The choices, the money and the measures have to point the same way.`,
  b:`
  <div class="mx" style="grid-template-columns:1.1fr 1.6fr 1.6fr;font-size:16px">
    <div class="c h">Where the money goes</div><div class="c h">Strategy: quality for regulated clients</div><div class="c h">Strategy: speed for small jobs</div>
    <div class="c r">Process investment</div><div class="c">Terminology, review, reviewer calibration</div><div class="c">Templates, automation, workflow shortcuts</div>
    <div class="c r">People investment</div><div class="c">Subject-matter linguists</div><div class="c">A bench that covers nights and weekends</div>
    <div class="c r">Commercial story</div><div class="c">Audit trails and LQA evidence</div><div class="c">A published turnaround promise</div>
  </div>
  <div class="split" style="margin-top:30px;gap:40px">
    <div class="body" style="color:#586B80">Choosing one strategy and funding the other is how a department ends up mediocre at both.</div>
    <div class="tile accent" style="padding:18px 22px"><div class="small" style="color:#0A7D71"><b>This is why the scorecard comes next.</b> It is the tool that shows whether the money and the measures match the choice.</div></div>
  </div>`,
  notes:`<p><b>Read one column at a time, left to right.</b> "If you choose quality for regulated clients, your process money goes into terminology and calibration, your people money goes into subject-matter linguists, and your commercial story goes into audit trails."</p>
  <p><b>Then the second column,</b> and let the room see that the same money cannot do both.</p>
  <p><b>The diagnostic question for their own department:</b> "Which column does your budget look like?" Most teams fund the speed column and sell the quality column. That is the gap the scorecard will expose in Concept 5.</p>`
});

SLIDES.push({
  k:'DRILL 3 &nbsp;·&nbsp; 7 MINUTES', ov:'Drill 3 · Choices and trade-offs',
  t:`Drill 3 — two choices, one trade-off, one stop.`,
  b:`
  <div class="timerwrap" data-min="7">
    <div class="ring">
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="176" fill="none" stroke="#EEF2F7" stroke-width="16"/>
        <circle class="p" cx="200" cy="200" r="176" fill="none" stroke="#14B8A6" stroke-width="16" stroke-linecap="round"/>
      </svg>
      <div class="digits"><div class="t">7:00</div><div class="u">remaining</div></div>
    </div>
    <div>
      <div class="rail" style="margin-bottom:8px">
        <div class="item on"><div class="n">3 min</div><div class="tx">Two choices: where we play, how we win. One sentence each, specific enough that a colleague could disagree.</div></div>
        <div class="item on"><div class="n">2 min</div><div class="tx">The trade-off: what this makes harder or impossible, and who will be unhappy about it.</div></div>
        <div class="item on"><div class="n">1 min</div><div class="tx">One stop-list item: whose approval, what date, what you will say to the client or the team.</div></div>
        <div class="item on"><div class="n">1 min</div><div class="tx">In pairs. Your partner says either "I could disagree with that" or "that is a description, not a choice".</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:20px;margin-top:16px">
        <div class="tbtns" style="margin:0">
          <button class="btn" data-act="start">Start timer</button>
          <button class="btn ghost" data-act="pause">Pause</button>
          <button class="btn ghost" data-act="reset">Reset</button>
        </div>
        <div class="small"><b>Artifact:</b> Worksheet 3</div>
      </div>
    </div>
  </div>`,
  notes:`<p><b>Watch for choices that cannot be disagreed with:</b> "we will improve quality and speed while controlling cost". That is a description of every department in the world. Ask which of the three they would sacrifice first, and write the answer down.</p>
  <p><b>The trade-off line is where the learning happens.</b> Most participants can write a choice; few can name who will be unhappy about it.</p>
  <p><b>If someone has no stop item:</b> send them back to the filter from Concept 2 - something in their week passed question 3 with a no.</p>`
});

SLIDES.push({
  k:'DRILL 3 &nbsp;·&nbsp; DEBRIEF', ov:'Debrief 3',
  t:`Two questions.`,
  b:`
  <div style="max-width:1250px">
    <div style="display:flex;gap:34px;align-items:flex-start;margin-bottom:44px">
      <div class="num-badge teal" style="margin-top:6px">1</div>
      <div><div class="h2" style="font-size:38px">Which of your two choices would your manager disagree with, and why is that a good sign?</div></div>
    </div>
    <div style="display:flex;gap:34px;align-items:flex-start">
      <div class="num-badge teal" style="margin-top:6px">2</div>
      <div><div class="h2" style="font-size:38px">What is on your stop list, and who has to agree before it stops?</div></div>
    </div>
  </div>`,
  notes:`<p><b>One minute.</b> Two answers.</p>
  <p><b>Question 1 usually produces nervous laughter.</b> That is the point: a choice your manager would push back on is a choice with content. A choice nobody would notice is a slogan.</p>
  <p><b>Question 2 exposes the approval chain.</b> Note the answers on the flip chart - they become the first line of the 90-day plan at the close.</p>`
});

SLIDES.push({
  k:'CONCEPT 4 &nbsp;·&nbsp; 20 MIN', ov:'C4 opener',
  t:`An objective a stranger could not measure is a hope with a date on it.`,
  b:`
  <div style="max-width:1300px">
    <div class="rule"></div>
    <div class="h1" style="font-size:56px;line-height:1.16">Direction and strategy belong to the department.<br><span style="color:#8496A8">The objective belongs to a person.</span></div>
    <div class="split" style="margin-top:44px;gap:40px">
      <div class="tile bad" style="padding:24px"><div class="eyebrow" style="color:#AC3227;margin-bottom:8px">Direction</div><div class="h4">"Reduce rework on the legal accounts."</div><div class="small" style="margin-top:8px">True, useful, and impossible to fail.</div></div>
      <div class="tile hot" style="padding:24px"><div class="eyebrow" style="color:#0A7D71;margin-bottom:8px">Objective</div><div class="h4">"Reduce the rework rate on the three legal accounts from 7% to 3% by 30 June 2027."</div></div>
    </div>
  </div>`,
  notes:`<p><b>Say the line, then point at the two boxes:</b> "The left one is a direction. The right one is a commitment somebody can be held to. Today we are writing the right one."</p>
  <p><b>Doran published SMART in 1981</b> as a practical quality test, and it has survived because it catches the same four failures over and over. The five criteria are next.</p>
  <p><b>Set the expectation:</b> eleven minutes of drill after eight minutes of teaching. This is the longest drill in the concepts because this is the skill they will use every year.</p>`
});

SLIDES.push({
  k:'CONCEPT 4 &nbsp;·&nbsp; SMART', ov:'The five criteria',
  t:`Five criteria. Four of them are about someone else being able to check you.`,
  b:`
  <div class="tbl" style="margin-top:2px">
    <table class="tbl tight">
      <tr><th style="width:150px">Criterion</th><th>What it means, and how it sounds at TTG</th></tr>
      <tr><td>Specific</td><td>One clear result, not a direction. <span style="color:#8496A8">"Reduce rework on the legal accounts"</span> is a direction; <span style="color:#0F294A">"reduce the rework rate on the three legal accounts from 7% to 3%"</span> is specific.</td></tr>
      <tr><td>Measurable</td><td>LQA score, on-time delivery percentage, average TAT in working days, queries answered within four working hours, FQA defects per hundred pages.</td></tr>
      <tr><td>Achievable</td><td>Ninety-nine percent on-time delivery from a standing 88%, with the same team, is not achievable and will be ignored.</td></tr>
      <tr><td>Relevant</td><td>Connected to the direction and the strategy choice from Concepts 2 and 3.</td></tr>
      <tr><td>Time-bound</td><td>A date someone can put in a calendar. <span style="color:#0F294A">"By 30 June 2027"</span>, not "during the year".</td></tr>
    </table>
  </div>`,
  src:'<b>Source:</b> Doran, G. T. (1981). There\'s a S.M.A.R.T. way to write management\'s goals and objectives. <i>Management Review</i>, 70(11), 35–36.',
  notes:`<p><b>Walk the table in 90 seconds,</b> one row each, and do not elaborate. The drill teaches it better than the slide.</p>
  <p><b>On Achievable:</b> this is the criterion that saves credibility. A target the team knows is impossible is worse than no target, because it teaches them that the system is theatre.</p>
  <p><b>On Relevant:</b> point back to Concept 3 - relevant means it serves a choice they made, not that it feels related.</p>
  <p><b>If the room already writes SMART objectives</b> (you scanned the pre-test), skip to the four-part sentence and give the time to the drill.</p>`
});

SLIDES.push({
  k:'CONCEPT 4 &nbsp;·&nbsp; THE SENTENCE', ov:'Build the sentence',
  t:`Four parts: verb, result, amount, date. Build one.`,
  b:`
  <div class="builder" style="margin-top:4px">
    <div class="slots">
      <div class="slot empty" data-ph="Verb">Verb</div><div class="slot plus">+</div>
      <div class="slot empty" data-ph="Result">Result</div><div class="slot plus">+</div>
      <div class="slot empty" data-ph="Amount">Amount</div><div class="slot plus">+</div>
      <div class="slot empty" data-ph="Date">Date</div>
    </div>
    <div class="pool">
      <button class="chip">Reduce</button>
      <button class="chip">Improve</button>
      <button class="chip">the average turnaround time for 1,500-word legal files</button>
      <button class="chip">from five working days to three</button>
      <button class="chip">by 30 June 2027</button>
      <button class="chip">during the year</button>
    </div>
  </div>
  <div class="grid g2" style="margin-top:36px;gap:26px">
    <div class="small"><b style="color:#0F294A">Two chips are traps.</b> "Improve" has no finish line. "During the year" has no date. Leave them in the pool.</div>
    <div class="small"><b style="color:#0F294A">Read it out loud.</b> If it sounds like something you would say to a client, it is ready.</div>
  </div>`,
  notes:`<p><b>Build it with the room,</b> not for them. Ask a volunteer to place the chips. Wrong placements are useful.</p>
  <p><b>Every objective in this room today gets written in that order.</b> Verb, result, amount, date. It is mechanical on purpose - the mechanics free the thinking.</p>
  <p><b>Banned verbs, write them on the flip chart:</b> improve, support, ensure, help, coordinate, monitor, know, understand, follow up. None of them can be measured. Replace with reduce, raise, cut, deliver, close, launch, calibrate, clear.</p>`
});

SLIDES.push({
  k:'CONCEPT 4 &nbsp;·&nbsp; SMARTER', ov:'SMARTER',
  t:`Two more letters, for what happens after you write it.`,
  b:`
  <div class="split" style="gap:44px;align-items:start">
    <div class="grid g2" style="gap:18px">
      <div class="card" style="padding:26px"><div class="num-badge teal" style="margin-bottom:16px">E</div><div class="h4" style="margin-bottom:8px">Evaluated</div><div class="small">Progress is reviewed during the period, not only at the end.</div></div>
      <div class="card" style="padding:26px"><div class="num-badge teal" style="margin-bottom:16px">R</div><div class="h4" style="margin-bottom:8px">Reviewed</div><div class="small">The objective itself is revisited if circumstances change fundamentally.</div></div>
    </div>
    <div>
      <div class="eyebrow" style="margin-bottom:12px">Examples of a fundamental change</div>
      <div class="rail">
        <div class="item on"><div class="n">—</div><div class="tx">The client leaves, or the account is sold.</div></div>
        <div class="item on"><div class="n">—</div><div class="tx">A vendor collapses and the bench cannot be rebuilt.</div></div>
        <div class="item on"><div class="n">—</div><div class="tx">The service is discontinued, or merged into another team.</div></div>
      </div>
      <div class="small" style="margin-top:18px;color:#586B80">A difficult year is not a fundamental change. A different world is.</div>
    </div>
  </div>`,
  notes:`<p><b>The distinction to protect:</b> Reviewed does not mean "we change the target when we are behind". It means the objective is reopened when the conditions it assumed no longer exist.</p>
  <p><b>Say:</b> "If you reopen a target every time it gets hard, you have taught your team that targets are negotiable. If you never reopen one, you have taught them that the system is deaf."</p>
  <p><b>Put the rule in the agreement:</b> who can change a target, on what evidence, and by when. That is one line in the department scorecard's header.</p>`
});

SLIDES.push({
  k:'CONCEPT 4 &nbsp;·&nbsp; THE FIVE ILLNESSES', ov:'The five illnesses',
  t:`Five illnesses. Tap each for the treatment.`,
  b:`
  <div class="revgrid" style="grid-template-columns:repeat(5,1fr);gap:14px;margin-top:2px">
    <div class="rev" style="min-height:230px"><div class="q">01<br><br><b style="color:#0F294A;font-size:17px">Vague</b><br><br>"Follow up on client queries."</div><div class="a"><div class="h4" style="margin-bottom:8px">Treatment</div><div class="small">Name the result and the amount: queries answered within four working hours, 90% of the time.</div></div></div>
    <div class="rev" style="min-height:230px"><div class="q">02<br><br><b style="color:#0F294A;font-size:17px">Compound</b><br><br>Two results in one sentence.</div><div class="a"><div class="h4" style="margin-bottom:8px">Treatment</div><div class="small">Split it. One objective, one result, one weight. A compound objective hides the half that is failing.</div></div></div>
    <div class="rev" style="min-height:230px"><div class="q">03<br><br><b style="color:#0F294A;font-size:17px">Open-ended</b><br><br>No deadline.</div><div class="a"><div class="h4" style="margin-bottom:8px">Treatment</div><div class="small">Pick the day. "During the year" and "Q3" are both ways of not committing.</div></div></div>
    <div class="rev" style="min-height:230px"><div class="q">04<br><br><b style="color:#0F294A;font-size:17px">Activity as result</b><br><br>"Deliver the terminology workshop."</div><div class="a"><div class="h4" style="margin-bottom:8px">Treatment</div><div class="small">Ask "so what?". The workshop exists so that termbase coverage reaches 95% of active accounts.</div></div></div>
    <div class="rev" style="min-height:230px"><div class="q">05<br><br><b style="color:#0F294A;font-size:17px">No baseline</b><br><br>A target with no starting point.</div><div class="a"><div class="h4" style="margin-bottom:8px">Treatment</div><div class="small">Measure first, even roughly, and write the source next to the number.</div></div></div>
  </div>
  <div class="body" style="margin-top:26px;color:#586B80">You will use these five names in the drill. "A bit vague" is not a diagnosis; "vague, no amount, treatment is a percentage and a date" is.</div>`,
  notes:`<p><b>Insist on the names.</b> The drill only works if the room uses the same five words: vague, compound, open-ended, activity as result, no baseline.</p>
  <p><b>Illness 4 is the most common in localization teams,</b> because our work is full of legitimate activities: reviews, QA passes, glossary updates, vendor calls. Run the "so what?" chain live on one of them.</p>
  <p><b>Illness 5 is the one that ruins the review later.</b> Without a baseline the target is a guess, and the monthly meeting becomes a debate about the number rather than about the work.</p>`
});

SLIDES.push({
  k:'CONCEPT 4 &nbsp;·&nbsp; WEIGHTS', ov:'Weights',
  t:`Weights are where the strategy shows up in the appraisal.`,
  b:`
  <div style="margin-top:10px">
    <div style="display:flex;height:78px;border-radius:11px;overflow:hidden;border:1px solid #E3E9F0">
      <div style="width:40%;background:#0F294A;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:600">40%</div>
      <div style="width:30%;background:#2563A6;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:600">30%</div>
      <div style="width:20%;background:#14B8A6;color:#04322D;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:600">20%</div>
      <div style="width:10%;background:#CFDBE8;color:#3B4F66;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:600">10%</div>
    </div>
    <div class="grid g4" style="margin-top:16px;gap:14px">
      <div class="small">Rework rate on the legal accounts</div>
      <div class="small">On-time delivery</div>
      <div class="small">Query response time</div>
      <div class="small">Glossary coverage</div>
    </div>
  </div>
  <div class="split" style="margin-top:36px;gap:40px">
    <div class="body" style="color:#586B80">Weights total 100%. At the end of the period the achievement percentage is multiplied by the weight, so a minor objective cannot count as much as the one the strategy depends on.</div>
    <div class="tile accent" style="padding:18px 22px"><div class="small" style="color:#0A7D71"><b>If everything weighs the same, nothing is a priority.</b></div></div>
  </div>`,
  notes:`<p><b>Show the arithmetic once:</b> "If you hit the 40% objective at 100% and miss the 10% one entirely, your score is 40 plus 27 plus 18 plus 0 - which is 85, not 75. The weighting decides what a good year looks like before the year starts."</p>
  <p><b>The strategic point:</b> the weight is the only place where the strategy choice from Concept 3 becomes visible in the appraisal. If your quality objective weighs 10% and your volume objective weighs 40%, you have told the team what you actually value.</p>
  <p><b>Keep the set small:</b> two to four objectives. Eleven objectives with weights is a report, not a priority.</p>`
});

SLIDES.push({
  k:'DRILL 4 &nbsp;·&nbsp; 11 MINUTES', ov:'Drill 4 · The goal doctor',
  t:`Drill 4 — the goal doctor. Diagnose, then rewrite.`,
  b:`
  <div class="timerwrap" data-min="11">
    <div class="ring">
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="176" fill="none" stroke="#EEF2F7" stroke-width="16"/>
        <circle class="p" cx="200" cy="200" r="176" fill="none" stroke="#14B8A6" stroke-width="16" stroke-linecap="round"/>
      </svg>
      <div class="digits"><div class="t">11:00</div><div class="u">remaining</div></div>
    </div>
    <div>
      <div class="rail" style="margin-bottom:8px">
        <div class="item on"><div class="n">4 min</div><div class="tx">Write two objectives from your Concept 3 choices. Four-part sentence. Give each one a weight.</div></div>
        <div class="item on"><div class="n">4 min</div><div class="tx">In threes, diagnose each other's objectives using the five illness names. Write the diagnosis; do not rewrite.</div></div>
        <div class="item on"><div class="n">2 min</div><div class="tx">Rewrite your own two using the diagnosis. Check the weights total 100% across your set.</div></div>
        <div class="item on"><div class="n">1 min</div><div class="tx">Two volunteers read a before and an after. The room judges difficulty and realism.</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:20px;margin-top:16px">
        <div class="tbtns" style="margin:0">
          <button class="btn" data-act="start">Start timer</button>
          <button class="btn ghost" data-act="pause">Pause</button>
          <button class="btn ghost" data-act="reset">Reset</button>
        </div>
        <div class="small"><b>Artifact:</b> Worksheet 4, two scored objectives</div>
      </div>
    </div>
  </div>`,
  notes:`<p><b>Insist on the illness names.</b> "It is a bit vague" is not a diagnosis; "vague, no amount, the treatment is a percentage and a date" is. Keep moving: the value is in the number of objectives diagnosed, not the depth of any one.</p>
  <p><b>The rule that makes the peer review work:</b> diagnose, do not rewrite. If you rewrite someone else's objective you take ownership of it, and they learn nothing.</p>
  <p><b>At four minutes</b> call the switch to threes. <b>At eight</b> call the rewrite. <b>At ten</b> take two volunteers.</p>
  <p><b>These two objectives go straight onto the scorecard in Concept 5</b> - say that now so they write something they can carry.</p>`
});

SLIDES.push({
  k:'DRILL 4 &nbsp;·&nbsp; DEBRIEF', ov:'Debrief 4',
  t:`Two questions.`,
  b:`
  <div style="max-width:1250px">
    <div style="display:flex;gap:34px;align-items:flex-start;margin-bottom:44px">
      <div class="num-badge teal" style="margin-top:6px">1</div>
      <div><div class="h2" style="font-size:38px">Which illness appeared most often in the room?</div></div>
    </div>
    <div style="display:flex;gap:34px;align-items:flex-start">
      <div class="num-badge teal" style="margin-top:6px">2</div>
      <div><div class="h2" style="font-size:38px">Which of your two would you defend in front of the team that has to hit it, and which one would you not?</div></div>
    </div>
  </div>`,
  notes:`<p><b>One minute.</b> Count the illnesses out loud on the flip chart as they are named - the tally is more persuasive than the advice.</p>
  <p><b>Question 2 is the honest one.</b> It usually produces "the second one, because I invented the number". That is the baseline problem showing itself before Concept 6, which is exactly where you want it.</p>
  <p><b>Bridge to Concept 5:</b> "You now have objectives. In the next twenty minutes you will find out that a good objective set is not a list - it is a chain."</p>`
});

SLIDES.push({
  k:'CONCEPT 5 &nbsp;·&nbsp; 20 MIN', ov:'C5 opener',
  t:`A team that measures one thing gets only that thing.`,
  b:`
  <div style="max-width:1320px">
    <div class="rule"></div>
    <div class="h1" style="font-size:54px;line-height:1.16">A team that measures one thing gets only that thing,<br><span style="color:#8496A8">and usually at the expense of the other three.</span></div>
    <div class="body" style="margin-top:40px;color:#586B80;max-width:960px">The balanced scorecard, published by Kaplan and Norton in 1996, asks a department to describe its work in four perspectives at once, and to show how the four produce each other.</div>
  </div>`,
  src:'<b>Source:</b> Kaplan, R. S. &amp; Norton, D. P. (1996). <i>The Balanced Scorecard: Translating Strategy into Action</i>. Harvard Business School Press.',
  notes:`<p><b>Say the line and then give the local version:</b> "If your team is measured only on on-time delivery, you will get on-time delivery and you will lose quality. Not because people are careless, but because attention follows measurement."</p>
  <p><b>Why it is called balanced:</b> it is not four boxes of equal importance. It is a check that no single side is being improved by damaging another.</p>
  <p><b>Keep the promise modest:</b> one objective per perspective is enough for a department. Sixteen is a report nobody reads.</p>`
});

SLIDES.push({
  k:'CONCEPT 5 &nbsp;·&nbsp; THE FOUR PERSPECTIVES', ov:'The four perspectives',
  t:`Four views. Four different questions.`,
  b:`
  <div class="grid g2" style="gap:18px;margin-top:2px">
    <div class="card st" data-s="1" style="padding:26px 28px">
      <div class="num">PERSPECTIVE 1</div>
      <div class="h3" style="margin-bottom:10px">Financial, or value</div>
      <div class="small" style="font-size:16px;margin-bottom:12px">What does this department contribute that pays for it?</div>
      <div class="small" style="color:#8496A8">Margin per project · cost per word · revenue from a service line · utilization of billable hours</div>
    </div>
    <div class="card st" data-s="2" style="padding:26px 28px">
      <div class="num">PERSPECTIVE 2</div>
      <div class="h3" style="margin-bottom:10px">Customer</div>
      <div class="small" style="font-size:16px;margin-bottom:12px">What does the client experience?</div>
      <div class="small" style="color:#8496A8">On-time delivery · LQA score on their content · query response time · satisfaction · retention · escalations</div>
    </div>
    <div class="card st" data-s="3" style="padding:26px 28px">
      <div class="num">PERSPECTIVE 3</div>
      <div class="h3" style="margin-bottom:10px">Internal process</div>
      <div class="small" style="font-size:16px;margin-bottom:12px">What must we do well inside, to deliver that experience?</div>
      <div class="small" style="color:#8496A8">Translation, revision and review · glossary lock before start · DTP and FQA · handover quality · rework loops</div>
    </div>
    <div class="card st" data-s="4" style="padding:26px 28px">
      <div class="num">PERSPECTIVE 4</div>
      <div class="h3" style="margin-bottom:10px">Learning and growth</div>
      <div class="small" style="font-size:16px;margin-bottom:12px">What must we build in our people and tools?</div>
      <div class="small" style="color:#8496A8">Linguist competence · termbase coverage · TMS and CAT skills · vendor bench depth · reviewer calibration</div>
    </div>
  </div>`,
  notes:`<p>Reveal one per click, and at each one ask: "Who in this room could fill this today?" The honest pattern is that delivery teams fill customer and process easily, and struggle with financial and learning.</p>
  <p><b>Learning and growth is the one people skip,</b> and it is the only perspective a team leader can change this quarter without permission from anyone. Make that point loudly - it is the most useful sentence in this concept.</p>
  <p><b>Localization translation:</b> financial is cost per word and margin; customer is on-time delivery and LQA; process is glossary lock, review, DTP, FQA; learning is competence, termbase coverage and reviewer calibration.</p>`
});

SLIDES.push({
  k:'CONCEPT 5 &nbsp;·&nbsp; CAUSE AND EFFECT', ov:'Cause and effect',
  t:`Read the chain upward. Downward it becomes a list of excuses.`,
  b:`
  <div style="display:grid;grid-template-columns:64px 1fr;gap:26px;margin-top:2px;align-items:stretch">
    <div style="position:relative">
      <div style="position:absolute;left:29px;top:12px;bottom:12px;width:2px;background:linear-gradient(180deg,#14B8A6,#0F294A)"></div>
      <div style="position:absolute;left:24px;top:4px;width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:10px solid #14B8A6"></div>
    </div>
    <div style="display:flex;flex-direction:column;gap:11px">
      <div class="st" data-s="4" style="border:1px solid #E3E9F0;border-radius:12px;padding:17px 22px;background:#0F294A;color:#fff">
        <div style="font-size:11.5px;letter-spacing:.15em;opacity:.6;font-weight:700;margin-bottom:4px">FINANCIAL</div>
        <div style="font-size:19px;font-weight:600">The client experience produces the money.</div></div>
      <div class="st" data-s="3" style="border:1px solid #E3E9F0;border-radius:12px;padding:17px 22px;background:#17457A;color:#fff">
        <div style="font-size:11.5px;letter-spacing:.15em;opacity:.65;font-weight:700;margin-bottom:4px">CUSTOMER</div>
        <div style="font-size:19px;font-weight:600">A better process produces the client experience.</div></div>
      <div class="st" data-s="2" style="border:1px solid #E3E9F0;border-radius:12px;padding:17px 22px;background:#2563A6;color:#fff">
        <div style="font-size:11.5px;letter-spacing:.15em;opacity:.75;font-weight:700;margin-bottom:4px">INTERNAL PROCESS</div>
        <div style="font-size:19px;font-weight:600">Better skills and tools improve the process.</div></div>
      <div class="st" data-s="1" style="border:1px solid #CFE6E2;border-radius:12px;padding:17px 22px;background:#F2FBF9">
        <div style="font-size:11.5px;letter-spacing:.15em;color:#0A7D71;font-weight:700;margin-bottom:4px">LEARNING AND GROWTH</div>
        <div style="font-size:19px;font-weight:600;color:#0F294A">The only level you can change this quarter without anyone's permission.</div></div>
    </div>
  </div>
  <div class="body st" data-s="5" style="margin-top:24px;color:#586B80">Read it downward and you get: no budget, so no training, so no quality, so no clients. Same chain, opposite direction.</div>`,
  notes:`<p><b>Build it from the bottom up,</b> one click at a time, and say the verb each time: enables, produces, pays for.</p>
  <p><b>The downward reading is the trap</b> and everyone recognises it: "we cannot train because there is no budget, and there is no budget because quality is poor." That is a closed loop with no door. The upward reading has a door, and it is learning and growth.</p>
  <p><b>The test you will use in the drill:</b> "If the learning objective failed, which of the other three would you lose first?" If the answer is none, the scorecard is a list, not a chain.</p>`
});

SLIDES.push({
  k:'CONCEPT 5 &nbsp;·&nbsp; ONE COMPANY, MANY DEPARTMENTS', ov:'Derived scorecards',
  t:`A department scorecard is derived from the company's. Not invented beside it.`,
  b:`
  <div style="display:flex;flex-direction:column;gap:0;margin-top:2px">
    <div style="display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:center;background:#0F294A;color:#fff;border-radius:12px;padding:20px 24px">
      <div style="font-size:11.5px;letter-spacing:.15em;opacity:.6;font-weight:700">COMPANY · CUSTOMER</div>
      <div style="font-size:20px;font-weight:600">Raise the average LQA score across enterprise accounts.</div>
    </div>
    <div style="display:flex;align-items:center;gap:14px;padding:10px 0 10px 220px">
      <div style="width:2px;height:26px;background:#14B8A6"></div>
      <div class="small" style="color:#0A7D71;font-weight:600">delivered by</div>
    </div>
    <div style="display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:center;background:#F2FBF9;border:1px solid #CFE6E2;border-radius:12px;padding:20px 24px">
      <div style="font-size:11.5px;letter-spacing:.15em;color:#0A7D71;font-weight:700">QA · INTERNAL PROCESS</div>
      <div style="font-size:20px;font-weight:600;color:#0F294A">Calibrate 100% of reviewers on the error taxonomy by March.</div>
    </div>
  </div>
  <div class="split" style="margin-top:32px;gap:40px">
    <div class="body" style="color:#586B80">The QA calibration objective is how the company's customer objective actually gets delivered. That is the link the department build tests.</div>
    <div class="tile warn" style="padding:18px 22px"><div class="small" style="color:#A9690A"><b>A scorecard that cannot name the company objective it feeds is a private hobby.</b></div></div>
  </div>`,
  notes:`<p><b>This is the answer to "but we are only one department".</b> Show the chain: the company cannot raise LQA scores directly; QA can, by calibrating reviewers.</p>
  <p><b>Ask each table to name one company objective their department feeds.</b> Take three. Where someone cannot, that is a finding, not a failure - mark it with a question mark and keep it visible in the drill.</p>
  <p><b>In the department build at 2:02,</b> this link is acceptance criterion 1. Say so now, so it is not a surprise later.</p>`
});

SLIDES.push({
  k:'DRILL 5 &nbsp;·&nbsp; 11 MINUTES', ov:'Drill 5 · Four perspectives',
  t:`Drill 5 — one objective per perspective, with the arrows.`,
  b:`
  <div class="timerwrap" data-min="11">
    <div class="ring">
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="176" fill="none" stroke="#EEF2F7" stroke-width="16"/>
        <circle class="p" cx="200" cy="200" r="176" fill="none" stroke="#14B8A6" stroke-width="16" stroke-linecap="round"/>
      </svg>
      <div class="digits"><div class="t">11:00</div><div class="u">remaining</div></div>
    </div>
    <div>
      <div class="rail" style="margin-bottom:8px">
        <div class="item on"><div class="n">5 min</div><div class="tx">One objective in each perspective. Start with internal process - your Drill 4 objectives probably belong there.</div></div>
        <div class="item on"><div class="n">3 min</div><div class="tx">Draw the arrows: which learning objective makes which process objective possible, and so on up.</div></div>
        <div class="item on"><div class="n">2 min</div><div class="tx">Write the company objective each of your four feeds. If you cannot name one, mark it with a question mark and keep it visible.</div></div>
        <div class="item on"><div class="n">1 min</div><div class="tx">Two participants read their chain aloud, bottom to top. The room checks the arrows.</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:20px;margin-top:16px">
        <div class="tbtns" style="margin:0">
          <button class="btn" data-act="start">Start timer</button>
          <button class="btn ghost" data-act="pause">Pause</button>
          <button class="btn ghost" data-act="reset">Reset</button>
        </div>
        <div class="small"><b>Artifact:</b> Worksheet 5, a four-perspective draft</div>
      </div>
    </div>
  </div>`,
  notes:`<p><b>The common failure is four unrelated objectives with no arrows.</b> Ask one question: "if the learning objective failed, which of the other three would you lose first?" If the answer is none, the scorecard is a list.</p>
  <p><b>Start them in internal process.</b> Their Drill 4 objectives are usually process objectives, so the page gets a real first line instead of a blank grid.</p>
  <p><b>Watch for the financial perspective</b> - it is the one most team leaders cannot fill, and the honest answer is often "we do not see margin". That is a finding for their manager, not a failure of the drill.</p>
  <p><b>This page becomes the department scorecard at 2:02.</b> Say it, so they keep it.</p>`
});

SLIDES.push({
  k:'DRILL 5 &nbsp;·&nbsp; DEBRIEF', ov:'Debrief 5',
  t:`Two questions.`,
  b:`
  <div style="max-width:1250px">
    <div style="display:flex;gap:34px;align-items:flex-start;margin-bottom:44px">
      <div class="num-badge teal" style="margin-top:6px">1</div>
      <div><div class="h2" style="font-size:38px">Which perspective was hardest to fill, and what does that tell you about how your department is measured today?</div></div>
    </div>
    <div style="display:flex;gap:34px;align-items:flex-start">
      <div class="num-badge teal" style="margin-top:6px">2</div>
      <div><div class="h2" style="font-size:38px">If your learning objective failed, which of the other three would you lose first?</div></div>
    </div>
  </div>`,
  notes:`<p><b>One minute.</b> Question 1 usually produces "financial" or "learning" - both are useful, because they show the department is measured on the two perspectives its manager can see.</p>
  <p><b>Question 2 is the quality test for the chain.</b> If nobody can answer it, the four objectives are four separate projects. That is the diagnosis the department build will fix.</p>
  <p><b>Then move to KPIs.</b> "You have objectives on four perspectives. Now every one of them needs a number a colleague could calculate without asking you."</p>`
});

SLIDES.push({
  k:'CONCEPT 6 &nbsp;·&nbsp; 20 MIN', ov:'C6 opener',
  t:`Objective, indicator, target. Three different things.`,
  b:`
  <div class="grid g3" style="gap:20px;margin-top:2px">
    <div class="card" style="padding:30px 26px">
      <div class="num">THE DESTINATION</div>
      <div class="h3" style="margin-bottom:12px">Objective</div>
      <div class="body" style="font-size:18px">Faster delivery on small legal jobs.</div>
    </div>
    <div class="card" style="padding:30px 26px">
      <div class="num">THE DIAL</div>
      <div class="h3" style="margin-bottom:12px">Indicator</div>
      <div class="body" style="font-size:18px">Average turnaround time in working days.</div>
    </div>
    <div class="card" style="padding:30px 26px;border-color:#CFE6E2;background:linear-gradient(180deg,#F2FBF9,#fff 60%)">
      <div class="num">THE VALUE ON THE DIAL</div>
      <div class="h3" style="margin-bottom:12px">Target</div>
      <div class="body" style="font-size:18px">Three working days by 30 June 2027.</div>
    </div>
  </div>
  <div class="body" style="margin-top:34px;color:#586B80;max-width:1100px">Most reporting confusion comes from mixing the three: the indicator written in the objective box, or an indicator with no target. Three things, three jobs.</div>`,
  notes:`<p><b>Say the three labels and point:</b> destination, dial, value on the dial. Then ask the room to name the mix-up they see most often. The usual answer: an indicator with no target, which cannot be judged.</p>
  <p><b>The definition to give:</b> a KPI is a measurable value that shows progress toward a specific objective in a known period.</p>
  <p><b>Localization version, said out loud:</b> objective - fewer late deliveries; indicator - on-time delivery percentage; target - 97% by December, from 91% today.</p>`
});

SLIDES.push({
  k:'CONCEPT 6 &nbsp;·&nbsp; LEADING AND LAGGING', ov:'Leading and lagging',
  t:`Lagging indicators are autopsies. Leading indicators are forecasts.`,
  b:`
  <div class="grid g2" style="gap:22px;margin-top:2px">
    <div class="card" style="padding:28px">
      <div class="pill amber" style="margin-bottom:16px">Lagging · after the fact</div>
      <div class="h3" style="margin-bottom:14px">The result, once it has happened</div>
      <div class="rail">
        <div class="item on"><div class="n">—</div><div class="tx">LQA score at month end</div></div>
        <div class="item on"><div class="n">—</div><div class="tx">The client who did not renew</div></div>
        <div class="item on"><div class="n">—</div><div class="tx">Rework found after delivery</div></div>
      </div>
      <div class="small" style="margin-top:14px">True, and useless for correction.</div>
    </div>
    <div class="card" style="padding:28px;border-color:#CFE6E2;background:linear-gradient(180deg,#F2FBF9,#fff 55%)">
      <div class="pill teal" style="margin-bottom:16px">Leading · before the fact</div>
      <div class="h3" style="margin-bottom:14px">The conditions that produce the result</div>
      <div class="rail">
        <div class="item on"><div class="n">—</div><div class="tx">Share of projects with the glossary locked before the first string</div></div>
        <div class="item on"><div class="n">—</div><div class="tx">Average query response time</div></div>
        <div class="item on"><div class="n">—</div><div class="tx">Share of files passing FQA first time</div></div>
      </div>
    </div>
  </div>
  <div class="body" style="margin-top:26px;color:#586B80">A balanced set has both. The leading one warns you in week two; the lagging one confirms in week six that you were right.</div>`,
  notes:`<p><b>The line that lands:</b> "Lagging indicators are autopsies. Leading indicators are weather forecasts. You need both, but only one lets you take an umbrella."</p>
  <p><b>Ask for the leading indicator in their own team.</b> Most rooms can name a lagging one instantly and need thirty seconds for a leading one. That gap is the finding.</p>
  <p><b>The glossary-lock example is the best one in the deck</b> because it is measurable today, it is under the team's control, and it predicts the LQA score weeks before the score exists.</p>`
});

SLIDES.push({
  k:'CONCEPT 6 &nbsp;·&nbsp; THE DEFINITION CARD', ov:'The ten fields',
  t:`Ten fields fix the number so two people calculate the same thing.`,
  b:`
  <div class="grid g5" style="gap:11px;margin-top:2px">
    <div class="tile st" data-s="1" style="padding:16px;min-height:104px"><div class="small" style="color:#8496A8;font-weight:600;margin-bottom:4px">01</div><div class="h4" style="font-size:16px">Name</div></div>
    <div class="tile st" data-s="1" style="padding:16px;min-height:104px"><div class="small" style="color:#8496A8;font-weight:600;margin-bottom:4px">02</div><div class="h4" style="font-size:16px">Objective it serves</div></div>
    <div class="tile st" data-s="2" style="padding:16px;min-height:104px"><div class="small" style="color:#8496A8;font-weight:600;margin-bottom:4px">03</div><div class="h4" style="font-size:16px">Definition</div></div>
    <div class="tile st" data-s="2" style="padding:16px;min-height:104px"><div class="small" style="color:#8496A8;font-weight:600;margin-bottom:4px">04</div><div class="h4" style="font-size:16px">Formula</div></div>
    <div class="tile st" data-s="3" style="padding:16px;min-height:104px"><div class="small" style="color:#8496A8;font-weight:600;margin-bottom:4px">05</div><div class="h4" style="font-size:16px">Unit</div></div>
    <div class="tile st" data-s="3" style="padding:16px;min-height:104px;background:#FBEDEB;border-color:#F0C9C3"><div class="small" style="color:#AC3227;font-weight:600;margin-bottom:4px">06</div><div class="h4" style="font-size:16px">Baseline</div></div>
    <div class="tile st" data-s="4" style="padding:16px;min-height:104px"><div class="small" style="color:#8496A8;font-weight:600;margin-bottom:4px">07</div><div class="h4" style="font-size:16px">Target</div></div>
    <div class="tile st" data-s="4" style="padding:16px;min-height:104px;background:#FBEDEB;border-color:#F0C9C3"><div class="small" style="color:#AC3227;font-weight:600;margin-bottom:4px">08</div><div class="h4" style="font-size:16px">Data source</div></div>
    <div class="tile st" data-s="5" style="padding:16px;min-height:104px"><div class="small" style="color:#8496A8;font-weight:600;margin-bottom:4px">09</div><div class="h4" style="font-size:16px">Frequency</div></div>
    <div class="tile st" data-s="5" style="padding:16px;min-height:104px"><div class="small" style="color:#8496A8;font-weight:600;margin-bottom:4px">10</div><div class="h4" style="font-size:16px">Owner</div></div>
  </div>
  <div class="split" style="margin-top:28px;gap:40px">
    <div class="body st" data-s="6" style="color:#586B80">The definition has to settle the small things: does the turnaround clock start at order confirmation, or when the complete source files arrive?</div>
    <div class="tile warn st" data-s="6" style="padding:18px 22px"><div class="small" style="color:#A9690A"><b>An indicator with no named data source is an estimate dressed as a measurement.</b></div></div>
  </div>`,
  notes:`<p><b>Field 6 and field 8 are highlighted because they are the two that get skipped,</b> and they are the two that decide whether the number is real.</p>
  <p><b>The clock example is the best one to teach with:</b> if one person starts the TAT clock at order confirmation and another at receipt of complete files, the team has two different KPIs and a monthly argument.</p>
  <p><b>Data source means a system:</b> the TMS report, the QA scoring sheet, the client survey, finance. "A monthly email somebody writes by hand" is not a source.</p>
  <p><b>The full ten-field card is Template T2</b> in the workbook; they complete it at home for every objective. In the drill they do one line, six parts.</p>`
});

SLIDES.push({
  k:'CONCEPT 6 &nbsp;·&nbsp; THREE RULES', ov:'Three rules for honest KPIs',
  t:`Three rules, and the pairs that keep them honest.`,
  b:`
  <div class="grid g3" style="gap:18px;margin-top:2px">
    <div class="card" style="padding:26px">
      <div class="num-badge">1</div>
      <div class="h4" style="margin:16px 0 10px">Pair speed with quality</div>
      <div class="small">Words delivered with rework rate and LQA score.</div>
    </div>
    <div class="card" style="padding:26px">
      <div class="num-badge">2</div>
      <div class="h4" style="margin:16px 0 10px">Mix leading with lagging</div>
      <div class="small">Projects closed with on-time delivery and client-reported issues.</div>
    </div>
    <div class="card" style="padding:26px">
      <div class="num-badge">3</div>
      <div class="h4" style="margin:16px 0 10px">Take data from a system</div>
      <div class="small">The TMS, the QA sheet, the survey. Not a hand-typed monthly email.</div>
    </div>
  </div>
  <div class="split" style="margin-top:32px;gap:40px">
    <div class="body" style="color:#586B80">One side improving at the other's expense is the normal failure of a single measure. The pair is the fix.</div>
    <div class="tile accent" style="padding:18px 22px"><div class="small" style="color:#0A7D71"><b>Every number you reward will be optimized.</b> Decide now what you are willing to see optimized.</div></div>
  </div>`,
  notes:`<p><b>Give the three rules and move to the drill.</b> The pairs are the practical content: words delivered with rework and LQA; projects closed with on-time delivery and client-reported issues.</p>
  <p><b>Ask:</b> "Which of your KPIs is currently unpaired?" Usually the volume one. That is the number the team will chase.</p>
  <p><b>The closing line is the one to remember:</b> "Every number you reward will be optimized. Decide now what you are willing to see optimized."</p>`
});

SLIDES.push({
  k:'CONCEPT 6 &nbsp;·&nbsp; GAMING', ov:'Gaming the metric',
  t:`Your team is measured on complaints closed. What happens?`,
  b:`
  <div class="quiz" data-a="1" data-fb="Pair it with the share of complaints reopened within 30 days. The companion indicator is what makes the first number mean something.">
    <button class="opt"><span class="k">A</span><span>Complaints get solved faster.</span></button>
    <button class="opt"><span class="k">B</span><span>Complaints get closed without being solved.</span></button>
    <button class="opt"><span class="k">C</span><span>Nothing changes, people behave professionally.</span></button>
    <button class="opt"><span class="k">D</span><span>The team stops receiving complaints.</span></button>
  </div>
  <div class="fb"></div>`,
  notes:`<p><b>Let the room answer out loud first.</b> Most people choose B, and they choose it with a story about a previous employer.</p>
  <p><b>The point is not that people are dishonest.</b> It is that a measure defines the game, and people play the game they are given. When a measure becomes a target, people improve the measure.</p>
  <p><b>Then give the fix:</b> every number that can be gamed needs a companion. Complaints closed pairs with share reopened within 30 days. Words delivered pairs with rework rate. Projects closed pairs with client-reported issues.</p>
  <p><b>Bridge to the drill:</b> "In four minutes you will try to break your partner's KPI on purpose. That is the most useful thing anyone does today."</p>`
});

SLIDES.push({
  k:'DRILL 6 &nbsp;·&nbsp; 11 MINUTES', ov:'Drill 6 · The KPI line and the break test',
  t:`Drill 6 — one KPI line, then try to break your partner's.`,
  b:`
  <div class="timerwrap" data-min="11">
    <div class="ring">
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="176" fill="none" stroke="#EEF2F7" stroke-width="16"/>
        <circle class="p" cx="200" cy="200" r="176" fill="none" stroke="#14B8A6" stroke-width="16" stroke-linecap="round"/>
      </svg>
      <div class="digits"><div class="t">11:00</div><div class="u">remaining</div></div>
    </div>
    <div>
      <div class="rail" style="margin-bottom:8px">
        <div class="item on"><div class="n">6 min</div><div class="tx">Take one objective from your scorecard. Write one line, six parts: indicator, formula, baseline with its source, target, frequency, owner.</div></div>
        <div class="item on"><div class="n">4 min</div><div class="tx">In pairs, swap. Try to hit your partner's number without improving the work, and write down the trick you found.</div></div>
        <div class="item on"><div class="n">1 min</div><div class="tx">Two tricks read out to the room, without names. The room gives the fix.</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:20px;margin-top:16px">
        <div class="tbtns" style="margin:0">
          <button class="btn" data-act="start">Start timer</button>
          <button class="btn ghost" data-act="pause">Pause</button>
          <button class="btn ghost" data-act="reset">Reset</button>
        </div>
        <div class="small"><b>Artifact:</b> Worksheet 6, plus the companion indicator</div>
      </div>
    </div>
  </div>`,
  notes:`<p><b>Hunt for missing baselines.</b> Half the room will write a target and no baseline, because a baseline requires looking something up. That is exactly the work you want them to notice, and it is what the pre-work was for.</p>
  <p><b>The break test is the best exercise in the day.</b> Give one example of your own first so nobody feels accused: "measure me on slide count and I will make more slides."</p>
  <p><b>Insist the owner writes the fix,</b> not the breaker. The person who owns the number has to be the one who hardens it.</p>
  <p><b>At six minutes</b> call the swap. <b>At ten</b> take two tricks.</p>`
});

SLIDES.push({
  k:'DRILL 6 &nbsp;·&nbsp; DEBRIEF', ov:'Debrief 6',
  t:`Two questions. Then coffee.`,
  b:`
  <div style="max-width:1250px">
    <div style="display:flex;gap:34px;align-items:flex-start;margin-bottom:44px">
      <div class="num-badge teal" style="margin-top:6px">1</div>
      <div><div class="h2" style="font-size:38px">Which of the six parts was hardest to complete, and what does that tell you?</div></div>
    </div>
    <div style="display:flex;gap:34px;align-items:flex-start">
      <div class="num-badge teal" style="margin-top:6px">2</div>
      <div><div class="h2" style="font-size:38px">What trick did your partner find, and would you have found it alone?</div></div>
    </div>
  </div>`,
  notes:`<p><b>One minute.</b> The answer to question 1 is almost always the baseline. Say it before they do: "the baseline is hardest because it requires looking something up, and that is the whole difference between a target and a guess."</p>
  <p><b>Question 2 makes the peer review the hero:</b> nobody finds their own gaming route, which is why the pair exercise exists.</p>
  <p><b>Then break.</b> Ten minutes, hard stop at 2:02. During the break, fix the department groups and put the coverage board on the wall.</p>`
});

SLIDES.push({
  k:'BREAK &nbsp;·&nbsp; 10 MINUTES', ov:'Break',
  t:`Ten minutes. Back at 2:02.`,
  b:`
  <div class="timerwrap" data-min="10">
    <div class="ring">
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="176" fill="none" stroke="#EEF2F7" stroke-width="16"/>
        <circle class="p" cx="200" cy="200" r="176" fill="none" stroke="#14B8A6" stroke-width="16" stroke-linecap="round"/>
      </svg>
      <div class="digits"><div class="t">10:00</div><div class="u">remaining</div></div>
    </div>
    <div>
      <div class="h2" style="font-size:44px;margin-bottom:20px">When we come back, every department builds its own scorecard.</div>
      <div class="rail">
        <div class="item on"><div class="n">1</div><div class="tx">Find your department group. If you are alone in your function, join a neighbouring table as a second pair of eyes.</div></div>
        <div class="item on"><div class="n">2</div><div class="tx">Bring Worksheets 2 to 6. You are assembling, not inventing.</div></div>
      </div>
      <div class="tbtns">
        <button class="btn" data-act="start">Start timer</button>
        <button class="btn ghost" data-act="pause">Pause</button>
        <button class="btn ghost" data-act="reset">Reset</button>
      </div>
    </div>
  </div>`,
  notes:`<p><b>Use the break to do three things:</b> put the coverage board on the wall with one row per department, fix the groups so nobody is alone, and check the two or three worksheets of people who looked stuck.</p>
  <p><b>Say the return time twice</b> and mean it. A workshop that slips at the first break slips all day.</p>
  <p><b>The board is not decoration:</b> nothing is finished until every row has a scorecard on it, and the room will look at it during the gallery walk.</p>`
});

SLIDES.push({
  layout:'section', n:'02', ov:'Department build',
  k:'2:02 &nbsp;·&nbsp; DEPARTMENT BUILD &nbsp;·&nbsp; 30 MIN',
  t:`Every department builds its own scorecard`,
  b:`
  <div class="rule"></div>
  <div class="h2" style="font-size:60px;max-width:1050px">Every department builds its own scorecard</div>
  <div class="lead" style="margin-top:24px;max-width:780px">Grouped by function. Your own objectives, your own KPIs, your own hand-offs. This is the point of the three hours.</div>
  <div style="display:flex;gap:12px;margin-top:40px">
    <span class="pill" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#DCE7F2">Brief · 3 min</span>
    <span class="pill" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#DCE7F2">Work · 22 min</span>
    <span class="pill" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#DCE7F2">Gallery walk · 5 min</span>
  </div>`,
  notes:`<p><b>Change the energy here.</b> Stand up, move to the wall with the coverage board, and speak to the whole room from there. This is the substantial hands-on block and it should feel different from the six concepts.</p>
  <p><b>Group by department:</b> project management, QA and linguistics, engineering and DTP, vendor management, support functions. A participant alone in their function joins a neighbouring group as a second pair of eyes and builds their own version in the workbook.</p>
  <p><b>Say the rule:</b> "Nothing is finished until every row on this board has a scorecard on it." Then point at the empty rows.</p>`
});

SLIDES.push({
  k:'DEPARTMENT BUILD &nbsp;·&nbsp; THE BRIEF', ov:'The seven steps',
  t:`Seven steps. Twenty-two minutes.`,
  b:`
  <div class="grid g2" style="gap:14px 34px;margin-top:2px">
    <div class="st" data-s="1" style="display:flex;gap:18px;align-items:flex-start"><div class="num-badge ghost">1</div><div><div class="h4">Name the department and its customer</div><div class="small">Inside TTG and outside it. One line each.</div></div></div>
    <div class="st" data-s="2" style="display:flex;gap:18px;align-items:flex-start"><div class="num-badge ghost">5</div><div><div class="h4">Place them on the four perspectives</div><div class="small">Two in internal process is normal for delivery teams.</div></div></div>
    <div class="st" data-s="1" style="display:flex;gap:18px;align-items:flex-start"><div class="num-badge ghost">2</div><div><div class="h4">Write the direction</div><div class="small">One sentence, plus your one priority direction.</div></div></div>
    <div class="st" data-s="3" style="display:flex;gap:18px;align-items:flex-start"><div class="num-badge ghost">6</div><div><div class="h4">Give each objective a KPI</div><div class="small">Baseline, target, source, frequency, owner, and the leading indicator.</div></div></div>
    <div class="st" data-s="2" style="display:flex;gap:18px;align-items:flex-start"><div class="num-badge ghost">3</div><div><div class="h4">Write the strategy choices</div><div class="small">Two choices and one stop, from Worksheet 3.</div></div></div>
    <div class="st" data-s="4" style="display:flex;gap:18px;align-items:flex-start"><div class="num-badge ghost">7</div><div><div class="h4">Draw the arrows and name the hand-offs</div><div class="small">Which department you depend on, for what, by when.</div></div></div>
    <div class="st" data-s="2" style="display:flex;gap:18px;align-items:flex-start"><div class="num-badge ghost">4</div><div><div class="h4">Write two to four objectives</div><div class="small">Weights to 100%, one owner each, one review date each.</div></div></div>
    <div class="st" data-s="4" style="display:flex;gap:18px;align-items:flex-start;border-left:3px solid #14B8A6;padding-left:18px"><div class="h4" style="color:#0A7D71">Reuse Worksheets 2 to 6.</div></div>
  </div>`,
  notes:`<p><b>Three minutes of brief, no more.</b> Read the seven steps once and start the timer. The room will learn the steps by doing them.</p>
  <p><b>Your role is quality gate, not participant.</b> Circulate with the five acceptance criteria in hand. Three interventions do most of the work: a scorecard with four unrelated objectives and no arrows (ask which one fails first); an objective with no baseline (send them to their own TMS or QA sheet); a hand-off written as "support from DTP" (ask what, by when, from whom).</p>
  <p><b>Groups refine instead of finishing.</b> Announce at eleven minutes left: "stop refining, finish the page."</p>`
});

SLIDES.push({
  k:'DEPARTMENT BUILD &nbsp;·&nbsp; THE TEST', ov:'Five acceptance criteria',
  t:`Five criteria. You will be marked against them twice today.`,
  b:`
  <div style="display:flex;flex-direction:column;gap:11px;margin-top:2px">
    <div class="st" data-s="1" style="display:grid;grid-template-columns:52px 1fr;gap:22px;align-items:center;border:1px solid #E3E9F0;border-radius:12px;padding:17px 22px;background:#fff"><div class="num-badge teal">1</div><div class="h4" style="font-size:20px">Every objective links to the department's direction and to one strategy choice.</div></div>
    <div class="st" data-s="2" style="display:grid;grid-template-columns:52px 1fr;gap:22px;align-items:center;border:1px solid #E3E9F0;border-radius:12px;padding:17px 22px;background:#fff"><div class="num-badge teal">2</div><div class="h4" style="font-size:20px">Every objective meets at least four of the five SMART criteria.</div></div>
    <div class="st" data-s="3" style="display:grid;grid-template-columns:52px 1fr;gap:22px;align-items:center;border:1px solid #E3E9F0;border-radius:12px;padding:17px 22px;background:#fff"><div class="num-badge teal">3</div><div class="h4" style="font-size:20px">Every objective sits on one of the four perspectives.</div></div>
    <div class="st" data-s="4" style="display:grid;grid-template-columns:52px 1fr;gap:22px;align-items:center;border:1px solid #E3E9F0;border-radius:12px;padding:17px 22px;background:#fff"><div class="num-badge teal">4</div><div class="h4" style="font-size:20px">Every objective has a KPI with a baseline, a target and a data source.</div></div>
    <div class="st" data-s="5" style="display:grid;grid-template-columns:52px 1fr;gap:22px;align-items:center;border:1px solid #CFE6E2;border-radius:12px;padding:17px 22px;background:#F2FBF9"><div class="num-badge teal">5</div><div class="h4" style="font-size:20px">Every objective has one accountable owner and a review date.</div></div>
  </div>
  <div class="body st" data-s="6" style="margin-top:24px;color:#586B80">Used three times: in this build, in the capstone review at 2:49, and by me as the rubric.</div>`,
  notes:`<p><b>Read all five, then say where they are used.</b> Knowing the rubric in advance changes what the room produces.</p>
  <p><b>Criterion 5 is the one that gets missed</b> in the rush: one accountable owner and a review date. An objective without a date is a wish, and we have said that twice today.</p>
  <p><b>If you are short of time,</b> do not cut the build - cut your own commentary. The build is where the training becomes work.</p>`
});

SLIDES.push({
  k:'DEPARTMENT BUILD &nbsp;·&nbsp; 22 MINUTES', ov:'Build timer',
  t:`Build. Twenty-two minutes.`,
  b:`
  <div class="timerwrap" data-min="22">
    <div class="ring">
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="176" fill="none" stroke="#EEF2F7" stroke-width="16"/>
        <circle class="p" cx="200" cy="200" r="176" fill="none" stroke="#14B8A6" stroke-width="16" stroke-linecap="round"/>
      </svg>
      <div class="digits"><div class="t">22:00</div><div class="u">remaining</div></div>
    </div>
    <div>
      <div class="h3" style="margin-bottom:18px">One scorecard per department, on the coverage board.</div>
      <div class="grid g2" style="gap:22px">
        <div>
          <div class="eyebrow" style="margin-bottom:10px">On the page</div>
          <div class="body">Two to four objectives, weights to 100%, one KPI each, on the four perspectives, with the arrows drawn.</div>
        </div>
        <div>
          <div class="eyebrow" style="margin-bottom:10px">Beside the page</div>
          <div class="body">The hand-offs: which department you depend on, for what, by when, and from whom.</div>
        </div>
      </div>
      <div class="tile" style="margin-top:24px;padding:16px 20px"><div class="small"><b>Checkpoint at eleven minutes:</b> every group has its objectives written and is moving to KPIs. If you are still refining wording, stop.</div></div>
      <div class="tbtns">
        <button class="btn" data-act="start">Start timer</button>
        <button class="btn ghost" data-act="pause">Pause</button>
        <button class="btn ghost" data-act="reset">Reset</button>
      </div>
    </div>
  </div>`,
  notes:`<p><b>Circulate the whole time.</b> Do not sit down. Your three interventions are listed in the speaker notes for the seven steps: no arrows, no baseline, vague hand-off.</p>
  <p><b>Watch the groups that are having a good argument.</b> That argument is the value - two departments discovering they have been measuring each other's failure is the outcome of the day.</p>
  <p><b>At eleven minutes:</b> announce the checkpoint out loud. <b>At four minutes:</b> "put your page on the wall."</p>
  <p><b>Do not let one group dominate your time.</b> Three minutes per group maximum, then move.</p>`
});

SLIDES.push({
  k:'DEPARTMENT BUILD &nbsp;·&nbsp; GALLERY WALK', ov:'Gallery walk',
  t:`Walk the wall. Find one hand-off you did not know you owed.`,
  b:`
  <div class="split" style="gap:56px;align-items:center">
    <div>
      <div class="h2" style="font-size:48px;margin-bottom:24px">One task. Five minutes.</div>
      <div class="rail">
        <div class="item on"><div class="n">1</div><div class="tx">Read every scorecard on the wall.</div></div>
        <div class="item on"><div class="n">2</div><div class="tx">Find a hand-off you did not know you were depended on for.</div></div>
        <div class="item on"><div class="n">3</div><div class="tx">Two or three get read out to the room.</div></div>
      </div>
    </div>
    <div class="tile accent" style="padding:28px">
      <div class="eyebrow" style="color:#0A7D71;margin-bottom:10px">What usually surfaces</div>
      <div class="body" style="font-size:18px">QA's calibration objective is why project management can promise a quality level. DTP's template is why a language can be added without a week of rework.</div>
    </div>
  </div>`,
  notes:`<p><b>Five minutes, standing up, no talking at the wall.</b> People read more when they are not defending their own page.</p>
  <p><b>Take two or three hand-offs out loud</b> and ask the two departments involved to agree a date before they sit down. That agreement is worth more than the rest of the exercise.</p>
  <p><b>If the room is small,</b> read every scorecard out yourself in ninety seconds each. The point is that the dependencies become visible.</p>`
});

SLIDES.push({
  layout:'section', n:'03', ov:'Capstone',
  k:'2:32 &nbsp;·&nbsp; CAPSTONE &nbsp;·&nbsp; 20 MIN',
  t:`The integration test`,
  b:`
  <div class="rule"></div>
  <div class="h2" style="font-size:60px;max-width:1000px">The whole chain, on one page</div>
  <div class="lead" style="margin-top:24px;max-width:800px">Direction, choices, objectives, perspectives, KPIs, review date. Then sixty seconds, spoken, to the person beside you.</div>
  <div style="display:flex;gap:12px;margin-top:40px">
    <span class="pill" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#DCE7F2">Brief · 3 min</span>
    <span class="pill" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#DCE7F2">Work · 14 min</span>
    <span class="pill" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#DCE7F2">Review · 3 min</span>
  </div>`,
  notes:`<p><b>Nothing new is invented here.</b> Say it clearly: "You are assembling Worksheets 2 to 7 onto one page. If you find a gap, that is the finding."</p>
  <p><b>The purpose:</b> each participant proves they can run the whole chain alone, and leaves with the page they will use with their manager within seven days.</p>
  <p><b>This is the slide you referenced at 0:10</b> - the callback to "everything else today is a tool inside this cycle". Point back at it.</p>`
});

SLIDES.push({
  k:'CAPSTONE &nbsp;·&nbsp; THE CHAIN', ov:'The chain in six lines',
  t:`Six lines, in the order you learned them.`,
  b:`
  <div class="grid g2" style="gap:12px 30px;margin-top:2px">
    <div class="st" data-s="1" style="display:flex;gap:18px;align-items:flex-start;padding:16px 0;border-bottom:1px solid #EEF2F7"><div class="num-badge ghost">1</div><div><div class="h4">Direction</div><div class="small">One sentence, from the direction card.</div></div></div>
    <div class="st" data-s="2" style="display:flex;gap:18px;align-items:flex-start;padding:16px 0;border-bottom:1px solid #EEF2F7"><div class="num-badge ghost">2</div><div><div class="h4">Strategy</div><div class="small">Two choices and the one stop.</div></div></div>
    <div class="st" data-s="3" style="display:flex;gap:18px;align-items:flex-start;padding:16px 0;border-bottom:1px solid #EEF2F7"><div class="num-badge ghost">3</div><div><div class="h4">Objectives</div><div class="small">Two to four, with weights, owners and dates.</div></div></div>
    <div class="st" data-s="4" style="display:flex;gap:18px;align-items:flex-start;padding:16px 0;border-bottom:1px solid #EEF2F7"><div class="num-badge ghost">4</div><div><div class="h4">Scorecard</div><div class="small">The four perspectives, the arrows, the company objective each feeds.</div></div></div>
    <div class="st" data-s="5" style="display:flex;gap:18px;align-items:flex-start;padding:16px 0"><div class="num-badge ghost">5</div><div><div class="h4">KPIs</div><div class="small">One line each: baseline, target, source, frequency, owner.</div></div></div>
    <div class="st" data-s="6" style="display:flex;gap:18px;align-items:flex-start;padding:16px 0"><div class="num-badge ghost">6</div><div><div class="h4">Review</div><div class="small">The first review date, and the date you see your manager.</div></div></div>
  </div>`,
  notes:`<p><b>Reveal all six, then say:</b> "If any line is missing, the page will show it. That is the test."</p>
  <p><b>The two dates in line 6 are the ones that make the page real.</b> Everything above them is planning; the dates are the commitment.</p>
  <p><b>Say where the gaps usually are:</b> the arrows between perspectives, and the data source on the KPI. Tell them now so they check before you review.</p>`
});

SLIDES.push({
  k:'CAPSTONE &nbsp;·&nbsp; THE PITCH', ov:'The 60-second pitch',
  t:`Sixty seconds, five lines. Then practise it twice.`,
  b:`
  <div class="flow" style="margin-top:4px">
    <div class="node st" data-s="1"><div class="lbl">1</div><div class="ttl">This is our direction</div></div>
    <div class="node st" data-s="2"><div class="lbl">2</div><div class="ttl">This is the choice we made</div></div>
    <div class="node st" data-s="3"><div class="lbl">3</div><div class="ttl">These are the objectives</div></div>
    <div class="node st" data-s="4"><div class="lbl">4</div><div class="ttl">This is how we will know</div></div>
    <div class="node st" data-s="5"><div class="lbl">5</div><div class="ttl">This is what I need from you</div></div>
  </div>
  <div class="split" style="margin-top:36px;gap:40px">
    <div class="body st" data-s="6" style="color:#586B80">Practise it twice in pairs, then two volunteers deliver to the room. The room checks the chain, not the delivery.</div>
    <div class="tile bad st" data-s="6" style="padding:18px 22px"><div class="small" style="color:#AC3227"><b>Listen for the word "and".</b> Five objectives in a pitch means the weights were not understood.</div></div>
  </div>`,
  notes:`<p><b>Model it once yourself, in about forty seconds.</b> "Our direction is reliable delivery for regulated content. We chose to stop bidding rush marketing work. Our three objectives are X, Y, Z. We will know by the on-time delivery percentage and the LQA score. I need one reviewer freed in March."</p>
  <p><b>Then make them do it twice.</b> The first attempt is always a list. The second one has a point of view.</p>
  <p><b>What you are listening for:</b> the word "and" joining two unrelated objectives, a pitch with no "what I need from you", and a pitch that never names how they will know.</p>`
});

SLIDES.push({
  k:'CAPSTONE &nbsp;·&nbsp; 14 MINUTES', ov:'Capstone timer',
  t:`Assemble the page. Then say it out loud.`,
  b:`
  <div class="timerwrap" data-min="14">
    <div class="ring">
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="176" fill="none" stroke="#EEF2F7" stroke-width="16"/>
        <circle class="p" cx="200" cy="200" r="176" fill="none" stroke="#14B8A6" stroke-width="16" stroke-linecap="round"/>
      </svg>
      <div class="digits"><div class="t">14:00</div><div class="u">remaining</div></div>
    </div>
    <div>
      <div class="rail" style="margin-bottom:8px">
        <div class="item on"><div class="n">8 min</div><div class="tx">Assemble the six lines on one page. Copy from Worksheets 2 to 7 - do not reinvent anything.</div></div>
        <div class="item on"><div class="n">4 min</div><div class="tx">Practise the 60-second pitch twice in pairs. Second attempt must be shorter than the first.</div></div>
        <div class="item on"><div class="n">2 min</div><div class="tx">Write the two obstacles you expect in the first 30 days, and what you will do about each.</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:20px;margin-top:16px">
        <div class="tbtns" style="margin:0">
          <button class="btn" data-act="start">Start timer</button>
          <button class="btn ghost" data-act="pause">Pause</button>
          <button class="btn ghost" data-act="reset">Reset</button>
        </div>
        <div class="small"><b>Artifact:</b> Worksheet 8, Template T5</div>
      </div>
    </div>
  </div>`,
  notes:`<p><b>Keep them assembling, not inventing.</b> If someone starts writing a new objective, send them back to Worksheet 4.</p>
  <p><b>The two obstacles are the honest part.</b> Typical answers: the manager will not agree the stop list, or the data for the baseline does not exist. Both are real, and both need a named response before they leave.</p>
  <p><b>At eight minutes</b> call the pitch practice. <b>At four</b> call the obstacles.</p>`
});

SLIDES.push({
  k:'CAPSTONE &nbsp;·&nbsp; ACCEPTANCE ROUND', ov:'Acceptance round',
  t:`Swap pages. Mark the five criteria. Keep the failing one.`,
  b:`
  <div class="split" style="gap:56px;align-items:center">
    <div>
      <div class="rail">
        <div class="item on"><div class="n">1</div><div class="tx">Swap one-pagers with someone from another department.</div></div>
        <div class="item on"><div class="n">2</div><div class="tx">Mark each of the five criteria pass or fail. Be blunt; it is a test, not a compliment.</div></div>
        <div class="item on"><div class="n">3</div><div class="tx">Write the criterion that failed as the first task on your 90-day plan.</div></div>
      </div>
    </div>
    <div class="tile accent" style="padding:28px">
      <div class="eyebrow" style="color:#0A7D71;margin-bottom:12px">The five, once more</div>
      <div class="small" style="line-height:2;font-size:16px">1 &nbsp;Links to direction and one choice<br>2 &nbsp;Four of five SMART<br>3 &nbsp;On a perspective<br>4 &nbsp;KPI with baseline, target, source<br>5 &nbsp;One owner and a review date</div>
    </div>
  </div>`,
  notes:`<p><b>Three minutes, standing, cross-department.</b> Cross-department matters: a colleague from another function reads the chain without your assumptions.</p>
  <p><b>Insist on a fail.</b> "Nobody passes five out of five in three hours. Find the weak one - that is what you take home."</p>
  <p><b>Collect the count per criterion on the flip chart.</b> It is the aggregate evidence for the program evaluation, and it tells you which concept to strengthen next time.</p>`
});

SLIDES.push({
  k:'CLOSE &nbsp;·&nbsp; 8 MIN', ov:'Three dated commitments',
  t:`Three dates, said out loud.`,
  b:`
  <div class="grid g3" style="gap:20px;margin-top:2px">
    <div class="card" style="padding:30px 26px">
      <div class="num">DATE 1</div>
      <div class="h3" style="margin-bottom:12px">The conversation with your manager</div>
      <div class="small" style="font-size:16px">Within seven days. The one-pager on the table, the stop list included.</div>
    </div>
    <div class="card" style="padding:30px 26px">
      <div class="num">DATE 2</div>
      <div class="h3" style="margin-bottom:12px">The conversation with your team</div>
      <div class="small" style="font-size:16px">Within fourteen. The objectives in their words, the support written down.</div>
    </div>
    <div class="card" style="padding:30px 26px;border-color:#CFE6E2;background:linear-gradient(180deg,#F2FBF9,#fff 60%)">
      <div class="num">DATE 3</div>
      <div class="h3" style="margin-bottom:12px">The first monthly review</div>
      <div class="small" style="font-size:16px">Within thirty. Dashboard on the screen, agenda sent in advance.</div>
    </div>
  </div>
  <div class="body" style="margin-top:30px;color:#586B80">Write all three on Template T6, then say them out loud to the person beside you. A date you have spoken is harder to drop.</div>`,
  notes:`<p><b>Three minutes, silent, then out loud.</b> Walk around while they write. A blank date is the single best predictor that nothing will happen.</p>
  <p><b>Do not accept "soon" or "next month".</b> Ask for the day. If they cannot pick a day in front of you, they will not pick one later.</p>
  <p><b>The out-loud step is not theatre:</b> a commitment spoken to a peer survives the trip back to the office better than one written alone.</p>`
});

SLIDES.push({
  k:'CLOSE &nbsp;·&nbsp; POST-TEST', ov:'Post-test',
  t:`The same five questions. No scores announced.`,
  b:`
  <div class="split" style="gap:60px;align-items:center">
    <div class="rail">
      <div class="item on"><div class="n">Q1</div><div class="tx">What is management by objectives, in one sentence?</div></div>
      <div class="item on"><div class="n">Q2</div><div class="tx">Direction and strategy: what is the difference?</div></div>
      <div class="item on"><div class="n">Q3</div><div class="tx">Name the four perspectives.</div></div>
      <div class="item on"><div class="n">Q4</div><div class="tx">One objective that meets all five SMART criteria.</div></div>
      <div class="item on"><div class="n">Q5</div><div class="tx">What is a baseline, and why does every KPI need one?</div></div>
    </div>
    <div>
      <div class="h3" style="margin-bottom:16px">Three minutes.</div>
      <div class="body" style="color:#586B80;margin-bottom:22px">The target is four correct out of five. We report the aggregate, never a person.</div>
      <div class="tile accent" style="padding:18px 22px"><div class="small" style="color:#0A7D71"><b>A question most of the room fails is a gap in my delivery, not in your attention.</b></div></div>
    </div>
  </div>`,
  notes:`<p><b>Hand out the same sheet as the pre-test.</b> Three minutes, silent. Collect both.</p>
  <p><b>Compare question by question, not person by person.</b> If Q3 is weak across the room, Concept 5's teaching needs work next time.</p>
  <p><b>Never announce an individual score,</b> and never read one out. The sheet is for the program, not for the person.</p>`
});

SLIDES.push({
  k:'CLOSE &nbsp;·&nbsp; THE 90 DAYS', ov:'The 90-day plan',
  t:`Three blocks of thirty days.`,
  b:`
  <div style="display:flex;height:96px;border-radius:12px;overflow:hidden;border:1px solid #E3E9F0;margin-top:2px">
    <div style="width:33.3%;background:#0F294A;color:#fff;padding:18px 22px;display:flex;flex-direction:column;justify-content:center">
      <div style="font-size:11.5px;letter-spacing:.16em;opacity:.6;font-weight:700;margin-bottom:6px">DAYS 1–30</div>
      <div style="font-size:17px;font-weight:600;line-height:1.3">Agree it, hand it to the team, hold the first review.</div></div>
    <div style="width:33.3%;background:#2563A6;color:#fff;padding:18px 22px;display:flex;flex-direction:column;justify-content:center">
      <div style="font-size:11.5px;letter-spacing:.16em;opacity:.75;font-weight:700;margin-bottom:6px">DAYS 31–60</div>
      <div style="font-size:17px;font-weight:600;line-height:1.3">Complete the ten-field KPI cards. Start the dashboard.</div></div>
    <div style="width:33.3%;background:#14B8A6;color:#04322D;padding:18px 22px;display:flex;flex-direction:column;justify-content:center">
      <div style="font-size:11.5px;letter-spacing:.16em;opacity:.7;font-weight:700;margin-bottom:6px">DAYS 61–90</div>
      <div style="font-size:17px;font-weight:600;line-height:1.3">Adjust what did not work. Bring the update to the follow-up.</div></div>
  </div>
  <div class="split" style="margin-top:32px;gap:44px">
    <div class="body" style="color:#586B80">Template T6 holds the three dates and the two obstacles, with the way you will handle each. The day-14 call is already booked.</div>
    <div class="tile" style="padding:18px 22px"><div class="small"><b>Day 14, thirty minutes:</b> scorecard with real values, one sentence on what you had to change when it met reality.</div></div>
  </div>`,
  notes:`<p><b>Point at block one and say:</b> "If only one thing happens, make it this. The first review is the behaviour we are buying today - everything else is preparation."</p>
  <p><b>The day-14 call is the follow-up,</b> and its three questions are: did the manager conversation happen and what changed on the scorecard; did the first team review happen and what did the team say; which KPI is already telling you something you did not expect.</p>
  <p><b>Two outcomes get recorded:</b> whether the first review happened, and how far the indicators moved against the baselines written today.</p>`
});

SLIDES.push({
  k:'CLOSE', ov:'Close',
  t:`The value appears in March, not today.`,
  b:`
  <div style="max-width:1300px">
    <div class="rule"></div>
    <div class="h1" style="font-size:52px;line-height:1.18">The value of these three hours shows up in your team's monthly review in March,<br><span style="color:#8496A8">when the scorecard is on the screen and you can answer a question about a red objective with a number.</span></div>
    <div style="display:flex;gap:16px;margin-top:44px">
      <span class="pill teal">Six concepts</span>
      <span class="pill teal">Six drills</span>
      <span class="pill teal">One department scorecard</span>
      <span class="pill teal">One capstone page</span>
      <span class="pill blue">Three dates</span>
    </div>
  </div>`,
  notes:`<p><b>Say it slowly and stop.</b> Then: "You are not leaving with notes. You are leaving with a page, three dates and a review in the calendar."</p>
  <p><b>Hand out the evaluation form</b> and confirm the day-14 date out loud, so the room hears it is real.</p>
  <p><b>The last thing you say:</b> "If you only do one thing from today, run the review. Not the template, not the dashboard - the review. Everything else follows it."</p>`
});

SLIDES.push({
  k:'REFERENCES', ov:'References',
  t:`The science behind the three hours.`,
  b:`
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 44px;font-size:13px;line-height:1.5;color:#3B4F66;margin-top:2px">
    <div>
      <p style="margin-bottom:7px">Akao, Y. (Ed.). (1991). <i>Hoshin Kanri: Policy Deployment for Successful TQM</i>. Productivity Press.</p>
      <p style="margin-bottom:7px">Baldwin, T. T., &amp; Ford, J. K. (1988). Transfer of training. <i>Personnel Psychology</i>, 41(1), 63–105.</p>
      <p style="margin-bottom:7px">Doerr, J. (2018). <i>Measure What Matters</i>. Portfolio/Penguin.</p>
      <p style="margin-bottom:7px">Doran, G. T. (1981). There's a S.M.A.R.T. way to write management's goals and objectives. <i>Management Review</i>, 70(11), 35–36.</p>
      <p style="margin-bottom:7px">Drucker, P. F. (1954). <i>The Practice of Management</i>. Harper &amp; Row.</p>
      <p style="margin-bottom:7px">Edmondson, A. (1999). Psychological safety and learning behavior in work teams. <i>Administrative Science Quarterly</i>, 44(2), 350–383.</p>
      <p style="margin-bottom:7px">Fisher, R., &amp; Ury, W. (1981). <i>Getting to Yes</i>. Houghton Mifflin.</p>
      <p style="margin-bottom:7px">Goldsmith, M. (2002). Try feedforward instead of feedback. <i>Leader to Leader</i>, 25, 11–14.</p>
      <p style="margin-bottom:7px">Kaplan, R. S., &amp; Norton, D. P. (1996). <i>The Balanced Scorecard</i>. Harvard Business School Press.</p>
    </div>
    <div>
      <p style="margin-bottom:7px">Kaplan, R. S., &amp; Norton, D. P. (2004). <i>Strategy Maps</i>. Harvard Business School Press.</p>
      <p style="margin-bottom:7px">Kirkpatrick, D. L., &amp; Kirkpatrick, J. D. (2006). <i>Evaluating Training Programs: The Four Levels</i> (3rd ed.). Berrett-Koehler.</p>
      <p style="margin-bottom:7px">Kolb, D. A. (1984). <i>Experiential Learning</i>. Prentice Hall.</p>
      <p style="margin-bottom:7px">Locke, E. A., &amp; Latham, G. P. (1990). <i>A Theory of Goal Setting and Task Performance</i>. Prentice Hall.</p>
      <p style="margin-bottom:7px">Locke, E. A., &amp; Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation. <i>American Psychologist</i>, 57(9), 705–717.</p>
      <p style="margin-bottom:7px">Odiorne, G. S. (1965). <i>Management by Objectives: A System of Managerial Leadership</i>. Pitman.</p>
      <p style="margin-bottom:7px">Parmenter, D. (2015). <i>Key Performance Indicators</i> (3rd ed.). Wiley.</p>
      <p style="margin-bottom:7px">Revans, R. (2011). <i>ABC of Action Learning</i>. Gower.</p>
      <p style="margin-bottom:7px">Rodgers, R., &amp; Hunter, J. E. (1991). Impact of management by objectives on organizational productivity. <i>Journal of Applied Psychology</i>, 76(2), 322–336.</p>
    </div>
  </div>
  <div class="small" style="margin-top:22px;padding-top:14px;border-top:1px solid #E3E9F0;color:#8496A8">Standards used in the examples: ISO 17100:2015 (translation services, roles and competences) · ISO 9001:2015 (quality management) · SAE J2450 (translation quality metric for scoring errors)</div>`,
  notes:`<p>The scientific backbone, unchanged from the original design. The national reference in the original was removed with the rest of the government material.</p>
  <p>If someone asks where a specific claim comes from: the 56% and 6% figures are Rodgers and Hunter (1991); the specific-and-difficult finding is Locke and Latham (1990, 2002); the SMART criteria are Doran (1981); the four perspectives are Kaplan and Norton (1996, 2004); the four training evaluation levels are Kirkpatrick (2006).</p>
  <p>The standards line matters to a localization audience: ISO 17100 defines the workflow roles they are measuring, and SAE J2450 is the error metric behind the LQA scores used throughout the examples.</p>`
});
