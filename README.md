!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Shalome Zivanai · Freelance Web Design & Development</title>
<meta name="description" content="Freelance web designer and developer studying Cybersecurity. Secure websites and software for small businesses.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,500;1,9..144,700&family=Outfit:wght@300;400;500;600&family=Caveat:wght@600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{
  --white:#FFFFFF;
  --lilac-50:#F7F3FF;
  --lilac-100:#EDE5FF;
  --lilac-200:#D9C9FF;
  --purple-400:#9B6DFF;
  --purple-500:#7C3AED;
  --purple-600:#6527D6;
  --purple-800:#3B1580;
  --purple-900:#24094F;
  --ink:#1E1238;
  --muted:#5E5478;
  --font-serif:"Fraunces", Georgia, serif;
  --font-sans:"Outfit", system-ui, sans-serif;
  --font-hand:"Caveat", cursive;
  --font-mono:"JetBrains Mono", ui-monospace, Menlo, monospace;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:5rem}
body{margin:0;font-family:var(--font-sans);font-weight:300;font-size:1.0625rem;line-height:1.65;color:var(--ink);background:var(--white);padding-inline:max(16px,env(safe-area-inset-left))}
a{color:inherit}
p{margin:0}
h1,h2,h3{font-family:var(--font-serif);margin:0;line-height:1.1;letter-spacing:-.015em;text-wrap:balance}
:focus-visible{outline:3px solid var(--purple-400);outline-offset:3px;border-radius:6px}
.wrap{max-width:70rem;margin-inline:auto}
.eyebrow{font-family:var(--font-mono);font-size:.76rem;letter-spacing:.14em;text-transform:uppercase;color:var(--purple-500);font-weight:500}
.hand{font-family:var(--font-hand);font-size:1.5rem;color:var(--purple-500);font-weight:600}

/* nav: floating pill */
.nav{position:sticky;top:12px;z-index:20;margin-top:12px}
.nav .pill{max-width:70rem;margin-inline:auto;display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding:.6rem .7rem .6rem 1.2rem;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border:1px solid var(--lilac-200);border-radius:999px;box-shadow:0 8px 30px rgba(101,39,214,.12)}
.brand{font-family:var(--font-serif);font-weight:700;font-style:italic;text-decoration:none;color:var(--purple-600);font-size:1.15rem}
.nav ul{display:flex;gap:.2rem;list-style:none;margin:0;padding:0;flex-wrap:wrap;font-size:.92rem;font-weight:400}
.nav ul a{text-decoration:none;color:var(--muted);padding:.4rem .8rem;border-radius:999px;display:inline-block}
.nav ul a:hover{background:var(--lilac-100);color:var(--purple-800)}
.nav ul a.hire{background:var(--purple-500);color:#fff}
.nav ul a.hire:hover{background:var(--purple-600)}

/* hero */
.hero{text-align:center;padding-block:5rem 4rem;position:relative}
.hero::before{content:"";position:absolute;inset:-6rem 0 auto;height:34rem;z-index:-1;background:radial-gradient(60% 60% at 50% 30%,var(--lilac-100),transparent 70%)}
.badge{display:inline-flex;align-items:center;gap:.55rem;background:var(--lilac-100);color:var(--purple-800);padding:.4rem .95rem;border-radius:999px;font-size:.88rem;font-weight:500}
.badge i{width:.55rem;height:.55rem;border-radius:50%;background:var(--purple-500);box-shadow:0 0 0 4px rgba(124,58,237,.2)}
.hero h1{font-size:clamp(2.6rem,7vw,5.2rem);font-weight:700;margin:1.4rem auto 1.3rem;max-width:16ch}
.hero h1 em{font-style:italic;font-weight:500;color:var(--purple-500)}
.hero .lede{max-width:38rem;margin-inline:auto;color:var(--muted);font-size:1.2rem}
.cta{display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap;margin-top:2.2rem}
.btn{font:500 1rem var(--font-sans);text-decoration:none;cursor:pointer;padding:.85rem 1.6rem;border-radius:999px;border:2px solid var(--purple-500);color:var(--purple-600);background:#fff;transition:transform .15s,box-shadow .15s}
.btn:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(124,58,237,.25)}
.btn.solid{background:linear-gradient(135deg,var(--purple-500),var(--purple-600));color:#fff;border-color:transparent}
.btn.light{background:#fff;color:var(--purple-800);border-color:#fff}
.facts-row{display:flex;flex-wrap:wrap;justify-content:center;gap:.6rem;margin-top:2.8rem}
.profile-photo{margin:2.4rem auto 0;max-width:22rem}
.profile-photo__frame{padding:.8rem;border-radius:2rem;background:linear-gradient(135deg,var(--lilac-100),#fff 55%,var(--lilac-50));border:1px solid var(--lilac-200);box-shadow:0 20px 50px rgba(101,39,214,.14)}
.profile-photo img{display:block;width:100%;height:auto;border-radius:1.5rem;object-fit:cover}
.chip{font-family:var(--font-mono);font-size:.82rem;padding:.45rem .9rem;border:1px solid var(--lilac-200);border-radius:8px;background:var(--lilac-50);color:var(--purple-800)}
.chip b{font-weight:500;color:var(--purple-500)}

/* sections */
section{padding-block:4.5rem}
.head{max-width:40rem;margin-bottom:2.6rem}
.head h2{font-size:clamp(2rem,4.4vw,3.2rem);font-weight:700;margin-top:.6rem}
.head h2 em{font-style:italic;font-weight:500;color:var(--purple-500)}
.head p.sub{color:var(--muted);margin-top:.9rem}

/* services */
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.2rem}
.card{background:var(--lilac-50);border:1px solid var(--lilac-100);border-radius:24px;padding:2rem;display:flex;flex-direction:column;gap:.7rem;transition:transform .2s,box-shadow .2s,background .2s}
.card:hover{transform:translateY(-4px);background:#fff;box-shadow:0 18px 40px rgba(101,39,214,.14)}
.card .num{font-family:var(--font-serif);font-style:italic;font-size:2.6rem;color:var(--purple-400);line-height:1}
.card h3{font-size:1.6rem;font-weight:700}
.card p{color:var(--muted)}
.card .tags{font-family:var(--font-mono);font-size:.78rem;color:var(--purple-600);margin-top:auto;padding-top:.6rem}

/* education: purple band */
.band{background:linear-gradient(145deg,var(--purple-800),var(--purple-900));color:#fff;border-radius:36px;padding:3.5rem;margin-block:1rem;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:3rem;position:relative;overflow:hidden}
.band::after{content:"";position:absolute;right:-6rem;top:-6rem;width:20rem;height:20rem;border-radius:50%;background:radial-gradient(circle,rgba(155,109,255,.45),transparent 70%)}
.band .eyebrow{color:var(--lilac-200)}
.band h2{font-size:clamp(1.9rem,4vw,2.8rem);font-weight:700;margin-block:.6rem 1rem}
.band h2 em{font-style:italic;font-weight:500;color:var(--lilac-200)}
.band p{color:#E4DAFA}
.band dl{margin:0;display:grid;gap:.7rem;position:relative;z-index:1;align-content:center}
.band dl div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:.9rem 1.2rem;display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}
.band dt{font-family:var(--font-mono);font-size:.76rem;letter-spacing:.08em;text-transform:uppercase;color:var(--lilac-200);align-self:center}
.band dd{margin:0;font-weight:500}

/* security */
.checks{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}
.checks li{border:1.5px solid var(--lilac-200);border-radius:20px;padding:1.4rem;background:#fff}
.tick{display:grid;place-items:center;width:2rem;height:2rem;border-radius:50%;background:var(--purple-500);color:#fff;font-size:.95rem;margin-bottom:.8rem}
.checks strong{display:block;font-family:var(--font-serif);font-size:1.2rem;font-weight:700;margin-bottom:.25rem}
.checks span.d{color:var(--muted);font-size:.97rem}
.note{margin-top:1.6rem;padding:1.1rem 1.4rem;background:var(--lilac-50);border-left:4px solid var(--purple-500);border-radius:0 14px 14px 0;color:var(--muted);max-width:44rem;font-size:.97rem}

/* process: timeline */
.steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1rem;position:relative}
.steps::before{content:"";position:absolute;left:8%;right:8%;top:1.55rem;border-top:2px dashed var(--lilac-200);z-index:0}
.steps li{position:relative;z-index:1;text-align:center}
.steps .n{display:grid;place-items:center;width:3.1rem;height:3.1rem;margin:0 auto .9rem;border-radius:50%;background:#fff;border:2px solid var(--purple-500);color:var(--purple-600);font-family:var(--font-serif);font-weight:700;font-size:1.2rem}
.steps li:last-child .n{background:var(--purple-500);color:#fff}
.steps strong{display:block;font-family:var(--font-serif);font-size:1.25rem}
.steps span.d{display:block;color:var(--muted);font-size:.95rem;margin-top:.3rem}

/* help */
.help{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.4rem}
.panel{background:var(--lilac-50);border-radius:24px;padding:2rem;border:1px solid var(--lilac-100)}
.panel h3{font-size:1.5rem;margin-bottom:1rem;font-weight:700}
.panel ul{margin:0;padding-left:1.2rem;display:grid;gap:.5rem}
.panel ul li::marker{color:var(--purple-500)}
.tpl{background:#fff;border:1.5px dashed var(--purple-400);border-radius:16px;padding:1.1rem 1.2rem;font-family:var(--font-mono);font-size:.84rem;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere;margin-bottom:1rem}
.toast{font-family:var(--font-mono);font-size:.82rem;color:var(--purple-600);min-height:1.3em;margin-top:.5rem}

/* faq */
details{background:#fff;border:1px solid var(--lilac-200);border-radius:18px;padding:1.1rem 1.4rem;margin-bottom:.7rem}
details[open]{background:var(--lilac-50)}
summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:1rem;font-family:var(--font-serif);font-weight:700;font-size:1.15rem}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";color:var(--purple-500);font-size:1.5rem;line-height:1}
details[open] summary::after{content:"–"}
details p{color:var(--muted);margin-top:.7rem;max-width:42rem}

/* contact */
.contact{background:linear-gradient(135deg,var(--purple-500),var(--purple-800));color:#fff;border-radius:36px;padding:4rem 3rem;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2.5rem;align-items:center}
.contact h2{font-size:clamp(2rem,4.6vw,3.4rem);font-weight:700}
.contact h2 em{font-style:italic;font-weight:500;color:var(--lilac-200)}
.contact .sub{margin-top:1rem;color:#E9DFFF}
.contact .hand{color:var(--lilac-200);display:block;margin-top:1rem}
.contact-form{display:grid;gap:1rem}
.contact-form label{display:grid;gap:.35rem;color:var(--lilac-200);font-size:.92rem;font-weight:500}
.contact-form input,.contact-form textarea{display:block;width:100%;min-width:0;font:400 1rem var(--font-sans);background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.4);border-radius:12px;padding:.8rem 1rem;color:#fff}
.contact-form input::placeholder,.contact-form textarea::placeholder{color:#E9DFFF;opacity:1}
.contact-form textarea{min-height:8rem;resize:vertical}
.contact-form input:focus-visible,.contact-form textarea:focus-visible{outline:3px solid var(--lilac-200);outline-offset:3px}
.contact-form .btn{justify-self:start}
.form-note{color:#E9DFFF;font-size:.88rem}
.contact .eyebrow{color:var(--lilac-200)}
.contact .toast{color:#fff}
.stack p+p{margin-top:.3rem}

footer{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding-block:2.5rem 3rem;color:var(--muted);font-size:.9rem}

@media (max-width:900px){
  .band,.contact,.help{grid-template-columns:minmax(0,1fr)}
  .band{padding:2.2rem 1.6rem;border-radius:28px}
  .contact{padding:2.4rem 1.6rem;border-radius:28px}
  .checks{grid-template-columns:repeat(2,minmax(0,1fr))}
  .steps{grid-template-columns:minmax(0,1fr);gap:1.4rem}
  .steps::before{display:none}
  .steps li{display:grid;grid-template-columns:3.1rem minmax(0,1fr);column-gap:1rem;text-align:left}
  .steps .n{margin:0;grid-row:span 2}
}
@media (max-width:620px){
  .cards,.checks{grid-template-columns:minmax(0,1fr)}
  .nav .pill{border-radius:24px;padding:.7rem 1rem}
  .hero{padding-block:3rem 2.5rem}
  section{padding-block:3rem}
  .contact-form .btn{width:100%}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn:hover,.card:hover{transform:none}}
</style>
</head>
<body>

<header class="nav">
  <div class="pill">
    <a class="brand" href="#top">Shalome Zivanai</a>
    <nav aria-label="Sections">
      <ul>
        <li><a href="#services">Services</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#security">Security</a></li>
        <li><a href="#process">Process</a></li>
        <li><a href="#help">Need help</a></li>
        <li><a class="hire" href="#contact">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="wrap" id="top">

  <div class="hero">
    <span class="badge"><i aria-hidden="true"></i> Freelance · Taking on new projects</span>
    <h1>Websites &amp; software, built by someone who <em>studies how they get attacked.</em></h1>
    <p class="lede">I'm Shalome Zivanai, a freelance web designer and software developer. I design and build websites for small businesses and individuals, and I'm studying Cybersecurity, so security is part of the work from the first sketch, not added at the end.</p>
    <div class="cta">
      <a class="btn solid" href="#contact">Start a project</a>
      <a class="btn" href="#help">My website needs help</a>
    </div>
    <div class="profile-photo" aria-label="Photograph of Shalome Zivanai">
      <div class="profile-photo__frame">
        <img src="shalome%20zivanai%20profile.jpg" alt="Portrait photograph of Shalome Zivanai">
      </div>
    </div>
    <div class="facts-row" aria-label="Quick facts">
      <span class="chip"><b>role</b> web design · software dev</span>
      <span class="chip"><b>studying</b> cybersecurity</span>
      <span class="chip"><b>based in</b> [Bonn, Germany]</span>
      <span class="chip"><b>languages</b> [English, German]</span>
      <span class="chip"><b>reply time</b> within 1 working day</span>
    </div>
  </div>

  <section id="services">
    <div class="head">
      <p class="eyebrow">What I do</p>
      <h2>Four ways I can help with <em>your website</em></h2>
    </div>
    <div class="cards">
      <article class="card">
        <span class="num">01</span>
        <h3>Web design</h3>
        <p>Layouts, typography and colour that fit your business and work on a phone as well as a desktop. You see the design before anything is built.</p>
        <p class="tags">Figma · responsive · accessibility</p>
      </article>
      <article class="card">
        <span class="num">02</span>
        <h3>Website development</h3>
        <p>Fast, clean sites from a single landing page to a full multi-page business site, with a way for you to edit your own content.</p>
        <p class="tags">HTML/CSS · JavaScript · CMS setup</p>
      </article>
      <article class="card">
        <span class="num">03</span>
        <h3>Custom software</h3>
        <p>Booking forms, dashboards, internal tools and small web apps for jobs that off-the-shelf plugins handle badly.</p>
        <p class="tags">[Python] · [Node.js] · APIs · databases</p>
      </article>
      <article class="card">
        <span class="num">04</span>
        <h3>Fixes and maintenance</h3>
        <p>Something broke, loads slowly, or looks wrong after an update? I diagnose it, fix it and tell you what caused it.</p>
        <p class="tags">bug fixes · updates · speed · backups</p>
      </article>
    </div>
  </section>

  <section id="education" style="padding-block:1rem">
    <div class="band">
      <div style="position:relative;z-index:1">
        <p class="eyebrow">Education · In progress</p>
        <h2>Currently studying <em>Cybersecurity</em></h2>
        <p style="font-family:var(--font-serif);font-size:1.25rem;margin-bottom:.8rem;color:#fff">Bachelor of Science in Cybersecurity</p>
        <p>My studies cover how systems are attacked and defended: networks, secure coding, web application vulnerabilities and incident response. I apply that directly to client sites, for example by checking forms for injection risks and keeping login areas locked down.</p>
      </div>
      <dl>
        <div><dt>Institution</dt><dd>International University of Applied Sciences</dd></div>
        <div><dt>Programme</dt><dd>Cybersecurity</dd></div>
        <div><dt>Expected finish</dt><dd>2027</dd></div>
        <div><dt>Certifications</dt><dd>Working on CISSP, ComTIA Security+</dd></div>
      </dl>
    </div>
  </section>

  <section id="security">
    <div class="head">
      <p class="eyebrow">Security by default</p>
      <h2>What I check on <em>every site</em> I build or touch</h2>
    </div>
    <ul class="checks">
      <li><span class="tick" aria-hidden="true">✓</span><strong>HTTPS everywhere</strong><span class="d">Valid certificate, automatic renewal, no mixed content.</span></li>
      <li><span class="tick" aria-hidden="true">✓</span><strong>Security headers</strong><span class="d">Content-Security-Policy, X-Content-Type-Options and a sensible referrer policy.</span></li>
      <li><span class="tick" aria-hidden="true">✓</span><strong>Safe forms</strong><span class="d">Input validation, spam protection and no raw user input passed to the database.</span></li>
      <li><span class="tick" aria-hidden="true">✓</span><strong>Updated software</strong><span class="d">CMS, plugins and libraries brought up to date, with unused ones removed.</span></li>
      <li><span class="tick" aria-hidden="true">✓</span><strong>Locked-down logins</strong><span class="d">Strong passwords, two-factor where possible, and only the access each person needs.</span></li>
      <li><span class="tick" aria-hidden="true">✓</span><strong>Backups you can restore</strong><span class="d">Automatic copies stored away from the site, tested once so they work when needed.</span></li>
    </ul>
    <p class="note">I am a student, not a certified penetration tester. I will tell you when a job needs a specialist security audit instead of a developer's review.</p>
  </section>

  <section id="process">
    <div class="head">
      <p class="eyebrow">How a project runs</p>
      <h2>From first message <em>to launch</em></h2>
    </div>
    <ol class="steps">
      <li><span class="n">1</span><strong>Brief</strong><span class="d">A short call or message about your goals, audience and deadline.</span></li>
      <li><span class="n">2</span><strong>Quote</strong><span class="d">A written scope, timeline and fixed price before work starts.</span></li>
      <li><span class="n">3</span><strong>Design</strong><span class="d">Mockups to review. Changes happen here, before code.</span></li>
      <li><span class="n">4</span><strong>Build</strong><span class="d">Development with a private preview link you can test.</span></li>
      <li><span class="n">5</span><strong>Launch</strong><span class="d">Go-live checks, a handover walkthrough and ongoing support if you want it.</span></li>
    </ol>
  </section>

  <section id="help">
    <div class="head">
      <p class="eyebrow">Existing clients</p>
      <h2>Need help with <em>your website?</em></h2>
    </div>
    <div class="help">
      <div class="panel">
        <h3>Send me these details</h3>
        <ul>
          <li>The page address (URL) where the problem is.</li>
          <li>What you expected and what happens instead.</li>
          <li>When it started, and whether anything changed just before.</li>
          <li>A screenshot, and the device and browser you used.</li>
          <li>How urgent it is: down, broken feature, or small change.</li>
        </ul>
        <p class="note" style="max-width:none">Never send passwords by email or chat. If I need access, I will set up a separate account for the job.</p>
      </div>
      <div class="panel">
        <h3>Copy this request template</h3>
        <div class="tpl" id="tpl">Website:
Page address:
What I expected:
What happened instead:
When it started:
Urgency (down / broken / small change): </div>
        <button class="btn solid" id="copyTpl" type="button">Copy template</button>
        <p class="toast" id="toastTpl" role="status"></p>
      </div>
    </div>
  </section>

  <section id="faq">
    <div class="head">
      <p class="eyebrow">Questions</p>
      <h2>Before you <em>get in touch</em></h2>
    </div>
    <div>
      <details><summary>How long does a website take?</summary><p>A single-page site usually takes one to two weeks. A multi-page business site takes three to six, depending on how quickly I get your text and images.</p></details>
      <details><summary>Do I own the website afterwards?</summary><p>Yes. The code, design files and content are yours on final payment, and your domain and hosting stay in your own account.</p></details>
      <details><summary>Can you fix a site someone else built?</summary><p>Usually yes. I start with a short review, then quote the fix. If the site is too unsafe or outdated to repair sensibly, I will say so and suggest a rebuild.</p></details>
      <details><summary>Do you offer ongoing support?</summary><p>Yes. You can book single fixes as they come up, or a monthly plan covering updates, backups and small changes.</p></details>
      <details><summary>Are you available while you study?</summary><p>Yes. Projects are scheduled around my course load, so I give realistic dates up front and keep to them.</p></details>
    </div>
  </section>

  <section id="contact" style="padding-block:2rem 1rem">
    <div class="contact">
      <div>
        <h2>Let's talk about <em>your website.</em></h2>
        <p class="sub">Tell me what you need and I will reply within one working day.</p>
        <span class="hand">I'd love to hear your idea ✦</span>
      </div>
      <div class="stack">
        <form class="contact-form" action="mailto:your-email@example.com?subject=Website%20enquiry" method="post" enctype="text/plain">
          <label for="contact-name">Name
            <input id="contact-name" name="name" type="text" autocomplete="name" required>
          </label>
          <label for="contact-email">Email
            <input id="contact-email" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
          </label>
          <label for="contact-message">Message
            <textarea id="contact-message" name="message" rows="5" required></textarea>
          </label>
          <button class="btn light" type="submit">Send message</button>
          <p class="form-note">Your email app will open so you can send your message.</p>
        </form>
        <p class="eyebrow" style="margin-top:1.2rem">Also on</p>
        <p>[LinkedIn / GitHub / Phone]</p>
      </div>
    </div>
  </section>

  <footer>
    <span>© 2026 Shalome Zivanai, freelance web design and development</span>
    <span>Cybersecurity</span>
  </footer>
</main>

<script>
function wire(btnId, srcId, toastId){
  var btn=document.getElementById(btnId), src=document.getElementById(srcId), toast=document.getElementById(toastId);
  function msg(t){toast.textContent=t;setTimeout(function(){toast.textContent=""},2500)}
  function fallback(){
    try{var r=document.createRange();r.selectNodeContents(src);var s=getSelection();s.removeAllRanges();s.addRange(r)}catch(e){}
    msg("Selected. Press Ctrl+C or Cmd+C to copy.");
  }
  btn.addEventListener("click",function(){
    try{navigator.clipboard.writeText(src.textContent).then(function(){msg("Copied.")},fallback)}catch(e){fallback()}
  });
}
wire("copyTpl","tpl","toastTpl");
</script>
</body>
</html>
