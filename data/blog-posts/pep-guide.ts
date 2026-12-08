import type { BlogPost } from "@/data/blog";

// Long-form PEP guide. Facts aligned with WHO "Guidelines for HIV post-exposure prophylaxis" (July 2024)
// and CDC nPEP guidelines (2025). No doses or fees are given on purpose — those are decided by the doctor.
export const PEP_GUIDE: BlogPost = {
  slug: "hiv-pep-post-exposure-prophylaxis-guide",
  title: "HIV PEP Explained: 72-Hour Rule, Medicines & Follow-Up",
  date: "2026-12-08",
  excerpt:
    "Possible HIV exposure? PEP can stop infection if started fast — ideally within 24 hours, never later than 72. What to do, what to expect, side effects and tests.",
  cover: "/images/blog-pep-72-hours.webp",
  tags: ["PEP", "HIV prevention", "72 hours", "Delhi"],
  videoTreatment: "prep-pep",
  faqs: [
    {
      q: "Can I start PEP after 72 hours?",
      a: "No. PEP is not recommended after 72 hours because it is unlikely to work by then. If more than 72 hours have passed, speak to a doctor about HIV testing at the right times and about PrEP for the future.",
    },
    {
      q: "Is PEP 100% effective?",
      a: "No medicine is 100%, but PEP greatly lowers the chance of HIV infection when it is started early and all 28 days are taken without missing doses. Most PEP failures happen when doses are missed or when risk continues during or after the course.",
    },
    {
      q: "Do I need PEP after a condom burst?",
      a: "Often yes, if the partner's HIV status is unknown or positive and not virally suppressed. A doctor will ask a few quick questions about the type of sex and the partner, and decide within minutes. Call as soon as possible — do not wait to see if symptoms appear.",
    },
    {
      q: "Can I buy PEP tablets directly from a chemist?",
      a: "Please don't. PEP needs a quick HIV test, a check of kidney function and hepatitis B status, and the right three-drug combination. Wrong or incomplete medicines can fail and can cause drug resistance if HIV infection has already happened.",
    },
    {
      q: "What are the side effects of PEP?",
      a: "Modern PEP medicines are usually well tolerated. Some people feel mild nausea, headache, tiredness or sleep changes in the first days, which usually settle. Do not stop the medicine on your own — call your doctor, who can help manage side effects.",
    },
    {
      q: "When should I get an HIV test after PEP?",
      a: "Your doctor will usually test at the start, then again around 4–6 weeks and about 3 months after the exposure. Testing for syphilis, hepatitis B and C, and other STIs may be advised too.",
    },
    {
      q: "Is PEP the same as PrEP?",
      a: "No. PEP is an emergency 28-day course taken after a possible exposure. PrEP is taken before exposure by people who are at ongoing risk. If you have needed PEP more than once, ask your doctor whether PrEP is right for you.",
    },
  ],
  html: `
<div class="answer-box answer-urgent">
  <p><strong>Quick answer:</strong> PEP (post-exposure prophylaxis) is a 28-day course of HIV medicines that can prevent HIV infection after a possible exposure — for example a condom burst, sex with a partner of unknown status, sexual assault or a needle injury. It works best when started as soon as possible, <strong>ideally within 24 hours and no later than 72 hours</strong>. If this is you, call a doctor now: <a href="tel:+919871605858">+91 98716 05858</a>.</p>
</div>

<h2 id="what-is-pep">What is PEP?</h2>
<p>PEP stands for <strong>post-exposure prophylaxis</strong>. "Post-exposure" means after contact with HIV may have happened, and "prophylaxis" means prevention. When HIV enters the body, it takes some time to set up a permanent infection. Taking antiretroviral (ARV) medicines quickly during that window can stop the virus from establishing itself.</p>
<p>PEP is an <strong>emergency</strong> treatment. It is not meant for regular use; people at ongoing risk are better protected by <a href="/treatments/prep-pep">PrEP</a>, condoms, or both.</p>

<h2 id="who-needs-pep">Who may need PEP?</h2>
<p>A doctor may advise PEP if, in the last 72 hours, you had:</p>
<ul>
  <li>Vaginal or anal sex without a condom, or the condom broke or slipped, with a partner who has HIV or whose HIV status you don't know</li>
  <li>Sexual assault</li>
  <li>Shared needles, syringes or other injecting equipment</li>
  <li>A needle-stick or sharp injury, or blood splash into the eyes or mouth (common for healthcare workers)</li>
</ul>
<p>PEP is <strong>usually not needed</strong> for kissing, hugging, sharing food or toilets, or mosquito bites — HIV does not spread this way. Oral sex carries a much lower risk, and PEP is decided case by case. If your partner has HIV but has been on treatment with an undetectable viral load, the risk of sexual transmission is effectively zero (U=U); your doctor may tell you PEP is not needed. Don't decide alone — a short call is enough to assess your risk.</p>

<h2 id="72-hours">Why the 72-hour window matters</h2>
<p>Time is the single most important factor. The World Health Organization advises starting PEP as soon as possible — <strong>ideally within 24 hours, and no later than 72 hours</strong> after exposure. The earlier you start, the better it works. After 72 hours, PEP is not recommended, because it is unlikely to help.</p>
<p>So do not wait for symptoms, a weekend to pass, or a test result. Most people with a new HIV infection have no symptoms at first, and an HIV test done the next day cannot show whether that exposure infected you.</p>

<h2 id="what-to-do-now">What to do right now (step by step)</h2>
<ol>
  <li><strong>Don't panic, but act today.</strong> Call or WhatsApp a doctor and say "I need PEP". Note the approximate time of exposure.</li>
  <li><strong>Get first aid if needed.</strong> For a needle injury, wash with soap and water; for a splash, rinse eyes or mouth with plenty of water. Do not squeeze, scrub or use bleach.</li>
  <li><strong>Go to a clinic or hospital.</strong> The doctor will ask a few private questions about what happened and do a rapid HIV test.</li>
  <li><strong>Start the first dose immediately.</strong> Guidelines say the first dose should not be delayed while waiting for other lab results.</li>
  <li><strong>Complete all 28 days.</strong> Take the medicine at the same time each day and keep your follow-up visits.</li>
</ol>

<h2 id="at-the-clinic">What happens at the clinic</h2>
<p>A PEP visit is quick and confidential. At Dr. Vinod Raina Clinic in Saket it usually includes:</p>
<ul>
  <li><strong>Risk assessment</strong> — what type of exposure, when, and what is known about the partner or source</li>
  <li><strong>Baseline tests</strong> — a rapid HIV test (PEP is only for people who are HIV-negative), and as needed kidney function, liver tests, hepatitis B and C, syphilis and other STI tests</li>
  <li><strong>First dose and a 28-day prescription</strong>, with clear instructions</li>
  <li><strong>A follow-up plan</strong> for side effects, test dates and future prevention</li>
</ul>
<p>Tests for <a href="/treatments/sti-testing">other STIs</a> are often done at the same time, because the same exposure can carry those risks too.</p>

<h2 id="medicines">PEP medicines and the 28-day course</h2>
<p>Current WHO guidance prefers a <strong>three-drug</strong> PEP regimen, given as a <strong>28-day</strong> course. In India the common choice is a dolutegravir-based combination (for example tenofovir + lamivudine + dolutegravir), which is often available as a single tablet a day. Your doctor chooses the exact medicines based on your kidney function, other medicines you take, pregnancy and the type of exposure.</p>
<p>Two rules matter most:</p>
<ul>
  <li><strong>Do not miss doses.</strong> Set a daily phone alarm. If you miss one, take it as soon as you remember and ask your doctor what to do.</li>
  <li><strong>Do not stop early</strong>, even if you feel fine or a test is negative.</li>
</ul>

<h2 id="side-effects">Side effects</h2>
<p>Today's PEP medicines are much easier to take than older ones. Some people notice mild nausea, loose stools, headache, tiredness or trouble sleeping in the first few days; these usually settle on their own. Serious reactions are uncommon. If side effects bother you, call your doctor — there are simple ways to manage them, and sometimes the regimen can be changed. Stopping on your own is the bigger risk.</p>

<h2 id="during-pep">During the 28 days</h2>
<ul>
  <li>Use condoms every time, so that you don't pass on HIV in case PEP does not work, and to avoid a new exposure</li>
  <li>Avoid donating blood</li>
  <li>Watch for fever, rash, sore throat or swollen glands — these can be signs of early HIV infection and should be checked</li>
  <li>Tell your doctor about any other medicines or supplements, including antacids and multivitamins, which can interact with some PEP drugs</li>
</ul>

<h2 id="follow-up-tests">Follow-up testing</h2>
<p>PEP lowers the risk a lot, but follow-up tests confirm the result. Your doctor will usually advise an <a href="/treatments/hiv-aids-testing">HIV test</a> at the start, then around <strong>4–6 weeks</strong> and about <strong>3 months</strong> after the exposure. Hepatitis and syphilis tests may also be repeated. A negative result at the final test means PEP did its job.</p>

<h2 id="pep-vs-prep">PEP vs PrEP: what's the difference?</h2>
<table>
  <thead><tr><th></th><th>PEP</th><th>PrEP</th></tr></thead>
  <tbody>
    <tr><td>When taken</td><td>After a possible exposure</td><td>Before exposure, for ongoing protection</td></tr>
    <tr><td>Duration</td><td>28 days</td><td>As long as risk continues</td></tr>
    <tr><td>Start time</td><td>Within 72 hours — sooner is better</td><td>Planned, after an HIV test</td></tr>
    <tr><td>Best for</td><td>One-off emergencies</td><td>People with repeated risk</td></tr>
  </tbody>
</table>
<p>If you have needed PEP more than once, PrEP may suit you better. You can move from PEP straight onto PrEP without a gap, if your doctor agrees.</p>

<h2 id="where-in-delhi">Where to get PEP in Delhi</h2>
<p>PEP is available at government hospitals and ART centres under the National AIDS Control Programme, and at private HIV clinics. Choose whichever you can reach <strong>fastest</strong> — speed matters more than anything else.</p>
<p>Dr. Vinod Raina Clinic, Saket (near Malviya Nagar Metro) offers same-day, confidential PEP assessment with 25+ years of HIV experience. If you can't travel immediately, start with an <a href="/appointments/online">online consultation</a> so no time is lost.</p>

<h2 id="myths">Common myths</h2>
<ul>
  <li><strong>"I'll wait and test first."</strong> A test right after exposure cannot detect a new infection. Waiting only uses up the 72-hour window.</li>
  <li><strong>"PEP is like the morning-after pill — one tablet is enough."</strong> No. PEP is a full 28-day course.</li>
  <li><strong>"Side effects are too severe."</strong> Modern regimens are usually well tolerated.</li>
  <li><strong>"Using PEP means I have HIV."</strong> No. PEP is for HIV-negative people, to keep them negative.</li>
</ul>

<div class="answer-box">
  <p><strong>Hindi mein samjhein:</strong> Agar condom phat gaya, unknown partner ke saath bina condom sex hua, ya needle lagi hai — to <strong>72 ghante ke andar, jitna jaldi ho sake</strong>, doctor se PEP ke liye milein. PEP 28 din ki dawa hai jo HIV infection ko rok sakti hai. Test ka intezaar mat kijiye, symptoms ka intezaar mat kijiye. Ek bhi dose miss na karein, aur 4–6 hafte aur 3 mahine par HIV test zaroor karayein. Abhi call ya WhatsApp karein: <a href="tel:+919871605858">+91 98716 05858</a>.</p>
</div>

<p><em>This article is for education and does not replace a consultation. PEP decisions depend on your specific exposure and health, so please speak to a doctor. In a medical emergency, call 112.</em></p>
`,
};
