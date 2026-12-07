import type { QuestionPage } from "./types";

// Built from the clinic's Google Ads search-terms data (what patients actually type).
// Educational content — to be reviewed by Dr. Vinod Raina before publishing.

export const Q_PART2: QuestionPage[] = [
  {
    slug: "gupt-rog-kya-hai",
    question: "Gupt rog (गुप्त रोग) kya hai aur kis doctor ko dikhayein?",
    seoTitle: "Gupt Rog Kya Hai? Lakshan, Jaanch & Gupt Rog Doctor in Delhi",
    meta_description:
      "Gupt rog (STD/yaun rog) kya hai — lakshan, jaanch, ilaj aur kis doctor ko dikhayein. Gopniya gupt rog jaanch aur ilaj: Dr. Vinod Raina, Saket, Delhi.",
    shortAnswer:
      "'Gupt rog' aam bolchaal me yaun sambandh se failne wale rog (STD/STI) aur purushon ki niji yaun samasyaon ke liye bola jata hai — jaise gonorrhoea, syphilis, herpes, mussey (warts), HIV, aur infection. Inke liye sexologist / STD specialist ko dikhayein. Kai gupt rog bina lakshan ke hote hain, isliye jokhim ke baad jaanch zaroori hai.",
    html: `
<h2 id="lakshan">Gupt rog ke aam lakshan</h2>
<ul>
  <li>Peshab me jalan ya dard</li>
  <li>Ling se safed/peela discharge</li>
  <li>Ling ya aas-paas ghav, chhale, daane ya mussey</li>
  <li>Khujli, laali ya sujan</li>
  <li>Andkosh (testis) me dard ya sujan</li>
  <li>Naye sambandh ke baad bukhar, chakatte ya gaanth</li>
</ul>
<p>Dhyan rakhein: syphilis, chlamydia aur HIV aksar shuruaat me bina lakshan ke hote hain.</p>

<h2 id="prakar">Mukhya gupt rog</h2>
<table>
  <thead><tr><th>Rog</th><th>Ilaj</th></tr></thead>
  <tbody>
    <tr><td>Gonorrhoea, Chlamydia</td><td>Sahi antibiotic se theek</td></tr>
    <tr><td>Syphilis</td><td>Sahi antibiotic se theek; jaldi pakadna zaroori</td></tr>
    <tr><td>Herpes</td><td>Antiviral dawai se control</td></tr>
    <tr><td>HPV / Mussey</td><td>Local ilaj ya chhoti procedure</td></tr>
    <tr><td>HIV, Hepatitis B</td><td>Dawai se lambe samay tak control</td></tr>
  </tbody>
</table>

<h2 id="kaunsa-doctor">Kis doctor ko dikhayein?</h2>
<p>Gupt rog ke liye <strong>sexologist / STD specialist</strong> ya dermatologist-venereologist sahi doctor hain. Dr. Vinod Raina 25+ saal se HIV, STD aur purushon ki yaun samasyaon ka gopniya ilaj karte hain.</p>

<h2 id="galti">Ye galti na karein</h2>
<ul>
  <li>Chemist se khud antibiotic lena — galat dawai se rog adhoora theek hota hai aur resistance banti hai.</li>
  <li>Lakshan chale jaane par jaanch na karwana — syphilis jaise rog andar badhte rehte hain.</li>
  <li>Partner ko na batana — dobara infection ho sakta hai.</li>
</ul>`,
    faqs: [
      { q: "Gupt rog doctor near me kaise dhoondhein?", a: "Aise doctor ko chuniye jo STD aur yaun samasyaon ke specialist hon aur gopniyata rakhte hon. Dr. Vinod Raina ka clinic Saket, Malviya Nagar Metro ke saamne hai, aur online consult bhi hota hai." },
      { q: "Kya gupt rog theek ho jata hai?", a: "Bacterial gupt rog (gonorrhoea, chlamydia, syphilis) sahi antibiotic se theek ho jaate hain. Viral rog (herpes, HIV, hepatitis B) dawai se achhe se control hote hain." },
      { q: "Gupt rog ki jaanch kaise hoti hai?", a: "Peshab ya swab ki PCR jaanch, aur khoon ki jaanch (HIV, syphilis, hepatitis). Kaun si jaanch chahiye, ye doctor jokhim aur lakshan dekh kar batate hain." },
      { q: "Kya gupt rog ka ilaj gopniya rehta hai?", a: "Haan, poori tarah. Aapki jaankari aur report kisi se share nahi hoti." },
    ],
    treatments: ["sti-testing", "syphilis-testing", "herpes", "gonorrhea", "chlamydia"],
    videoIds: ["-HneOBHYr3w", "3KmPUWpAevY", "8jZlnUCjXn8"],
    searches: ["gupt rog doctor near me", "gupt rog doctor", "gupt rog", "gupt rog doctor delhi", "gupt rog visheshagya", "गुप्त रोगों का हॉस्पिटल near me", "std doctor near me", "std clinic near me"],
    topic: "Infections",
    updated: "2026-12-07",
  },
  {
    slug: "penis-infection-balanitis-ilaj",
    question: "Penis infection (balanitis) — ling par laali, khujli ya jalan ka ilaj",
    seoTitle: "Penis Infection / Balanitis Treatment — Lakshan & Ilaj | Dr. Raina",
    meta_description:
      "Ling ke aage laali, khujli, jalan ya safed parat? Balanitis aur penis infection ke kaaran, ilaj aur kab doctor dikhayein — Dr. Vinod Raina, Delhi.",
    shortAnswer:
      "Ling ke aage (supare) par laali, khujli, jalan, sujan ya safed parat aksar balanitis hota hai — jo zyada tar fungal (candida) ya bacterial infection, saaf-safai ki kami, diabetes ya allergy se hota hai. Sahi jaanch ke baad cream/dawai se ye jaldi theek ho jata hai. Baar-baar hone par sugar aur STD ki jaanch zaroori hai.",
    html: `
<h2 id="lakshan">Lakshan</h2>
<ul>
  <li>Supare par laali, sujan ya chakatte</li>
  <li>Khujli ya jalan, khaas kar peshab ke samay</li>
  <li>Safed parat ya badboodar discharge</li>
  <li>Chamdi (foreskin) peeche karne me dard</li>
</ul>

<h2 id="kaaran">Kaaran</h2>
<ul>
  <li>Fungal infection (candida) — sabse aam</li>
  <li>Bacterial infection</li>
  <li>Diabetes — baar-baar infection ka bada kaaran</li>
  <li>Saaf-safai ki kami, ya zyada sabun/chemical</li>
  <li>Tight foreskin (phimosis)</li>
  <li>Kuch STD — jaise herpes, syphilis ya gonorrhoea</li>
  <li>Condom, lubricant ya flavoured condom se allergy</li>
</ul>

<h2 id="ilaj">Ilaj</h2>
<ol>
  <li>Doctor jaanch karke kaaran pehchanta hai — zarurat ho to swab, sugar ya STD test.</li>
  <li>Kaaran ke hisaab se antifungal ya antibiotic cream/dawai.</li>
  <li>Halke gungune paani se saaf rakhna, sukha rakhna, sugandhit sabun se bachna.</li>
  <li>Baar-baar ho to sugar control aur foreskin ka ilaj.</li>
</ol>
<p>Steroid wali cream bina salah ke na lagayein — kuch infection isse aur badhte hain.</p>

<h2 id="kab-turant">Kab turant dikhayein</h2>
<p>Ghav ya chhale, tez dard, peshab ruk jaana, ya foreskin peeche jaakar wapas na aaye (paraphimosis) — turant doctor ya emergency.</p>`,
    faqs: [
      { q: "Penis infection doctor near me kaun hota hai?", a: "Sexologist / STD specialist, dermatologist ya urologist. Dr. Vinod Raina Saket, Delhi me aur online gopniya jaanch karte hain." },
      { q: "Ling par safed daag ya parat kyun aati hai?", a: "Aksar fungal infection (candida) se. Lekin sahi kaaran doctor ki jaanch se hi pata chalta hai." },
      { q: "Kya balanitis partner ko fail sakta hai?", a: "Kuch kaaran (jaise fungal ya STD) partner tak ja sakte hain. Ilaj poora hone tak sambandh se bachein." },
      { q: "Baar-baar infection kyun hota hai?", a: "Diabetes, tight foreskin, ya adhoora ilaj aam kaaran hain. Sugar test aur sahi ilaj zaroori hai." },
    ],
    treatments: ["sti-testing", "herpes"],
    videoIds: ["sF-Yu5sxL3I", "Ia0O1bsYcZk", "-HneOBHYr3w"],
    searches: ["penis infection", "penis infection doctor near me", "penis infection doctor", "balanitis treatment", "balanitis doctor near me", "penis doctor near me"],
    topic: "Infections",
    updated: "2026-12-07",
  },
  {
    slug: "phimosis-tight-foreskin-ilaj",
    question: "Phimosis (tight foreskin) — chamdi peeche nahi hoti? Bina surgery ilaj",
    seoTitle: "Phimosis / Tight Foreskin Treatment — Bina Surgery Ilaj | Dr. Raina",
    meta_description:
      "Ling ki chamdi (foreskin) peeche nahi hoti ya dard hota hai? Phimosis ke kaaran, bina surgery ilaj aur surgery kab — Dr. Vinod Raina, Saket, Delhi.",
    shortAnswer:
      "Phimosis me ling ki chamdi (foreskin) itni tight hoti hai ki peeche nahi khisakti. Vayaskon me ye aksar baar-baar infection, diabetes ya chamdi ki bimari se hota hai. Kai cases me steroid cream aur stretching se bina surgery sudhar ho jata hai; gambhir ya baar-baar hone wale cases me chhoti surgery (circumcision) ki salah di jaati hai.",
    html: `
<h2 id="lakshan">Lakshan</h2>
<ul>
  <li>Chamdi peeche na jaana ya dard ke saath jaana</li>
  <li>Sambandh ya erection ke samay khinchav/dard</li>
  <li>Peshab ke samay chamdi phoolna</li>
  <li>Baar-baar laali, infection (balanitis)</li>
</ul>

<h2 id="ilaj">Ilaj ke vikalp</h2>
<ul>
  <li><strong>Steroid cream + halki stretching:</strong> doctor ke bataye tareeke se kuch hafton tak — kai logon me kaafi sudhar.</li>
  <li><strong>Infection ka ilaj</strong> aur sugar control.</li>
  <li><strong>Surgery (circumcision ya preputioplasty):</strong> jab cream kaam na kare, scarring ho, ya baar-baar infection ho.</li>
</ul>

<h2 id="emergency">Emergency: paraphimosis</h2>
<p>Agar chamdi peeche jaakar wapas na aaye aur supara sooj jaye, to ise <strong>turant</strong> emergency me dikhayein — der karna khatarnak hai.</p>

<h2 id="na-karein">Kya na karein</h2>
<p>Zor-zabardasti se chamdi peeche na khinchein — isse chot aur aur zyada tightness ho sakti hai.</p>`,
    faqs: [
      { q: "Kya phimosis bina surgery theek ho sakta hai?", a: "Kai cases me haan — doctor ki batayi steroid cream aur stretching se. Gambhir cases me surgery behtar hoti hai." },
      { q: "Phimosis ke liye kaunsa doctor?", a: "Sexologist, urologist ya surgeon. Pehli jaanch aur cream wala ilaj sexologist ke paas ho sakta hai; surgery urologist/surgeon karte hain." },
      { q: "Kya phimosis se sex me problem hoti hai?", a: "Haan, dard, khinchav ya chamdi phatna ho sakta hai. Ilaj se ye theek ho jata hai." },
      { q: "Tight foreskin ka ghar par ilaj?", a: "Halki stretching aur saaf-safai madad karti hai, lekin pehle doctor ko dikhayein taaki infection ya dusri bimari na chhoote." },
    ],
    treatments: ["sti-testing", "pain-during-sex"],
    videoIds: ["sF-Yu5sxL3I", "kHKFK3EMumk"],
    searches: ["phimosis treatment near me", "phimosis treatment", "phimosis doctor near me", "tight foreskin treatment", "foreskin problem", "phimosis treatment without surgery"],
    topic: "Infections",
    updated: "2026-12-07",
  },
  {
    slug: "semen-analysis-sperm-count-test",
    question: "Sperm count test (semen analysis) — kaise hota hai, normal report aur aage kya?",
    seoTitle: "Semen Analysis / Sperm Count Test — Normal Report & Ilaj | Dr. Raina",
    meta_description:
      "Sperm count test kaise karayein, taiyaari, normal report ka matlab aur low sperm count ka ilaj. Male infertility salah — Dr. Vinod Raina, Delhi.",
    shortAnswer:
      "Semen analysis me virya ki matra, sperm ki ginti, unki chaal (motility) aur banawat (morphology) dekhi jaati hai. Test se pehle aam taur par 2–5 din sambandh/hastmaithun se parhez karna hota hai. Ek report kharab aaye to ghabraiye mat — sperm count badalta rehta hai, aksar dobara test aur doctor ki salah zaroori hai.",
    html: `
<h2 id="taiyaari">Test ki taiyaari</h2>
<ul>
  <li>2–5 din tak sambandh/hastmaithun se parhez (lab ke nirdesh maanein)</li>
  <li>Sample lab me ya lab ke bataye samay ke andar pahunchayein</li>
  <li>Bukhar ya bimari ke turant baad test na karayein — report par asar padta hai</li>
</ul>

<h2 id="report">Report me kya dekha jata hai</h2>
<table>
  <thead><tr><th>Parameter</th><th>Matlab</th></tr></thead>
  <tbody>
    <tr><td>Volume</td><td>Virya ki matra</td></tr>
    <tr><td>Sperm concentration / count</td><td>Kitne sperm hain</td></tr>
    <tr><td>Motility</td><td>Kitne sperm chal rahe hain</td></tr>
    <tr><td>Morphology</td><td>Sperm ki banawat</td></tr>
  </tbody>
</table>
<p>WHO ke reference values ke mukable report padhi jaati hai. Ek "low" value ka matlab bachcha na hona nahi hai — kai purush thode kam count ke saath bhi pita bante hain.</p>

<h2 id="kaaran">Low sperm count ke kaaran</h2>
<ul>
  <li>Smoking, sharaab, motapa, garmi (laptop godi me, tight kapde)</li>
  <li>Varicocele (andkosh ki nason me sujan)</li>
  <li>Hormone ki gadbadi, infection</li>
  <li>Steroid aur kuch dawaiyan</li>
</ul>

<h2 id="aage">Aage kya karein</h2>
<ol>
  <li>Report doctor ko dikhayein; zarurat ho to 2–3 hafte baad dobara test.</li>
  <li>Hormone (FSH, LH, testosterone) aur andkosh ki jaanch.</li>
  <li>Lifestyle sudhar — 2–3 mahine me report me farak dikh sakta hai.</li>
  <li>Kaaran ke hisaab se ilaj ya fertility specialist ke paas refer.</li>
</ol>`,
    faqs: [
      { q: "Sperm count test kitne din parhez ke baad karein?", a: "Aam taur par 2–5 din. Apni lab ke nirdesh zaroor maanein." },
      { q: "Kya low sperm count ka ilaj hai?", a: "Kai kaaran theek kiye ja sakte hain — lifestyle, infection, hormone ya varicocele. Doctor jaanch ke baad plan banate hain." },
      { q: "Kya hastmaithun se sperm count kam hota hai?", a: "Nahi. Sharir lagatar naye sperm banata hai." },
      { q: "Report kharab aayi, kya main pita nahi ban sakta?", a: "Zaroori nahi. Ek report final nahi hoti, aur kai purush kam count ke saath bhi pita bante hain. Doctor se salah lein." },
    ],
    treatments: ["low-libido", "erectile-dysfunction"],
    videoIds: ["Ghy6AK8h09M", "l8qLEv8RSCM", "a1U7sReaNIk"],
    searches: ["semen analysis test near me", "sperm count test", "sperm test near me", "semen analysis test", "sperm count test price", "testis doctor near me"],
    topic: "Fertility",
    updated: "2026-12-07",
  },
  {
    slug: "male-private-part-doctor-kaun",
    question: "Male private part ki problem ke liye kaunsa doctor? Sexologist, urologist ya andrologist",
    seoTitle: "Male Private Part Doctor Kaun? Sexologist vs Urologist | Dr. Raina",
    meta_description:
      "Ling, andkosh ya sex problem ke liye kaunsa doctor — sexologist, urologist, andrologist ya dermatologist? Sahi doctor chunne ki aasaan guide.",
    shortAnswer:
      "Sex se judi samasyaon (erection, shighrapatan, ichha ki kami), gupt rog aur HIV ke liye sexologist / sexual-health specialist sahi pehla doctor hai. Pathri, prostate ki badhi grandhi, peshab ki rukawat ya surgery wali samasyaon ke liye urologist. Chamdi ke rog ke liye dermatologist. Sahi doctor se shuruaat karne se samay aur paisa dono bachte hain.",
    html: `
<h2 id="guide">Kaunsi problem, kaunsa doctor</h2>
<table>
  <thead><tr><th>Samasya</th><th>Pehle kise dikhayein</th></tr></thead>
  <tbody>
    <tr><td>Erection ki kami, shighrapatan, ichha ki kami</td><td>Sexologist</td></tr>
    <tr><td>Gupt rog (STD), discharge, ghav, mussey</td><td>Sexologist / STD specialist, dermatologist-venereologist</td></tr>
    <tr><td>HIV jokhim, PEP, HIV ilaj</td><td>HIV specialist</td></tr>
    <tr><td>Hastmaithun/nightfall ki chinta, porn addiction</td><td>Sexologist / counsellor</td></tr>
    <tr><td>Peshab me rukawat, pathri, prostate, andkosh ki surgery</td><td>Urologist</td></tr>
    <tr><td>Infertility (sperm count)</td><td>Andrologist / sexologist / fertility specialist</td></tr>
    <tr><td>Chamdi ke daane, fungal infection</td><td>Dermatologist ya sexologist</td></tr>
  </tbody>
</table>

<h2 id="sexologist">Sexologist kya karta hai?</h2>
<p>Ek qualified sexologist yaun samasyaon ka medical aur psychological dono pehlu se ilaj karta hai — jaanch, dawai, counselling aur follow-up. Zarurat padne par urologist ya dusre specialist ke paas refer karta hai.</p>

<h2 id="dhyan">Doctor chunte samay dhyan dein</h2>
<ul>
  <li>Medical degree aur anubhav dekhiye</li>
  <li>"Guaranteed permanent ilaj" ya "ek din me ilaj" jaise daavon se bachiye</li>
  <li>Gopniyata aur saaf-saaf baat karne wala doctor chuniye</li>
  <li>Bina jaanch ke mehngi "package" dawaiyan na lein</li>
</ul>`,
    faqs: [
      { q: "Male private part doctor ko kya kehte hain?", a: "Sex se judi samasyaon ke liye sexologist, peshab/prostate/surgery ke liye urologist, aur purushon ki fertility/hormone ke liye andrologist." },
      { q: "Sexologist aur urologist me kya fark hai?", a: "Sexologist yaun samasyaon ka medical aur counselling se ilaj karta hai; urologist peshab ke raste aur purush prajanan angon ki bimariyon aur surgery ka specialist hai." },
      { q: "Kya sexologist se baat karna gopniya hota hai?", a: "Haan. Dr. Vinod Raina Clinic me har consultation poori tarah gopniya hota hai." },
      { q: "Pehli baar sexologist ke paas kya hota hai?", a: "Doctor aapki samasya, sehat aur dawaiyon ke baare me poochta hai, zarurat ho to jaanch karta hai, aur ilaj ka saaf plan batata hai." },
    ],
    treatments: ["erectile-dysfunction", "premature-ejaculation", "sti-testing"],
    videoIds: ["kHKFK3EMumk", "7RvyIjFc_NE", "b6zaiB4TlU0"],
    searches: ["male private part doctor near me", "what is a male private part doctor called", "penis doctor near me", "urologist near me", "which doctor to consult for erectile dysfunction", "पुरुष रोग विशेषज्ञ डॉक्टर near me"],
    topic: "Choosing a doctor",
    updated: "2026-12-07",
  },
  {
    slug: "online-sexologist-consultation",
    question: "Online sexologist consultation — ghar baithe gopniya salah kaise lein?",
    seoTitle: "Online Sexologist Consultation in India — Private Video/Phone",
    meta_description:
      "Online sexologist se video ya phone par gopniya salah. Kaise kaam karta hai, kin samasyaon me online kaafi hai, aur kab clinic aana zaroori — Dr. Vinod Raina.",
    shortAnswer:
      "Online consultation me aap Dr. Vinod Raina se video ya phone par ghar baithe gopniya salah le sakte hain — shighrapatan, ED, ichha ki kami, nightfall ki chinta, PEP guidance aur report review jaisi zyadatar samasyaon ke liye ye kaafi hai. Zaroori test aapke shehar ki lab me ho jaate hain. Ghav, mussey ya jaanch ki zarurat ho to clinic visit ki salah di jaati hai.",
    html: `
<h2 id="kaise">Online consultation kaise hota hai</h2>
<ol>
  <li><a href="/appointments/online">Online appointment book karein</a>, ya WhatsApp/call karein.</li>
  <li>Tay samay par video ya phone call — sirf aap aur doctor.</li>
  <li>Zarurat ho to test ki list; reports WhatsApp par bhej sakte hain.</li>
  <li>Ilaj ka plan aur follow-up online.</li>
</ol>

<h2 id="kab-sahi">Kin samasyaon me online sahi hai</h2>
<ul>
  <li>Shighrapatan, erection ki samasya, ichha ki kami</li>
  <li>Hastmaithun/nightfall ki chinta, porn addiction</li>
  <li>HIV/STD jokhim ke baad salah aur test plan</li>
  <li>Report (sperm, hormone, HIV) samajhna</li>
  <li>Chal rahe ilaj ka follow-up</li>
</ul>

<h2 id="kab-clinic">Kab clinic aana behtar hai</h2>
<ul>
  <li>Ling par ghav, chhale, mussey ya sujan</li>
  <li>Tedhapan, gaanth ya chot</li>
  <li>Andkosh me dard ya sujan</li>
</ul>

<h2 id="gopniyata">Gopniyata</h2>
<p>Aapki baatcheet, reports aur jaankari poori tarah private rehti hain. Aap sirf pehla naam bata kar bhi shuru kar sakte hain.</p>
<p><strong>Note:</strong> PEP jaisi emergency me (72 ghante ke andar) turant call karein — online appointment ka intezaar na karein.</p>`,
    faqs: [
      { q: "Kya online sexologist consultation free hai?", a: "Fees ki jaankari ke liye clinic ko call ya WhatsApp karein. Website ka chat assistant general sawalon ke liye free hai." },
      { q: "Kya online dawai likhi jaati hai?", a: "Haan, jaanch aur baatcheet ke baad zarurat ho to prescription di jaati hai." },
      { q: "Kya video on karna zaroori hai?", a: "Nahi, aap phone call par bhi salah le sakte hain." },
      { q: "Kya India ke kisi bhi shehar se consult kar sakte hain?", a: "Haan, online consultation poore India se ho sakta hai." },
    ],
    treatments: ["erectile-dysfunction", "premature-ejaculation", "prep-pep"],
    videoIds: ["kHKFK3EMumk", "nvUNiz_iWs4"],
    searches: ["online sexologist", "online doctor consultation", "sexologist online consultation", "sexologist doctor online consultation free", "sexologist online consultation free in india", "online consultation with doctor"],
    topic: "Choosing a doctor",
    updated: "2026-12-07",
  },
  {
    slug: "sexologist-government-hospital-vs-private",
    question: "Sexologist government hospital (AIIMS, Safdarjung) ya private clinic — kya chunein?",
    seoTitle: "Sexologist in Government Hospital vs Private Clinic — Delhi Guide",
    meta_description:
      "AIIMS, Safdarjung jaise sarkari hospital ya private sexologist — Delhi me kya chunein? Fees, intezaar, gopniyata aur continuity ki imaandaar tulna.",
    shortAnswer:
      "Delhi ke bade sarkari hospital (jaise AIIMS, Safdarjung, RML) me urology/andrology aur psychiatry vibhag me sasta ilaj milta hai, lekin aksar lambi line, alag-alag doctor aur kam gopniyata hoti hai. Private sexologist me appointment par samay, ek hi doctor se continuity aur poori privacy milti hai. HIV ki ART dawai sarkari ART centres par muft milti hai. Chunav aapki zarurat aur suvidha par nirbhar hai.",
    html: `
<h2 id="tulna">Seedhi tulna</h2>
<table>
  <thead><tr><th></th><th>Sarkari hospital</th><th>Private clinic</th></tr></thead>
  <tbody>
    <tr><td>Kharcha</td><td>Kam / muft</td><td>Consultation fees</td></tr>
    <tr><td>Intezaar</td><td>Aksar lamba (OPD line)</td><td>Appointment par</td></tr>
    <tr><td>Doctor</td><td>Har baar alag ho sakta hai</td><td>Wahi doctor har follow-up me</td></tr>
    <tr><td>Gopniyata</td><td>Bheed wali OPD</td><td>One-to-one, private</td></tr>
    <tr><td>Samay</td><td>OPD timings</td><td>Shaam/Sunday bhi, online bhi</td></tr>
  </tbody>
</table>

<h2 id="sarkari-kab">Sarkari hospital kab sahi</h2>
<ul>
  <li>Kharcha sabse badi chinta ho</li>
  <li>Surgery ya bade hospital ki suvidha chahiye</li>
  <li>HIV ki muft ART dawai (government ART centre)</li>
</ul>

<h2 id="private-kab">Private sexologist kab behtar</h2>
<ul>
  <li>Gopniyata sabse zaroori ho</li>
  <li>Jaldi appointment aur detail me baat chahiye</li>
  <li>Counselling ke saath lagatar follow-up chahiye</li>
  <li>Online consultation chahiye</li>
</ul>

<h2 id="dhyan">Kisi bhi jagah dhyan rakhein</h2>
<p>Qualified doctor chuniye, "guarantee" wale daavon se bachiye, aur bina jaanch ke mehngi dawaiyon ka package na lein.</p>`,
    faqs: [
      { q: "AIIMS me sexologist kaise dikhayein?", a: "Sarkari hospitals me aam taur par sexual problems urology/andrology ya psychiatry OPD me dekhi jaati hain. Hospital ki website ya helpline se OPD ki jaankari lein." },
      { q: "Kya HIV ki dawai muft milti hai?", a: "Haan, India me sarkari ART centres par HIV ki ART dawai muft milti hai." },
      { q: "Private sexologist kyun chunein?", a: "Gopniyata, kam intezaar, wahi doctor har baar, detail me counselling aur online follow-up ke liye." },
      { q: "Dr. Vinod Raina ka clinic kahan hai?", a: "E-34, Ekta Apartment, Saket, Malviya Nagar Metro Station ke saamne, New Delhi. Online consultation bhi uplabdh hai." },
    ],
    treatments: ["hiv-treatment", "erectile-dysfunction", "premature-ejaculation"],
    videoIds: ["kHKFK3EMumk", "FMP9e5ELXSg"],
    searches: ["sexologist government hospital in delhi", "sexologist in aiims delhi", "sexologist in safdarjung hospital", "andrologist in aiims delhi", "aiims sexologist department"],
    topic: "Choosing a doctor",
    updated: "2026-12-07",
  },
];
