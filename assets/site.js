{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Four domains, case studies and transferable capabilities (unchanged from v2) */
const DOM=[
 ['research','Research and behavioural science','Studying how children and families behave online, and measuring it carefully enough to act on.'],
 ['tech','Technology and applied AI','Applying the same attention to behaviour and evidence to specify, build and test AI-assisted tools.'],
 ['comms','Communication and creative practice','Understanding audiences and telling their stories, from a national campaign to artists’ portfolios.'],
 ['edu','Education and knowledge transfer','Helping students, parents and organisations use research and learn for themselves.']
];
const INDEX={
 research:[['Doctoral research','r-doctoral'],['Cross-cultural measurement','r-doctoral'],['Children’s digital wellbeing','r-wellbeing']],
 tech:[['AI-assisted operations software','t-ops'],['Workforce scheduling system','t-rota'],['CySerenity exploratory computational research','t-cyserenity'],['Workflow design and automation','t-ops']],
 comms:[['Domestic-production campaign','c-campaign'],['Strategic public relations','c-pr'],['Gallery communication','c-gallery'],['Artist interviews and portfolios','c-gallery'],['Website and social media content','c-gallery']],
 edu:[['University teaching','e-teaching'],['Postgraduate supervision','e-supervision'],['DigiParenting','e-digiparenting'],['Organisational learning and educational content','e-learning']]
};
const WORK=[
 {id:'r-doctoral',f:1,d:'research',t:'Children’s online risks and protection: funded programme and doctoral study',ctx:'Universiti Putra Malaysia · Research University Grant Scheme · 2011–2015',pr:'Online-risk measures and protection models came from Europe and the US. It was not known whether they held for Asian children, or which family factors reduced risk.',me:'Originated the research idea, wrote the funding proposal and helped take it through to award; handled the early steps and acted as the team’s informal internal manager, coordinating five researchers. My doctoral study, an integral part of the programme, designed and ran a survey of 420 matched child–parent pairs, adapted a 39-item risk scale, and built and tested an integrated protection model.',out:'Programme fieldwork with 1,200 schoolchildren aged 9 to 16 in eight schools; PhD thesis (2015); articles in <em>Child Indicators Research</em> (2016) and <em>Sexuality &amp; Culture</em> (2018).',st:['done','Completed'],more:'<p><b>Methods.</b> Multi-site stratified sampling across two districts; ministry and school approvals; parental consent; questionnaires administered in classrooms. Parallel child and parent questionnaires; scale adaptation from EU Kids Online and the US Youth Internet Safety Surveys; reliability and validity testing; parental mediation, protection motivation and health belief models; PLS-SEM.</p><p><b>Findings.</b> Parental mediation, perceived severity and self-efficacy were associated with lower reported risk, and higher digital literacy with higher reported risk (cross-sectional associations). Risk prevalence differed from European and US findings.</p><p style="margin:0"><b>Related.</b> A co-authored article on classifying children’s cyber risks from an Asian perspective, <em>Intellectual Discourse</em> (2023).</p>'},
 {id:'t-ops',f:1,d:'tech',t:'AI-assisted operations software',ctx:'Trading company, Dubai',pr:'Invoicing, documentation and catalogue work at a trading company was manual, and its manager was not technical.',me:'As product owner, mapped the processes, defined the business rules and built internal software with AI assistance.',out:'Software in internal use for invoices, documents and a structured product catalogue.',st:['use','Built and used internally'],more:'<p style="margin:0"><b>Design and tools.</b> React mobile app and desktop console; Excel, PDF and Word generation; AI chat and summarisation, with human approval before any email is sent; bilingual interface.</p>'},
 {id:'t-cyserenity',f:1,d:'tech',t:'CySerenity: from behavioural framework to text classification',ctx:'Independent research, 2023 to now',pr:'Could a behaviourally grounded description of cyber-aggression among children be used for automated text classification?',me:'Developed the conceptual framework, directed the AI-assisted build of an experimental pipeline, and set acceptance thresholds before running it.',out:'A research-plan preprint (v1) and reference code (v2) on Zenodo, 2026.',st:['dev','Exploratory · no validated model'],more:'<ul class="lay"><li><b>Published conceptual research</b>Research-plan preprint on Zenodo (v1, May 2026).</li><li><b>Completed exploratory experiments</b>An end-to-end pipeline on two public corpora, Formspring (English) and OffendES (Spanish): data preparation, label mapping, an annotation-agreement check, TF-IDF with linear SVM. Code published as v2 (August 2026).</li><li><b>Preliminary evaluation</b>Baseline macro-F1 of 0.577 and 0.576, below the 0.70 threshold set in advance. The original crowd labels also fell below the agreement threshold.</li><li><b>Next step</b>Re-annotation by trained annotators and full model training, subject to funding. No validated model or intervention is claimed.</li></ul>'},
 {id:'c-gallery',f:1,d:'comms',t:'Gallery and digital communication',ctx:'Family art gallery',pr:'A family art gallery needed to present its artists to local and international audiences.',me:'Led public relations and international communication: interviewed artists, developed their portfolios, produced editorial and digital content, and ran social media and the website.',out:'Artist interviews and portfolios, editorial content, social media and website updates.',st:['done','Completed'],more:'<p style="margin:0"><b>Methods.</b> Interviewing, editorial judgement, digital storytelling and cross-cultural communication.</p>'},
 {id:'e-digiparenting',f:1,d:'edu',t:'DigiParenting and knowledge translation',ctx:'Book and public engagement',pr:'Translating academic research on children’s online risk into accessible guidance that parents can use.',me:'Wrote a book that turns that research into practical guidance for parents, and co-organised and chaired a public session at <em>Be Safe; Go Online</em>, UPM.',out:'<em>DigiParenting: Navigating online risks for children</em>, Writat, 2023 (ISBN 978-9357339063).',st:['done','Published'],more:'',ev:[{src:'img/digiparenting-cover.jpg',alt:'Cover of DigiParenting: Navigating Online Risks for Children by Misha Teimouri',cap:'Book cover, DigiParenting (Writat, 2023). Image from the Amazon listing.'}]},
 {id:'r-wellbeing',f:1,d:'research',t:'Parental mediation and children’s digital wellbeing',ctx:'Published research, 2014 to 2020',pr:'How do parents shape children’s and adolescents’ gaming, screen time and positive internet use?',me:'Author or co-author of studies and reviews with colleagues in Malaysia, the UK and Iran.',out:'Articles in the <em>International Journal of Mental Health and Addiction</em> (2015), <em>Education and Health</em> (2016) and the <em>Quarterly Journal of New Media Studies</em> (2020), with conference proceedings.',st:['done','Published'],more:''},
 {id:'t-rota',d:'tech',t:'Workforce scheduling system',ctx:'Family leisure business, United Kingdom',pr:'Spreadsheet rotas could not apply staffing rules, leave and availability consistently.',me:'As project lead and product owner, gathered requirements from real rotas and managers, defined editable rules and role permissions, and directed AI-assisted development.',out:'A working system for scheduling, leave, availability, shift swaps, reports and notifications.',st:['use','Built and tested · pilot prepared'],more:'<p style="margin:0"><b>Methods and tools.</b> Requirements analysis, layered architecture, security review, automated tests; FastAPI, PostgreSQL and React. Not yet in live operational use.</p>'},
 {id:'c-campaign',d:'comms',t:'National campaign for domestic production',ctx:'Strategic consultancy, Tehran, with a major manufacturer as partner',pr:'A campaign to encourage support for domestic production and the purchase of locally produced goods.',me:'Wrote the strategic plan, managed the committees, produced monthly reports, carried out comparative policy research and produced video content.',out:'Strategic plan, monthly reports, comparative research and video content.',st:['done','Completed'],more:''},
 {id:'c-pr',d:'comms',t:'Strategic public relations',ctx:'Private-sector clients, Tehran',pr:'Organisations needed working PR functions and campaigns.',me:'Designed PR structures, built an events database with protocol training, and managed a retail campaign built around a public slogan competition.',out:'PR structures, an events database, training and a delivered campaign.',st:['done','Completed'],more:''},
 {id:'e-teaching',d:'edu',t:'University teaching',ctx:'Three universities in Tehran · eleven semesters',pr:'Teaching research methods, public relations and media theory, mostly to postgraduates.',me:'Six semesters at Azad University, Tehran (Electronic Branch), three at its West Tehran Branch, and two at the University of Applied Science and Technology.',out:'Courses in research methods in mass communication, technology-driven communication studies, international communication law, PR management, semiotics and mass media, popular culture, cyber public relations and news coverage.',st:['done','Completed'],more:''},
 {id:'e-supervision',d:'edu',t:'Postgraduate supervision and examining',ctx:'Master’s programmes in communication, Tehran',pr:'Guiding master’s researchers from proposal to defence.',me:'Principal supervisor for 13 theses and co-supervisor for 20; examiner for more than 16; member of a departmental research council.',out:'33 supervised theses.',st:['done','Completed'],more:''},
 {id:'e-learning',d:'edu',t:'Organisational learning and educational content',ctx:'Organisational development consultancy',pr:'Supporting employee wellbeing and helping people learn more effectively.',me:'Designed corporate wellbeing and training content, including “Happy Employees, Healthy Organization”, and developed educational content on learning how to learn.',out:'Training and educational content.',st:['done','Completed'],more:''}
];
const SKILLS=[
 ['Analytical thinking',['r-doctoral','t-cyserenity']],
 ['Critical evaluation',['r-doctoral','t-cyserenity','e-supervision']],
 ['Learning agility',['t-ops','t-rota','t-cyserenity']],
 ['Systems thinking',['r-doctoral','t-rota','t-ops']],
 ['Strategic planning',['c-campaign','c-pr']],
 ['Project coordination',['r-doctoral','c-campaign','t-rota']],
 ['Independent working',['t-cyserenity','e-digiparenting']],
 ['Stakeholder communication',['r-doctoral','c-campaign','t-ops']],
 ['Cross-cultural adaptability',['r-doctoral','c-gallery','e-teaching']],
 ['Creative problem-solving',['c-pr','t-ops']],
 ['Digital content development',['c-gallery','c-campaign','e-learning']],
 ['Knowledge translation',['e-digiparenting','e-teaching']],
 ['Technology adoption',['t-ops','t-rota']]
];
const domName=Object.fromEntries(DOM.map(d=>[d[0],d[1]]));
const byId=Object.fromEntries(WORK.map(w=>[w.id,w]));
const shortT=w=>w.t.split(':')[0];
const skillsFor=id=>SKILLS.filter(s=>s[1].includes(id)).map(s=>s[0]);

/* Publications database (unchanged from v2) */
const T={j:'Journal article',p:'Proceedings',b:'Book',r:'Preprint',c:'Talk'};
const P=[
['r',2026,'Teimouri, M.','Introducing Cyber Serenity (CySerenity) Intervention; an AI-powered educational setup for regulating cyber aggression among primary and secondary students','Zenodo. v1, research plan (7 May 2026); v2 adds reference code (30 August 2026)','10.5281/zenodo.20065767','10.5281/zenodo.22171634'],
['j',2024,'Panjehfouladgaran, H., Stavropoulou, F., & Teimouri, M.','How has the COVID-19 pandemic affected students’ online social presence?','INFORMS Transactions on Education, 25(2), 106–121','10.1287/ited.2022.0054'],
['j',2023,'Yusuf, S., Teimouri, M., Ibrahim, M. S., Megat Ibrahim, N. Z., Nazri, S. M., & Victor, S. A.','Let’s think they are safe online! An Asian perspective on the classification of children’s cyber risks','Intellectual Discourse, 31(1)','10.31436/id.v31i1.1864'],
['j',2023,'Stavropoulou, F., Panjehfouladgaran, H., & Teimouri, M.','Operations management curriculum development under uncertain situations: Lessons learned from the pandemic','INFORMS Transactions on Education, 25(1), 41–54','10.1287/ited.2022.0074'],
['b',2023,'Teimouri, M.','DigiParenting: Navigating online risks for children','Writat. ISBN 978-9357339063',''],
['j',2020,'Jahangiri, O., Seifi, M., & Teimouri, M.','Teachers’ and parents’ perceptions of the role of social media usage on Iranian children’s cultural identity formation [in Persian]','Quarterly Journal of New Media Studies, 2(7), 93–111',''],
['j',2018,'Teimouri, M., Benrazavi, S. R., Griffiths, M. D., & Hassan, M. S.','A model of online protection to reduce children’s online risk exposure: Empirical evidence from Asia','Sexuality & Culture, 22(4), 1205–1229','10.1007/s12119-018-9522-6'],
['c',2018,'Pourabdi, S., Kalkhoran-Ameli, H., & Teimouri, M.','The effect of social media on women’s social lifestyles','First National Conference on the Prevention of Social Pathology, Esfarayen, Iran',''],
['j',2016,'Griffiths, M. D., Benrazavi, S. R., & Teimouri, M.','Parental mediation and adolescent screen time: A brief overview','Education and Health, 34(3), 70–73',''],
['j',2016,'Teimouri, M., Hassan, M. S., Griffiths, M. D., Benrazavi, S. R., Bolong, J., Daud, A., & Adzharuddin, N. A.','Assessing the validity of Western measurement of online risks to children in an Asian context','Child Indicators Research, 9(2), 407–428','10.1007/s12187-015-9316-4'],
['j',2015,'Benrazavi, R., Teimouri, M., & Griffiths, M. D.','Utility of parental mediation model on youth’s problematic online gaming','International Journal of Mental Health and Addiction, 13(6), 712–727','10.1007/s11469-015-9561-2'],
['j',2014,'Daud, A., Omar, S. Z., Hassan, M. S., Bolong, J., & Teimouri, M.','Parental mediation of children’s positive use of the Internet','Life Science Journal, 11(8), 360–369',''],
['j',2014,'Teimori, M., Hassan, M. S., Bolong, J., Tamam, E., Adzharuddin, N. A., & Daud, A.','Re-examining parental mediation model for children’s internet safety','Journal of Language and Communication, 1(2), 209–220',''],
['j',2014,'Benrazavi, E., & Teimouri, M.','The application of parental mediation model on online game addiction among adolescents: A conceptual review','International Journal of Art & Humanity Science, 1(1), 5–8',''],
['p',2014,'Teimouri, M., Hassan, M. S., Bolong, J., Daud, A., Yussuf, S., & Adzharuddin, N. A.','What is upsetting our children online?','Procedia – Social and Behavioral Sciences, 155, 411–416',''],
['p',2014,'Yusuf, S., Osman, M. N., Hassan, M. S. H., & Teimoury, M.','Parents’ influence on children’s online usage','Procedia – Social and Behavioral Sciences, 155, 81–86','10.1016/j.sbspro.2014.10.260'],
['p',2014,'Omar, S. Z., Daud, A., Hassan, M. S., Bolong, J., & Teimmouri, M.','Children internet usage: Opportunities for self-development','Procedia – Social and Behavioral Sciences, 155, 75–80','10.1016/j.sbspro.2014.10.259'],
['c',2014,'Benrazavi, S. R., & Teimouri, M.','The application of parental mediation model on online game addiction among adolescents: A conceptual review','4th International Conference on Advances in Social Sciences, Kuala Lumpur',''],
['c',2014,'Teimouri, M., Hassan, S., Adzharuddin, N. A., & Bolong, J.','Online risks to children','Be Safe; Go Online, Universiti Putra Malaysia',''],
['c',2026,'Teimouri, M.','Whose child is it? Context, nuance and children’s online risk in Malaysia and Iran','Talk to the research team of the Digital Futures for Children (DFC) centre, London School of Economics and Political Science, 19 November 2026',''],
['c',2026,'Teimouri, M.','CySerenity: from behaviour to machine, detecting children’s cyber-aggression earlier','Online presentation to Ofcom’s academic engagement team, October 2026',''],
['c',2014,'Teimouri, M.','Application of an expectancy-value approach toward child online risk','International Conference on Institutionalization of Child Rights in the Digital Future, Istanbul University',''],
['c',2014,'Teimouri, M., & Hassan, S.','What is upsetting our children online?','International Conference on Communication and Media, Langkawi',''],
['c',2013,'Teimouri, M., Hassan, S., Adzharuddin, A., Bolong, J., Daud, A., & Omar, Z.','Parental mediation model and online child risk: Cyberbullying, game addiction, and pornography','MENTION13, Universiti Kebangsaan Malaysia',''],
['c',2013,'Daud, A., Omar, Z., Hassan, S., Bolong, J., & Teimouri, M.','Parental mediation and cultural capital on children’s positive Internet usage','MENTION13, Universiti Kebangsaan Malaysia',''],
['b',2012,'Teimouri, M.','Boss! I need a friendly workplace: A study on friendship in the workplace','LAMBERT Academic Publishing',''],
['c',2011,'Teimouri, M., & Hamid, I.','Informal communication in Iranian organizations','Conference on Corporate Communication, Baruch College, New York',''],
['c',2011,'Teimouri, M., & Hamid, I.','The relationship between workplace friendship and organizational commitment','Aceh Development International Conference (ADIC 2011), Universiti Kebangsaan Malaysia','']
].map(([k,y,a,t,v,d,d2],i)=>({i,k,y,a,t,v,d,d2}));

/* Access to each item, from Unpaywall, Crossref, Zenodo and the publishers' own pages.
   Abstracts are reproduced only where the publisher's licence allows it. */
const SD='https://www.sciencedirect.com/science/article/pii/';
const PROC_LIC='Abstract reproduced from <em>Procedia – Social and Behavioral Sciences</em> (Elsevier), published open access under a CC BY-NC-ND 3.0 licence.';
const ACC={
 '10.5281/zenodo.20065767':{acc:'Open access · CC BY 4.0',view:'https://zenodo.org/records/20065767/files/3.12.2026.%20Research%20plan.pdf?preview=1',dl:'https://zenodo.org/records/20065767/files/3.12.2026.%20Research%20plan.pdf?download=1',code:'https://doi.org/10.5281/zenodo.22171634',absNote:'This preprint is a research plan; Zenodo carries a description rather than a separate abstract.'},
 '10.1287/ited.2022.0054':{acc:'Free to read at the publisher',read:'https://doi.org/10.1287/ited.2022.0054'},
 '10.1287/ited.2022.0074':{acc:'Free to read at the publisher',read:'https://doi.org/10.1287/ited.2022.0074'},
 '10.31436/id.v31i1.1864':{acc:'Open access',view:'https://journals.iium.edu.my/intdiscourse/index.php/id/article/view/1864/1022',dl:'https://journals.iium.edu.my/intdiscourse/index.php/id/article/download/1864/1022'},
 '10.1016/j.sbspro.2014.10.260':{acc:'Open access · CC BY-NC-ND',view:SD+'S1877042814057267/pdf',read:SD+'S1877042814057267',lic:PROC_LIC,abs:'Children nowadays has unlimited access to the Internet that possibly will harm them, thus parents’ roles in mitigating their children online risks is crucial. Previous studies show a positive parent-child attachment may reduce the risks. A survey was conducted and a total of 387 participants aged 9 to 16 have been recruited to completed a 14-item questionnaire form. The instrument consists of three sub-scales, namely trust, communication and alienation. Results showed that almost 80% of children in this study trust their parents, feel their parents’ concern (75%), and depend on their parents (74%). Malaysian children are actually very in need to be safe during online due the facts that they knew regarding the Internet effects. They also show a willingness to do the right things by letting their parents involve into their online live activities.'},
 '10.1016/j.sbspro.2014.10.259':{acc:'Open access · CC BY-NC-ND',view:SD+'S1877042814057255/pdf',read:SD+'S1877042814057255',lic:PROC_LIC,abs:'Children are spending more and more time on the Internet. Are there any opportunities from such exposure to the Internet? This study looks at six types of children positive use of the Internet to measure opportunities gain by children. These are: information, communication, entertainment, participation, creativity and expression. The descriptive analysis of data on children ages 9 to 16 years showed that most children in Malaysia are enjoining opportunities on the Internet through information searching, communication and entertainment activities. Children’s online opportunity is inter-related with their availability and capability of the Internet technology. If children enjoy i.e. if there are available Internet technologies with high speed user interface connectivity, children will be more disposed to use the Internet for self development.'},
 '10.1007/s12119-018-9522-6':{acc:'Subscription',req:1,sum:'../library/online-risk-model/',sumL:'Explore the interactive model'},
 '10.1007/s12187-015-9316-4':{acc:'Subscription',req:1},
 '10.1007/s11469-015-9561-2':{acc:'Subscription',req:1}
};
const TALKS={'Whose child is it? Context, nuance and children’s online risk in Malaysia and Iran':{acc:'Talk · summary online',sum:'../talks/whose-child-is-it/',sumL:'Read the talk summary'},'CySerenity: from behaviour to machine, detecting children’s cyber-aggression earlier':{acc:'Online presentation',sum:'../research/#current',sumL:'About CySerenity'}};
const accFor=p=>ACC[p.d]||TALKS[p.t]||(p.k==='b'?{acc:'Print book'}:p.k==='c'?{acc:'Conference presentation'}:{acc:'No online copy linked',req:1});
const EMAIL='misha_teimouri@outlook.com';
const ROLES=[['PhD, UPM',2011,2015.6],['RUGS grant',2012.7,2015.25],['Lecturing, Tehran',2016.7,2022.5],['CySerenity research',2023,2026.95]];
const JOURNALS=['Scientific Reports','Frontiers in Psychology','Child Indicators Research','Journal of Child and Family Studies','International Journal of Bullying Prevention','Cyberpsychology, Behavior, and Social Networking','Sexuality & Culture','Heliyon','Discover Public Health','Discover Psychology','The Open Psychology Journal','International Journal of Evaluation and Research in Education'];
const count=k=>P.filter(p=>p.k===k).length;


/* Site root, relative to the current page (set on <html data-root>) */
const ROOT=document.documentElement.dataset.root||'';
const PAGE=document.body.dataset.page||'';
const abs=u=>/^(https?:|mailto:|#|\/)/.test(u)?u:ROOT+u;

/* Mobile menu */
{
 const bar=document.querySelector('.bar'),btn=$('menu-btn'),nav=$('nav');
 if(btn&&nav){
  const set=o=>{bar.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.querySelector('span').textContent=o?'Close':'Menu'};
  btn.addEventListener('click',()=>set(btn.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){set(false);btn.focus()}});
  addEventListener('resize',()=>{if(innerWidth>1080)set(false)});
 }
}

/* Old single-page links (#research, #r-doctoral …) now live on their own pages */
if(PAGE==='home'&&location.hash.length>1){
 const h=decodeURIComponent(location.hash.slice(1));
 const map={about:'',book:'library/',research:'research/',models:'models/',work:'library/',capabilities:'expertise/#capabilities',journey:'expertise/',gallery:'',library:'library/',contact:'contact/'};
 const to=byId[h]?'research/#r-projects':h.startsWith('dom-')?'library/':h.startsWith('r-')?'research/#'+h:map[h];
 if(to)location.replace(to);
}

/* Home figures */
if($('stats')){
 const stats=[[count('j'),'journal articles'],[count('b'),'authored books'],['1,200','schoolchildren in eight schools, funded programme'],['420','matched child–parent pairs, doctoral study within it'],['33','master’s theses supervised'],[JOURNALS.length,'journals reviewed for']];
 $('stats').innerHTML=stats.map(([n,l])=>`<div class="stat"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('');
}
if($('journals'))$('journals').innerHTML=JOURNALS.map(j=>`<span>${esc(j)}</span>`).join('');
if($('caps'))$('caps').innerHTML=SKILLS.map(([n])=>`<li>${esc(n)}</li>`).join('');

const setHash=h=>{try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch(_){}};

/* Selected Work: domain filter, project grid and project dialog */
let dom=null,showAll=false,renderWork=()=>{},openCase=()=>{};
const dlg=$('case');
if($('grid')){
 $('doms').innerHTML=DOM.map(([k,n,d])=>`<button class="dom" type="button" data-dom="${k}" aria-pressed="false"><span class="n">${esc(n)}</span><span class="d">${esc(d)}</span><span class="c">${WORK.filter(w=>w.d===k).length} projects</span></button>`).join('');
 const TOOLS={'r-doctoral':['Survey design','Stratified sampling','Scale validation','PLS-SEM','SmartPLS'],'t-ops':['Product ownership','React','Document generation','AI summarisation','Human approval'],'t-cyserenity':['Python','TF-IDF + linear SVM','XLM-RoBERTa','Annotation agreement','Zenodo'],'c-gallery':['Interviewing','Editorial','Digital storytelling','Social media'],'e-digiparenting':['Book','Knowledge translation','Public engagement'],'r-wellbeing':['Parental mediation','Co-authored studies','Reviews'],'t-rota':['Requirements analysis','FastAPI','PostgreSQL','React','Automated tests'],'c-campaign':['Strategic planning','Policy research','Video'],'c-pr':['PR structures','Events database','Campaigns'],'e-teaching':['Postgraduate teaching','Curriculum'],'e-supervision':['Thesis supervision','Examining'],'e-learning':['Training design','Educational content']};
 const pc=w=>`<a class="pc" href="#${w.id}"><h3>${esc(w.t)}</h3><p class="pmeta">${esc(domName[w.d])} · ${esc(w.ctx)}</p><span class="st ${w.st[0]}">${esc(w.st[1])}</span>${(TOOLS[w.id]||[]).length?`<span class="tools" aria-label="Methods and tools">${TOOLS[w.id].map(t=>`<span>${esc(t)}</span>`).join('')}</span>`:''}<span class="pcta">Explore project <span class="ar" aria-hidden="true">→</span></span></a>`;
 const visible=()=>dom?WORK.filter(w=>w.d===dom):showAll?WORK:WORK.filter(w=>w.f);
 renderWork=()=>{
  const list=visible();
  $('grid').innerHTML=list.map(pc).join('');
  document.querySelectorAll('.dom').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dom===dom));
  $('showing').innerHTML=dom?`<span>Showing <strong>${esc(domName[dom])}</strong> · ${list.length} projects</span><button class="link" type="button" data-clear>Show featured projects</button>`:`<span>Showing <strong>${showAll?'all '+WORK.length+' projects':'six featured projects'}</strong></span>`;
  $('allbtn').hidden=!!dom;
  $('allbtn').textContent=showAll?'Show featured projects only':`Show all ${WORK.length} projects`;
 };
 $('doms').addEventListener('click',e=>{const b=e.target.closest('.dom');if(!b)return;dom=dom===b.dataset.dom?null:b.dataset.dom;renderWork()});
 $('showing').addEventListener('click',e=>{if(e.target.closest('[data-clear]')){dom=null;showAll=false;renderWork()}});
 $('allbtn').addEventListener('click',()=>{showAll=!showAll;renderWork()});
 renderWork();
}
if(dlg){
 let cur=null;
 openCase=id=>{
  const w=byId[id];if(!w)return;cur=id;
  const i=WORK.indexOf(w),prev=WORK[(i-1+WORK.length)%WORK.length],next=WORK[(i+1)%WORK.length];
  $('case-d').textContent=domName[w.d];
  $('case-b').innerHTML=`<h3 id="case-t">${esc(w.t)}</h3><p class="ctx">${esc(w.ctx)}</p><span class="st ${w.st[0]}">${esc(w.st[1])}</span>
   <dl><dt>Problem</dt><dd>${esc(w.pr)}</dd><dt>My contribution</dt><dd>${w.me}</dd><dt>Output</dt><dd>${w.out}</dd></dl>
   ${(w.ev||[]).length?`<div class="dsec"><h4>Visual evidence</h4><div class="evid">${w.ev.map(e=>`<figure><img src="${esc(abs(e.src))}" alt="${esc(e.alt)}" loading="lazy"><figcaption>${esc(e.cap)}</figcaption></figure>`).join('')}</div></div>`:''}
   ${w.more?`<div class="dsec extra"><h4>Methods and detail</h4><div style="margin-top:10px">${w.more}</div></div>`:''}
   <div class="dsec"><h4>Capabilities shown</h4><div class="tags">${skillsFor(w.id).map(s=>`<span class="tag">${esc(s)}</span>`).join('')||'<span class="tag">None listed</span>'}</div></div>`;
  $('case-prev').innerHTML=`<span aria-hidden="true">←</span> ${esc(shortT(prev))}`;$('case-prev').dataset.id=prev.id;
  $('case-next').innerHTML=`${esc(shortT(next))} <span aria-hidden="true">→</span>`;$('case-next').dataset.id=next.id;
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;
  setHash(id);
 };
 $('case-x').addEventListener('click',()=>dlg.close());
 $('case-prev').addEventListener('click',e=>openCase(e.currentTarget.dataset.id));
 $('case-next').addEventListener('click',e=>openCase(e.currentTarget.dataset.id));
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 dlg.addEventListener('close',()=>{if(dlg.open)return;if(location.hash==='#'+cur)setHash('');const a=document.querySelector(`[href="#${cur}"]`);if(a)a.focus({preventScroll:true})});
}

/* Research library */
if($('pubs')){
 let kind='all',allPubs=false;
 const q=$('q'),sortSel=$('sort'),list=$('pubs');
 const opts=[['all','All',P.length],['j','Journal articles',count('j')],['p','Proceedings',count('p')],['b','Books',count('b')],['r','Preprints',count('r')],['c','Conferences and talks',count('c')]];
 $('chips').innerHTML=opts.map(([k,n,c])=>`<button class="chip" type="button" id="chip-${k}" data-k="${k}" aria-pressed="${k==='all'}">${esc(n)}<small>${c}</small></button>`).join('');
 const me=/(Teim\w*ri|Teimoury|Teimmouri), M\./g;
 const I={pdf:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/></svg>',dl:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>',mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3z"/><path d="M3 6l9 7 9-7"/></svg>',abs:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg>'};
 const hl=(html,t)=>{if(!t)return html;const re=new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');return html.replace(/(<[^>]+>)|([^<]+)/g,(m,tag,txt)=>tag?tag:txt.replace(re,'<mark>$1</mark>'))};
 const row=(p,t)=>{
  const a=accFor(p),acts=[];
  if(p.d||a.abs)acts.push(`<button class="act" type="button" aria-expanded="false" aria-controls="abs-${p.i}" data-abs="${p.i}">${I.abs}Abstract</button>`);
  if(a.view)acts.push(`<a class="act pri" href="${a.view}">${I.pdf}View PDF</a>`);
  if(a.dl)acts.push(`<a class="act" href="${a.dl}">${I.dl}Download PDF</a>`);
  if(a.read)acts.push(`<a class="act${a.view?'':' pri'}" href="${a.read}">${I.ext}${a.view?'Article page':'Read free online'}</a>`);
  if(a.req)acts.push(`<a class="act" href="mailto:${EMAIL}?subject=${encodeURIComponent('Copy request: '+p.t)}">${I.mail}Request a copy</a>`);
  if(p.d)acts.push(`<a class="act" href="https://doi.org/${esc(p.d)}">${I.ext}DOI ${esc(p.d)}</a>`);
  if(a.sum)acts.push(`<a class="act pri" href="${a.sum}">${I.ext}${esc(a.sumL)}</a>`);
  if(a.code)acts.push(`<a class="act" href="${a.code}">${I.ext}Reference code (v2)</a>`);
  let ab='';
  if(p.d||a.abs){
   ab=a.abs?`<p>${esc(a.abs)}</p><p class="src">${a.lic}</p>`:a.absNote?`<p>${esc(a.absNote)} <a href="https://doi.org/${esc(p.d)}">Open the record</a>.</p>`:`<p>The abstract is published on the publisher’s page. <a href="https://doi.org/${esc(p.d)}">Read the abstract at the publisher</a>.</p>`;
   ab=`<div class="abs" id="abs-${p.i}" hidden>${ab}</div>`;
  }
  const au=hl(esc(p.a),t).replace(me,'<b>$&</b>');
  const cov=/^DigiParenting/.test(p.t)?`<img class="pcov" src="/img/digiparenting-cover.jpg" alt="Cover of DigiParenting: Navigating Online Risks for Children" width="324" height="500" loading="lazy">`:'';
  return `<li class="pub"><span class="yr">${hl(String(p.y),t)}</span><div>${cov}<div class="kind"><span>${T[p.k]}</span><span>${esc(a.acc)}</span></div><h3>${hl(esc(p.t),t)}</h3><p class="au">${au}</p><p class="ve"><em>${hl(esc(p.v),t)}</em></p>${acts.length?`<div class="acts">${acts.join('')}</div>`:''}${ab}</div></li>`;
 };
 const render=()=>{
  const t=q.value.trim(),tl=t.toLowerCase();
  let rows=P.filter(p=>(kind==='all'||p.k===kind)&&(!tl||(p.t+' '+p.a+' '+p.v+' '+p.y+' '+T[p.k]).toLowerCase().includes(tl)));
  if(sortSel.value==='old')rows=rows.slice().reverse();
  const limited=kind==='all'&&!tl&&!allPubs&&rows.length>6,shown=limited?rows.slice(0,6):rows;
  list.innerHTML=shown.length?shown.map(p=>row(p,t)).join(''):'<li class="empty">No matches. Try a different word or category.</li>';
  $('lcount').textContent=limited?`Showing 6 of ${P.length} items`:`${rows.length} of ${P.length} items`;
  const mb=$('morepubs');mb.hidden=!(kind==='all'&&!tl&&rows.length>6);mb.textContent=allPubs?'Show fewer publications':`Show all publications (${rows.length})`;
 };
 $('chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;kind=b.dataset.k;document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));render()});
 q.addEventListener('input',render);sortSel.addEventListener('change',render);
 $('morepubs').addEventListener('click',()=>{allPubs=!allPubs;render();if(!allPubs)$('db').scrollIntoView({behavior:reduce?'auto':'smooth'})});
 list.addEventListener('click',e=>{const b=e.target.closest('[data-abs]');if(!b)return;const pnl=$('abs-'+b.dataset.abs),open=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',open);pnl.hidden=!open});
 render();
}

/* In-page links: projects open the dialog, domains filter the grid, other ids open their accordion */
const go=(id,smooth=true)=>{
 if(byId[id]&&dlg){openCase(id);return true}
 if(id.startsWith('dom-')&&domName[id.slice(4)]&&$('grid')){if(dlg&&dlg.open)dlg.close();dom=id.slice(4);renderWork();$('work').scrollIntoView({behavior:smooth&&!reduce?'smooth':'auto'});return true}
 const el=document.getElementById(id);if(!el||el.tagName==='MAIN')return false;
 if(dlg&&dlg.open)dlg.close();
 let p=el;while(p){if(p.tagName==='DETAILS')p.open=true;p=p.parentElement}
 el.scrollIntoView({behavior:smooth&&!reduce?'smooth':'auto'});setHash(id);return true;
};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if(id&&go(id))e.preventDefault()});
if(PAGE!=='home'&&location.hash.length>1){const id=decodeURIComponent(location.hash.slice(1));go(id,false);if(!byId[id]&&document.fonts)document.fonts.ready.then(()=>go(id,false))}
addEventListener('hashchange',()=>{const id=decodeURIComponent(location.hash.slice(1));if(id&&PAGE!=='home')go(id,false)});

/* Gallery. Add photographs here: only images you own or have permission to use, and no identifiable children.
   {src:'img/gallery/file.jpg', cat:'talks'|'events'|'field'|'media', title:'', date:'', ctx:'', alt:''} */
const GALLERY=[];
const GCATS={talks:'Talks and conference presentations',events:'Research events and workshops',field:'Fieldwork and academic life',media:'Media and public engagement'};
const preview=new URLSearchParams(location.search).has('preview');
if($('gallery')&&(GALLERY.length||preview)){
 $('gallery').hidden=false;
 $('gcats').innerHTML=Object.entries(GCATS).map(([k,name])=>{
  const items=GALLERY.filter(g=>g.cat===k);
  if(!items.length&&!preview)return '';
  const cells=items.length?items.map(g=>`<figure class="gi" data-lb="gallery" data-title="${esc(g.title)}" data-meta="${esc(g.date)}" data-ctx="${esc(g.ctx)}"><button class="gthumb" type="button" aria-label="Enlarge: ${esc(g.title)}"><img src="${esc(abs(g.src))}" alt="${esc(g.alt||g.title)}" loading="lazy"></button><figcaption><b>${esc(g.title)}</b><span>${esc(g.date)}</span></figcaption></figure>`).join('')
   :'<figure class="gi"><div class="gthumb empty"><span>Image to be added</span></div><figcaption><b>Caption</b><span>Date · context</span></figcaption></figure>'.repeat(2);
  return `<div class="gcat"><h3>${esc(name)}</h3><div class="ggrid">${cells}</div></div>`}).join('');
}
if(preview)document.querySelectorAll('[data-preview]').forEach(e=>e.hidden=false);

/* Lightbox for figures and gallery images */
const lb=$('lb');
if(lb){
 let lbSet=[],lbI=0;
 const lbShow=i=>{lbI=(i+lbSet.length)%lbSet.length;const f=lbSet[lbI];
  const v=f.querySelector('svg,img').cloneNode(true);v.removeAttribute('loading');$('lb-s').replaceChildren(v);
  $('lb-t').textContent=f.dataset.title;$('lb-m').textContent=f.dataset.meta||'';$('lb-c').textContent=f.dataset.ctx||'';
  $('lb-n').textContent=lbSet.length>1?`${lbI+1} of ${lbSet.length}`:'';$('lb-p').hidden=$('lb-f').hidden=lbSet.length<2};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-lb] .fthumb,[data-lb] .gthumb');if(!b)return;const f=b.closest('[data-lb]');
  lbSet=[...document.querySelectorAll(`[data-lb="${f.dataset.lb}"]`)].filter(x=>!x.hidden);lbShow(lbSet.indexOf(f));if(!lb.open)lb.showModal()});
 $('lb-x').addEventListener('click',()=>lb.close());$('lb-p').addEventListener('click',()=>lbShow(lbI-1));$('lb-f').addEventListener('click',()=>lbShow(lbI+1));
 lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
 lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')lbShow(lbI-1);if(e.key==='ArrowRight')lbShow(lbI+1)});
}

/* Restrained entrance motion: only below-the-fold figures fade in; anything already on screen shows at once */
const rv=[...document.querySelectorAll('.rv')];
if(reduce||!('IntersectionObserver' in window))rv.forEach(e=>e.classList.add('in'));
else{
 rv.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in','now')});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
 rv.filter(e=>!e.classList.contains('in')).forEach(e=>io.observe(e));
}
}
