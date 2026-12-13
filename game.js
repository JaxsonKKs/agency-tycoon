{
document.body.insertAdjacentHTML('afterbegin',ART.DEFS);
const KEY='agency-tycoon-v3';
const MONTH=30;
function el(id){return document.getElementById(id)}

/* ================= icons ================= */
const IC={
home:'<path d="M3.5 11L12 3.5l8.5 7.5"/><path d="M5.5 9.5V20.5h13V9.5"/><rect x="10" y="14" width="4" height="6.5" class="r"/>',
phone:'<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/>',
store:'<path d="M4 10v10h16V10"/><path d="M3 10l1.8-6h14.4L21 10z" class="r"/><rect x="9.5" y="14" width="5" height="6"/>',
chart:'<path d="M3.5 3.5v17h17"/><path d="M7 15l4-4 3 3 6-6.5" class="rs"/><path d="M15.5 7.5H20V12" class="rs"/>',
crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10.5H5z" class="r"/><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10.5H5zM5 21h14"/>',
trophy:'<path d="M7.5 3.5h9v5a4.5 4.5 0 0 1-9 0z" class="r"/><path d="M7.5 3.5h9v5a4.5 4.5 0 0 1-9 0zM7.5 5H4.5v1.5A3.5 3.5 0 0 0 8 10M16.5 5h3v1.5A3.5 3.5 0 0 1 16 10M12 13v4M8.5 21h7l-1-4h-5z"/>',
door:'<rect x="5" y="3" width="14" height="18"/><path d="M5.5 3.4l6.5-1.6v20.4l-6.5-1.6z" class="r"/>',
headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.8" y="12.5" width="4.4" height="6.5" rx="1.6" class="r"/><rect x="16.8" y="12.5" width="4.4" height="6.5" rx="1.6" class="r"/><path d="M19 19c0 2-2 3-5 3"/>',
code:'<rect x="2.5" y="4" width="19" height="13.5" rx="2"/><path d="M9.5 8.5l-2.5 2.3 2.5 2.4M14.5 8.5l2.5 2.3-2.5 2.4" class="rs"/><path d="M8 21h8M12 17.5V21"/>',
acct:'<circle cx="9.5" cy="8" r="3.5"/><path d="M3 20.5a6.5 6.5 0 0 1 13 0"/><path d="M15.5 12l2 2 4-4.5" class="rs"/>',
design:'<path d="M12 2.5l6 7-6 12-6-12z"/><circle cx="12" cy="11.5" r="1.8" class="r"/><path d="M12 2.5v7"/>',
lead:'<path d="M3 10v4h3l7 4.5V5.5L6 10z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11" class="rs"/>',
script:'<path d="M6 2.5h8.5l4 4v15H6z"/><path d="M9 11h6.5M9 14.5h6.5M9 18h4"/><path d="M14.5 2.5v4h4" class="rs"/>',
dial:'<path d="M5.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 2 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/><path d="M17 2l-2.5 4h3.5L15.5 10" class="rs"/>',
tier:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10.5H5z" class="r"/><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10.5H5zM5 21h14"/>',
fee:'<circle cx="12" cy="12" r="9.5"/><path d="M15 8.6c-.6-1-1.7-1.6-3-1.6-1.8 0-3 1-3 2.4 0 3.3 6 1.8 6 5 0 1.5-1.3 2.6-3 2.6-1.4 0-2.6-.6-3.2-1.6M12 5v2M12 17v2" class="rs"/>',
contract:'<path d="M6 2.5h12v19H6z"/><path d="M9 7h6M9 10.5h6"/><path d="M8.5 17c1.5-2.2 2.5-2.2 3 0s1.5 1 2.5-.6 1.5-.5 2 .6" class="rs"/>',
office:'<path d="M3 21h18M5 21V5l7-2.5V21M12 8h7v13"/><path d="M8 8h1M8 11.5h1M8 15h1M15 11.5h1M15 15h1" class="rs"/>',
referral:'<circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="5.5" r="2.6" class="r"/><circle cx="18" cy="18.5" r="2.6" class="r"/><path d="M8.3 10.8l7.4-4M8.3 13.2l7.4 4"/>',
mgr:'<rect x="5.5" y="4" width="13" height="17.5" rx="1.5"/><path d="M9.5 4V2.5h5V4"/><path d="M9 11.5l2 2 4-4.5" class="rs"/><path d="M9 17.5h6"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z" class="r"/><path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
down:'<path d="M3 5l6 7 4-4 8 9"/><path d="M15 17h6v-6" class="rs"/>',
up2:'<path d="M3 18l6-7 4 4 8-9"/><path d="M15 6h6v6" class="rs"/>',
shield:'<path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z"/><path d="M8.5 12l2.5 2.5 4.5-5" class="rs"/>',
star:'<path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3 6.3 20.3l1.1-6.3L2.8 9.5l6.4-.9z" class="r"/><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3 6.3 20.3l1.1-6.3L2.8 9.5l6.4-.9z"/>',
gem:'<path d="M6 3.5h12l3.5 5.5L12 20.5 2.5 9z"/><path d="M2.5 9h19M12 20.5 8.5 9 11 3.5M12 20.5 15.5 9 13 3.5"/>',
pin:'<path d="M12 21.5s-7-6.2-7-11.5a7 7 0 0 1 14 0c0 5.3-7 11.5-7 11.5z"/><circle cx="12" cy="10" r="2.6" class="r"/>'
};
const ic=(k,st='')=>`<svg class="ico" viewBox="0 0 24 24" ${st}>${IC[k]}</svg>`;
el('goGoals').innerHTML=ic('trophy');el('goMore').innerHTML=ic('door');

/* ================= data ================= */
const AG=[
 {n:'Friend caller',ic:'headset',c:150,g:1.2,d:()=>`Makes ${callerRate().toFixed(2)} calls/sec${nextCallerMs()?` · ×2 at ${nextCallerMs()}`:''}`},
 {n:'Web developer',ic:'code',c:200,g:1.2,d:()=>`Team builds ${rt2(buildRate(1))} sites/sec${nextMs(1)?` · ×2 at ${nextMs(1)}`:''}`},
 {n:'Account manager',ic:'acct',c:300,g:1.22,d:()=>`Team launches ${rt2(launchRate(1))} sites/sec · cuts churn 3% each${nextMs(2)?` · ×2 at ${nextMs(2)}`:''}`},
 {n:'Designer',ic:'design',c:15000,g:1.32,d:()=>`Every care plan +10% (adds up)`},
 {n:'Sales lead',ic:'lead',c:80000,g:1.38,d:()=>`Callers dial 25% faster each`},
 {n:'SEO specialist',ic:'chart',c:6000,g:1.22,fl:'seo',d:()=>`Team ranks ${rt2(seoRate(1))} clients/sec on Google (they pay 3×)${nextMs(5)?` · ×2 at ${nextMs(5)}`:''}`},
 {n:'Ads buyer',ic:'lead',c:90000,g:1.24,fl:'ads',d:()=>`Team sells ${rt2(adsRate(1))} ad packages/sec (clients pay 8×)${nextMs(6)?` · ×2 at ${nextMs(6)}`:''}`}
];
const FLOORS=[
 {k:'c',n:'Call center',dept:'c',st:0},
 {k:'b',n:'Dev floor',dept:'b',st:1},
 {k:'l',n:'Launch desk',dept:'l',st:2},
 {k:'break',n:'Break room',need:30,c:2000,d:'All staff work 25% faster'},
 {k:'train',n:'Training room',need:200,c:15000,d:'+5% close rate'},
 {k:'seo',n:'SEO floor',dept:'s',st:3,need:600,c:6e4,d:'New stage: SEO clients pay 3×'},
 {k:'server',n:'Server room',need:2500,c:6e5,d:'Build speed ×2'},
 {k:'meet',n:'Meeting room',need:6000,c:4e6,d:'Signing fees ×3'},
 {k:'ads',n:'Ads floor',dept:'a',st:4,need:15000,c:2e7,d:'New stage: Ads clients pay 8×'},
 {k:'lounge',n:'Rooftop lounge',need:40000,c:2e8,d:'Cancellations −30%'},
 {k:'pent',n:'Penthouse',need:100000,c:2e9,d:'All income ×2'}];
const STG=[{k:'c',ag:0,n:'Calls'},{k:'b',ag:1,n:'Build'},{k:'l',ag:2,n:'Launch'},{k:'s',ag:5,n:'SEO'},{k:'a',ag:6,n:'Ads'}];
const GSHOP=[
 {k:'x2',n:'2× income for 15 minutes',ic:'bolt',c:()=>25},
 {k:'skip',n:'Time skip: get 30 minutes of income now',ic:'up2',c:()=>30},
 {k:'rush',n:'Recharge every Rush button',ic:'dial',c:()=>8},
 {k:'perm',n:'+10% income forever',ic:'star',c:()=>Math.round(50*1.6**s.gp)},
 {k:'gold',n:'Golden phone: every tap makes 3× the calls, forever',ic:'phone',c:()=>80}];
const MT=[
 {t:'calls',f:()=>s.calls,n:()=>Math.max(60,(autoCalls()+3*cpt())*150),d:n=>`Make ${fmt(n)} calls`,g:2},
 {t:'ln',f:()=>s.st.ln||0,n:()=>Math.max(15,launchRate(1)*200),d:n=>`Launch ${fmt(n)} sites`,g:3},
 {t:'earn',f:()=>s.life,n:()=>Math.max(800,rate()*300),d:n=>`Earn ${$(n)}`,g:3},
 {t:'hire',f:()=>s.st.hires||0,n:()=>pick([5,8,10,15]),d:n=>`Hire ${n} staff`,g:2},
 {t:'rush',f:()=>s.st.rush||0,n:()=>2,d:n=>`Use Rush ${n} times`,g:2},
 {t:'ups',f:()=>s.st.ups||0,n:()=>pick([2,3,4]),d:n=>`Buy ${n} upgrades`,g:3},
 {t:'biz',f:()=>s.st.bizb||0,n:()=>pick([5,10,15,25]),d:n=>`Buy ${n} businesses`,g:2},
 {t:'tap',f:()=>s.st.taps||0,n:()=>pick([50,100,150]),d:n=>`Tap the phone ${n} times`,g:1}];
const TIERS=['Basic','Standard','Plus','Pro','Business','Premium','Enterprise','Corporate','National'];
const UP=[
 {k:'tier',n:'Care plan tier',ic:'tier',max:8,c:l=>5000*35**l,d:()=>`${TIERS[s.u.tier]} → ${TIERS[s.u.tier+1]}: every client pays ×2`},
 {k:'leads',n:'Cleaner lead lists',ic:'referral',max:6,c:l=>3000*8**l,d:()=>`Dead numbers ${pct(bad())} → ${pct(bad()*.72)} of calls`},
 {k:'script',n:'Sharper script',ic:'script',max:18,c:l=>150*3.2**l,d:()=>`Close rate ${pct(cr())} → ${pct(cr(1))}`},
 {k:'dial',n:'Speed dial',ic:'dial',max:9,c:l=>1500*6**l,d:()=>`${cpt()} → ${cpt()+1} calls per tap`},
 {k:'office',n:'Bigger office',ic:'office',max:8,c:l=>50000*70**l,d:()=>`Care plans ×${fmt(1.5**s.u.office)} → ×${fmt(1.5**(s.u.office+1))}`},
 {k:'contract',n:'Annual contracts',ic:'contract',max:6,c:l=>30000*20**l,d:()=>`Churn ${pct2(churn())} → ${pct2(churn()*.8)} a month`},
 {k:'fee',n:'Bigger builds',ic:'fee',max:15,c:l=>600*5**l,d:()=>`Signing fee ${$(fee())} → ${$(fee()*2)}`},
 {k:'ref',n:'Referral program',ic:'referral',max:10,c:l=>50000*10**l,d:()=>`Clients refer friends: calls/sec +${s.u.ref*15}% → +${(s.u.ref+1)*15}%`}
];
const BIZ=[
 {n:'Vending machines',a:'vend',c:150,g:1.11,t:1,r:1,m:3750},
 {n:'Power bank rentals',a:'power',c:2000,g:1.115,t:3,r:30,m:5e4},
 {n:'Claw machines',a:'claw',c:22500,g:1.12,t:6,r:600,m:6.25e5},
 {n:'Car wash',a:'carwash',c:1.5e6,g:1.125,t:12,r:1.2e4,m:7.5e6},
 {n:'Laundromat',a:'laundry',c:4.5e6,g:1.13,t:24,r:2.4e5,m:1e8},
 {n:'Storage units',a:'storage',c:7.5e7,g:1.135,t:48,r:4.8e6,m:1.5e9},
 {n:'Parking garage',a:'parking',c:1.25e9,g:1.14,t:96,r:9.6e7,m:2.5e10},
 {n:'Apartment buildings',a:'apart',c:2.25e10,g:1.145,t:192,r:1.92e9,m:5e11}
];
const BMS=[10,25,50,100,200,300,400,500];
const PROPS=[
 {n:'Duplex',t:'Residential',a:'duplex',c:1e5,r:15},
 {n:'Riverfront lofts',t:'Residential',a:'lofts',c:1.5e6,r:130},
 {n:'Strip mall',t:'Retail',a:'mall',c:3.5e6,r:1400},
 {n:'Cold storage warehouse',t:'Industrial',a:'warehouse',c:4e7,r:15000},
 {n:'Glass office tower',t:'Commercial',a:'tower',c:5e8,r:1.7e5},
 {n:'Data campus',t:'Technology',a:'data',c:6e9,r:1.9e6},
 {n:'Resort hotel',t:'Hospitality',a:'hotel',c:4e11,r:2.4e7},
 {n:'Skyscraper',t:'Landmark',a:'sky',c:1e12,r:2.8e8},
 {n:'Stadium',t:'Landmark',a:'stadium',c:1.5e13,r:4e9}
];
const PG=1.12,PMAX=5;
const LUX=[
 {n:'Coastal roadster',k:'Cars',a:'roadster',c:4e4,d:'Open sky, open road.'},
 {n:'Electric grand tourer',k:'Cars',a:'sedan',c:6e4,d:'Silent speed.'},
 {n:'Blackout pickup',k:'Cars',a:'truck',c:2.5e5,d:'Built for job sites and car meets.'},
 {n:'Scissor-door supercar',k:'Cars',a:'supercar',c:2e6,d:'Doors go up, heads turn.'},
 {n:'Gold watch',k:'Bling',a:'watch',c:6e4,d:'Always on time for the close.'},
 {n:'Diamond ring',k:'Bling',a:'ring',c:1.2e5,d:'Catches every light in the room.'},
 {n:'Gold chain',k:'Bling',a:'chain',c:6e5,d:'Heavy. Very heavy.'},
 {n:'Deal briefcase',k:'Bling',a:'case',c:5e6,d:'Contracts only, no lunch.'},
 {n:'Mountain cabin',k:'Houses',a:'cabin',c:4e5,d:'Ski in, ski out.'},
 {n:'Lake house',k:'Houses',a:'lake',c:5e6,d:'Glass walls, dock out front.'},
 {n:'Beach villa',k:'Houses',a:'villa',c:6e7,d:'Pool steps from the sand.'},
 {n:'Hilltop mansion',k:'Houses',a:'mansion',c:8e8,d:'Columns, wings, the works.'},
 {n:'Speedboat',k:'Rides',a:'boat',c:1.5e6,d:'Fast on flat water.'},
 {n:'Helicopter',k:'Rides',a:'heli',c:2.5e7,d:'Skip the traffic on Hwy 16.'},
 {n:'Private jet',k:'Rides',a:'jet',c:1.5e9,d:'Wheels up whenever you say.'},
 {n:'Mega yacht',k:'Rides',a:'yacht',c:5e9,d:'Three decks and a crew.'}
];
const LUXB=.03;
const CITIES=[
 {n:'Stony Plain',x:112,y:121,c:0,pm:1,cap:0,dm:1},
 {n:'Edmonton',x:124,y:113,c:1.5e6,pm:1.2,cap:8,dm:1.6},
 {n:'Calgary',x:118,y:142,c:8e6,pm:1.25,cap:15,dm:2.5},
 {n:'Saskatoon',x:166,y:128,c:1e8,pm:1.2,cap:20,dm:3.5},
 {n:'Vancouver',x:60,y:146,c:1.5e9,pm:1.35,cap:40,dm:6},
 {n:'Winnipeg',x:220,y:146,c:2e10,pm:1.3,cap:60,dm:9},
 {n:'Toronto',x:300,y:184,c:4e11,pm:1.5,cap:120,dm:20},
 {n:'Montreal',x:338,y:166,c:8e12,pm:1.5,cap:200,dm:40},
 {n:'Halifax',x:384,y:164,c:1.5e14,pm:1.4,cap:300,dm:80}
];
const CK=3;const LC=()=>6**(s.loc||0),locInc=()=>10**(s.loc||0);UP.forEach(u=>{const f=u.c;u.c=l=>f(l)*CK*LC()});BIZ.forEach(B=>{B.c*=CK;B.m*=CK});AG.forEach(A=>{const b=A.c*CK;Object.defineProperty(A,'c',{get:()=>b*LC()})});
const LOCU=[0,2e7,1e9,5e10,2.5e12,1.2e14,6e15,3e17,1.5e19];
const RUNK=['cash','run','clients','seo','ads','q1','q2','rl','ag','u','fl','bo','runStart','peakMrr'];
const STOCKS=[
 {k:'MFNT',n:'Mainfront Media',p:20,v:.035},
 {k:'PRRY',n:'Prairie Energy',p:45,v:.025},
 {k:'CHNK',n:'Chinook Chips',p:120,v:.045},
 {k:'GRDN',n:'Garden Grocers',p:30,v:.012},
 {k:'BOWR',n:'Bow River Bank',p:60,v:.015},
 {k:'MOON',n:'MoonCoin',p:2,v:.11}
];
const MTRAITS=[
 {k:'speed',n:'Speedster',d:e=>`Runs ${pct(e)} faster`},
 {k:'pay',n:'Upseller',d:e=>`Payouts +${pct(e)}`},
 {k:'luck',n:'Lucky',d:e=>`${pct(Math.min(.6,e/2))} chance of a double payout`},
 {k:'cheap',n:'Negotiator',d:e=>`Buying more costs ${pct(Math.min(.5,e/2))} less`}
];
const RAR=[null,{n:'Common',m:1},{n:'Rare',m:1.6},{n:'Epic',m:2.5}];
const FIRST=['Ava','Liam','Noah','Maya','Ethan','Zoe','Owen','Leah','Jace','Nina','Theo','Ivy','Kai','Ruby','Eli','Sana','Luca','Mila','Rhys','Tess'];
const LAST=['Bennett','Okafor','Tremblay','Nguyen','Singh','Kowalski','Fraser','Dubois','Park','MacLeod','Ross','Haddad','Chen','Lavoie','Grant'];
const SKILLS=[
 {b:'Sales',k:[
  ['s1','Cold open','+5% close rate',1],['s2','Smooth talker','Rush lasts 45s',2],['s3','Big fish','Signing fees ×2',3],['s4','Call floor','Team calls ×2',5]]},
 {b:'Operations',k:[
  ['o1','Systems','Businesses run 25% faster',1],['o2','Delegation','Manager traits 1.5× stronger',2],['o3','Night shift','Offline earnings 100%, 8 hours',3],['o4','Franchise','Business payouts ×2',5]]},
 {b:'Investing',k:[
  ['i1','Landlord','Rent ×1.5',1],['i2','Insider','No trading fees, see trends',2],['i3','Leverage','Properties 20% cheaper',3],['i4','Empire','All income ×1.5',5]]}
];
const PERKS=[
 [1,'Head start','Start every run with 3 Friend callers and 3 Vending machines'],
 [2,'Viral reputation','Viral clients last 30s instead of 20s'],
 [3,'Remote team','Offline earnings at 100%, for up to 8 hours'],
 [4,'Proven pitch','+5% close rate'],
 [5,'Loyal clients','Churn cut by 30%'],
 [7,'Trusted owner','Business managers cost half']
];
const RANKS=[[0,'Bedroom startup'],[1e4,'Stony Plain local'],[1e6,'Parkland County favourite'],[1e8,'Edmonton player'],[1e10,"Alberta's top shop"],[1e12,'Western Canada power'],[1e14,'#1 agency in Canada']];
const DEAD=['Out of service','Wrong number','Number not in service','Fax machine noise','Disconnected'];
const MISS=['No answer','Voicemail','Not interested','Call back later','Hung up','"Who is this?"','"We have a nephew"','"Send me an email"','Gatekeeper said no','"Already have a guy"'];
const DN1=['Northern','Prairie','Summit','Riverbend','Maple','Golden','Ironwood','Blue Sky','Parkland','Aurora','Elk Ridge','Bow Valley','Chinook','Lakeside','Redwater','Crestview','Harbour','Pine Hill'];
const DN2=['Plumbing','Dental','Auto Body','Barbers','Bakery','Fitness','Law','Realty','Roofing','HVAC','Pet Grooming','Coffee','Landscaping','Physio','Pizza','Electric','Flooring','Vet Clinic','Brewing','Dentistry'];
const DN3=['Co.','Group','& Sons','Ltd.','Pros','','','Inc.'];

/* ================= state ================= */
const fresh=()=>({loc:0,locs:{},q1:0,q2:0,seo:0,ads:0,rl:0,fl:['c','b','l'],gems:10,gp:0,gold:0,ms:[],msT:0,bo:{c:[0,0],b:[0,0],l:[0,0],s:[0,0],a:[0,0]},cash:0,run:0,life:0,rep:0,clients:0,ag:AG.map(()=>0),biz:BIZ.map(()=>({n:0,m:0,p:0,on:0})),props:PROPS.map(()=>({n:0,l:0})),lux:[],u:{tier:0,script:0,dial:0,office:0,contract:0,fee:0,ref:0,leads:0},
 calls:0,closes:0,lost:0,vc:0,ach:[],viral:0,next:Date.now()+90000,last:Date.now(),won:false,name:'Mainfront',rebrands:0,start:Date.now(),runStart:Date.now(),peakMrr:0,
 deals:[],offers:[],nextOffer:Date.now()+45000,cities:[0],mk:null,pos:{},mgrs:[],pool:[],poolT:0,sk:{},fx:[],nextEv:Date.now()+150000,st:{deals:0,events:0,profit:0,hired:0,neg:0}});
function load(r){const f=fresh(),o={...f,...r,bo:{...f.bo,...(r.bo||{})},u:{...f.u,...(r.u||{})},st:{...f.st,...(r.st||{})},sk:{...(r.sk||{})},pos:{...(r.pos||{})}};
  o.ag=AG.map((_,i)=>(r.ag||[])[i]||0);o.biz=BIZ.map((_,i)=>({...f.biz[i],...((r.biz||[])[i]||{})}));
  o.props=PROPS.map((_,i)=>({...f.props[i],...((r.props||[])[i]||{})}));
  for(const k of ['lux','ach','deals','offers','mgrs','pool','fx','cities','fl','ms'])o[k]=Array.isArray(r[k])?r[k]:f[k];
  o.lux=o.lux.filter(i=>LUX[i]);if(!o.cities.includes(0))o.cities.unshift(0);o.locs=r.locs&&typeof r.locs==='object'?r.locs:{};o.loc=r.loc||0;
  for(const L of Object.values(o.locs)){L.ag=AG.map((_,i)=>(L.ag||[])[i]||0);L.u={...f.u,...(L.u||{})};L.bo={...f.bo,...(L.bo||{})};if(!Array.isArray(L.fl))L.fl=f.fl.slice()}return o}
let s=fresh();
try{const r=JSON.parse(localStorage.getItem(KEY));if(r)s=load(r)}catch(e){}

/* ================= helpers ================= */
function fmt(n){if(!isFinite(n))return '∞';const neg=n<0;n=Math.abs(n);let o;if(n<1000)o=n<10&&n%1?n.toFixed(n<1?2:1):Math.floor(n).toString();else{const u=['K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];let i=-1;while(n>=1000&&i<u.length-1){n/=1000;i++}o=n.toFixed(n<10?2:n<100?1:0)+u[i]}return (neg?'-':'')+o}
function $(n){return n<0?'-$'+fmt(-n):'$'+fmt(n)}
const pct=x=>Math.round(x*100)+'%';
const pct2=x=>(x*100).toFixed(x<.1?1:0)+'%';
const perk=n=>s.rebrands>=n;
const sk=k=>!!s.sk[k];
const tm=t=>t<1?t.toFixed(2)+'s':t<60?(+t.toFixed(1))+'s':t<3600?Math.floor(t/60)+'m '+Math.round(t%60)+'s':Math.floor(t/3600)+'h '+Math.floor(t%3600/60)+'m';
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.random()*a.length|0];
const rnd=(a,b)=>a+Math.random()*(b-a);
const uid=()=>Math.random().toString(36).slice(2,9);

/* ================= economy ================= */
const now=()=>Date.now();
const viralOn=()=>now()<s.viral;
function fxm(k){let m=1;for(const f of s.fx)if(f.k===k&&f.u>now())m*=f.m;return m}
const fxOn=k=>s.fx.some(f=>f.k===k&&f.u>now());
const achMult=()=>1+.02*s.ach.length;
const luxMult=()=>1+LUXB*s.lux.length;
const flOn=k=>s.fl.includes(k);
const staffSpd=()=>flOn('break')?1.25:1;
const mult=()=>(1+.1*s.rep)*achMult()*luxMult()*(1+.1*s.gp)*(flOn('pent')?2:1)*(sk('i4')?1.5:1)*fxm('inc')*(viralOn()?5:1);
const cr=(x=0)=>Math.min(flOn('train')?.5:.45,.08+.02*(s.u.script+x)+(perk(4)?.03:0)+(sk('s1')?.03:0)+(flOn('train')?.05:0));
const bad=()=>.3*.72**s.u.leads;
const ecr=()=>cr()*(1-bad());
const cpt=()=>(1+s.u.dial)*(s.gold?3:1);
const capMult=()=>2**s.u.office;
const cityCap=()=>s.cities.reduce((a,i)=>a+CITIES[i].cap,0);
const cap=()=>Infinity;
const devMult=()=>1;
const nextMs=i=>CMS.find(t=>s.ag[i]<t);const msM=i=>2**CMS.filter(t=>s.ag[i]>=t).length;
const rt2=v=>v<10?v.toFixed(2):fmt(v);
const boostOn=k=>(s.bo&&s.bo[k]&&s.bo[k][0]>now())?3:1;
const buildRate=raw=>(.2+.12*s.ag[1])*msM(1)*(raw?1:boostOn('b'))*(sk('o1')?1.25:1)*staffSpd()*(flOn('server')?2:1);
const launchRate=raw=>(.2+.12*s.ag[2])*msM(2)*(raw?1:boostOn('l'))*staffSpd();
const seoRate=raw=>flOn('seo')?(.12+.08*s.ag[5])*msM(5)*(raw?1:boostOn('s'))*staffSpd():0;
const adsRate=raw=>flOn('ads')?(.08+.06*s.ag[6])*msM(6)*(raw?1:boostOn('a'))*staffSpd():0;
const bill=()=>s.clients+2*s.seo+5*s.ads;
const bizCalls=()=>1+.05*s.biz.filter(b=>b.n>=25).length;
const propTypes=()=>s.props.filter(x=>x.n>0).length;
const flCost=F=>F.c*LC()*(1-Math.min(.35,.05*propTypes()));
const luxGem=()=>Math.floor(s.lux.length/3);
const wk=i=>{const v=s.ag[STG[i].ag];return 1+[1,5,15,40].filter(t=>v>=t).length};
const CMS=[10,25,50,100,200,400];
const nextCallerMs=()=>CMS.find(t=>s.ag[0]<t);
const callerMs=()=>2**CMS.filter(t=>s.ag[0]>=t).length;
const cityCalls=()=>1;
const cityPM=()=>locInc();
const ownedLoc=i=>i===s.loc||!!s.locs[i];const locCount=()=>1+Object.keys(s.locs).length;const nextLoc=()=>{for(let i=0;i<CITIES.length;i++)if(!ownedLoc(i))return i;return -1};
const idleOf=i=>{const L=s.locs[i];return L?L.idle*Math.min((now()-L.t)/1000,8*3600):0};
const plan=()=>5*2**s.u.tier*(1+.1*s.ag[3])*devMult()*1.5**s.u.office*cityPM()*fxm('cli');
const fee=()=>8*2**s.u.fee*(1+s.u.tier)*locInc()*(sk('s3')?2:1)*(flOn('meet')?3:1);
const churn=()=>Math.max(.01,.05*.97**s.ag[2]*.8**s.u.contract*(perk(5)?.7:1)*(flOn('lounge')?.7:1)*fxm('churn'));
const callerRate=()=>.2*(1+.25*s.ag[4])*callerMs()*staffSpd();
const autoCalls=()=>(s.ag[0]*callerRate())*(1+.15*s.u.ref)*(sk('s4')?2:1)*cityCalls()*bizCalls()*fxm('calls')*boostOn('c');
const dealSlots=()=>s.deals.reduce((a,d)=>a+d.slots,0);
const room=()=>Infinity;
const dealMo=()=>s.deals.reduce((a,d)=>a+d.mo,0);
const mrr=()=>(bill()*plan()+dealMo())*mult();
const full=()=>false;
/* managers */
const mgrOf=i=>s.mgrs.find(m=>m.biz===i);
const mStr=m=>RAR[m.r].m*(.2+.06*m.l)*(sk('o2')?1.5:1);
const mEff=(i,k)=>{const m=mgrOf(i);return m&&m.t===k?mStr(m):0};
const auto=i=>true;const hasMgr=i=>!!(s.biz[i].m||mgrOf(i));
function bizT(i){const b=s.biz[i];let k=0;for(const t of BMS)if(b.n>=t)k++;return BIZ[i].t/2**k/(1+mEff(i,'speed'))/(sk('o1')?1.25:1)}
const bizPay=i=>BIZ[i].r*s.biz[i].n*mult()*(1+mEff(i,'pay'))*(sk('o4')?2:1)*(hasMgr(i)?2:1);
const bizCostMul=i=>1-Math.min(.5,mEff(i,'cheap')/2);
const mgrCost=i=>BIZ[i].m*(perk(7)?.5:1);
const bizPaused=()=>fxOn('bizoff');
/* property */
const propRent=i=>PROPS[i].r*2**s.props[i].l*mult()*(sk('i1')?1.5:1)*fxm('rent');
const pDisc=()=>(sk('i3')?.8:1)*fxm('pcost');
const propNext=i=>PROPS[i].c*PG**s.props[i].n*pDisc();
const propUp=i=>PROPS[i].c*2*3**s.props[i].l;
const propSell=i=>PROPS[i].c*PG**(s.props[i].n-1)*.7*fxm('psell');
const costN=(c,g,o,n)=>c*g**o*(g**n-1)/(g-1);
const maxN=(c,g,o,mul=1)=>Math.floor(Math.log(s.cash*(g-1)/(c*mul*g**o)+1)/Math.log(g));
/* rates */
function agencyRate(){const eff=Math.min(autoCalls()*ecr(),buildRate(1),launchRate(1));return (bill()*plan()+dealMo())/MONTH*mult()+eff*fee()*mult()}
function bizRate(all){if(bizPaused())return 0;let t=0;const n=now();BIZ.forEach((B,i)=>{const b=s.biz[i];if(b.n&&(auto(i)||all&&(b.on||n-(b.end||0)<2500)))t+=bizPay(i)/bizT(i)*(1+Math.min(.6,mEff(i,'luck')/2))});return t}
function rentRate(){let t=0;PROPS.forEach((P,i)=>{if(s.props[i].n)t+=propRent(i)*s.props[i].n});return t}
const passive=()=>agencyRate()+bizRate(false)+rentRate();
const rate=()=>agencyRate()+bizRate(true)+rentRate();
const invested=()=>PROPS.reduce((a,P,i)=>a+(s.props[i].n?costN(P.c,PG,0,s.props[i].n):0),0);
const collection=()=>s.lux.reduce((a,i)=>a+LUX[i].c,0);
const bizValue=()=>BIZ.reduce((a,B,i)=>a+(s.biz[i].n?costN(B.c,B.g,0,s.biz[i].n)*.5:0),0);
const stockValue=()=>STOCKS.reduce((a,S)=>a+((s.pos[S.k]||{}).sh||0)*s.mk[S.k].p,0);
const netWorth=()=>s.cash+invested()+collection()+bizValue()+stockValue()+mrr()*12;
function earn(x){s.cash+=x;s.run+=x;s.life+=x}
function addClients(k){s.q1=(s.q1||0)+k;return k}
const skillPts=()=>s.rep+Math.floor(s.ach.length/4)-Object.keys(s.sk).reduce((a,k)=>a+(SKILLS.flatMap(b=>b.k).find(x=>x[0]===k)||[0,0,0,0])[3],0);

/* ================= market ================= */
function initMk(){if(s.mk&&STOCKS.every(S=>s.mk[S.k]))return;s.mk={};STOCKS.forEach(S=>{const h=[];let p=S.p;for(let i=0;i<60;i++){p*=Math.exp(S.v*.6*gauss());h.push(+p.toFixed(4))}s.mk[S.k]={p,b:S.p,h}})}
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function mkTick(){STOCKS.forEach(S=>{const m=s.mk[S.k];m.b*=1.0006;const pull=.02*Math.log(m.b/m.p);let shock=0;
  for(const f of s.fx)if(f.u>now()&&f.k==='mkt')shock+=f.m;
  m.p=Math.max(.01,m.p*Math.exp(pull+S.v*gauss()+shock*S.v));m.h.push(+m.p.toFixed(4));if(m.h.length>90)m.h.shift()})}
function mkShock(pct_,k){STOCKS.forEach(S=>{if(!k||S.k===k){const m=s.mk[S.k];m.p*=1+pct_}})}
initMk();

/* ================= saving ================= */
let cloud=null,cloudBusy=false,cloudLast='',cloudT=0;
function cloudSave(force){if(!cloud||cloudBusy||(!force&&Date.now()-cloudT<15000))return;cloudT=Date.now();const j=JSON.stringify(s);if(j===cloudLast)return;cloudBusy=true;
  Promise.resolve().then(()=>cloud.set({j,t:Date.now()})).then(()=>{cloudLast=j},()=>{}).finally(()=>{cloudBusy=false})}
/* second copy in IndexedDB, and ask the browser to keep storage persistent */
let idb=null;
try{const rq=indexedDB.open('agency-tycoon-3',1);rq.onupgradeneeded=()=>rq.result.createObjectStore('kv');rq.onsuccess=()=>{idb=rq.result;
  try{const g=idb.transaction('kv').objectStore('kv').get(KEY);g.onsuccess=()=>{try{const r=g.result&&JSON.parse(g.result);if(r&&(r.life||0)>s.life+1){s=load(r);initMk();offline();build();toast('Progress restored from backup')}}catch(_){}}}catch(_){}}}catch(_){}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(_){}
function idbSave(j){try{if(idb)idb.transaction('kv','readwrite').objectStore('kv').put(j,KEY)}catch(_){}}
const TK='agency-tycoon-tester';let TS=null,tLastIn=Date.now(),tSes=0;
function tst(){if(!TS){try{TS=JSON.parse(localStorage.getItem(TK))}catch(_){}TS=TS||{first:Date.now(),days:[],ses:0,act:0,long:0,lastAct:0}}return TS}
const tDay=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
['pointerdown','keydown'].forEach(e=>document.addEventListener(e,()=>{tLastIn=Date.now()},{passive:true}));
setInterval(()=>{if(document.hidden||Date.now()-tLastIn>60000)return;const T=tst(),n=Date.now();
  if(n-T.lastAct>30*60000){T.ses++;tSes=0}const d=tDay();if(!T.days.includes(d))T.days.push(d);
  T.act+=5;tSes+=5;T.long=Math.max(T.long,tSes);T.lastAct=n;try{localStorage.setItem(TK,JSON.stringify(T))}catch(_){}},5000);
function tstText(){const T=tst(),fd=d=>new Date(d).toLocaleDateString(undefined,{month:'short',day:'numeric'});
  return `Agency Tycoon stats\nStarted: ${fd(T.first)}\nDays played: ${T.days.length} (came back another day: ${T.days.length>1?'yes':'no'})\nSessions: ${T.ses}\nTime played: ${dur(T.act*1000)}\nLongest session: ${dur(T.long*1000)}\nLast played: ${fd(T.lastAct)}\nNet worth: ${$(netWorth())} · Rebrands: ${s.rebrands}`}
function save(force){s.last=Date.now();const j=JSON.stringify(s);try{localStorage.setItem(KEY,j)}catch(e){}idbSave(j);cloudSave(force)}

/* ================= UI basics ================= */
let AC=null;function snd(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime,o=AC.createGain();o.connect(AC.destination);o.gain.setValueAtTime(.0001,t);
  [[1568,0],[2093,.07],[2637,.14]].forEach(([f,d])=>{const v=AC.createOscillator(),gg=AC.createGain();v.type='triangle';v.frequency.value=f;v.connect(gg);gg.connect(AC.destination);gg.gain.setValueAtTime(.0001,t+d);gg.gain.exponentialRampToValueAtTime(.18,t+d+.01);gg.gain.exponentialRampToValueAtTime(.0001,t+d+.35);v.start(t+d);v.stop(t+d+.4)});
  const nb=AC.createBuffer(1,AC.sampleRate*.12,AC.sampleRate),ch=nb.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=(Math.random()*2-1)*(1-i/ch.length);const ns=AC.createBufferSource(),ng=AC.createGain(),hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=4000;ns.buffer=nb;ns.connect(hp);hp.connect(ng);ng.connect(AC.destination);ng.gain.value=.12;ns.start(t+.2)}catch(_){}}
document.addEventListener('pointerdown',()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(_){}},{once:true});
function bigJump(a,b,lbl='Income jump'){snd();try{navigator.vibrate&&navigator.vibrate([40,50,90])}catch(_){}
  const f=document.createElement('div');f.className='jump';f.innerHTML=`<div><small>${esc(lbl)}</small><b>${esc(a)}</b><span>${esc(b)}</span></div>`;document.body.appendChild(f);setTimeout(()=>f.remove(),1700)}
function toast(t){const e=el('toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('show'),2600)}
let modalOpen=false;
function modalHTML(h){el('mc').innerHTML=h;el('modal').style.display='grid';modalOpen=true}
function closeModal(){el('modal').style.display='none';modalOpen=false}
function modal(t,p,b='Keep going'){modalHTML(`<div class="big">${esc(t)}</div><p style="margin-top:8px">${esc(p)}</p><button class="btn" data-close="1">${esc(b)}</button>`)}
el('modal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.close)closeModal();if(b.dataset.ev!=null)resolveEvent(+b.dataset.ev)});
function offline(){const o=perk(3)||sk('o3'),capH=o?8:4,rt=o?1:.5,gap=Math.min((Date.now()-s.last)/1000,capH*3600);
  if(gap>30){const was=s.viral,fx=s.fx;s.viral=0;s.fx=[];const g=passive()*gap*rt;s.viral=was;s.fx=fx;
    if(g>0){earn(g);s.deals.forEach(d=>{d.left-=gap/MONTH});toast(`While you were away you made ${$(g)}`)}}s.last=Date.now()}

/* ================= tapping ================= */
const stage=el('stage'),dial=el('dial'),tapLog=[];
function tapCps(){const t=Date.now()-5000;while(tapLog.length&&tapLog[0][0]<t)tapLog.shift();return tapLog.reduce((a,b)=>a+b[1],0)/5}
function pop(host,x,y,t,cls=''){if(host.querySelectorAll('.pop').length>14)return;const p=document.createElement('div');p.className='pop '+cls;p.textContent=t;p.style.left=x+'px';p.style.top=y+'px';host.appendChild(p);setTimeout(()=>p.remove(),900)}
dial.addEventListener('pointerdown',e=>{
  e.preventDefault();
  const n=cpt();let k=0,dead=0;for(let i=0;i<n;i++){if(Math.random()<bad())dead++;else if(Math.random()<cr())k++}
  s.calls+=n;tapLog.push([Date.now(),n]);s.st.taps=(s.st.taps||0)+1;
  const r=stage.getBoundingClientRect(),x=e.clientX-r.left+(Math.random()*30-15),y=e.clientY-r.top-18;
  if(k){const a=addClients(k);s.closes+=a;
    if(a){const g=a*fee()*mult();earn(g);pop(stage,x,y,`+${a>1?a+' signed':'signed'} · ${$(g)}`)}
    else pop(stage,x,y,'Too busy! Hire devs','full');}
  else pop(stage,x,y,dead===n?pick(DEAD):pick(MISS),'miss');
  dial.classList.remove('hit');void dial.offsetWidth;dial.classList.add('hit');
  try{navigator.vibrate&&navigator.vibrate(4)}catch(_){}
});
dial.addEventListener('pointerup',()=>setTimeout(()=>dial.classList.remove('hit'),60));
dial.addEventListener('contextmenu',e=>e.preventDefault());

/* ================= viral ================= */
const vb=el('viral');let vUntil=0;
vb.onclick=()=>{const d=perk(2)?30:20;s.viral=now()+d*1000;s.vc++;vb.style.display='none';vUntil=0;s.next=now()+90000+Math.random()*120000;bigJump('5× all income',`for ${d} seconds`,'Viral client')};
function viralTick(n){
  if(vUntil&&n>vUntil){vb.style.display='none';vUntil=0;s.next=n+90000+Math.random()*120000}
  if(!vUntil&&n>s.next&&s.life>300&&!viralOn()&&!modalOpen){vb.style.left=(8+Math.random()*50)+'%';vb.style.top=(28+Math.random()*40)+'%';vb.style.display='flex';vb.style.setProperty('--t','9s');vb.classList.remove('go');void vb.offsetWidth;vb.classList.add('go');vUntil=n+9000}
  document.body.classList.toggle('viralfx',viralOn())
}

/* ================= client deals ================= */
function makeOffer(big){
  const ci=s.loc,C=CITIES[ci],size=rnd(3,12)*(sk('s3')?1.5:1)*(big?4:1);
  const mo=5*2**s.u.tier*(1+.1*s.ag[3])*cityPM()*size*Math.sqrt(C.dm);
  return {id:uid(),name:`${pick(DN1)} ${pick(DN2)} ${pick(DN3)}`.trim(),city:C.n,mo,fee:mo*rnd(1.2,2.2),months:Math.round(rnd(6,24)),slots:Math.max(1,Math.ceil(size/3)),exp:now()+45000,neg:0,big:!!big};
}
function offerTick(n){
  s.offers=s.offers.filter(o=>{if(o.exp<n){toast(`${o.name} went with another agency`);return false}return true});
  s.offers=[];if(false){if(s.offers.length<3)s.offers.push(makeOffer());s.nextOffer=n+rnd(40000,90000)*(sk('s2')?.8:1)}
  const dp=el('dealPing');
  if(s.offers.length&&!(tab==='agency'&&segA==='deals')){const o=s.offers[0];dp.style.display='flex';dp.innerHTML=`${ic('phone','style="width:18px;height:18px"')} ${s.offers.length>1?s.offers.length+' deals waiting':'Deal from '+esc(o.name)} · ${Math.ceil((o.exp-n)/1000)}s`}
  else dp.style.display='none';
}
el('dealPing').style.display='none';
function dealsTick(dtMonths){
  s.deals=s.deals.filter(d=>{d.left-=dtMonths;if(d.left<=0){if(Math.random()<.55+(sk('s2')?.15:0)){d.left=d.months;toast(`${d.name} renewed their contract`);return true}toast(`${d.name} ended their contract`);return false}return true});
}
function acceptOffer(id){const o=s.offers.find(x=>x.id===id);if(!o)return;
  s.offers=s.offers.filter(x=>x!==o);earn(o.fee*mult());s.deals.push({id:o.id,name:o.name,city:o.city,mo:o.mo,months:o.months,left:o.months,slots:o.slots});s.st.deals++;
  toast(`Signed ${o.name}: ${$(o.fee*mult())} up front`);build()}
function negotiate(id){const o=s.offers.find(x=>x.id===id);if(!o||o.neg)return;o.neg=1;s.st.neg++;
  if(Math.random()<.5+(sk('s2')?.25:0)){o.mo*=1.35;o.fee*=1.35;toast('They agreed to a better rate (+35%)')}
  else{s.offers=s.offers.filter(x=>x!==o);toast(`${o.name} walked away`)}build()}
function declineOffer(id){s.offers=s.offers.filter(x=>x.id!==id);build()}

/* ================= events ================= */
const EV=[
 {t:'Recession hits',ic:'down',d:'Businesses everywhere are cutting spending. Clients are nervous and the market is sliding.',on:()=>{mkShock(-.12)},
  c:[['Cut costs now','Pay 10% of your cash, avoid the slowdown',()=>{s.cash*=.9}],['Ride it out','All income ×0.6 for 90 seconds',()=>addFx('inc',.6,90,'Recession')]]},
 {t:'Tech boom',ic:'up2',d:'Every business wants a new website this month. Demand is through the roof.',on:()=>{mkShock(.15,'CHNK')},
  c:[['Hire temps','Pay 5% of cash: client plans ×1.6 for 2 minutes',()=>{s.cash*=.95;addFx('cli',1.6,120,'Tech boom',1)}],['Ride the wave','Team calls ×2 for 90 seconds',()=>addFx('calls',2,90,'Tech boom',1)]]},
 {t:'A rival is poaching your devs',ic:'code',d:'Another agency is offering your developers more money.',need:()=>s.ag[1]>=3,
  c:[['Match the offer','Pay 15% of your cash',()=>{s.cash*=.85}],['Let them go','Lose 25% of your developers',()=>{s.ag[1]=Math.floor(s.ag[1]*.75)}]]},
 {t:'Tax audit',ic:'contract',d:'The CRA wants to look at your books.',
  c:[['Hire an accountant','Pay 8% of your cash, done',()=>{s.cash*=.92}],['Handle it yourself','50/50: nothing happens, or lose 25% of cash',()=>{if(Math.random()<.5){s.cash*=.75;toast('Audit went badly: lost 25% of cash')}else toast('Audit cleared. Nothing owed.')}]]},
 {t:'You went viral on TikTok',ic:'star',d:'A video about your agency blew up overnight. Phones are ringing.',
  c:[['Post more','Team calls ×3 for 90 seconds',()=>addFx('calls',3,90,'TikTok fame',1)],['Cash in','Sign a big client right now',()=>{s.offers.unshift(makeOffer(true));segA='deals';go('agency')}]]},
 {t:'Server outage',ic:'bolt',d:'Your hosting provider is down and client sites are offline.',need:()=>s.clients>=5,
  c:[['Emergency fix','Pay 6% of your cash',()=>{s.cash*=.94}],['Wait it out','Churn ×4 for 60 seconds',()=>addFx('churn',4,60,'Outage')]]},
 {t:'An investor wants in',ic:'fee',d:'A local investor offers cash for a slice of your profits.',
  c:[['Take the money','Get 3 minutes of income now, income ×0.85 for 5 minutes',()=>{earn(rate()*180);addFx('inc',.85,300,'Investor cut')}],['Decline','Keep 100% of your company',()=>{}]]},
 {t:'Power outage',ic:'bolt',d:'A storm knocked out power across the region.',need:()=>s.biz.some(b=>b.n),
  c:[['Rent generators','Pay 5% of your cash',()=>{s.cash*=.95}],['Shut down','Businesses pause for 60 seconds',()=>addFx('bizoff',1,60,'Blackout')]]},
 {t:'Housing boom',ic:'up2',d:'Property prices are jumping across Canada.',need:()=>s.cash>2e4,
  c:[['Sell high','Selling properties pays 1.5× for 2 minutes',()=>addFx('psell',1.5,120,'Housing boom',1)],['Buy the dip later','Rent ×2 for 2 minutes',()=>addFx('rent',2,120,'Housing boom',1)]]},
 {t:'Crypto mania',ic:'chart',d:'Everyone is talking about MoonCoin.',
  c:[['Pump it','MoonCoin rockets for a minute… or not',()=>{mkShock(Math.random()<.6?.8:-.5,'MOON')}],['Stay out','Nothing happens',()=>{}]]},
 {t:'Big client referral',ic:'referral',d:'One of your clients recommended you to a huge company.',need:()=>s.clients>=10,
  c:[['Take the meeting','A big deal lands in your inbox',()=>{s.offers.unshift(makeOffer(true));segA='deals';go('agency')}],['Too busy','Pass on it',()=>{}]]}
];
let curEv=null;
function addFx(k,m,sec,label,good){s.fx.push({k,m,u:now()+sec*1000,l:label,g:good?1:0})}
function eventTick(n){if(modalOpen||document.hidden||curEv)return;if(n<s.nextEv||s.life<25000)return;
  const opts=EV.map((e,i)=>i).filter(i=>!EV[i].need||EV[i].need());const i=pick(opts),E=EV[i];curEv=i;if(E.on)E.on();
  modalHTML(`<div class="eic">${ic(E.ic)}</div><div class="big" style="font-size:26px">${esc(E.t)}</div><p style="margin-top:6px">${esc(E.d)}</p><div class="ch">${E.c.map((c,j)=>`<button data-ev="${j}">${esc(c[0])}<small>${esc(c[1])}</small></button>`).join('')}</div>`)}
function resolveEvent(j){const E=EV[curEv];if(E){E.c[j][2]();s.st.events++}curEv=null;s.nextEv=now()+rnd(180000,360000);closeModal();build()}

/* ================= managers ================= */
const hireCost=r=>Math.max(800,passive()*90)*RAR[r].m;
function genPool(){s.pool=[0,1,2].map(()=>{const r=Math.random()<.12?3:Math.random()<.35?2:1;return {id:uid(),nm:`${pick(FIRST)} ${pick(LAST)}`,t:pick(MTRAITS).k,r,l:0,c:hireCost(r)}});s.poolT=now()+300000}
function hire(id){const m=s.pool.find(x=>x.id===id);if(!m||s.cash<m.c)return;s.cash-=m.c;s.pool=s.pool.filter(x=>x!==m);s.mgrs.push({id:m.id,nm:m.nm,t:m.t,r:m.r,l:1,biz:-1,c:m.c});s.st.hired++;toast(`${m.nm} joined your team`);build()}
const lvlCost=m=>m.c*1.8**m.l;
const initials=n=>n.split(' ').map(x=>x[0]).join('');

/* ================= achievements ================= */
const mgrs=()=>s.biz.filter(b=>b.m).length+s.mgrs.filter(m=>m.biz>=0).length,cli=()=>Math.floor(s.clients),propCount=()=>s.props.reduce((a,p)=>a+p.n,0);
const A=(arr,f,d)=>arr.map(([n,t])=>({n:t,d:d(n),ok:()=>f()>=n,p:()=>f()/n}));
const ACH=[
 ...A([[100,'Dialing in'],[1000,'Phone warrior'],[10000,'Call centre'],[100000,'Voice of Alberta']],()=>s.calls,n=>`Make ${fmt(n)} calls`),
 ...A([[10,'First clients'],[100,'Closer'],[1000,'Deal machine'],[10000,'Unstoppable']],()=>s.closes,n=>`Sign ${fmt(n)} clients`),
 ...A([[10,'Small book'],[50,'Full roster'],[250,'Client empire'],[1000,'Everyone uses you']],cli,n=>`Have ${fmt(n)} active clients at once`),
 ...A([[1e3,'Paying the bills'],[1e5,'Six figures a month'],[1e7,'Recurring machine'],[1e9,'Subscription king']],()=>s.peakMrr,n=>`Reach ${$(n)} MRR`),
 ...BIZ.map((B,i)=>({n:`Owner: ${B.n}`,d:`Buy your first ${B.n.toLowerCase()}`,ok:()=>s.biz[i].n>0,p:()=>s.biz[i].n})),
 ...A([[1,'First manager'],[4,'Hands off'],[8,'Fully passive']],mgrs,n=>`Have ${n} business${n>1?'es':''} with a manager`),
 ...A([[1,'Headhunter'],[5,'Dream team']],()=>s.st.hired,n=>`Hire ${n} named manager${n>1?'s':''}`),
 ...A([[1,'Landlord'],[10,'Property portfolio'],[50,'Real estate mogul']],propCount,n=>`Own ${n} propert${n>1?'ies':'y'}`),
 ...A([[1,'First toy'],[4,'Collector'],[8,'High roller'],[16,'Full collection']],()=>s.lux.length,n=>`Own ${n} luxury item${n>1?'s':''}`),
 ...A([[100,'Shipped'],[1000,'Launch pad'],[10000,'Site factory']],()=>s.st.ln||0,n=>`Launch ${fmt(n)} client sites`),
 ...A([[3,'Going provincial'],[6,'Coast to coast'],[9,'Every major city']],()=>locCount(),n=>`Have offices in ${n} cities`),
 ...A([[1e3,'First trade win'],[1e6,'Market wizard']],()=>s.st.profit,n=>`Make ${$(n)} profit on stocks`),
 ...A([[5,'Crisis manager'],[25,'Seen it all']],()=>s.st.events,n=>`Handle ${n} events`),
 ...A([[3,'Going Pro'],[6,'Enterprise grade'],[8,'National plans']],()=>s.u.tier,n=>`Reach the ${TIERS[n]} care plan`),
 ...A([[1,'Went viral'],[10,'Trending'],[50,'Internet famous']],()=>s.vc,n=>`Catch ${n} viral client${n>1?'s':''}`),
 ...A([[1,'New look'],[3,'Serial rebrander'],[7,'Legacy']],()=>s.rebrands,n=>`Rebrand ${n} time${n>1?'s':''}`)
];
function checkAch(){ACH.forEach((a,j)=>{if(!s.ach.includes(j)&&a.ok()){s.ach.push(j);toast(`Achievement: ${a.n} (+2% income)`)}})}

/* ================= art: skyline + map ================= */
function skyline(){let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;let b='';
  for(let layer=0;layer<2;layer++){let x=-5;while(x<400){const w=14+R()*26,h=(layer?60:90)+R()*(layer?70:110),y=200-h,c=layer?'#120a0d':'#1a0d11';b+=`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${c}"/>`;
    for(let wy=y+6;wy<196;wy+=7)for(let wx=x+3;wx<x+w-4;wx+=5)if(R()<(layer?.35:.22))b+=`<rect ${R()<.15?'class="tw" style="animation-delay:'+(R()*3).toFixed(1)+'s"':''} x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="2" height="3" fill="${R()<.25?'#ff4d5e':'#ffcf8a'}" opacity="${(.45+R()*.5).toFixed(2)}"/>`;
    if(!layer&&R()<.25)b+=`<rect x="${(x+w/2-.5).toFixed(0)}" y="${(y-14).toFixed(0)}" width="1" height="14" fill="#555"/><circle class="tw" cx="${(x+w/2).toFixed(0)}" cy="${(y-14).toFixed(0)}" r="1.5" fill="#ff4d5e"/>`;x+=w+1+R()*4}}
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050506"/><stop offset=".55" stop-color="#2a070d"/><stop offset=".8" stop-color="#7a1020"/><stop offset="1" stop-color="#e5243b"/></linearGradient></defs><rect width="400" height="200" fill="url(#skyG)"/><circle cx="330" cy="150" r="40" fill="#ff4d5e" opacity=".18"/>${b}<rect y="196" width="400" height="4" fill="#000"/></svg>`}
const SKY=skyline();
const LAND='20,70 38,48 70,36 108,40 140,22 178,32 200,16 238,24 262,40 252,62 272,72 292,56 322,62 346,92 372,112 396,132 394,170 372,178 352,170 330,184 308,196 282,190 268,170 240,162 62,162 44,152 30,122 24,94';
const BAY='212,62 250,64 258,96 240,116 214,112 204,86';
let selCity=null;
const LO={0:[-9,4,'end'],1:[0,-10,'middle'],2:[0,17,'middle'],4:[0,17,'middle'],7:[0,-10,'middle'],8:[8,-10,'end'],d:[0,17,'middle']};
function mapSVG(){
  const lines=CITIES.map((C,i)=>i).filter(i=>i&&ownedLoc(i)).map(i=>`<line x1="${CITIES[0].x}" y1="${CITIES[0].y}" x2="${CITIES[i].x}" y2="${CITIES[i].y}" stroke="#e5243b" stroke-width="1" stroke-dasharray="3 3" opacity=".7"/>`).join('');
  let grid='';for(let x=0;x<=400;x+=25)grid+=`<line x1="${x}" y1="0" x2="${x}" y2="220" stroke="#ffffff08"/>`;for(let y=0;y<=220;y+=25)grid+=`<line x1="0" y1="${y}" x2="400" y2="${y}" stroke="#ffffff08"/>`;
  const dots=CITIES.map((C,i)=>{const own=ownedLoc(i),sel=selCity===i;return `<g class="city" data-city="${i}">
    <circle cx="${C.x}" cy="${C.y}" r="12" fill="transparent"/>
    ${i===s.loc?`<circle class="pulse" cx="${C.x}" cy="${C.y}" r="4" fill="#ff4d5e"/>`:''}
    <circle cx="${C.x}" cy="${C.y}" r="${own?5.5:4.5}" fill="${own?'#ff4d5e':'#55555f'}" stroke="${sel?'#fff':'#000'}" stroke-width="${sel?2:1}"/>
    <text x="${C.x+(LO[i]||LO.d)[0]}" y="${C.y+(LO[i]||LO.d)[1]}" text-anchor="${(LO[i]||LO.d)[2]}" font-size="11" font-weight="${sel?800:700}" fill="${sel?'#fff':own?'#f0c9ce':'#8f8f99'}" font-family="Archivo,sans-serif">${C.n}</text></g>`}).join('');
  return `<svg viewBox="0 0 400 220">${grid}<polygon points="${LAND}" fill="#17090c" stroke="#3a1118" stroke-width="1.5"/><polygon points="${BAY}" fill="#0c0c0f" stroke="#3a1118"/>${lines}${dots}</svg>`}

/* ================= nav + panels ================= */
const TABS=[['home','Home','home'],['agency','Agency','phone'],['biz','Business','store'],['invest','Invest','chart'],['lux','Luxury','crown']];
el('tabs').innerHTML=TABS.map(([k,n,i])=>`<button data-t="${k}">${ic(i)}${n}</button>`).join('');
let tab='home',mode=1,sig='',luxCat='All',luxOwned=false,segA='calls',segB='biz',segI='city',segM='gems',qty=1;
function go(t){tab=t;for(const x of el('tabs').children)x.classList.toggle('on',x.dataset.t===t);el('goGoals').classList.toggle('on',t==='goals');el('goMore').classList.toggle('on',t==='more');
  stage.classList.toggle('show',t==='home');el('cb').style.display='';el('panel').scrollTop=0;build()}
el('tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)};
el('gemb').onclick=()=>{segM='gems';go('more')};
el('rankName').onclick=()=>{segI='city';selCity=s.loc;go('invest')};
el('goGoals').onclick=()=>go(tab==='goals'?'home':'goals');el('goMore').onclick=()=>go(tab==='more'?'home':'more');
const buyBar=()=>`<div class="buy"><span>Buy amount</span><div><button data-m="1" class="${mode===1?'on':''}">×1</button><button data-m="10" class="${mode===10?'on':''}">×10</button><button data-m="max" class="${mode==='max'?'on':''}">Max</button></div></div>`;
const seg=(name,cur,opts)=>`<div class="seg">${opts.map(([k,n])=>`<button data-seg="${name}" data-v="${k}" class="${cur===k?'on':''}" id="sg-${name}-${k}">${n}</button>`).join('')}</div>`;
const amt=(c,g,o,mul=1)=>mode==='max'?Math.max(1,maxN(c,g,o,mul)):mode;
const bizVis=()=>{const v=[];for(let i=0;i<BIZ.length;i++){v.push(i);if(!s.biz[i].n)break}return v};
const propVis=()=>{const v=[];for(let i=0;i<PROPS.length;i++){v.push(i);if(!s.props[i].n)break}return v};
function sigNow(){
  if(tab==='agency')return 'ag'+mode+s.fl.length;
  if(tab==='biz')return 'bz'+segB+bizVis().length+mode+(segB==='mgr'?s.mgrs.length+'|'+s.pool.map(p=>p.id).join()+s.mgrs.map(m=>m.biz+':'+m.l).join():s.mgrs.map(m=>m.biz).join());
  if(tab==='invest')return 'iv'+segI+propVis().length+qty+(segI==='city'?s.loc+'|'+Object.keys(s.locs).join()+'|'+selCity:'');
  if(tab==='lux')return 'lx'+s.lux.length+luxCat+luxOwned;
  if(tab==='goals')return 'g'+s.ach.length;
  if(tab==='home')return 'h'+s.ach.length+s.fl.join()+[0,1,2,3,4].map(wk).join('')+s.ms.map(m=>m.t+m.need).join()+s.name;
  return 'm'+segM+s.rebrands+Object.keys(s.sk).length+skillPts()+(segM==='gems'?s.gp+'|'+s.gold:'');
}
const pic=(a,cls='',attr='')=>`<div class="pic ${cls}" ${attr}>${ART.get(a)}</div>`;
function goals(){
  const g=[];let ri=0;RANKS.forEach((r,i)=>{if(s.life>=r[0])ri=i});
  if(RANKS[ri+1])g.push({n:`Become ${RANKS[ri+1][1]}`,d:`${$(s.life)} of ${$(RANKS[ri+1][0])} earned all-time`,p:Math.log10(Math.max(s.life,1))/Math.log10(RANKS[ri+1][0])});
  const nc=nextLoc();if(nc>0)g.push({n:`Open an office in ${CITIES[nc].n}`,d:`${$(s.cash)} of ${$(LOCU[nc])} cash`,p:s.cash/LOCU[nc]});
  g.push({n:'Unlock Rebrand',d:`${$(s.run)} of $10M earned this run`,p:s.run/1e7});
  ACH.map((a,j)=>({a,j})).filter(x=>!s.ach.includes(x.j)).map(x=>({n:x.a.n,d:x.a.d,p:Math.min(.999,x.a.p())})).sort((a,b)=>b.p-a.p).slice(0,3).forEach(x=>g.push(x));
  return g;
}
function spark(h,w=300,hh=52){const mn=Math.min(...h),mx=Math.max(...h),r=mx-mn||1;return h.map((v,i)=>`${(i/(h.length-1)*w).toFixed(1)},${(hh-3-(v-mn)/r*(hh-6)).toFixed(1)}`).join(' ')}
function build(){
  const p=el('panel');sig=sigNow();
  stage.classList.toggle('show',tab==='home');
  if(tab==='home'){
    p.innerHTML=towerHTML()+msHTML()+`<div class="hero"><div class="sky">${SKY}</div><div class="in">
      <div><div class="lab">Rank</div><div id="hcash" style="display:none"></div><span class="pill" id="hrank" style="position:static;display:inline-block;margin-top:4px"></span></div>
      <div class="two"><div><span>Net worth</span><b id="hnw"></b></div><div><span>Income</span><b id="hps"></b><small id="hcps" style="display:block;font-size:12px;color:var(--mut);margin-top:2px"></small></div></div>
      <div><div class="bar"><i id="hbar"></i></div><div class="lab" style="font-size:12px;margin-top:5px" id="hnext"></div></div></div></div>
      <div class="grid2" style="margin:10px 0">
        <div><span>Clients</span><b id="t1"></b></div><div><span>MRR</span><b id="t2" style="color:var(--red2)"></b></div>
        <div><span>Invested</span><b id="t3"></b></div><div><span>Stocks</span><b id="t4"></b></div>
        <div><span>Cities</span><b id="t5"></b></div><div><span>Collection</span><b id="t6"></b></div></div>
      <div class="card"><h3>Where your money comes from</h3><div class="brk" id="brk"></div></div>
      <div class="card"><h3>Goal progress</h3><div class="gl" id="gl"></div></div>`;
  }else if(tab==='agency'){
    p.innerHTML='';segA='calls';
    if(segA==='calls'){
      p.innerHTML+=`<div class="card"><div class="grid2">
      <div><b id="a1"></b><span>clients</span></div><div><b id="a2"></b><span id="a2l">care plan / client / mo</span></div>
      <div><b id="a3"></b><span>churn per month</span></div><div><b id="a4"></b><span>real close rate · avg tap</span></div></div>
      <p id="aw" style="margin:10px 0 0;font-size:13px"></p></div><h4>Team</h4>`+buyBar()+
      AG.map((A,i)=>A.fl&&!flOn(A.fl)?`<div class="row lockr"><span class="tile">${ic(A.ic)}</span><span><span class="nm">${A.n}</span><span class="ds">Unlocks with the ${FLOORS.find(F=>F.k===A.fl).n} (Home)</span></span></div>`:`<button class="row" data-ag="${i}"><span class="tile">${ic(A.ic)}<b id="ac${i}"></b></span><span><span class="nm">${A.n}</span><span class="ds" id="ad${i}"></span></span><span class="cost" id="ak${i}"></span></button>`).join('')+
      `<h4>Upgrades</h4>`+UP.map((u,j)=>`<button class="row" data-u="${j}"><span class="tile">${ic(u.ic)}<b id="ul${j}"></b></span><span><span class="nm">${u.n}</span><span class="ds" id="ud${j}"></span></span><span class="cost" id="uk${j}"></span></button>`).join('');
    }
  }else if(tab==='biz'){
    p.innerHTML=seg('B',segB,[['biz','Businesses'],['mgr','Managers']]);
    if(segB==='biz'){const v=bizVis();
      p.innerHTML+=`<p class="ds" style="margin:0 2px 8px">Businesses run on their own. A manager doubles what one pays, and hitting 10, 25, 50, 100… owned doubles its speed. Every business with 25+ owned sends walk-in leads: +5% calls/sec each (now +${Math.round((bizCalls()-1)*100)}%).</p>`+buyBar()+
      v.map(i=>{const B=BIZ[i],m=mgrOf(i);return `<div class="bz" id="bzc${i}"><button data-run="${i}" aria-label="Run ${B.n}">${pic(B.a,'','id="bt'+i+'"')}</button><div>
        <div class="bhd"><b>${B.n}</b><span id="bo${i}"></span></div><div class="ds" id="bx${i}" style="margin:2px 0 4px;color:var(--red2);font-size:12px"></div>
        ${m?`<div class="mtag">${esc(m.nm)} · ${MTRAITS.find(t=>t.k===m.t).n} Lv ${m.l}</div>`:''}
        <div class="pb"><i id="bp${i}"></i><span><span id="bv${i}"></span><span id="bl${i}"></span></span></div>
        <div class="bbt"><button data-bbuy="${i}" id="bb${i}"></button><button data-mgr="${i}" id="bm${i}"></button></div></div></div>`}).join('')+
      (v.length<BIZ.length?`<div class="bz lock"><div class="pic" style="display:grid;place-items:center;font-size:28px;font-weight:900;color:var(--mut)">?</div><div><div class="bhd"><b>Locked</b></div><p class="ds" style="margin:6px 0 0">Buy your first ${BIZ[v.length-1].n.toLowerCase()} to reveal the next business.</p></div></div>`:'');
    }else{
      if(!s.pool.length||now()>s.poolT)genPool();
      const owned=BIZ.map((B,i)=>i).filter(i=>s.biz[i].n);
      p.innerHTML+=`<p class="ds" style="margin:0 2px 8px">Named managers run a business for you and add a bonus. Rarer managers are stronger, and every level makes them better.</p>
      <h4>Candidates <span id="poolT" style="float:right;font-weight:500"></span></h4>`+
      s.pool.map(m=>{const T=MTRAITS.find(t=>t.k===m.t);return `<div class="mg"><div class="av r${m.r}">${initials(m.nm)}</div><div><div class="bhd"><b>${esc(m.nm)}<span class="rar r${m.r}">${RAR[m.r].n}</span></b></div><div class="ds">${T.n}: ${T.d(RAR[m.r].m*.26*(sk('o2')?1.5:1))} at Lv 1</div><div class="bbt" style="grid-template-columns:1fr"><button data-hire="${m.id}" class="${s.cash>=m.c?'can':''}" id="hr${m.id}">Hire<small>${$(m.c)}</small></button></div></div></div>`}).join('')+
      `<button class="btn ghost" id="reroll">New candidates · ${$(hireCost(1)*.5)}</button><h4>Your managers · ${s.mgrs.length}</h4>`+
      (s.mgrs.length?s.mgrs.map(m=>{const T=MTRAITS.find(t=>t.k===m.t);return `<div class="mg"><div class="av r${m.r}">${initials(m.nm)}</div><div><div class="bhd"><b>${esc(m.nm)}<span class="rar r${m.r}">${RAR[m.r].n}</span></b><span>Lv ${m.l}</span></div><div class="ds">${T.n}: ${T.d(mStr(m))}</div>
        <div class="bbt"><select data-assign="${m.id}"><option value="-1">Unassigned</option>${owned.map(i=>`<option value="${i}" ${m.biz===i?'selected':''}>${BIZ[i].n}</option>`).join('')}</select><button data-lvl="${m.id}" id="lv${m.id}" ${m.l>=10?'disabled':''}>${m.l>=10?'Max level':'Level up'}<small>${m.l>=10?'':$(lvlCost(m))}</small></button></div></div></div>`}).join(''):'<p class="ds" style="margin:0 4px">Hire a candidate above.</p>');
      el('reroll').onclick=()=>{const c=hireCost(1)*.5;if(s.cash>=c){s.cash-=c;genPool();build()}else toast(`You need ${$(c)}`)};
    }
  }else if(tab==='invest'){
    p.innerHTML=seg('I',segI,[['city','Locations'],['prop','Real estate'],['stock','Stocks']]);
    if(segI==='city'){
      if(selCity==null)selCity=s.loc;const i=selCity,C=CITIES[i],own=ownedLoc(i),here=i===s.loc,nx=nextLoc();
      let body='';
      if(here)body=`<p style="margin:8px 0 0">You're running this office. Everything you earn here is ${fmt(10**i)}× a Stony Plain run; staff and upgrades cost ${fmt(6**i)}×.</p><div class="grid2" style="margin-top:10px"><div><b>${$(s.run)}</b><span>earned this run</span></div><div><b>${$(agencyRate())}/s</b><span>agency income</span></div></div>`;
      else if(own)body=`<p style="margin:8px 0 0">This office keeps earning 25% of its agency income while you're away (up to 8 hours).</p><div class="grid2" style="margin-top:10px"><div><b class="upc" id="lidle">${$(idleOf(i))}</b><span>waiting to collect</span></div><div><b>${$(s.locs[i].cash)}</b><span>its cash</span></div></div><button class="btn" data-loc="${i}">Switch to ${C.n}</button>`;
      else if(i===nx)body=`<p style="margin:8px 0 0">Start a brand-new agency here: income ×${fmt(10**i)}, costs ×${fmt(6**i)}. Your current office keeps earning 25% while you're away, and you can switch back any time. Gems, reputation, skills, businesses and your collection come with you.</p><button class="btn" data-loc="${i}" id="locb">Open ${C.n} office · ${$(LOCU[i])}</button>`;
      else body=`<p style="margin:8px 0 0">Open an office in ${CITIES[nx].n} first.</p>`;
      p.innerHTML+=`<p class="ds" style="margin:0 2px 10px">Each city is its own agency with its own cash, staff, floors and upgrades, and much bigger numbers. Tap a city.</p><div class="map">${mapSVG()}</div>
      <div class="card"><div style="display:flex;gap:12px;align-items:center"><div class="tile">${ic('pin')}</div><div><b style="font-size:18px">${C.n}</b><div class="ds">${here?'You are here':own?'Your office':'No office yet'}</div></div></div>${body}</div>`;
    }else

    if(segI==='prop'){const v=propVis();
      p.innerHTML+=`<p class="ds" style="margin:0 2px 10px">Properties pay rent every second, even offline. Upgrades double rent. Sell for 70% of the price. Each kind of property you own also cuts office floor costs 5% (now −${Math.round(Math.min(.35,.05*propTypes())*100)}%).</p>
      <div class="grid2" style="margin-bottom:10px"><div><span>Rent income</span><b id="ir" class="upc"></b></div><div><span>Portfolio value</span><b id="iv"></b></div></div>`+
      v.map(i=>{const P=PROPS[i];return `<div class="bz">${pic(P.a)}<div>
        <div class="bhd"><b>${P.n}</b><span id="po${i}"></span></div>
        <div class="sub2">${P.t} · <em id="pr${i}"></em></div>
        <div class="bbt three"><button data-pbuy="${i}" id="pb${i}"></button><button data-pup="${i}" id="pu${i}"></button><button data-psell="${i}" id="ps${i}"></button></div></div></div>`}).join('')+
      (v.length<PROPS.length?`<div class="bz lock"><div class="pic" style="display:grid;place-items:center;font-size:28px;font-weight:900;color:var(--mut)">?</div><div><div class="bhd"><b>Locked</b></div><p class="ds" style="margin:6px 0 0">Buy your first ${PROPS[v.length-1].n.toLowerCase()} to unlock the next property.</p></div></div>`:'');
    }else{
      p.innerHTML+=`<p class="ds" style="margin:0 2px 10px">Prices move every 2 seconds while you play. Buy low, sell high. ${sk('i2')?'No trading fees (Insider).':'0.5% fee per trade.'}</p>
      <div class="grid2" style="margin-bottom:10px"><div><span>Portfolio</span><b id="sv"></b></div><div><span>Profit so far</span><b id="sp"></b></div></div>
      <div class="buy"><span>Shares per trade</span><div>${[1,10,100,'max'].map(q=>`<button data-qty="${q}" class="${qty===q?'on':''}">${q==='max'?'Max':q}</button>`).join('')}</div></div>`+
      STOCKS.map(S=>`<div class="stk"><div class="h"><div class="tk">${S.k}<small>${S.n}</small></div><div class="px" id="kp${S.k}"></div></div>
        <svg viewBox="0 0 300 52" preserveAspectRatio="none"><polyline id="kl${S.k}" fill="none" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
        <div class="pos"><span id="kh${S.k}"></span><span id="kg${S.k}"></span></div>
        <div class="bbt"><button data-sbuy="${S.k}" id="kb${S.k}"></button><button data-ssell="${S.k}" id="ks${S.k}"></button></div></div>`).join('');
    }
  }else if(tab==='lux'){
    const cats=['All','Cars','Bling','Houses','Rides'];
    const list=LUX.map((L,i)=>({L,i})).filter(x=>(luxCat==='All'||x.L.k===luxCat)&&(!luxOwned||s.lux.includes(x.i)));
    p.innerHTML=`<h2>Luxury</h2><p class="ds" style="margin:0 2px 10px">Each item adds +3% income, and every 3 items add +1 gem to every mission (now +${luxGem()}).</p><div class="grid2" style="margin-bottom:10px"><div><span>Collection value</span><b id="lv"></b></div><div><span>Income bonus</span><b id="lb" style="color:var(--red2)"></b></div></div>
      <p class="ds" style="margin:0 2px 10px">Every item adds +${LUXB*100}% to all income, and you keep your collection when you rebrand.</p>
      <div class="chips">${cats.map(c=>`<button class="chip ${c===luxCat?'on':''}" data-cat="${c}">${c}</button>`).join('')}<button class="chip ${luxOwned?'on':''}" data-own="1">Owned only</button></div>
      <div class="lx">${list.map(({L,i})=>{const own=s.lux.includes(i);return `<div class="it ${own?'own':''}">${pic(L.a)}<b>${L.n}</b><div class="tag">${L.d}</div>${own?'<div class="owned">Owned · +3% income</div>':`<button data-lux="${i}" id="lx${i}">${$(L.c)}</button>`}</div>`}).join('')||'<p class="ds">Nothing here yet.</p>'}</div>`;
  }else if(tab==='goals'){
    p.innerHTML=`<h2>Goals</h2><div class="card"><h3>Achievements · ${s.ach.length}/${ACH.length}</h3><p>Each one adds +2% to all income, forever, and every 4 give you a skill point. Bonus now: ×${achMult().toFixed(2)}</p><div class="list">`+
    ACH.map((a,j)=>{const got=s.ach.includes(j);return `<div class="${got?'got':''}"><span>${a.n}<small>${a.d}</small></span><span>${got?'+2%':pct(Math.min(1,a.p()))}</span></div>`}).join('')+`</div></div>
    <div class="card"><h3>Stats</h3><div class="grid2">
    <div><b id="g1"></b><span>calls made</span></div><div><b id="g2"></b><span>clients signed</span></div>
    <div><b id="g3"></b><span>real close rate</span></div><div><b id="g9"></b><span>deals lost (too busy)</span></div>
    <div><b>${s.st.deals}</b><span>client deals signed</span></div><div><b>${s.st.events}</b><span>events handled</span></div>
    <div><b id="g5"></b><span>earned all-time</span></div><div><b id="g4"></b><span>peak MRR</span></div>
    <div><b id="g7"></b><span>this run</span></div><div><b id="g8"></b><span>total play time</span></div></div></div>`;
  }else{
    p.innerHTML=seg('M',segM,[['gems','Gem shop'],['rebrand','Rebrand'],['skills','Skills'],['save','Stats & save']]);
    if(segM==='gems'){p.innerHTML+=`<div class="card"><h3 style="display:flex;justify-content:space-between;align-items:center">Gem shop<span class="gemc">${ic('gem')}<b id="gemc2">${s.gems}</b></span></h3><p style="margin:0">Earn gems from missions on the Home screen. Gems stay through rebrands.${luxGem()?` Your luxury collection adds +${luxGem()} gem${luxGem()>1?'s':''} to every mission.`:' Every 3 luxury items you own add +1 gem to every mission.'}</p></div>`+GSHOP.map(G=>`<button class="row" data-gem="${G.k}"><span class="tile">${ic(G.ic)}</span><span><span class="nm">${G.n}</span><span class="ds" id="gd${G.k}"></span></span><span class="cost" id="gk${G.k}"></span></button>`).join('')}else
    if(segM==='rebrand'){
      p.innerHTML+=`<div class="card"><p>Start over with a new name. You lose this city's cash, clients, team, floors and upgrades, plus businesses, properties and stocks. Your other city offices are not touched. You keep reputation (+10% all income each, and skill points), managers, your luxury collection, skills, achievements and perks. Unlocks at $10M earned in one run.</p>
      <div class="grid2"><div><b id="rN"></b><span>reputation now</span></div><div><b id="rG" style="color:var(--red2)"></b><span>you'd gain</span></div></div>
      <p id="rE" style="margin:10px 0"></p>
      <input id="nn" maxlength="24" placeholder="New agency name" value="${esc(s.name)}">
      <button class="btn" id="rb">Rebrand</button></div>
      <div class="card"><h3>Rebrand perks</h3><p>Unlocked by how many times you've rebranded (${s.rebrands} so far).</p><div class="list">${PERKS.map(([n,t,d])=>`<div class="${perk(n)?'got':''}"><span>${t}<small>${d}</small></span><span>${perk(n)?'On':'Rebrand '+n}</span></div>`).join('')}</div></div>
      <div class="card"><h3>Road to #1 in Canada</h3><p>Total earned across every rebrand: <b id="lt" style="color:var(--ink)"></b></p><div class="list">${RANKS.map(r=>`<div class="${s.life>=r[0]?'got':''}"><span>${r[1]}</span><span>${$(r[0])}</span></div>`).join('')}</div></div>`;
      el('rb').onclick=rebrand;
    }else if(segM==='skills'){
      const pts=skillPts();
      p.innerHTML+=`<div class="grid2" style="margin-bottom:10px"><div><b style="color:var(--red2)">${pts}</b><span>skill points to spend</span></div><div><b>${s.rep}+${Math.floor(s.ach.length/4)}</b><span>from reputation + achievements</span></div></div>
      <p class="ds" style="margin:0 2px 12px">Each branch unlocks top to bottom. Skills are permanent and survive rebrands.</p>
      <div class="tree">${SKILLS.map(B=>`<div class="br"><h5>${B.b}</h5>${B.k.map((k,i)=>{const own=sk(k[0]),prev=i===0||sk(B.k[i-1][0]),can=!own&&prev&&pts>=k[3];
        return `<button class="node ${own?'own':can?'can':''} ${!own&&!prev?'lock':''}" data-skill="${k[0]}"><b>${k[1]}</b>${k[2]}<br><span class="c">${own?'Owned':k[3]+' pt'+(k[3]>1?'s':'')}</span></button>`}).join('')}</div>`).join('')}</div>`;
    }else{
      const T=tst(),fd=d=>new Date(d).toLocaleDateString(undefined,{month:'short',day:'numeric'});
      p.innerHTML+=`<div class="card"><h3>Your play stats</h3><p>Testing the game? Send these to Jaxson.</p>
      <div class="list"><div><span>Started</span><span>${fd(T.first)}</span></div><div><span>Days played</span><span>${T.days.length}</span></div><div><span>Came back another day</span><span>${T.days.length>1?'Yes':'Not yet'}</span></div><div><span>Sessions</span><span>${T.ses}</span></div><div><span>Time played</span><span>${dur(T.act*1000)}</span></div><div><span>Longest session</span><span>${dur(T.long*1000)}</span></div><div><span>Last played</span><span>${fd(T.lastAct)}</span></div></div>
      <button class="btn" id="shst">Send my stats</button></div>
      <div class="card"><h3>Back up your save</h3><p>Your progress also saves to your Claude account. For extra safety, copy this code into your notes; paste it back here to restore it.</p>
      <button class="btn ghost" id="cp">Copy save code</button><textarea id="code" placeholder="Paste a save code here"></textarea><button class="btn ghost" id="ld">Load save code</button></div>
      <div class="card"><h3>Reset everything</h3><p>Wipes your whole save, reputation, skills and collection included.</p><button class="btn ghost" id="wipe">Reset game</button></div>`;
      el('shst').onclick=()=>{const t=tstText();if(navigator.share)navigator.share({text:t}).catch(()=>{});else Promise.resolve().then(()=>navigator.clipboard.writeText(t)).then(()=>toast('Stats copied: paste them in a text'),()=>toast("Couldn't copy, take a screenshot instead"))};
      el('cp').onclick=()=>{save(true);const c=btoa(unescape(encodeURIComponent(JSON.stringify(s))));el('code').value=c;
        Promise.resolve().then(()=>navigator.clipboard.writeText(c)).then(()=>toast('Save code copied'),()=>{el('code').select();toast('Code is in the box: select all and copy')})};
      el('ld').onclick=e=>{const b=e.target;let r;try{r=JSON.parse(decodeURIComponent(escape(atob(el('code').value.trim()))))}catch(_){toast("That code doesn't look right");return}
        if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to replace your current save';setTimeout(()=>{delete b.dataset.sure;b.textContent='Load save code'},3000);return}
        s=load(r);initMk();s.last=Date.now();save(true);build();toast('Save loaded')};
      el('wipe').onclick=e=>{const b=e.target;if(b.dataset.sure){s=fresh();initMk();save(true);build();toast('Fresh start')}else{b.dataset.sure=1;b.textContent='Tap again to wipe everything';setTimeout(()=>{delete b.dataset.sure;b.textContent='Reset game'},3000)}};
    }
  }
  tick();
}
const gain=()=>Math.floor(Math.sqrt(s.run/1e5));
function towerHTML(){
  const next=FLOORS.find(F=>!flOn(F.k));let h=`<div class="tower" id="tower"><div class="roof"><span class="ant"></span><div class="sign">${esc(s.name)}<small>${CITIES[s.loc].n}</small></div></div>`;
  if(next)h+=`<div class="fl next"><div class="scaf"></div><div class="ninfo"><small>Next floor</small><b>${next.n}</b><span class="nd">${next.d}</span><div class="bar"><i id="nfb"></i></div><small id="nft"></small><button id="nfbtn" data-floor="${next.k}"></button></div></div>`;
  FLOORS.filter(F=>flOn(F.k)).reverse().forEach(F=>{
    if(F.dept){const i=F.st;h+=`<div class="fl dept" id="ps${i}" ${i?`data-pst="${i}"`:''}><div class="art">${OFFICE.room(F.dept,wk(i))}</div><div class="info"><b>${F.n}</b><small id="pr${i}"></small><div class="pile" id="pp${i}"></div><button data-bo="${F.dept}" id="pb${i}"></button></div></div>`}
    else h+=`<div class="fl am"><span class="ai">${OFFICE.amen(F.k)}</span><span><b>${F.n}</b><small>${F.d}</small></span></div>`});
  return h+`<div class="street"></div><p class="pbn" id="pbn"></p></div>`}
const stRate=(i,raw)=>i===0?autoCalls()*ecr()+(raw?0:tapCps()*ecr()):i===1?buildRate(raw):i===2?launchRate(raw):i===3?seoRate(raw):adsRate(raw);
const stPile=i=>[0,s.q1,s.q2,Math.max(0,s.clients-s.seo),Math.max(0,s.seo-s.ads)][i];
const stOn=i=>i<3||(i===3?flOn('seo'):flOn('ads'));
const BNT=[`Calls. Your builders are waiting on you. Hire callers or sharpen the script.`,`Build. {n} signed sites are waiting. Hire web developers or tap the Dev floor.`,`Launch. {n} built sites are waiting. Hire account managers or tap the Launch desk.`,`SEO. {n} clients could pay 3× with SEO. Hire SEO specialists or tap the SEO floor.`,`Ads. {n} SEO clients could pay 8× with ads. Hire ads buyers or tap the Ads floor.`];
function pipeUI(n){
  const pileH=v=>{const k=Math.min(8,Math.ceil(v));return '<i></i>'.repeat(k)+(v>=1?`<span>${fmt(Math.floor(v))} waiting</span>`:'')};
  let bn=0;for(let i=1;i<5;i++)if(stOn(i)&&stPile(i)>Math.max(5,stRate(i)*8)){bn=i;break}
  for(let i=0;i<5;i++){const st=el('ps'+i);if(!st)continue;st.classList.toggle('bn',i===bn);const k=STG[i].k;
    set('pr'+i,`${rt2(stRate(i))}/s${[' signed',' built',' launched',' ranked',' sold'][i]} · ${s.ag[STG[i].ag]} staff`);setH('pp'+i,i?pileH(stPile(i)):'');
    const b=s.bo[k]||(s.bo[k]=[0,0]),on=b[0]>n,cd=b[1]>n,btn=el('pb'+i);btn.disabled=on||cd;btn.className=on?'on':'';btn.textContent=on?`×3 · ${Math.ceil((b[0]-n)/1000)}s`:cd?`Rush in ${tm((b[1]-n)/1000)}`:'Rush ×3'}
  set('pbn','Bottleneck: '+BNT[bn].replace('{n}',fmt(stPile(bn))));
  const nx=FLOORS.find(F=>!flOn(F.k));if(nx&&el('nfbtn')){const pr=Math.min(1,s.rl/nx.need),c=flCost(nx),btn=el('nfbtn');el('nfb').style.width=(pr*100).toFixed(1)+'%';
    set('nft',pr<1?`Launch ${fmt(nx.need)} sites this run · ${fmt(Math.floor(s.rl))} so far`:'Ready to build');btn.disabled=pr<1;btn.className=pr>=1&&s.cash>=c?'can':'';btn.textContent=pr<1?'Locked':`Build · ${$(c)}`}
  const tw=el('tower');if(tw)for(let j=0;j<4;j++){if(pipeF[j]>0&&stOn(j+1)&&Math.random()<Math.min(.6,pipeF[j]*3+.15))chip(tw,j);pipeF[j]=0}}
function msFill(){if(!s.ms)s.ms=[];while(s.ms.length<3){const used=s.ms.map(m=>m.t),pool=MT.filter(T=>!used.includes(T.t)&&(T.t!=='biz'||s.biz[0].n));const T=pick(pool);
  let need=T.n();if(need>=100){const e=10**Math.floor(Math.log10(need)-1);need=Math.ceil(need/e)*e}else need=Math.ceil(need);s.ms.push({t:T.t,need,base:T.f(),g:T.g})}}
const msT=m=>MT.find(T=>T.t===m.t);
const msP=m=>Math.max(0,Math.min(1,(msT(m).f()-m.base)/m.need));
function msHTML(){msFill();return `<div class="card ms"><h3>Missions<span class="gemc">${ic('gem')}<b id="gemc">${s.gems}</b></span></h3>${s.ms.map((m,i)=>`<div class="mrow"><div><div class="mt">${esc(msT(m).d(m.need))}</div><div class="bar"><i id="mb${i}"></i></div></div><button data-claim="${i}" id="mc${i}"></button></div>`).join('')}
  <div class="msf"><span id="msx"></span><button data-swap="1" id="mswap">Swap a mission</button></div></div>`}
function msUI(n){s.ms.forEach((m,i)=>{const pr=msP(m),b=el('mc'+i);if(!b)return;el('mb'+i).style.width=(pr*100).toFixed(1)+'%';const gg=m.g+luxGem();b.className=pr>=1?'can':'';b.disabled=pr<1;setH('mc'+i,pr>=1?`Claim ${ic('gem')}${gg}`:`${ic('gem')}${gg}`)});
  set('gemc',String(s.gems));const w=s.msT-n,sb=el('mswap');if(sb){sb.disabled=w>0;set('msx',w>0?`Next free swap in ${tm(w/1000)}`:'One free swap every 10 minutes')}}
function chip(card,j){if(card.querySelectorAll('.chip').length>10)return;const a=el('ps'+j),b=el('ps'+(j+1));if(!a||!b)return;const cr=card.getBoundingClientRect(),ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
  const c=document.createElement('div');c.className='chip';c.style.left='4px';c.style.top=(ra.top-cr.top+ra.height/2-6)+'px';card.appendChild(c);const dy=(rb.top+rb.height/2)-(ra.top+ra.height/2);try{c.animate([{transform:'translateY(0)',opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.88},{transform:`translateY(${dy}px)`,opacity:0}],{duration:1100,easing:'ease-in-out',fill:'forwards'})}catch(_){}setTimeout(()=>c.remove(),900)}
function snapLoc(){const o={};RUNK.forEach(k=>o[k]=JSON.parse(JSON.stringify(s[k])));const v=s.viral,fx=s.fx;s.viral=0;s.fx=[];o.idle=agencyRate()*.25;s.viral=v;s.fx=fx;o.t=now();return o}
function switchLoc(i){if(i===s.loc||!s.locs[i])return;const L=s.locs[i],g=idleOf(i);s.locs[s.loc]=snapLoc();delete s.locs[i];s.loc=i;RUNK.forEach(k=>s[k]=L[k]);
  if(g>0){s.cash+=g;s.run+=g;s.life+=g}selCity=i;save(true);go('home');bigJump(CITIES[i].n,g>0?`Collected ${$(g)} while you were away`:'Welcome back','Switched office')}
function openLoc(i){if(i!==nextLoc())return;const c=LOCU[i];if(s.cash<c){toast(`You need ${$(c)} in this city's cash`);return}s.cash-=c;s.locs[s.loc]=snapLoc();const f=fresh();s.loc=i;RUNK.forEach(k=>s[k]=f[k]);s.cash=500*LC();
  s.st.locs=(s.st.locs||0)+1;selCity=i;save(true);go('home');bigJump(`${CITIES[i].n} office`,`Everything here earns ×${fmt(locInc())}`,'New location')}
function rebrand(){
  if(s.run<1e7||gain()<1)return;
  const g=gain(),nm=(el('nn').value||'').trim().slice(0,24)||s.name;
  const keep={rep:s.rep+g,life:s.life,won:s.won,name:nm,rebrands:s.rebrands+1,calls:s.calls,closes:s.closes,lost:s.lost,vc:s.vc,ach:s.ach,lux:s.lux,start:s.start,peakMrr:s.peakMrr,sk:s.sk,st:s.st,mk:s.mk,
    mgrs:s.mgrs.map(m=>({...m,biz:-1})),loc:s.loc,locs:s.locs,gems:s.gems,gp:s.gp,gold:s.gold,ms:s.ms,msT:s.msT};
  s={...fresh(),...keep};if(perk(1)){s.ag[0]=3;s.biz[0].n=3}save(true);segA='calls';go('agency');
  const np=PERKS.find(p=>p[0]===s.rebrands);
  modal(nm,`Rebranded with +${g} reputation (${g} skill point${g>1?'s':''}). All income is now ×${(1+.1*s.rep).toFixed(1)}.${np?` New perk: ${np[1]}. ${np[2]}.`:''}`,"Let's go");
}
function coinAt(host,t){if(!host)return;const c=document.createElement('div');c.className='coin';c.textContent=t;c.style.left='42px';c.style.top='30px';host.appendChild(c);setTimeout(()=>c.remove(),900)}
el('panel').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const st=e.target.closest('[data-pst]');if(!st)return;const i=+st.dataset.pst,k=1+Math.floor(s.ag[i]/10);let m;
  const k2=1+Math.floor(s.ag[STG[i].ag]/10);if(i===1){m=Math.min(s.q1,k2);s.q1-=m;s.q2+=m;pipeF[0]+=m}else if(i===2){m=Math.min(s.q2,k2);s.q2-=m;s.clients+=m;pipeF[1]+=m;s.st.ln=(s.st.ln||0)+m;s.rl+=m}
  else if(i===3){m=Math.min(Math.max(0,s.clients-s.seo),k2);s.seo+=m;pipeF[2]+=m}else{m=Math.min(Math.max(0,s.seo-s.ads),k2);s.ads+=m;pipeF[3]+=m}
  st.classList.remove('tap');void st.offsetWidth;st.classList.add('tap');if(m<=0)toast(['','Nothing to build: make some calls','Nothing built yet to launch','No clients left to rank','No SEO clients left to sell ads to'][i]);tick()});
el('panel').addEventListener('change',e=>{const t=e.target;if(t.dataset.assign){const m=s.mgrs.find(x=>x.id===t.dataset.assign);if(!m)return;const v=+t.value;s.mgrs.forEach(o=>{if(o!==m&&o.biz===v&&v>=0)o.biz=-1});m.biz=v;if(v>=0)toast(`${m.nm} now runs your ${BIZ[v].n.toLowerCase()}`);build()}});
el('panel').addEventListener('click',e=>{
  const g=e.target.closest('[data-city]');if(g){selCity=+g.dataset.city;build();return}
  const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.seg){if(d.seg==='A')segA=d.v;if(d.seg==='B')segB=d.v;if(d.seg==='I')segI=d.v;if(d.seg==='M')segM=d.v;el('panel').scrollTop=0;build();return}
  if(d.m){mode=d.m==='max'?'max':+d.m;build();return}
  if(d.qty){qty=d.qty==='max'?'max':+d.qty;build();return}
  if(d.cat){luxCat=d.cat;build();return}
  if(d.own){luxOwned=!luxOwned;build();return}
  if(d.bo){const b=s.bo[d.bo]||(s.bo[d.bo]=[0,0]),n=now();if(b[1]<=n){const du=sk('s2')?45:30;b[0]=n+du*1000;b[1]=n+210000;s.st.rush=(s.st.rush||0)+1;bigJump('Rush ×3',STG.find(x=>x.k===d.bo).n+`: ${du} seconds of triple speed`,'Manager ability')}tick();return}
  if(d.loc!=null){const i=+d.loc;if(ownedLoc(i))switchLoc(i);else openLoc(i);return}
  if(d.floor){const F=FLOORS.find(x=>x.k===d.floor),c=flCost(F);if(F&&!flOn(F.k)&&s.rl>=F.need&&s.cash>=c){s.cash-=c;s.fl.push(F.k);s.st.fls=(s.st.fls||0)+1;bigJump(F.n,F.d,'New floor');build()}else if(s.rl>=F.need)toast(`You need ${$(c)}`);return}
  if(d.claim!=null){const i=+d.claim,m=s.ms[i];if(m&&msP(m)>=1){const gg=m.g+luxGem();s.gems+=gg;s.st.claimed=(s.st.claimed||0)+1;s.ms.splice(i,1);msFill();snd();toast(`+${gg} gems`);build()}return}
  if(d.swap){if(s.msT<=now()&&s.ms.length){s.ms.splice(Math.floor(Math.random()*s.ms.length),1);s.msT=now()+600000;msFill();build()}return}
  if(d.gem){const G=GSHOP.find(x=>x.k===d.gem),c=G.c();if(G.k==='gold'&&s.gold)return;if(s.gems<c){toast(`Needs ${c} gems: finish missions on Home`);return}s.gems-=c;
    if(G.k==='x2'){const f=s.fx.find(x=>x.k==='inc'&&x.gem&&x.u>now());if(f)f.u+=900000;else{addFx('inc',2,900,'Gem boost 2×',true);s.fx[s.fx.length-1].gem=1}bigJump('2× income','for 15 minutes','Gem boost')}
    if(G.k==='skip'){const v=passive()*1800;earn(v);bigJump($(v),'30 minutes of income, instantly','Time skip')}
    if(G.k==='rush'){Object.values(s.bo).forEach(b=>{b[1]=0});toast('Every Rush button is ready')}
    if(G.k==='perm'){s.gp++;bigJump(`+${s.gp*10}% income`,'Forever, even after rebrands','Gem upgrade')}
    if(G.k==='gold'){s.gold=1;bigJump('Golden phone','Every tap makes 3× the calls','Gem upgrade')}
    build();return}
  if(d.ag!=null){const i=+d.ag,A=AG[i],n=amt(A.c,A.g,s.ag[i]),c=costN(A.c,A.g,s.ag[i],n);if(s.cash>=c){const m0=callerMs();s.cash-=c;s.ag[i]+=n;s.st.hires=(s.st.hires||0)+n;if(i===0&&callerMs()>m0)bigJump('Callers ×2 speed',`${s.ag[0]} callers on the phones`);tick()}}
  if(d.u!=null){const u=UP[+d.u],l=s.u[u.k],c=u.c(l);if(l<u.max&&s.cash>=c){s.cash-=c;s.u[u.k]++;s.st.ups=(s.st.ups||0)+1;if(u.k==='tier')bigJump(`${TIERS[s.u.tier]} plans`,'Every client now pays ×2');if(u.k==='office')bigJump('Bigger office','Every care plan ×1.5');tick()}}
  if(d.bbuy!=null){const i=+d.bbuy,B=BIZ[i],b=s.biz[i],mul=bizCostMul(i),n=amt(B.c,B.g,b.n,mul),c=costN(B.c,B.g,b.n,n)*mul;if(s.cash>=c){const t0=bizT(i);s.cash-=c;b.n+=n;s.st.bizb=(s.st.bizb||0)+n;if(bizT(i)<t0)bigJump(`${B.n} ×2 speed`,`You own ${b.n}`);tick()}}
  if(d.mgr!=null){const i=+d.mgr;if(mgrOf(i)||s.biz[i].m){segB='mgr';build();return}const c=mgrCost(i);if(s.biz[i].n&&s.cash>=c){s.cash-=c;s.biz[i].m=1;bigJump(`${BIZ[i].n} ×2 pay`,'Manager hired','Income jump');tick()}}
  if(d.run!=null){const b=s.biz[+d.run];if(b.n&&!auto(+d.run)&&!b.on&&!bizPaused()){b.on=1;b.p=0;tick()}}
  if(d.hire)hire(d.hire);
  if(d.lvl){const m=s.mgrs.find(x=>x.id===d.lvl);if(m&&m.l<10&&s.cash>=lvlCost(m)){s.cash-=lvlCost(m);m.l++;toast(`${m.nm} is now level ${m.l}`);build()}}
  if(d.acc)acceptOffer(d.acc);if(d.neg)negotiate(d.neg);if(d.dec)declineOffer(d.dec);
  if(d.skill){const k=SKILLS.flatMap(b=>b.k.map((x,i)=>({x,i,b}))).find(o=>o.x[0]===d.skill);if(!k||sk(d.skill))return;const prev=k.i===0||sk(k.b.k[k.i-1][0]);
    if(!prev){toast('Unlock the skill above it first');return}if(skillPts()<k.x[3]){toast(`Needs ${k.x[3]} skill points`);return}s.sk[d.skill]=1;toast(`Skill unlocked: ${k.x[1]}`);build()}
  if(d.pbuy!=null){const i=+d.pbuy,c=propNext(i);if(s.cash>=c){s.cash-=c;s.props[i].n++;if(s.props[i].n===1)toast(`Bought your first ${PROPS[i].n.toLowerCase()}: rent is coming in`);tick()}}
  if(d.pup!=null){const i=+d.pup,c=propUp(i);if(s.props[i].n&&s.props[i].l<PMAX&&s.cash>=c){s.cash-=c;s.props[i].l++;toast(`${PROPS[i].n} upgraded: rent doubled`);tick()}}
  if(d.psell!=null){const i=+d.psell;if(s.props[i].n){if(!t.dataset.sure){t.dataset.sure=1;t.innerHTML='Sure?<small>tap again</small>';setTimeout(()=>{delete t.dataset.sure},2500);return}
    delete t.dataset.sure;const g=propSell(i);s.cash+=g;s.props[i].n--;if(!s.props[i].n)s.props[i].l=0;toast(`Sold for ${$(g)}`);tick()}}
  if(d.lux!=null){const i=+d.lux,c=LUX[i].c;if(!s.lux.includes(i)&&s.cash>=c){s.cash-=c;s.lux.push(i);toast(`${LUX[i].n} added to your collection: +3% income`);build()}}
  if(d.sbuy||d.ssell)trade(d.sbuy||d.ssell,!!d.sbuy);
});
const tfee=()=>sk('i2')?0:.005;
function shares(k,buy){const p=s.mk[k].p,pos=s.pos[k]||{sh:0,avg:0};if(buy){const mx=Math.floor(s.cash/(p*(1+tfee())));return qty==='max'?mx:Math.min(qty,mx)}return qty==='max'?pos.sh:Math.min(qty,pos.sh)}
function trade(k,buy){const p=s.mk[k].p,n=shares(k,buy);if(n<1){toast(buy?'Not enough cash':'You have no shares to sell');return}
  const pos=s.pos[k]||(s.pos[k]={sh:0,avg:0});
  if(buy){const c=n*p*(1+tfee());s.cash-=c;pos.avg=(pos.avg*pos.sh+n*p)/(pos.sh+n);pos.sh+=n}
  else{const g=n*p*(1-tfee());s.cash+=g;const pr=(p-pos.avg)*n;s.st.profit+=pr;pos.sh-=n;toast(`${pr>=0?'Profit':'Loss'}: ${$(pr)}`);if(!pos.sh)pos.avg=0}tick()}
const dur=x=>{const m=Math.floor(x/60000);return m<60?m+'m':Math.floor(m/60)+'h '+(m%60)+'m'};
const setRow=(row,ok,mx)=>{row.classList.toggle('can',ok);row.classList.toggle('no',!ok);row.classList.toggle('max',!!mx)};
const set=(id,v)=>{const e=el(id);if(e&&e.textContent!==v)e.textContent=v};
const setH=(id,v)=>{const e=el(id);if(e&&e.innerHTML!==v)e.innerHTML=v};

/* ================= per-frame UI ================= */
function tick(){
  if(sigNow()!==sig){build();return}
  const ps=rate(),n=now();
  set('cash',$(s.cash));set('gemn',String(s.gems));set('ps',$(ps)+'/sec');{const a=autoCalls(),tc=tapCps(),f=v=>v<10?v.toFixed(1):fmt(v);setH('cps',`${f(a+tc)} calls/sec`+(tc>0?` <small>(${f(tc)} you)</small>`:''))}set('name',s.name);
  let ri=0;RANKS.forEach((r,i)=>{if(s.life>=r[0])ri=i});
  set('rankName',RANKS[ri][1]+(s.rep?` · Rep ${s.rep}`:'')+` · ${CITIES[s.loc].n}`);
  /* effect chips */
  let fx='';if(viralOn())fx+=`<span class="fxc viral">Viral 5× · ${Math.ceil((s.viral-n)/1000)}s</span>`;
  s.fx.forEach(f=>{if(f.u>n)fx+=`<span class="fxc ${f.g?'good':''}">${esc(f.l)} · ${Math.ceil((f.u-n)/1000)}s</span>`});setH('fx',fx);
  if(!s.won&&s.life>=1e14){s.won=true;save(true);modal('#1 in Canada','You built the biggest agency empire in the country. Keep playing to push the numbers even higher.')}
  const T=el('tabs').children;
  el('goMore').classList.toggle('dot',(s.run>=1e7||skillPts()>0)&&tab!=='more');
  T[2].classList.toggle('dot',false);
  T[1].classList.toggle('dot',false);
  setH('stats',s.calls?`<b>${fmt(Math.floor(s.calls))}</b> calls · <b>${fmt(Math.floor(s.closes))}</b> signed · ${TIERS[s.u.tier]} plans`:'Tap the phone to cold call leads');
  if(tab==='home'){
    pipeUI(n);msUI(n);set('hcash',$(s.cash));set('hrank',RANKS[ri][1]);set('hnw',$(netWorth()));set('hps',$(ps)+'/s');{const v=autoCalls()+tapCps();set('hcps',(v<10?v.toFixed(1):fmt(v))+' calls/s')}
    const nx=RANKS[ri+1];if(nx){const lo=Math.log10(Math.max(RANKS[ri][0],1)),hi=Math.log10(nx[0]),v=Math.log10(Math.max(s.life,1));el('hbar').style.width=Math.max(0,Math.min(100,(v-lo)/(hi-lo)*100))+'%';set('hnext',`Next rank: ${nx[1]} at ${$(nx[0])} earned`)}else{el('hbar').style.width='100%';set('hnext','Top rank reached')}
    set('t1',`${fmt(cli()+s.deals.length)}`);set('t2',$(mrr()));set('t3',$(invested()));set('t4',$(stockValue()));set('t5',`${locCount()} / ${CITIES.length}`);set('t6',$(collection()));
    if(!tick.gT||n-tick.gT>1000){tick.gT=n;
      const parts=[['Agency',agencyRate()],['Businesses',bizRate(true)],['Rent',rentRate()]],tot=Math.max(1e-9,parts.reduce((a,x)=>a+x[1],0));
      setH('brk',parts.map(([nn,v])=>`<div><span>${nn}</span><div class="bar"><i style="width:${(v/tot*100).toFixed(1)}%"></i></div><b>${$(v)}/s</b></div>`).join(''));
      setH('gl',goals().map(g=>`<div><div class="t">${esc(g.n)}<span>${pct(Math.min(1,g.p))}</span></div><small>${esc(g.d)}</small><div class="bar"><i style="width:${Math.min(100,g.p*100).toFixed(1)}%"></i></div></div>`).join(''))}
  }else if(tab==='agency'){
    if(segA==='calls'){
      set('a1',`${fmt(cli())}${s.deals.length?' + '+s.deals.length:''}`);set('a2',$(plan()*mult()));set('a2l',`${TIERS[s.u.tier]} plan / client / mo`);
      set('a3',pct2(churn()));set('a4',`${pct2(ecr())} · ${$(ecr()*cpt()*fee()*mult())}`);
      const aw=el('aw');aw.className='';
      set('aw',`Cold calling is the grind: ${pct(bad())} of numbers are dead and only ${pct(cr())} of real answers say yes. Your team makes ${fmt(autoCalls())} calls/sec. Signed clients wait to be built, then launched; only launched clients pay. They pay every ${MONTH}s; ${pct2(churn())} cancel each month.`);
      AG.forEach((A,i)=>{if(!el('ac'+i))return;const nn=amt(A.c,A.g,s.ag[i]),c=costN(A.c,A.g,s.ag[i],nn),row=el('ac'+i).closest('.row');
        set('ac'+i,String(s.ag[i]));setRow(row,s.cash>=c);set('ad'+i,A.d());setH('ak'+i,`${$(c)}<small>hire ${nn}</small>`)});
      UP.forEach((u,j)=>{const l=s.u[u.k],mx=l>=u.max,c=u.c(l),row=el('ul'+j).closest('.row');
        set('ul'+j,String(l));setRow(row,!mx&&s.cash>=c,mx);set('ud'+j,mx?'Maxed out':u.d());setH('uk'+j,mx?'MAX':`${$(c)}<small>level ${l+1}</small>`)});
    }else if(segA==='deals'){
      s.offers.forEach(o=>{const e=el('ot'+o.id);if(e)e.style.width=Math.max(0,(o.exp-n)/45000*100)+'%'});
      s.deals.forEach(d=>set('dl'+d.id,`${Math.max(0,Math.ceil(d.left))} mo left`));
    }
  }else if(tab==='biz'){
    if(segB==='biz')bizVis().forEach(i=>{const B=BIZ[i],b=s.biz[i],T_=bizT(i),mul=bizCostMul(i),nn=amt(B.c,B.g,b.n,mul),c=costN(B.c,B.g,b.n,nn)*mul,mc=mgrCost(i),au=auto(i);
      {const nx=BMS.find(t=>b.n<t);set('bo'+i,b.n?`${b.n}${nx?'/'+nx:''} owned`:'Not owned');set('bx'+i,nx?`×2 speed at ${nx} owned`:'All speed boosts unlocked')}
      el('bt'+i).classList.toggle('idle',!!(b.n&&!au&&!b.on&&!bizPaused()));
      el('bp'+i).style.width=(bizPaused()?0:au&&T_<.3?100:(b.on||au?Math.min(100,b.p/T_*100):0))+'%';
      set('bv'+i,$(b.n?bizPay(i):B.r*mult()));set('bl'+i,bizPaused()?'Paused':b.on||au?tm(Math.max(0,T_-b.p)):tm(T_));
      const bb=el('bb'+i);bb.className=s.cash>=c?'can':'';setH('bb'+i,`Buy ${nn}<small>${$(c)}</small>`);
      const bm=el('bm'+i),m=mgrOf(i);
      if(m||b.m){bm.className='done';setH('bm'+i,`${ic('mgr','style="width:15px;height:15px;vertical-align:-3px"')} ${m?'Named':'Basic'}<small>${m?'tap to manage':'paying ×2'}</small>`)}
      else{bm.className=b.n&&s.cash>=mc?'can':'';setH('bm'+i,`Manager ×2 pay<small>${$(mc)}</small>`)}});
    else{set('poolT',`refresh in ${tm(Math.max(0,(s.poolT-n)/1000))}`);s.pool.forEach(m=>{const b=el('hr'+m.id);if(b)b.className=s.cash>=m.c?'can':''});
      s.mgrs.forEach(m=>{const b=el('lv'+m.id);if(b&&m.l<10)b.className=s.cash>=lvlCost(m)?'can':''});if(n>s.poolT)build()}
  }else if(tab==='invest'){
    if(segI==='city'){if(selCity!=null&&s.locs[selCity])set('lidle',$(idleOf(selCity)));const lb=el('locb');if(lb)lb.className='btn'+(s.cash>=LOCU[selCity]?'':' off')}
    else if(segI==='prop'){
      set('ir',$(rentRate())+'/s');set('iv',$(invested()));
      propVis().forEach(i=>{const P=s.props[i],c=propNext(i),uc=propUp(i);
        set('po'+i,P.n?`${P.n} owned · Lv ${P.l}`:'Not owned');set('pr'+i,`${$(propRent(i))}/s rent each`);
        const b=el('pb'+i);b.className=s.cash>=c?'can':'';setH('pb'+i,`Buy<small>${$(c)}</small>`);
        const u=el('pu'+i);u.disabled=!P.n||P.l>=PMAX;u.className=P.n&&P.l<PMAX&&s.cash>=uc?'can':'';setH('pu'+i,P.l>=PMAX?'Max level<small>rent ×32</small>':`Upgrade<small>${$(uc)}</small>`);
        const sl=el('ps'+i);sl.disabled=!P.n;if(!sl.dataset.sure)setH('ps'+i,`Sell<small>${P.n?$(propSell(i)):'–'}</small>`)});
    }else if(segI==='stock'){
      set('sv',$(stockValue()));const sp=el('sp');set('sp',$(s.st.profit));if(sp)sp.className=s.st.profit>=0?'upc':'dnc';
      STOCKS.forEach(S=>{const m=s.mk[S.k],h=m.h,ch=(m.p/h[Math.max(0,h.length-30)]-1),pos=s.pos[S.k]||{sh:0,avg:0};
        setH('kp'+S.k,`$${m.p<10?m.p.toFixed(2):fmt(m.p)}<small class="${ch>=0?'upc':'dnc'}">${ch>=0?'+':''}${(ch*100).toFixed(1)}%${sk('i2')?(ch>=0?' ▲':' ▼'):''}</small>`);
        const l=el('kl'+S.k);if(l&&l.dataset.n!==String(h.length)+h[h.length-1]){l.setAttribute('points',spark(h));l.setAttribute('stroke',ch>=0?'#4fdc8a':'#ff4d5e');l.dataset.n=String(h.length)+h[h.length-1]}
        set('kh'+S.k,pos.sh?`${fmt(pos.sh)} shares · avg $${pos.avg<10?pos.avg.toFixed(2):fmt(pos.avg)}`:'No shares');
        const pl=(m.p-pos.avg)*pos.sh,g=el('kg'+S.k);set('kg'+S.k,pos.sh?`${$(pos.sh*m.p)} (${pl>=0?'+':''}${$(pl)})`:'');if(g)g.className=pl>=0?'upc':'dnc';
        const nb=shares(S.k,true),ns=shares(S.k,false);
        const bb=el('kb'+S.k);bb.className=nb>0?'can':'';setH('kb'+S.k,`Buy ${fmt(nb)}<small>${$(nb*m.p)}</small>`);
        setH('ks'+S.k,`Sell ${fmt(ns)}<small>${ns?$(ns*m.p):'–'}</small>`)});
    }
  }else if(tab==='lux'){
    set('lv',$(collection()));set('lb',`+${Math.round(LUXB*100*s.lux.length)}%`);
    LUX.forEach((L,i)=>{const b=el('lx'+i);if(b)b.className=s.cash>=L.c?'can':''});
  }else if(tab==='goals'){
    set('g1',fmt(Math.floor(s.calls)));set('g2',fmt(Math.floor(s.closes)));set('g3',s.calls?pct2(s.closes/s.calls):'–');
    set('g9',fmt(Math.floor(s.lost)));set('g5',$(s.life));set('g4',$(s.peakMrr));set('g7',dur(n-s.runStart));set('g8',dur(n-s.start));
  }else if(segM==='gems'){set('gemc2',String(s.gems));GSHOP.forEach(G=>{const e=el('gk'+G.k);if(!e)return;const done=G.k==='gold'&&s.gold,c=G.c(),row=e.closest('.row');setRow(row,!done&&s.gems>=c,done);setH('gk'+G.k,done?'OWNED':`${ic('gem')}${c}`);
      set('gd'+G.k,G.k==='perm'?`You have +${s.gp*10}% so far`:G.k==='skip'?`${$(passive()*1800)} right now`:G.k==='x2'?(fxOn('inc')?'Stacks onto the time left':'Great right before a Rush'):G.k==='rush'?'Every stage, no cooldown':'Stacks with Speed dial upgrades')})
  }else if(segM==='rebrand'){
    const ok=s.run>=1e7;
    set('rN',String(s.rep));set('rG','+'+(ok?gain():0));set('lt',$(s.life));
    set('rE',ok?`Earned this run: ${$(s.run)}. The longer you go, the more reputation you get.`:`Earned this run: ${$(s.run)} of $10M needed.`);
    el('rb').disabled=!(ok&&gain()>=1);
  }
}

/* ================= loop ================= */
let lt=Date.now(),acc=0,achT=0,mkT=0;
let pipeF=[0,0,0,0];
function frame(){
  const n=now(),dt=Math.min((n-lt)/1000,1);lt=n;
  const m=mult();
  earn((bill()*plan()+dealMo())/MONTH*m*dt);
  {const cf=Math.min(1,churn()*dt/MONTH);s.clients=Math.max(0,s.clients*(1-cf));s.seo*=1-cf;s.ads*=1-cf}
  dealsTick(dt/MONTH);
  const ac=autoCalls()*dt;s.calls+=ac;const a=addClients(ac*ecr());s.closes+=a;earn(a*fee()*m);
  {const b=Math.min(s.q1,buildRate()*dt);s.q1-=b;s.q2+=b;pipeF[0]+=b;const l=Math.min(s.q2,launchRate()*dt);s.q2-=l;s.clients+=l;pipeF[1]+=l;s.st.ln=(s.st.ln||0)+l;s.rl+=l;
   const so=Math.min(Math.max(0,s.clients-s.seo),seoRate()*dt);s.seo+=so;pipeF[2]+=so;const ad=Math.min(Math.max(0,s.seo-s.ads),adsRate()*dt);s.ads+=ad;pipeF[3]+=ad}
  if(!bizPaused())BIZ.forEach((B,i)=>{const b=s.biz[i],au=auto(i);if(!b.n||!(au||b.on))return;const T=bizT(i);b.p+=dt;
    if(b.p>=T){const luck=Math.min(.6,mEff(i,'luck')/2);let k=1;if(au){k=Math.floor(b.p/T);b.p-=k*T}else{b.on=0;b.p=0;b.end=n}
      let pay=bizPay(i)*k;if(luck&&Math.random()<luck)pay*=2;earn(pay);
      if(tab==='biz'&&segB==='biz'&&T>.6)coinAt(el('bzc'+i),'+'+$(pay))}});
  earn(rentRate()*dt);
  s.peakMrr=Math.max(s.peakMrr,(bill()*plan()+dealMo())*(1+.1*s.rep)*achMult()*luxMult());
  mkT+=dt;if(mkT>=2){mkT=0;mkTick()}
  if(s.fx.length&&s.fx.some(f=>f.u<n))s.fx=s.fx.filter(f=>f.u>=n);
  viralTick(n);offerTick(n);eventTick(n);
  acc+=dt;achT+=dt;if(achT>=1){achT=0;checkAch();msFill()}
  if(acc>=.1){acc=0;tick()}
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save(true);else{offline();lt=Date.now()}});
window.addEventListener('pagehide',()=>save(true));
setInterval(()=>save(),5000);
offline();go('home');requestAnimationFrame(frame);
/* account save */
(async()=>{try{
  if(!(window.claude&&claude.use))return;
  const db=await claude.use('db'),u=await claude.use('user');if(!db||!u)return;
  const id=await u.id();if(!id)return;
  const ref=db.doc('data/users/'+id+'/save3');let done=false,un=null;
  const handle=snap=>{if(done||(snap.metadata&&snap.metadata.fromCache))return;done=true;if(un)try{un()}catch(_){}
    let r=null;try{if(snap.exists)r=JSON.parse(snap.data().j)}catch(_){}
    if(r&&(r.life||0)>s.life+1){s=load(r);initMk();offline();build();toast('Progress restored from your account')}
    cloud=ref;save(true)};
  un=ref.onSnapshot(handle,()=>{});if(done&&un)try{un()}catch(_){}
}catch(_){}})();
if('serviceWorker' in navigator&&location.hostname.endsWith('github.io')){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(_){}}
}
