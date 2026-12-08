/* Vector recreations of the project visuals, drawn from the content of Maria's portfolio boards. */
{
const V="#4a2fd0";
const ic={
home:'<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
ppl:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.5-3.5 3-5.5 6-5.5s5.5 2 6 5.5M15 15c3 0 5 1.6 6 4.5"/>',
q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
note:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
tick:'<path d="M4 12l5 5L20 6"/>',
flame:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z"/>',
ticket:'<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
heart:'<path d="M12 20s-7-4.4-9-9a4.5 4.5 0 0 1 9-3 4.5 4.5 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',
pin:'<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
const I=(n,c,s)=>`<svg class="ic" viewBox="0 0 24 24" style="width:${s||1.1}em;height:${s||1.1}em" fill="none" stroke="${c||'currentColor'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;
const bar=`<div class="sb"><b>9:41</b><span class="isl"></span><span class="sig"><i></i><i></i><i></i></span></div>`;
const tabs=(n,a,c)=>`<div class="tb">${n.map((t,i)=>`<span style="color:${i===a?(c||V):'#9a96a8'}">${I(t[0],null,1.05)}<small>${t[1]}</small></span>`).join("")}</div>`;
const ph=(inner,cls)=>`<div class="ph ${cls||''}"><div class="scr">${bar}${inner}</div></div>`;

/* ---------- GYM APP ---------- */
const gTabs=[["cal","Plan"],["chart","Stats"],["ppl","Community"],["user","Profile"]];
const gPlan=ph(`<div class="pd"><h5>Plan</h5><p class="mu">Personalized plan based on time, location and goals.</p>
<div class="wk">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i)=>`<span class="${i===1?'on':''}"><small>${d}</small>${13+i}</span>`).join("")}</div>
<p class="lb">Today</p><div class="cd row"><span class="th" style="background:linear-gradient(135deg,#d9d3f7,#b9aef0)"></span><div><b>Strength</b><p class="mu">Push · Upper Body</p><p class="mu">45 min</p></div></div>
<div class="bt" style="margin:-.2em 0 0 auto;width:max-content">Start workout</div>
<p class="lb">At home</p><div class="cd row"><span class="th" style="background:linear-gradient(135deg,#e9f1d0,#c7dc8d)"></span><div><b>Mobility &amp; Core</b><p class="mu">20 min</p></div></div></div>${tabs(gTabs,0)}`);
const gCrowd=ph(`<div class="pd"><h5>Crowd meter</h5><p class="mu">Check how busy the gym is in real time.</p>
<svg viewBox="0 0 200 118" style="width:100%;margin:.6em 0 .2em"><path d="M20 105a80 80 0 0 1 160 0" fill="none" stroke="#ecebf2" stroke-width="16" stroke-linecap="round"/><path d="M20 105a80 80 0 0 1 160 0" fill="none" stroke="#5bb84a" stroke-width="16" stroke-linecap="round" pathLength="100" stroke-dasharray="35 100"/><text x="100" y="72" text-anchor="middle" font-size="13" fill="#6b6780">Average crowd</text><text x="100" y="102" text-anchor="middle" font-size="30" font-weight="700" fill="#17141f">35%</text></svg>
<p class="lb">Best times</p><div class="cd"><p class="tm">${I("clock",'#5bb84a',.95)} 08:00 – 11:00</p><p class="tm">${I("clock",'#5bb84a',.95)} 20:00 – 22:00</p></div>
<p class="lk">See details →</p></div>${tabs(gTabs,1)}`);
const buddy=`<svg viewBox="0 0 120 130" style="width:62%;display:block;margin:.4em auto 0"><ellipse cx="60" cy="126" rx="34" ry="4" fill="#e4e0f2"/><path d="M24 128c0-30 14-44 36-44s36 14 36 44z" fill="#a996ea"/><path d="M44 86c4 8 28 8 32 0" fill="none" stroke="#8d78e0" stroke-width="4"/><rect x="52" y="70" width="16" height="16" rx="6" fill="#f1c7a8"/><circle cx="60" cy="52" r="24" fill="#f6d3b8"/><path d="M35 50c0-18 12-26 25-26s26 8 26 26c-6-8-16-12-26-12-9 0-19 4-25 12z" fill="#3b2a26"/><circle cx="84" cy="30" r="9" fill="#3b2a26"/><circle cx="51" cy="54" r="2.6" fill="#2a1f1c"/><circle cx="69" cy="54" r="2.6" fill="#2a1f1c"/><path d="M53 64q7 5 14 0" fill="none" stroke="#c0705a" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const gBuddy=ph(`<div class="pd"><h5>Gym Buddy</h5><p class="mu">Your training partner.</p><div class="bub">Ready for today's workout?</div>${buddy}
<div class="cd row" style="justify-content:space-between"><div><p class="mu">Your streak</p><b style="font-size:1.25em">12 days</b></div>${I("flame",'#f2762e',1.6)}</div>
<div class="cd"><p class="mu">Last activity</p><b>Upper Body · Strength</b><p class="mu">45 min</p></div></div>${tabs(gTabs,3)}`);

/* ---------- TUiTAM ---------- */
const tTabs=[["home","Home"],["ticket","Tickets"],["clock","Trips"],["user","Profile"]];
const tHome=ph(`<div class="pd"><div class="row" style="justify-content:space-between"><span class="logo">T</span><b>TUiTAM</b><span style="flex:1"></span></div>
<div class="hero-c"><p>Good morning,<br><b style="font-size:1.25em">Tatiana</b></p><p style="margin-top:.7em"><b>Ready to travel?</b></p><p class="sm">Check in and enjoy the ride.</p><div class="bt w">Check-in</div></div>
<p class="lb">Smart suggestion</p><div class="cd row" style="justify-content:space-between"><div><p class="mu">Most popular in your area</p><b>Zone 1</b></div><b>6,80 zł</b></div>
<p class="lb">Quick actions</p><div class="row" style="gap:.5em"><div class="cd" style="flex:1"><b class="g">+</b> Top up balance</div><div class="cd" style="flex:1">${I("ticket",V,.9)} My tickets and passes</div></div></div>${tabs(tTabs,0)}`);
const tIn=ph(`<div class="pd"><h5>You're checked in!</h5><p class="mu"><span class="dotg"></span> Ride in progress</p>
<svg viewBox="0 0 160 160" style="width:78%;display:block;margin:.8em auto .4em"><circle cx="80" cy="80" r="62" fill="none" stroke="#ecebf2" stroke-width="11"/><circle cx="80" cy="80" r="62" fill="none" stroke="${V}" stroke-width="11" stroke-linecap="round" pathLength="100" stroke-dasharray="62 100" transform="rotate(-90 80 80)"/><text x="80" y="86" text-anchor="middle" font-size="27" font-weight="700" fill="#17141f">01:24</text><text x="80" y="106" text-anchor="middle" font-size="10" fill="#6b6780">Elapsed time</text></svg>
<p class="mu" style="text-align:center">Current fare estimate</p><p style="text-align:center;font-weight:700;font-size:1.4em;margin:.1em 0 .6em">4,20 zł</p>
<div class="bt" style="text-align:center">End ride</div><p class="lk" style="text-align:center">Need help?</p></div>`);
const tSum=ph(`<div class="pd"><h5>Ride summary</h5><p class="mu">Today</p>
<div class="hero-c" style="text-align:center"><div class="ok">${I("tick",'#fff',1)}</div><b>Ride completed</b><p class="sm" style="margin-top:.5em">Total time</p><b style="font-size:1.2em">01:24</b><p class="sm" style="margin-top:.3em">Amount</p><b style="font-size:1.2em">4,20 zł</b></div>
<p class="lb">Route</p><div class="cd"><p class="tm"><span class="dotv"></span> Check-in</p><p class="tm"><span class="dotv"></span> Check-out</p></div>
<div class="bt" style="text-align:center;margin-top:.6em">Back to home</div></div>`);
const tCo2=ph(`<div class="pd"><h5>Carbon impact</h5><div class="hero-c" style="background:#0f5a3a"><p class="sm">You've saved</p><b style="font-size:2em;line-height:1.1">18,4 kg<br>CO<sub>2</sub></b><p class="sm">by using public transport</p></div>
<p class="lb">Your impact over time</p><div class="bars">${[30,45,38,60,52,74,88].map((h,i)=>`<i style="height:${h}%;background:${i===6?'#0f5a3a':'#c9dccf'}"></i>`).join("")}</div></div>${tabs(tTabs,2,'#0f5a3a')}`);

/* ---------- HEALTHY DIALOGUE ---------- */
const hTabs=[["home","Home"],["cal","Visits"],["plus","Add"],["note","Notes"],["user","Profile"]];
const hToday=ph(`<div class="pd"><h5>Today</h5><p><b>Good morning, Sonia</b></p><p class="mu">How can we support you today?</p>
${[["cal","My appointments","Next appointment","20 May 2026, 10:30"],["q","My questions","3 questions","prepared"],["note","My notes","Last note","2 May 2026"]].map(c=>`<div class="cd row lav">${I(c[0],V,1.6)}<div><b>${c[1]}</b><p class="mu">${c[2]}</p><p class="mu">${c[3]}</p></div></div>`).join("")}</div>${tabs(hTabs,0)}`);
const hNotes=ph(`<div class="pd"><h5>My visit notes</h5><p class="mu">20 May 2026</p><p class="lb">Main points</p>
<div class="cd">${["Medication adjustment","New test recommended","Follow-up in 6 weeks"].map(t=>`<p class="tm">${I("tick",V,.9)} ${t}</p>`).join("")}</div>
<p class="lb">Doctor's recommendations</p><div class="cd lav"><p>Take medication in the morning before breakfast. Monitor headaches.</p></div>
<p class="lb">My notes</p><div class="cd"><p>Felt better after changing dosage. No side effects.</p></div></div>${tabs(hTabs,3)}`);
const hLib=ph(`<div class="pd"><h5>Helpful library</h5><p class="mu">Articles and reliable information</p>
${[["Understanding your diagnosis","q"],["Living well with a chronic condition","heart"],["Questions to ask your doctor","q"]].map(c=>`<div class="cd row lav" style="justify-content:space-between;min-height:4.6em"><b style="max-width:60%">${c[0]}</b><span class="lime">${I(c[1],'#7d8a00',1.4)}</span></div>`).join("")}</div>${tabs(hTabs,1)}`);

/* ---------- CULTURAL MAP ---------- */
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const pins=[];while(pins.length<24){const x=40+rnd()*340,y=50+rnd()*200;if(!(x>170&&x<270&&y>100&&y<150)&&!(x>240&&y<120))pins.push([x,y])}
const pinSvg=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M0 0c-6-7-9-10-9-14a9 9 0 0 1 18 0c0 4-3 7-9 14z" fill="${V}"/><circle cy="-14" r="3.4" fill="#fff"/></g>`;
const mapSvg=`<svg viewBox="0 0 420 280" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block"><rect width="420" height="280" fill="#eef0ea"/>
<path d="M0 60 L120 40 L170 90 L140 160 L40 180 L0 150Z M170 90 L280 50 L330 120 L260 170 L140 160Z M260 170 L330 120 L420 140 L420 280 L280 280Z M40 180 L140 160 L260 170 L280 280 L60 280Z" fill="none" stroke="#d6d9cf" stroke-width="1.2"/>
<path d="M250 -10 C 230 40, 280 70, 255 110 S 200 160, 230 200 S 300 250, 280 300" fill="none" stroke="#a9c8e4" stroke-width="12" stroke-linecap="round"/>
<text x="196" y="132" font-size="12" font-weight="600" fill="#4b4859">Warsaw</text>
${pins.map(p=>pinSvg(p[0].toFixed(0),p[1].toFixed(0),.85)).join("")}</svg>`;
const filters=["District","Child age","Type of support","Eligibility","Form of support"];
const cmCard=`<div class="pop"><b>PPP Targówek</b><p class="mu">For children and adolescents aged 3–18</p><div class="row" style="gap:.3em;flex-wrap:wrap;margin:.4em 0">${["Consultation","Diagnostics","Therapy"].map(t=>`<span class="chip">${t}</span>`).join("")}</div><p class="lk">More information →</p></div>`;
const laptop=`<div class="lap"><div class="lid"><div class="lscr"><aside><b>Cultural Map<br>of Warsaw</b><p class="sm2">Psychological &amp; educational support services</p><p class="lb">Filters</p>${filters.map(f=>`<div class="fl2"><small>${f}</small><span>All ⌄</span></div>`).join("")}</aside><div class="mapw">${mapSvg}${cmCard}</div></div></div><div class="base"></div></div>`;

/* ---------- MEADOW ---------- */
const sprig=(x,y,s,c)=>{let o=`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="1.1" stroke-linecap="round">`;
for(let i=0;i<5;i++){const a=-40+i*20,h=40+((i*37)%25);const ex=Math.sin(a*Math.PI/180)*h,ey=-Math.cos(a*Math.PI/180)*h;
o+=`<path d="M0 0Q${(ex*.3).toFixed(1)} ${(ey*.6).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="3"/>`;
for(let k=0;k<5;k++){const t=k*72*Math.PI/180;o+=`<ellipse cx="${(ex+Math.cos(t)*5).toFixed(1)}" cy="${(ey+Math.sin(t)*5).toFixed(1)}" rx="2.6" ry="1.3" transform="rotate(${k*72} ${(ex+Math.cos(t)*5).toFixed(1)} ${(ey+Math.sin(t)*5).toFixed(1)})"/>`}}
return o+`</g>`};
const label=(w,tone,v)=>`<rect x="${-w/2}" y="0" width="${w}" height="${w*1.15}" fill="#fbf8f1" stroke="#d9d2c1"/>
<text x="0" y="${w*.22}" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="${w*.17}" letter-spacing="${w*.012}" fill="#2b2a24">MEADOW</text>
<text x="0" y="${w*.3}" text-anchor="middle" font-size="${w*.05}" letter-spacing="1" fill="#6a6656">BY HEGRON</text>
${v==="B"?`<rect x="${-w*.38}" y="${w*.36}" width="${w*.76}" height="${w*.4}" fill="${tone}" opacity=".55"/>`:''}${sprig(0,w*.78,w/170,'#6a6656')}
<text x="0" y="${w*.92}" text-anchor="middle" font-size="${w*.055}" fill="#2b2a24">MOISTURIZING SHAMPOO</text><text x="0" y="${w*1.0}" text-anchor="middle" font-size="${w*.042}" fill="#6a6656">for normal and dry hair</text>`;
const bottle=(x,y,s,tone,v)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-150" width="16" height="22" fill="#1f1d1a"/><path d="M-4-150h40v8H-4z" fill="#1f1d1a"/><rect x="-22" y="-128" width="44" height="22" rx="4" fill="#1f1d1a"/>
<path d="M-50-104q0-6 8-8h84q8 2 8 8v196q0 10-10 10h-80q-10 0-10-10z" fill="${tone}" stroke="#8f8a78" stroke-opacity=".5" stroke-width="1.5"/><path d="M-44-96v180" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/>
<g transform="translate(0 -40)">${label(80,tone,v)}</g></g>`;
const tube=(x,y,s,tone)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -120h52l-6 200h-40z" fill="${tone}"/><rect x="-18" y="80" width="36" height="22" rx="3" fill="#f4f1ea"/><text x="0" y="-40" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="11" fill="#2b2a24">MEADOW</text>${sprig(0,0,.25,'#6a6656')}</g>`;
const stems=(()=>{let o="";seed=11;for(let i=0;i<34;i++){const x=rnd()*600,h=120+rnd()*240,bx=x+(rnd()-.5)*50;o+=`<path d="M${x.toFixed(0)} 420 Q${(x+(bx-x)/2).toFixed(0)} ${(420-h/2).toFixed(0)} ${bx.toFixed(0)} ${(420-h).toFixed(0)}" stroke="#7d8b5e" stroke-width="1.1" fill="none"/>`;
const fy=420-h,col=rnd()<.25?'#e3b9c2':'#fffdf6';for(let k=0;k<6;k++){const t=k*60*Math.PI/180;o+=`<ellipse cx="${(bx+Math.cos(t)*5).toFixed(1)}" cy="${(fy+Math.sin(t)*5).toFixed(1)}" rx="4.2" ry="2" fill="${col}" transform="rotate(${k*60} ${(bx+Math.cos(t)*5).toFixed(1)} ${(fy+Math.sin(t)*5).toFixed(1)})"/>`}o+=`<circle cx="${bx.toFixed(1)}" cy="${fy.toFixed(1)}" r="2.6" fill="#e2b43c"/>`}return o})();
const mdHero=`<svg viewBox="0 0 600 420" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f1e8"/><stop offset="1" stop-color="#dfe4d0"/></linearGradient></defs><rect width="600" height="420" fill="url(#sky)"/>${stems}
<path d="M190 420q10-70 110-74 100 4 110 74z" fill="#b9b2a1"/><path d="M190 420q10-70 110-74 20 1 36 5-60 10-70 69z" fill="#cfc8b6"/>${bottle(300,330,1.15,'#dccb98')}
</svg>`;
const tones=[["Hydration","#e9c9c6"],["Hydration","#efd9d4"],["Strength & volume","#cfd8b8"],["Strength & volume","#dfe5cb"],["Regeneration","#d4c8e6"],["Regeneration","#c8d6e6"]];
const mdLine=`<svg viewBox="0 0 640 240" style="width:100%;display:block"><rect width="640" height="240" fill="#f4f1ea"/><rect y="214" width="640" height="26" fill="#e6e0d2"/>${tones.map((t,i)=>i%2?tube(60+i*104,190,.8,t[1]):bottle(60+i*104,170,.66,t[1])).join("")}</svg>`;
const mdLabels=`<div class="two" style="gap:16px">${["A","B"].map(v=>`<figure style="margin:0"><div class="pp" style="background:#f4f1ea"><svg viewBox="-70 -6 140 150" style="width:100%;max-width:260px">${label(120,'#cfd8b8',v)}</svg></div><figcaption>Label version ${v}</figcaption></figure>`).join("")}</div>`;
const mdBrand=`<div class="brandb"><div class="lg"><svg viewBox="-110 -70 220 120" style="width:100%">${sprig(0,-8,.55,'#6a6656')}<text x="0" y="22" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="40" letter-spacing="3" fill="#2b2a24">MEADOW</text><text x="0" y="38" text-anchor="middle" font-size="8" letter-spacing="2" fill="#6a6656">BY HEGRON</text></svg></div>
<div class="sw">${[["#2b2a24","Ink"],["#7d8b5e","Stem"],["#cfd8b8","Sage"],["#e9c9c6","Blush"],["#d4c8e6","Lilac"],["#f4f1ea","Paper"]].map(c=>`<span><i style="background:${c[0]}"></i>${c[1]}</span>`).join("")}</div></div>`;

const C={
gym:`<div class="fan f3">${gPlan}${gCrowd}${gBuddy}</div>`,
tui:`<div class="fan f4">${tHome}${tIn}${tSum}${tCo2}</div>`,
hd:`<div class="fan f3">${hToday}${hNotes}${hLib}</div>`,
cm:laptop, "cm-card":`<div style="font-size:1.6em;position:relative">${cmCard.replace('class="pop"','class="pop st2"')}</div>`,
md:mdHero, "md-line":mdLine, "md-labels":mdLabels, "md-brand":mdBrand};
document.querySelectorAll("[data-c]").forEach(el=>{el.innerHTML=C[el.dataset.c]||""});
}
