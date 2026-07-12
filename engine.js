
/* =========================================================================
   SLIDE CONTENT
   Each entry is one slide's inner HTML. Keeping them in an array lets the
   engine build dots, counters and progress automatically. `section:true`
   marks a chapter divider (used to colour the nav dots).
   ========================================================================= */
const SLIDES = [

/* -------- 0. COVER -------- */
{section:true, html:`
<div class="wrap" style="text-align:center">
  <div class="kicker reveal"><span class="dot"></span> Interactive Lesson · Chapter 1</div>
  <h1 class="title reveal">Introduction to<br><span class="h-accent">Algorithm Design</span></h1>
  <p class="subtitle reveal" style="margin-left:auto;margin-right:auto">Steven Skiena — <em>The Algorithm Design Manual</em>. Built into a visual, click-through lesson for you, Razka.</p>
  <div class="controls reveal" style="justify-content:center;margin-top:34px">
    <button class="btn" onclick="go(1)">Start learning →</button>
    <button class="btn ghost" onclick="go(1)">Use ← / → keys</button>
  </div>
  <p class="hint reveal" style="margin-top:26px">Tip: press <b>→</b> or <b>Space</b> to advance · <b>F</b> for fullscreen · <b>D</b> for dark mode</p>
</div>`},

/* -------- 1. LEARNING OBJECTIVES -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> What you'll walk away with</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.4rem)">Learning objectives</h2>
  <p class="lead reveal">Chapter 1 isn't about memorising code. It's about learning to <b>think</b> like an algorithm designer. By the end you'll be able to:</p>
  <div class="grid three reveal">
    <div class="card"><span class="ico">🎯</span><h3>Recognise the problem</h3><p>Tell a <em>problem</em> apart from an <em>instance</em>, and state problems precisely enough to reason about.</p></div>
    <div class="card"><span class="ico">⚖️</span><h3>Judge correctness</h3><p>Know why "it looks right" is never a proof, and hunt for counterexamples that break bad ideas.</p></div>
    <div class="card"><span class="ico">🧩</span><h3>Model & solve</h3><p>Map messy real-world tasks onto clean structures — permutations, subsets, graphs — you already understand.</p></div>
  </div>
  <div class="callout info reveal"><span class="tag">Mindset for the whole chapter</span>
  Correct &gt; fast &gt; easy — and the three often fight each other. Chapter 1 focuses on <b>correctness</b>; speed comes in Chapter 2.</div>
</div>`},

/* -------- 2. WHAT IS AN ALGORITHM -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> The foundation</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.2rem)">What <span class="h-accent">is</span> an algorithm?</h2>
  <p class="lead reveal">An algorithm is simply <b>a procedure that accomplishes a specific task</b> — the idea behind any reasonable program. But to be interesting, it must solve a <b>general, well-specified problem</b>, not just one case.</p>
  <div class="grid two reveal">
    <div class="card"><h3 class="h-accent">Problem</h3><p>The whole family of inputs + the output rule. <em>Sorting</em>: given any sequence of keys, output them in non-decreasing order.</p></div>
    <div class="card"><h3 class="h-teal">Instance</h3><p>One concrete input. <span class="pill">{Mike, Bob, Sally}</span> <span class="pill">{154, 245, 568}</span> are instances of sorting.</p></div>
  </div>
  <div class="callout reveal"><span class="tag">Take-home lesson</span>
  Realising you face a <b>general problem</b> and not just one instance is your first step toward solving it. This distinction is fundamental.</div>
</div>`},

/* -------- 3. INSERTION SORT ANIMATION -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> A first algorithm, visualised</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Insertion sort in motion</h2>
  <p class="lead reveal">Start with one element (trivially sorted), then repeatedly slide the next element left until it sits in the right spot. Watch the <span class="h-warm">orange key</span> find its home among the <span style="color:var(--good)">green sorted</span> part.</p>
  <div class="stage reveal">
    <div class="bars" id="isBars"></div>
    <div class="controls">
      <button class="btn" id="isStep">Step ▸</button>
      <button class="btn teal" id="isPlay">▶ Play</button>
      <button class="btn ghost" id="isShuffle">Shuffle</button>
      <span class="readout" id="isStatus">Ready — 8 values to sort.</span>
    </div>
  </div>
  <p class="hint reveal">The same code sorts names, numbers, anything — as long as you can compare two keys. That generality is the whole point.</p>
</div>`},

/* -------- 4. THREE PROPERTIES -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> What makes an algorithm "good"</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.2rem)">Three things we want</h2>
  <div class="grid three reveal">
    <div class="card"><span class="ico">✅</span><h3>Correct</h3><p>Produces the right output on <em>every</em> valid input — not just the ones you tried.</p></div>
    <div class="card"><span class="ico">⚡</span><h3>Efficient</h3><p>Runs quickly and uses reasonable memory as inputs grow large.</p></div>
    <div class="card"><span class="ico">🔧</span><h3>Easy to implement</h3><p>Simple enough to code, debug, and maintain without heroics.</p></div>
  </div>
  <div class="callout reveal"><span class="tag">The catch</span>
  You usually can't max out all three at once. In industry, "good enough and fast enough" often wins — until performance or legal trouble forces the search for the <b>best</b> answer.</div>
  <p class="lead reveal">This chapter zooms in on the hardest one to eyeball: <b>correctness</b>.</p>
</div>`},

/* -------- 5. SECTION 1.1 DIVIDER -------- */
{section:true, html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Section 1.1</div>
  <div class="big-num reveal">1.1</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.4rem);margin-top:6px">Robot Tour Optimization</h2>
  <p class="subtitle reveal">A soldering robot must visit every contact point on a circuit board and return home. What order minimises travel time? Meet the <b>Traveling Salesman Problem</b>.</p>
  <div class="analogy reveal"><span class="emoji">🤖</span><div class="txt">Think of it like <strong>planning errands</strong>: you want the shortest loop that hits every stop and brings you back home. Easy to state — surprisingly deep to solve.</div></div>
</div>`},

/* -------- 6. TSP PROBLEM SPEC + NN -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Idea #1 — the obvious one</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">The nearest-neighbor heuristic</h2>
  <div class="spec reveal">
    <div class="row"><div class="k">Problem</div><div class="v">Robot Tour Optimization</div></div>
    <div class="row"><div class="k">Input</div><div class="v">A set <code>S</code> of <code>n</code> points in the plane.</div></div>
    <div class="row"><div class="k">Output</div><div class="v">The shortest cycle that visits every point in <code>S</code>.</div></div>
  </div>
  <p class="lead reveal">The tempting idea: from where you are, always walk to the <b>closest unvisited point</b>. Simple, intuitive, efficient. Press play and watch it build a tour.</p>
  <div class="stage reveal">
    <canvas id="nnCanvas" height="300"></canvas>
    <div class="controls">
      <button class="btn" id="nnRun">▶ Run nearest-neighbor</button>
      <button class="btn ghost" id="nnGood">Nice instance</button>
      <button class="btn warm" id="nnBad">Tricky instance</button>
      <span class="readout" id="nnStatus">Tour length: —</span>
    </div>
  </div>
</div>`},

/* -------- 7. WHY NN IS WRONG -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> The twist</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">…and it's <span class="h-warm">completely wrong</span></h2>
  <p class="lead reveal">Nearest-neighbor <em>always</em> returns a tour — but not the shortest one, and sometimes not even close. Put points on a line at distances like <code>-1, 1, -3, 3, -11, 11</code>. Starting from 0, the robot <b>hopscotches left–right–left–right</b> across the middle.</p>
  <div class="stage reveal">
    <canvas id="hopCanvas" height="150"></canvas>
    <div class="controls">
      <button class="btn" id="hopRun">▶ Watch it hopscotch</button>
      <span class="readout" id="hopStatus">Nearest-neighbor vs. the optimal walk.</span>
    </div>
  </div>
  <div class="callout reveal"><span class="tag">Can't we just fix the start point?</span>
  Start from the left-most point and this instance works — until you rotate it 90°. No choice of starting point saves nearest-neighbor; there's always a set that breaks it.</div>
</div>`},

/* -------- 8. CLOSEST PAIR -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Idea #2 — try harder</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Closest-pair heuristic</h2>
  <p class="lead reveal">New plan: repeatedly connect the <b>closest pair of chain-endpoints</b> whose link won't close the loop early. It fixes the hopscotch example… but a fresh instance defeats it too.</p>
  <div class="grid two reveal">
    <div class="card"><h3 class="h-teal">Where it wins</h3><p>On the line of points, it grows a tidy central path outward — exactly right. Progress!</p></div>
    <div class="card"><h3 class="h-warm">Where it loses</h3><p>Two rows of points, rows slightly closer than neighbours in a row. It pairs <em>across the gap</em> first, then zig-zags — ~20%+ longer than optimal.</p></div>
  </div>
  <div class="callout reveal"><span class="tag">Uncomfortable truth</span>
  You <b>cannot tell which heuristic is better just by looking at them.</b> Both produce ugly tours on innocent-looking inputs. Intuition alone is not evidence.</div>
</div>`},

/* -------- 9. OPTIMAL / FACTORIAL EXPLOSION -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Idea #3 — the correct one</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Try <span class="h-accent">every</span> ordering</h2>
  <p class="lead reveal">Enumerate all <code>n!</code> orderings of the points, keep the shortest. This is provably <b>correct</b> — and hopelessly <b>slow</b>. Drag the slider to feel how fast <code>n!</code> explodes.</p>
  <div class="stage reveal">
    <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:10px">
      <div><span class="readout">Points n =</span> <b id="fN" style="font-size:1.4rem">10</b></div>
      <div class="readout" id="fFact"></div>
    </div>
    <input type="range" id="fSlider" min="1" max="25" value="10" style="width:100%;margin-top:14px">
    <div class="callout" id="fTime" style="margin-top:18px"><span class="tag">Time to check them all</span></div>
  </div>
  <p class="hint reveal">At n = 20 there are 2,432,902,008,176,640,000 orderings — a fast computer can't finish in a day. Real boards have n ≈ 1000. Forget it. This is the famous <b>Traveling Salesman Problem</b>.</p>
</div>`},

/* -------- 10. TSP TAKE-HOME -------- */
{html:`
<div class="wrap" style="text-align:center">
  <div class="kicker reveal" style="margin-left:auto;margin-right:auto"><span class="dot"></span> Section 1.1 · Take-home</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.2rem)">Algorithms vs. <span class="h-warm">heuristics</span></h2>
  <div class="grid two reveal" style="text-align:left;margin-top:34px">
    <div class="card"><h3 class="h-accent">Algorithm</h3><p>A procedure that <b>always</b> produces a correct result. Guaranteed. Provable.</p></div>
    <div class="card"><h3 class="h-warm">Heuristic</h3><p>Usually does a good job, but offers <b>no guarantee</b>. Great in practice, dangerous when correctness matters.</p></div>
  </div>
  <div class="callout good reveal" style="text-align:left"><span class="tag">Remember</span>
  Nearest-neighbor and closest-pair are <b>heuristics</b>. Brute-force enumeration is a correct but impractical <b>algorithm</b>. The art is finding something that is <em>both</em> correct and efficient.</div>
</div>`},

/* -------- 11. SECTION 1.2 DIVIDER + MOVIE SCHEDULING -------- */
{section:true, html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Section 1.2</div>
  <div class="big-num reveal">1.2</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.4rem)">Selecting the Right Jobs</h2>
  <p class="subtitle reveal">You're an in-demand actor with many movie offers, each fixed to a time interval. You can't do two that overlap, and every film pays the same. <b>Star in as many as possible.</b></p>
  <div class="analogy reveal"><span class="emoji">🎬</span><div class="txt">Same shape as booking <strong>meeting rooms</strong> or <strong>classes</strong>: pick the biggest set of appointments that don't clash. This is the classic <em>interval scheduling</em> problem.</div></div>
</div>`},

/* -------- 12. MOVIE SCHEDULING INTERACTIVE -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Try the heuristics yourself</div>
  <h2 class="title reveal" style="font-size:clamp(1.6rem,4.3vw,2.8rem)">Which jobs would <em>you</em> pick?</h2>
  <p class="lead reveal">Each bar is a film offer. Run a strategy and see how many non-overlapping jobs it lands. The <span style="color:var(--good)">green</span> bars are the ones it accepts.</p>
  <div class="stage reveal">
    <canvas id="msCanvas" height="260"></canvas>
    <div class="controls">
      <button class="btn ghost" id="msEarliest">Earliest start first</button>
      <button class="btn ghost" id="msShortest">Shortest job first</button>
      <button class="btn teal" id="msOptimal">Earliest finish first ✓</button>
      <button class="btn" id="msReset">Reset</button>
    </div>
    <div class="readout" id="msStatus" style="margin-top:12px">Pick a strategy to schedule.</div>
  </div>
</div>`},

/* -------- 13. SCHEDULING HEURISTICS FAIL -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Two tempting ideas, both flawed</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Why the easy rules fail</h2>
  <div class="grid two reveal">
    <div class="card"><h3 class="h-warm">Earliest start first</h3><p>"Always be working." But one long early job — <em>War and Peace</em> — can block every other opportunity. One job instead of many.</p></div>
    <div class="card"><h3 class="h-warm">Shortest job first</h3><p>"Bang them out fast." But one short job can straddle two others, killing both. You lose half the optimal payoff.</p></div>
  </div>
  <div class="callout reveal"><span class="tag">Exhaustive search</span>
  Testing all <code>2ⁿ</code> subsets is correct — and much cheaper than the robot's <code>n!</code>. At n = 20 that's ~1M subsets (seconds). But at n = 100, <code>2¹⁰⁰</code> is astronomically hopeless again.</div>
</div>`},

/* -------- 14. OPTIMAL SCHEDULING -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> The winning insight</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Earliest <span class="h-teal">completion</span> first</h2>
  <p class="lead reveal">Look at the job that <b>finishes first</b>. Any jobs overlapping it all conflict with each other, so we can take at most one from that group. The earliest-finishing one frees up the most future room — so we can <b>never lose</b> by picking it.</p>
  <pre class="reveal"><span class="fn">OptimalScheduling</span>(I)
  <span class="kw">while</span> I is not empty:
    accept the job in I with the <span class="kw">earliest completion date</span>
    delete it, and every job that overlaps it, from I</pre>
  <div class="callout good reveal"><span class="tag">This one is correct <em>and</em> efficient</span>
  Unlike TSP, movie scheduling has a fast, provably-optimal algorithm. This "always safe to take the earliest finisher" argument is your first taste of a <b>greedy correctness proof</b>.</div>
  <p class="lead reveal">Seeking counterexamples that break "pretender" algorithms is a core skill — and efficient correct algorithms are often lurking, waiting to be found.</p>
</div>`},

/* -------- 15. SECTION 1.3 DIVIDER -------- */
{section:true, html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Section 1.3</div>
  <div class="big-num reveal">1.3</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.4rem)">Reasoning about Correctness</h2>
  <p class="subtitle reveal">We've seen reasonable-looking algorithms crumble. So how do we <em>know</em> one is right? The primary tool is a <b>proof</b> — an honest, crisp argument, not a mess of symbols.</p>
</div>`},

/* -------- 16. WHAT IS A PROOF -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Anatomy of a proof</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">What a proof actually is</h2>
  <div class="grid four reveal">
    <div class="card"><span class="ico">1️⃣</span><h3>Claim</h3><p>A clear, precise statement of what you're proving.</p></div>
    <div class="card"><span class="ico">2️⃣</span><h3>Assumptions</h3><p>Things taken as true, available to use.</p></div>
    <div class="card"><span class="ico">3️⃣</span><h3>Chain of reasoning</h3><p>Steps leading from assumptions to the claim.</p></div>
    <div class="card"><span class="ico">∎</span><h3>QED</h3><p>The little square — "thus it is demonstrated."</p></div>
  </div>
  <div class="callout info reveal"><span class="tag">Not about formality</span>
  A proof is a <b>demonstration</b>. It's useful only when it's an honest argument for <em>why</em> the algorithm works. Dressing up a fuzzy idea in symbols proves nothing.</div>
</div>`},

/* -------- 17. PROBLEMS & PROPERTIES -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> 1.3.1 · Specifying problems</div>
  <h2 class="title reveal" style="font-size:clamp(1.6rem,4.3vw,2.8rem)">Ask the wrong question…</h2>
  <p class="lead reveal">A problem spec has two parts: the <b>allowed inputs</b> and the <b>required output</b>. Get these fuzzy and no correctness proof is even possible.</p>
  <div class="grid three reveal">
    <div class="card"><h3 class="h-warm">Too-broad inputs</h3><p>Allow films with gaps (Sept + Nov, skip Oct) and the neat scheduling algorithm collapses — no efficient algorithm exists for that version.</p></div>
    <div class="card"><h3 class="h-warm">Ill-defined output</h3><p>"Best route" is meaningless. Shortest? Fastest? Fewest turns? Each is a different answer.</p></div>
    <div class="card"><h3 class="h-warm">Compound goals</h3><p>"Shortest route with ≤ 2× the necessary turns" is well-defined but a nightmare to solve. Pick <em>one</em> criterion.</p></div>
  </div>
  <div class="callout good reveal"><span class="tag">Honorable technique</span>
  <b>Narrow the inputs</b> until a correct, efficient algorithm exists — e.g. restrict graphs to trees, or geometry from 2D to 1D.</div>
</div>`},

/* -------- 18. EXPRESSING ALGORITHMS -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> 1.3.2 · How to write an algorithm</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">English → pseudocode → code</h2>
  <p class="lead reveal">Three notations, trading <b>ease of expression</b> against <b>precision</b>. Pseudocode is "a programming language that never complains about syntax errors" — the happy medium.</p>
  <div class="grid three reveal">
    <div class="card"><h3>English</h3><p>Most natural, least precise. Best for conveying the <em>idea</em> (with pictures!).</p></div>
    <div class="card"><h3>Pseudocode</h3><p>The middle ground — structured, but forgiving.</p></div>
    <div class="card"><h3>Real code</h3><p>Precise, but hard to write and read. Use it to nail tricky details.</p></div>
  </div>
  <div class="callout reveal"><span class="tag">Take-home lesson</span>
  The heart of any algorithm is an <b>idea</b>. If your idea isn't obvious when you write it down, you're using too low-level a notation. Clarity is the goal — not looking formal.</div>
</div>`},

/* -------- 19. COUNTEREXAMPLES -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> 1.3.3 · Demonstrating incorrectness</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">The power of a counterexample</h2>
  <p class="lead reveal">The best way to prove an algorithm <em>wrong</em> is a single instance where it fails. No one defends an algorithm after a clean counterexample. A good one has two properties:</p>
  <div class="grid two reveal">
    <div class="card"><h3 class="h-accent">Verifiability</h3><p>You can (1) compute what the algorithm gives, and (2) show a better answer exists.</p></div>
    <div class="card"><h3 class="h-teal">Simplicity</h3><p>All clutter stripped away, so you can hold it in your head and see <em>exactly</em> why it breaks.</p></div>
  </div>
  <div class="callout info reveal"><span class="tag">Take-home lesson</span>
  Searching for counterexamples is the <b>best way to disprove</b> a heuristic — and it relies on inspiration more than exhaustion.</div>
</div>`},

/* -------- 20. COUNTEREXAMPLE TECHNIQUES -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> A counterexample-hunter's toolkit</div>
  <h2 class="title reveal" style="font-size:clamp(1.6rem,4.3vw,2.8rem)">Five ways to break an algorithm</h2>
  <p class="lead reveal">Click each tactic to reveal how it works. Pros try small examples; amateurs draw one big messy instance and stare helplessly.</p>
  <div class="objgrid reveal" id="ceGrid"></div>
</div>`},

/* -------- 21. QUIZ 1 -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Quick check</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Checkpoint quiz</h2>
  <div class="quiz reveal" data-quiz="1">
    <div class="q">1. What's the difference between an <em>algorithm</em> and a <em>heuristic</em>?</div>
    <button class="opt" data-correct="false">A heuristic is always faster than an algorithm.</button>
    <button class="opt" data-correct="true">An algorithm always gives a correct result; a heuristic gives no guarantee.</button>
    <button class="opt" data-correct="false">They mean the same thing.</button>
    <button class="opt" data-correct="false">An algorithm only works on numbers.</button>
    <div class="feedback"></div>
  </div>
  <div class="quiz reveal" data-quiz="2">
    <div class="q">2. Best way to prove an algorithm is <em>incorrect</em>?</div>
    <button class="opt" data-correct="false">Say "it's obvious it fails."</button>
    <button class="opt" data-correct="false">Run it on a huge random input.</button>
    <button class="opt" data-correct="true">Produce one simple, verifiable counterexample.</button>
    <button class="opt" data-correct="false">Rewrite it in a faster language.</button>
    <div class="feedback"></div>
  </div>
</div>`},

/* -------- 22. SECTION 1.4 DIVIDER -------- */
{section:true, html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Section 1.4</div>
  <div class="big-num reveal">1.4</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.4rem)">Induction &amp; Recursion</h2>
  <p class="subtitle reveal">Failing to find a counterexample doesn't make an algorithm correct. When you need positive proof, <b>mathematical induction</b> is usually the tool — and it's the same idea as recursion.</p>
</div>`},

/* -------- 23. INDUCTION = RECURSION -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Two words for one idea</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Recursion <em>is</em> induction in action</h2>
  <div class="grid two reveal">
    <div class="card"><h3 class="h-accent">Induction (proof)</h3><p>Prove a base case (n = 1). Assume true up to n−1. Prove it for n using that assumption. Done.</p></div>
    <div class="card"><h3 class="h-teal">Recursion (code)</h3><p>Handle a base case directly. Otherwise break the big case into smaller pieces and call yourself on them.</p></div>
  </div>
  <div class="analogy reveal"><span class="emoji">🪜</span><div class="txt">Both share <strong>a boundary condition</strong> (where you stop) and <strong>a general rule</strong> (that shrinks the problem). Understand one and you understand the other — that's why so many algorithms we study are recursive or incremental.</div></div>
  <div class="callout good reveal"><span class="tag">Insertion sort, proved</span>
  Base: a 1-element array is sorted. Assume the first n−1 elements end up sorted. Inserting element <code>x</code> into its unique slot keeps the whole thing sorted. ∎</div>
</div>`},

/* -------- 24. INDUCTION PITFALLS -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Where inductive proofs go wrong</div>
  <h2 class="title reveal" style="font-size:clamp(1.6rem,4.3vw,2.8rem)">Two subtle traps</h2>
  <div class="grid two reveal">
    <div class="card"><h3 class="h-warm">Boundary errors</h3><p>Careless base/edge cases. The insertion-sort proof glibly assumed a "unique spot between two elements" — but inserting the min or max needs special care.</p></div>
    <div class="card"><h3 class="h-warm">Cavalier extension</h3><p>Assuming a big solution = small solution + one more piece. Adding one interval can change the <em>entire</em> optimal schedule. Bold hand-waving "proves" incorrect algorithms.</p></div>
  </div>
  <div class="callout info reveal"><span class="tag">Pro tip: strengthen the hypothesis</span>
  In the <code>Increment(y)</code> example, assuming truth only for <code>n−1</code> isn't enough — the recursion calls on ⌊y/2⌋. Assume it holds for <b>all</b> <code>y ≤ n−1</code>. It costs nothing and rescues the proof.</div>
  <div class="callout reveal"><span class="tag">Take-home lesson</span>
  Induction is usually the right way to verify a <b>recursive or incremental</b> algorithm — but stay suspicious of your own reasoning.</div>
</div>`},

/* -------- 25. SECTION 1.5 DIVIDER -------- */
{section:true, html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Section 1.5</div>
  <div class="big-num reveal">1.5</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.4rem)">Modeling the Problem</h2>
  <p class="subtitle reveal">Modeling is the art of describing your messy application in terms of clean, well-understood structures. It's the single most important step toward a solution — and it lets you reuse everything already known.</p>
</div>`},

/* -------- 26. COMBINATORIAL OBJECTS -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> 1.5.1 · The vocabulary of modeling</div>
  <h2 class="title reveal" style="font-size:clamp(1.6rem,4.3vw,2.8rem)">Seven fundamental structures</h2>
  <p class="lead reveal">Real problems reduce to a small set of abstract objects. Learn the <b>trigger words</b> — click each card to see when it's the object in question.</p>
  <div class="objgrid reveal" id="coGrid"></div>
</div>`},

/* -------- 27. RECURSIVE OBJECTS -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> 1.5.2 · Objects made of themselves</div>
  <h2 class="title reveal" style="font-size:clamp(1.6rem,4.3vw,2.8rem)">Recursive structures</h2>
  <p class="lead reveal">Thinking recursively means spotting <b>big things made of smaller things of exactly the same type</b>. Delete a piece and what's left is a smaller version of the same object.</p>
  <div class="grid two reveal">
    <div class="card"><h3 class="h-accent">Delete &amp; shrink</h3><p>Remove the first element of a permutation → a smaller permutation. Delete a graph vertex → a smaller graph. Drop a string's first char → a shorter string.</p></div>
    <div class="card"><h3 class="h-teal">Split in two</h3><p>Cut a point cloud with a line → two clouds. Slice a polygon along a chord → two polygons. Every structure decomposes.</p></div>
  </div>
  <div class="analogy reveal"><span class="emoji">🥗</span><div class="txt">Skiena's favourite: a <strong>salad is recursive</strong> — take a bite and what's left is a smaller salad. A <strong>hamburger is not</strong> — take a bite and what's left is… something disgusting.</div></div>
  <div class="callout reveal"><span class="tag">Two ingredients</span>
  Every recursive description needs <b>decomposition rules</b> + <b>base cases</b> (the smallest object — an empty set, a single vertex, a triangle, the empty string).</div>
</div>`},

/* -------- 28. SECTION 1.6 CONTRADICTION -------- */
{section:true, html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Section 1.6</div>
  <div class="big-num reveal">1.6</div>
  <h2 class="title reveal" style="font-size:clamp(1.8rem,5vw,3.2rem)">Proof by Contradiction</h2>
  <p class="subtitle reveal">Not everyone proves by induction. Sometimes the sharpest tool is contradiction: assume the opposite of what you want, and drive it into an absurdity.</p>
</div>`},

/* -------- 29. CONTRADICTION EUCLID -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> The scheme, and a classic</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Assume the opposite → break it</h2>
  <div class="grid three reveal">
    <div class="card"><span class="ico">①</span><h3>Assume false</h3><p>Suppose the statement you want to prove is <em>not</em> true.</p></div>
    <div class="card"><span class="ico">②</span><h3>Follow the logic</h3><p>Derive consequences of that assumption.</p></div>
    <div class="card"><span class="ico">③</span><h3>Hit absurdity</h3><p>Show a consequence is clearly, ridiculously false → the assumption must be wrong.</p></div>
  </div>
  <div class="callout info reveal" style="margin-top:26px"><span class="tag">Euclid: infinitely many primes</span>
  Suppose there are only finitely many primes <code>p₁…pₘ</code>. Build <code>N = p₁·p₂···pₘ</code>. Now <code>N+1</code> isn't divisible by any of them (each leaves remainder 1) — so it's a new prime, or has a prime factor not on the list. Contradiction. There must be infinitely many. <b>Touché!</b></div>
  <p class="hint reveal">For contradiction to convince, the final consequence must be <em>clearly</em> false. Muddy outcomes don't count. You'll meet this again in minimum-spanning-tree proofs.</p>
</div>`},

/* -------- 30. WAR STORY -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Section 1.8 · War story</div>
  <h2 class="title reveal" style="font-size:clamp(1.6rem,4.3vw,2.8rem)">The psychic lottery 🎰</h2>
  <p class="lead reveal">A company sold software claiming to boost "psychic" lottery predictions. Given a promise that <em>k</em> of a chosen set of numbers will win, find the <b>fewest tickets</b> that guarantee a prize. Skiena modeled it as <b>set cover</b> — an NP-complete problem — and solved it with heuristics.</p>
  <div class="callout reveal"><span class="tag">The bug wasn't in the code</span>
  His first solution bought 28 tickets; the client showed 5 sufficed. They had <b>modeled the problem wrong</b> — trying to cover far more combinations than necessary. The code was fine; the <em>model</em> was too greedy.</div>
  <div class="callout good reveal"><span class="tag">The moral</span>
  <b>Validate your model on a tiny example — by hand — before you write a line of code.</b> Working one small instance past the client would have exposed the mistake instantly.</div>
</div>`},

/* -------- 31. ESTIMATION -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Section 1.9</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Estimation — principled guessing</h2>
  <p class="lead reveal">When you don't know the answer, <b>estimate</b>. Back-of-the-envelope reasoning about things like running time is a core skill. Skiena's jar of pennies (actually 1879) can be estimated three independent ways:</p>
  <div class="grid three reveal">
    <div class="card"><span class="ico">📦</span><h3>Volume</h3><p>Cylinder ≈ 5″ across, coins ~10 deep. (10×10)×(π×2.5²) ≈ <b>1962</b>.</p></div>
    <div class="card"><span class="ico">⚖️</span><h3>Weight</h3><p>Felt like a bowling ball (~10 lb). 181 pennies/lb × 10 ≈ <b>1810</b>.</p></div>
    <div class="card"><span class="ico">🪙</span><h3>Analogy</h3><p>~2 penny-rolls tall, ~10 rolls per layer, 2 layers × 50 ≈ <b>1000</b>.</p></div>
  </div>
  <div class="callout good reveal"><span class="tag">Best practice</span>
  Solve it several ways and check they agree in magnitude. If your high/low estimates land within a factor of 2–10, trust the reasoning. The <b>process</b> matters more than the exact number.</div>
</div>`},

/* -------- 32. QUIZ 2 -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Final check</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Wrap-up quiz</h2>
  <div class="quiz reveal" data-quiz="3">
    <div class="q">3. Why did the psychic-lottery program first give a wrong-sized answer?</div>
    <button class="opt" data-correct="false">The code had an infinite loop.</button>
    <button class="opt" data-correct="true">The problem was modeled incorrectly — it covered too many combinations.</button>
    <button class="opt" data-correct="false">The computer wasn't fast enough.</button>
    <button class="opt" data-correct="false">Set cover has no heuristics.</button>
    <div class="feedback"></div>
  </div>
  <div class="quiz reveal" data-quiz="4">
    <div class="q">4. Which correctly-modeled problem has a fast, provably-optimal algorithm?</div>
    <button class="opt" data-correct="false">Traveling Salesman (robot tour).</button>
    <button class="opt" data-correct="true">Movie scheduling (earliest completion first).</button>
    <button class="opt" data-correct="false">General set cover.</button>
    <button class="opt" data-correct="false">Scheduling with gapped intervals.</button>
    <div class="feedback"></div>
  </div>
  <div class="quiz reveal" data-quiz="5">
    <div class="q">5. Modeling a real application means…</div>
    <button class="opt" data-correct="true">Describing it in terms of well-understood structures like graphs, subsets, permutations.</button>
    <button class="opt" data-correct="false">Writing it in the fastest programming language.</button>
    <button class="opt" data-correct="false">Always using brute force first.</button>
    <button class="opt" data-correct="false">Avoiding any known algorithms.</button>
    <div class="feedback"></div>
  </div>
</div>`},

/* -------- 33. CHEAT SHEET -------- */
{html:`
<div class="wrap">
  <div class="kicker reveal"><span class="dot"></span> Keep this handy</div>
  <h2 class="title reveal" style="font-size:clamp(1.7rem,4.5vw,3rem)">Chapter 1 cheat sheet</h2>
  <div class="sheet reveal">
    <div class="box"><h4>🧠 Core distinctions</h4><ul>
      <li><b>Problem</b> = all inputs + output rule; <b>instance</b> = one input.</li>
      <li><b>Algorithm</b> = always correct; <b>heuristic</b> = no guarantee.</li>
      <li>Wanted: <b>correct · efficient · easy</b> — rarely all three.</li>
    </ul></div>
    <div class="box"><h4>⚠️ Correctness</h4><ul>
      <li>"It's obvious" is never a proof.</li>
      <li>Disprove with one simple, <b>verifiable counterexample</b>.</li>
      <li>Prove with <b>induction</b> (recursive/incremental algos).</li>
      <li>Or use <b>contradiction</b> — assume false, reach absurdity.</li>
    </ul></div>
    <div class="box"><h4>🔎 Break an algorithm</h4><ul>
      <li>Think <b>small</b> · think <b>exhaustively</b>.</li>
      <li>Hunt the <b>weakness</b> of greedy rules.</li>
      <li>Go for a <b>tie</b> · seek <b>extremes</b>.</li>
    </ul></div>
    <div class="box"><h4>🧩 Modeling toolkit</h4><ul>
      <li><b>Permutations</b>: arrangement, tour, order, sequence.</li>
      <li><b>Subsets</b>: cluster, group, selection, committee.</li>
      <li><b>Trees</b>: hierarchy, taxonomy, ancestry.</li>
      <li><b>Graphs</b>: network, circuit, web, relationship.</li>
      <li><b>Points / polygons / strings</b>: locations, regions, text.</li>
    </ul></div>
    <div class="box"><h4>⏱️ Cost of brute force</h4><ul>
      <li>Orderings → <b>n!</b> (TSP): dies by n ≈ 20.</li>
      <li>Subsets → <b>2ⁿ</b> (scheduling): dies by n ≈ 100.</li>
      <li>Narrow inputs to unlock fast exact algorithms.</li>
    </ul></div>
    <div class="box"><h4>💡 Golden rules</h4><ul>
      <li>Model first — it's the most important step.</li>
      <li>Validate the model on a tiny example by hand.</li>
      <li>Clarity of the <b>idea</b> beats fancy notation.</li>
      <li>Estimate answers several ways; check they agree.</li>
    </ul></div>
  </div>
</div>`},

/* -------- 34. SUMMARY -------- */
{section:true, html:`
<div class="wrap" style="text-align:center">
  <div class="kicker reveal" style="margin-left:auto;margin-right:auto"><span class="dot"></span> Chapter complete 🎉</div>
  <h2 class="title reveal" style="font-size:clamp(1.9rem,5.5vw,3.6rem)">You now think like<br>an <span class="h-accent">algorist</span></h2>
  <p class="subtitle reveal" style="margin-left:auto;margin-right:auto">The Oxford English Dictionary defines an <em>algorist</em> as "one skillful in reckonings or figuring." That's the mindset you've been building.</p>
  <div class="grid three reveal" style="text-align:left;margin-top:30px">
    <div class="card"><h3 class="h-accent">Recognise</h3><p>Spot the general problem hiding inside a specific task — and state it precisely.</p></div>
    <div class="card"><h3 class="h-teal">Verify</h3><p>Demand proof. Hunt counterexamples. Never trust "it's obvious."</p></div>
    <div class="card"><h3 class="h-warm">Model</h3><p>Translate reality into permutations, subsets, and graphs you can attack.</p></div>
  </div>
  <div class="controls reveal" style="justify-content:center;margin-top:34px">
    <button class="btn" onclick="go(0)">↺ Restart</button>
    <button class="btn ghost" onclick="go(33)">Open cheat sheet</button>
  </div>
  <p class="hint reveal" style="margin-top:22px">Next up in the book: Chapter 2 — <b>Algorithm Analysis</b> &amp; Big-O. That's where "efficient" gets its precise meaning.</p>
</div>`}

];

/* =========================================================================
   ENGINE — render slides, wire navigation, progress, dots, theme, keys
   ========================================================================= */
const deck = document.getElementById('deck');
let current = 0;
let lastDir = 1;

// build slide DOM from the SLIDES array
SLIDES.forEach((s,i)=>{
  const el = document.createElement('section');
  el.className = 'slide';
  el.dataset.index = i;
  el.innerHTML = s.html;
  deck.appendChild(el);
});
const slideEls = [...document.querySelectorAll('.slide')];

// build nav dots
const dotsWrap = document.getElementById('dots');
SLIDES.forEach((s,i)=>{
  const d = document.createElement('span');
  d.className = 'dot-nav' + (s.section ? ' section' : '');
  d.title = 'Slide '+(i+1);
  d.onclick = ()=>go(i);
  dotsWrap.appendChild(d);
});
const dotEls = [...document.querySelectorAll('.dot-nav')];

function render(){
  slideEls.forEach((el,i)=>{
    el.classList.toggle('active', i===current);
    el.classList.toggle('reverse', i===current && lastDir<0);
    if(i===current) el.scrollTop = 0;
  });
  dotEls.forEach((d,i)=>d.classList.toggle('on', i===current));
  document.getElementById('progress').style.width = ((current)/(SLIDES.length-1)*100)+'%';
  const pad = n=>String(n).padStart(2,'0');
  document.getElementById('counter').textContent = pad(current+1)+' / '+pad(SLIDES.length);
  document.getElementById('prevBtn').disabled = current===0;
  document.getElementById('nextBtn').disabled = current===SLIDES.length-1;
  // let per-slide widgets know they're visible
  onSlideShown(current);
}
function go(i){
  i = Math.max(0, Math.min(SLIDES.length-1, i));
  lastDir = i>=current ? 1 : -1;
  current = i;
  render();
}
function next(){ if(current<SLIDES.length-1) go(current+1); }
function prev(){ if(current>0) go(current-1); }

document.getElementById('nextBtn').onclick = next;
document.getElementById('prevBtn').onclick = prev;

// keyboard controls
document.addEventListener('keydown', e=>{
  if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();next();}
  else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();prev();}
  else if(e.key==='Home'){go(0);}
  else if(e.key==='End'){go(SLIDES.length-1);}
  else if(e.key.toLowerCase()==='d'){toggleTheme();}
  else if(e.key.toLowerCase()==='f'){toggleFs();}
});

// touch / swipe
let tx=0;
deck.addEventListener('touchstart',e=>tx=e.changedTouches[0].clientX,{passive:true});
deck.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-tx;
  if(Math.abs(dx)>60){ dx<0 ? next() : prev(); }
},{passive:true});

// theme toggle
function toggleTheme(){
  const root=document.documentElement;
  const light = root.getAttribute('data-theme')==='light';
  root.setAttribute('data-theme', light?'dark':'light');
  document.getElementById('themeBtn').textContent = light?'🌙':'☀️';
  // repaint any canvas widgets so colors follow the theme
  requestAnimationFrame(()=>{ drawNN(); drawHop(); drawMS(); });
}
document.getElementById('themeBtn').onclick = toggleTheme;

// fullscreen
function toggleFs(){
  if(!document.fullscreenElement){ document.documentElement.requestFullscreen?.(); }
  else { document.exitFullscreen?.(); }
}
document.getElementById('fsBtn').onclick = toggleFs;

/* small helper to read a CSS variable's current value (theme-aware) */
function cssVar(name){ return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }

/* =========================================================================
   WIDGET 1 — Insertion sort animation (bars)
   ========================================================================= */
const isBars = document.getElementById('isBars');
let isData=[], isI=1, isJ=1, isSorting=false, isTimer=null;

function isInit(){
  isData = Array.from({length:8},()=>Math.floor(Math.random()*90)+10);
  isI=1; isJ=1;
  isRender('reset');
  document.getElementById('isStatus').textContent='Ready — 8 values to sort.';
}
function isRender(mode){
  const max=Math.max(...isData);
  isBars.innerHTML='';
  isData.forEach((v,idx)=>{
    const b=document.createElement('div');
    b.className='bar';
    if(mode!=='reset'){
      if(idx<isI && idx!==isJ) b.classList.add('sorted');
      if(idx===isJ) b.classList.add('key');
      if(idx===isJ-1 && isSorting) b.classList.add('cmp');
    }
    b.style.height=(v/max*100)+'%';
    b.textContent=v;
    isBars.appendChild(b);
  });
}
/* one comparison/swap step of insertion sort */
function isStep(){
  if(isI>=isData.length){ // finished
    isRender('done');
    [...isBars.children].forEach(b=>b.classList.add('sorted'));
    document.getElementById('isStatus').textContent='✓ Sorted! Every element is in place.';
    stopIsPlay();
    return false;
  }
  if(isJ>0 && isData[isJ] < isData[isJ-1]){
    [isData[isJ],isData[isJ-1]]=[isData[isJ-1],isData[isJ]]; // swap
    isJ--;
    document.getElementById('isStatus').textContent=`Inserting value — sliding it left past larger neighbours.`;
  } else {
    isI++; isJ=isI;
    document.getElementById('isStatus').textContent=`Element ${Math.min(isI,isData.length)} parked. Picking up the next key.`;
  }
  isRender();
  return true;
}
function stopIsPlay(){ isSorting=false; clearInterval(isTimer); const b=document.getElementById('isPlay'); if(b) b.textContent='▶ Play'; }
document.getElementById('isStep').onclick = ()=>isStep();
document.getElementById('isShuffle').onclick = ()=>{stopIsPlay();isInit();};
document.getElementById('isPlay').onclick = function(){
  if(isSorting){ stopIsPlay(); return; }
  isSorting=true; this.textContent='⏸ Pause';
  isTimer=setInterval(()=>{ if(!isStep()) stopIsPlay(); }, 420);
};

/* =========================================================================
   WIDGET 2 — Nearest-neighbor TSP on a canvas
   ========================================================================= */
const nnCanvas=document.getElementById('nnCanvas');
let nnPts=[], nnOrder=[], nnAnim=0, nnRAF=null, nnMode='good';

function nnSetPoints(mode){
  nnMode=mode; stopNN();
  const w=nnCanvas.clientWidth, h=300;
  nnCanvas.width=w; nnCanvas.height=h;
  nnPts=[];
  if(mode==='good'){
    // roughly circular scatter -> NN does fine
    for(let k=0;k<9;k++){
      const a=k/9*Math.PI*2 + (Math.random()-.5)*.4;
      const r=Math.min(w,h)*0.34*(0.75+Math.random()*0.4);
      nnPts.push({x:w/2+Math.cos(a)*r, y:h/2+Math.sin(a)*r});
    }
  } else {
    // two tight clusters far apart -> NN wastes a long crossing
    for(let k=0;k<5;k++) nnPts.push({x:w*0.18+Math.random()*w*0.14, y:h*0.3+Math.random()*h*0.4});
    for(let k=0;k<5;k++) nnPts.push({x:w*0.68+Math.random()*w*0.14, y:h*0.3+Math.random()*h*0.4});
  }
  nnOrder=[]; nnAnim=0;
  document.getElementById('nnStatus').textContent='Tour length: —';
  drawNN();
}
function nnCompute(){
  // greedy nearest neighbor starting from point 0
  const n=nnPts.length, used=Array(n).fill(false);
  let cur=0; used[0]=true; const order=[0];
  for(let s=1;s<n;s++){
    let best=-1,bd=1e9;
    for(let j=0;j<n;j++){ if(used[j])continue;
      const d=Math.hypot(nnPts[cur].x-nnPts[j].x, nnPts[cur].y-nnPts[j].y);
      if(d<bd){bd=d;best=j;}
    }
    used[best]=true; order.push(best); cur=best;
  }
  return order;
}
function tourLen(order){
  let L=0;
  for(let i=0;i<order.length;i++){
    const a=nnPts[order[i]], b=nnPts[order[(i+1)%order.length]];
    L+=Math.hypot(a.x-b.x,a.y-b.y);
  }
  return L;
}
function drawNN(){
  if(!nnPts.length) return;
  const ctx=nnCanvas.getContext('2d');
  const w=nnCanvas.width,h=nnCanvas.height;
  ctx.clearRect(0,0,w,h);
  // edges drawn so far (rainbow by order)
  for(let i=0;i<nnAnim-1 && i<nnOrder.length-1;i++){
    const a=nnPts[nnOrder[i]], b=nnPts[nnOrder[i+1]];
    ctx.strokeStyle=`hsl(${i/nnPts.length*280},80%,60%)`;
    ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
  }
  // close the loop once fully built
  if(nnAnim>=nnPts.length){
    const a=nnPts[nnOrder[nnPts.length-1]], b=nnPts[nnOrder[0]];
    ctx.strokeStyle=cssVar('--accent-3'); ctx.setLineDash([6,6]); ctx.lineWidth=2.5;
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.setLineDash([]);
  }
  // points
  nnPts.forEach((p,i)=>{
    ctx.fillStyle=cssVar('--accent'); ctx.beginPath(); ctx.arc(p.x,p.y,7,0,7); ctx.fill();
    ctx.fillStyle=cssVar('--fg'); ctx.font='bold 12px '+cssVar('--mono'); ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(i, p.x, p.y-15);
  });
}
function stopNN(){ cancelAnimationFrame(nnRAF); }
function nnRun(){
  nnOrder=nnCompute(); nnAnim=0; stopNN();
  const tick=()=>{
    nnAnim++;
    drawNN();
    if(nnAnim<=nnPts.length){ nnRAF=setTimeout(()=>requestAnimationFrame(tick),320); }
    else {
      const L=tourLen(nnOrder);
      const msg = nnMode==='good'
        ? `Tour length ≈ ${Math.round(L)} px. Looks tidy — NN got lucky here.`
        : `Tour length ≈ ${Math.round(L)} px. Notice the wasteful zig-zag between clusters — a shorter tour exists.`;
      document.getElementById('nnStatus').textContent=msg;
    }
  };
  tick();
}
document.getElementById('nnRun').onclick=nnRun;
document.getElementById('nnGood').onclick=()=>nnSetPoints('good');
document.getElementById('nnBad').onclick=()=>nnSetPoints('bad');

/* =========================================================================
   WIDGET 3 — Hopscotch (NN on a line) vs optimal
   ========================================================================= */
const hopCanvas=document.getElementById('hopCanvas');
const HOP=[0,1,-1,3,-3,11,-11]; // distances from centre (as in the book)
let hopRAF=null;
function drawHop(step=999){
  const w=hopCanvas.clientWidth||600, h=150;
  hopCanvas.width=w; hopCanvas.height=h;
  const ctx=hopCanvas.getContext('2d');
  ctx.clearRect(0,0,w,h);
  const cx=w/2, top=45, bot=110, scale=(w*0.4)/11;
  // map value -> x
  const X=v=>cx+v*scale;
  // baseline
  ctx.strokeStyle=cssVar('--line'); ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(20,top);ctx.lineTo(w-20,top);ctx.stroke();
  ctx.beginPath();ctx.moveTo(20,bot);ctx.lineTo(w-20,bot);ctx.stroke();
  // NN order starting at 0: greedily jumps to nearest -> 0,1,-1,3,-3,11,-11
  const nnOrder=[0,1,-1,3,-3,11,-11];
  ctx.strokeStyle=cssVar('--accent-3'); ctx.lineWidth=2.5;
  for(let i=0;i<Math.min(step,nnOrder.length-1);i++){
    const a=X(nnOrder[i]), b=X(nnOrder[i+1]);
    const mid=(a+b)/2;
    ctx.beginPath(); ctx.moveTo(a,top); ctx.quadraticCurveTo(mid,top-28,b,top); ctx.stroke();
  }
  // optimal order: left to right sweep
  const opt=[-11,-3,-1,0,1,3,11];
  ctx.strokeStyle=cssVar('--good'); ctx.lineWidth=2.5;
  for(let i=0;i<opt.length-1;i++){
    const a=X(opt[i]), b=X(opt[i+1]);
    ctx.beginPath(); ctx.moveTo(a,bot); ctx.lineTo(b,bot); ctx.stroke();
  }
  // points + labels for both rows
  [[top,'NN'],[bot,'OPT']].forEach(([y,lbl])=>{
    HOP.forEach(v=>{ ctx.fillStyle=cssVar('--accent'); ctx.beginPath();ctx.arc(X(v),y,5,0,7);ctx.fill(); });
    ctx.fillStyle=cssVar('--fg-dim'); ctx.font='bold 11px '+cssVar('--mono'); ctx.textAlign='left';
    ctx.fillText(lbl, 20, y-12);
  });
  ctx.fillStyle=cssVar('--accent-3'); ctx.font='11px '+cssVar('--font'); ctx.textAlign='center';
  ctx.fillText('nearest-neighbor: hops left–right–left–right', cx, 24);
  ctx.fillStyle=cssVar('--good');
  ctx.fillText('optimal: one clean sweep', cx, h-8);
}
function hopRun(){
  cancelAnimationFrame(hopRAF);
  let s=0;
  const step=()=>{ drawHop(s); s++;
    if(s<=6){ hopRAF=setTimeout(()=>requestAnimationFrame(step),450); }
    else document.getElementById('hopStatus').textContent='See the wasteful back-and-forth? Same points, far worse tour.';
  };
  step();
}
document.getElementById('hopRun').onclick=hopRun;

/* =========================================================================
   WIDGET 4 — Factorial explosion slider
   ========================================================================= */
const fSlider=document.getElementById('fSlider');
function factBig(n){ let f=1n; for(let i=2n;i<=BigInt(n);i++) f*=i; return f; }
function humanTime(seconds){
  const u=[['year',3.15e7],['day',86400],['hour',3600],['minute',60],['second',1]];
  if(seconds<1e-3) return 'well under a second';
  for(const [name,s] of u){
    if(seconds>=s){ const v=seconds/s;
      if(name==='year' && v>1e6) return v.toExponential(2)+' years — longer than the age of the universe';
      return v.toLocaleString(undefined,{maximumFractionDigits:1})+' '+name+(v>=2?'s':'');
    }
  }
  return seconds.toFixed(2)+' seconds';
}
function fUpdate(){
  const n=+fSlider.value;
  document.getElementById('fN').textContent=n;
  const f=factBig(n);
  const digits=f.toString().length;
  const disp = digits>15 ? f.toString().slice(0,4).replace(/^(\d)(\d)/,'$1.$2')+'×10^'+(digits-1) : f.toLocaleString();
  document.getElementById('fFact').innerHTML='n! = <b style="color:var(--accent)">'+disp+'</b> orderings';
  // assume a billion tours checked per second
  const seconds = Number(f)/1e9;
  document.getElementById('fTime').innerHTML='<span class="tag">At 1 billion tours / second</span>'+humanTime(seconds);
}
fSlider.oninput=fUpdate;

/* =========================================================================
   WIDGET 5 — Movie scheduling interactive
   ========================================================================= */
const msCanvas=document.getElementById('msCanvas');
// intervals: [start,end,label]  (loosely mirrors Figure 1.5 flavour)
const MS=[
  [0,3,'"Discrete" Math'],[1,5,'Halting State'],[3,6,'Prog. Challenges'],
  [2,4,'Tarjan'],[5,7,'Steiner Tree'],[6,9,'Calculated Bets'],
  [4,8,'The Algorist'],[8,10,'Four Volumes']
];
let msPick=new Set();
function drawMS(){
  const w=msCanvas.clientWidth||600, rowH=28, gap=8, h=MS.length*(rowH+gap)+10;
  msCanvas.width=w; msCanvas.height=h;
  const ctx=msCanvas.getContext('2d');
  ctx.clearRect(0,0,w,h);
  const pad=110, maxT=10, scale=(w-pad-20)/maxT;
  MS.forEach((iv,i)=>{
    const y=10+i*(rowH+gap);
    const x=pad+iv[0]*scale, ww=(iv[1]-iv[0])*scale;
    const on=msPick.has(i);
    ctx.fillStyle= on ? cssVar('--good') : cssVar('--bg-softer');
    ctx.strokeStyle= on ? cssVar('--good') : cssVar('--line');
    ctx.lineWidth=1.5;
    roundRect(ctx,x,y,ww,rowH,8); ctx.fill(); ctx.stroke();
    ctx.fillStyle= on ? '#04231f' : cssVar('--fg-dim');
    ctx.font='600 11px '+cssVar('--font'); ctx.textAlign='left'; ctx.textBaseline='middle';
    ctx.fillText(iv[2], 8, y+rowH/2);
  });
}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function overlaps(a,b){ return a[0]<b[1] && b[0]<a[1]; }
function scheduleBy(sortFn,label){
  const idx=[...MS.keys()].sort(sortFn);
  const chosen=[]; msPick=new Set();
  for(const i of idx){ if(chosen.every(c=>!overlaps(MS[i],MS[c]))){ chosen.push(i); msPick.add(i);} }
  drawMS();
  document.getElementById('msStatus').innerHTML=
    `<b>${label}</b> → scheduled <b style="color:var(--good)">${chosen.length}</b> films.`+
    (label.includes('finish')?' This is the optimal count. ✓':' Not optimal — a better set exists.');
}
document.getElementById('msEarliest').onclick=()=>scheduleBy((a,b)=>MS[a][0]-MS[b][0],'Earliest start first');
document.getElementById('msShortest').onclick=()=>scheduleBy((a,b)=>(MS[a][1]-MS[a][0])-(MS[b][1]-MS[b][0]),'Shortest job first');
document.getElementById('msOptimal').onclick=()=>scheduleBy((a,b)=>MS[a][1]-MS[b][1],'Earliest finish first');
document.getElementById('msReset').onclick=()=>{msPick=new Set();drawMS();document.getElementById('msStatus').textContent='Pick a strategy to schedule.';};

/* =========================================================================
   WIDGET 6a — Counterexample techniques (flip cards)
   ========================================================================= */
const CE=[
  ['🔬','Think small','When algorithms fail, a tiny example usually exposes it — the TSP counterexamples used ≤ 6 points, scheduling used 3 intervals.'],
  ['🧮','Think exhaustively','For the first non-trivial n, only a few cases exist. Two intervals can only be disjoint, overlapping, or nested — enumerate them all.'],
  ['🎯','Hunt the weakness','If it says "always take the biggest" (greedy), ask precisely why grabbing the biggest could be the wrong move.'],
  ['🤝','Go for a tie','Make everything the same size. A greedy rule loses its basis for deciding and may return junk.'],
  ['🌗','Seek extremes','Mix huge & tiny, near & far. Two tight point-clouds distance d apart force the TSP tour to ≈ 2d, whatever happens inside.']
];
function buildCE(){
  const g=document.getElementById('ceGrid'); g.innerHTML='';
  CE.forEach(([ic,t,b])=>{
    const d=document.createElement('div'); d.className='obj';
    d.innerHTML=`<div class="oi">${ic}</div><h4>${t}</h4><div class="front">Tap to reveal →</div><div class="back">${b}</div>`;
    d.onclick=()=>d.classList.toggle('open');
    g.appendChild(d);
  });
}

/* =========================================================================
   WIDGET 6b — Combinatorial objects (flip cards)
   ========================================================================= */
const CO=[
  ['🔢','Permutations','Arrangements / orderings. {1,4,3,2} ≠ {4,3,2,1}.','<span class="kw2">Triggers:</span> arrangement · tour · ordering · sequence'],
  ['🎒','Subsets','Selections where order doesn\'t matter. {1,3,4} = {4,3,1}.','<span class="kw2">Triggers:</span> cluster · collection · group · selection'],
  ['🌳','Trees','Hierarchical relationships between items.','<span class="kw2">Triggers:</span> hierarchy · taxonomy · ancestor/descendant'],
  ['🕸️','Graphs','Relationships between arbitrary pairs of objects.','<span class="kw2">Triggers:</span> network · circuit · web · relationship'],
  ['📍','Points','Locations in geometric space (map coordinates).','<span class="kw2">Triggers:</span> site · position · data record · location'],
  ['🔺','Polygons','Regions & shapes in geometric space.','<span class="kw2">Triggers:</span> shape · region · configuration · boundary'],
  ['🔤','Strings','Sequences of characters or patterns.','<span class="kw2">Triggers:</span> text · characters · pattern · label'],
  ['🧭','Why it matters','Others have likely solved your problem — but filed under the structure, not your app\'s name.','<span class="kw2">Lesson:</span> learn the vocabulary to find prior work']
];
function buildCO(){
  const g=document.getElementById('coGrid'); g.innerHTML='';
  CO.forEach(([ic,t,f,b])=>{
    const d=document.createElement('div'); d.className='obj';
    d.innerHTML=`<div class="oi">${ic}</div><h4>${t}</h4><div class="front">${f}</div><div class="back">${b}</div>`;
    d.onclick=()=>d.classList.toggle('open');
    g.appendChild(d);
  });
}

/* =========================================================================
   QUIZZES — instant feedback
   ========================================================================= */
function wireQuizzes(){
  document.querySelectorAll('.quiz').forEach(q=>{
    const fb=q.querySelector('.feedback');
    q.querySelectorAll('.opt').forEach(opt=>{
      opt.onclick=()=>{
        const correct=opt.dataset.correct==='true';
        q.querySelectorAll('.opt').forEach(o=>{
          o.classList.add('disabled');
          if(o.dataset.correct==='true') o.classList.add('correct');
        });
        if(!correct) opt.classList.add('wrong');
        fb.textContent = correct ? '✓ Correct! Nicely reasoned.' : '✗ Not quite — the highlighted answer is right.';
        fb.className='feedback '+(correct?'ok':'no');
      };
    });
  });
}

/* =========================================================================
   Per-slide "on shown" hook — lazily initialise the widget on a slide
   the first time it becomes visible (and size canvases correctly).
   ========================================================================= */
let inited={};
function onSlideShown(i){
  if(i===3 && !inited[3]){ isInit(); inited[3]=true; }
  if(i===6 && !inited[6]){ nnSetPoints('good'); inited[6]=true; }
  if(i===6){ requestAnimationFrame(drawNN); }
  if(i===7){ requestAnimationFrame(()=>drawHop(0)); }
  if(i===9 && !inited[9]){ fUpdate(); inited[9]=true; }
  if(i===12){ requestAnimationFrame(drawMS); }
  if(i===20 && !inited[20]){ buildCE(); inited[20]=true; }
  if(i===26 && !inited[26]){ buildCO(); inited[26]=true; }
}

// redraw canvases on resize so everything stays crisp & responsive
let rz;
window.addEventListener('resize',()=>{
  clearTimeout(rz);
  rz=setTimeout(()=>{ if(current===6)drawNN(); if(current===7)drawHop(0); if(current===12)drawMS(); },150);
});

/* boot */
wireQuizzes();
render();
