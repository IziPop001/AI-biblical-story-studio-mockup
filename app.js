'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const S=(title,ref,desc,people,place,time,quote,qref,tags,beats,image)=>({title,ref,desc,people,place,time,quote,qref,tags,beats,image});
const data={
figure:[
S('John in the Wilderness','Matthew 3:1–12; Luke 3:1–18','John calls the people to repentance.','John, crowds','Judean wilderness','Early 1st century AD','Repent, for the kingdom of heaven is at hand.','Matthew 3:2',['John','Judea','Repentance'],['John preaches in the wilderness.','Crowds come to hear him.','John calls for repentance.','People are baptized.'],1),
S('The Baptism of Jesus','Matthew 3:13–17','Jesus comes to John to be baptized in the Jordan.','Jesus, John','Jordan River','Early 1st century AD','I need to be baptized by you.','Matthew 3:14, excerpt',['Jesus','Jordan','Baptism'],['Jesus arrives at the Jordan.','John initially hesitates.','John baptizes Jesus.','A voice is heard from heaven.'],2),
S('John Confronts Herod','Mark 6:17–29','John speaks against wrongdoing despite the danger.','John, Herod, Herodias',"Herod's court",'Early 1st century AD','It is not lawful for you to have your brother’s wife.','Mark 6:18, translation-dependent',['John','Herod','Courage'],['John challenges Herod.','John is imprisoned.','A royal banquet takes place.','John’s story reaches a tragic end.'],3)],
location:[
S('The Birth of Jesus','Luke 2:1–20; Matthew 2:1–12','The birth of Jesus in Bethlehem and related Gospel events.','Jesus, Mary, Joseph, shepherds, magi','Bethlehem, Judea','Early Roman era','Today in the city of David a Savior has been born.','Luke 2:11, paraphrase',['Bethlehem','Judea','Nativity'],['Mary and Joseph travel to Bethlehem.','Jesus is born.','Shepherds receive the announcement.','The shepherds visit the child.'],1),
S('Jonah Warns Nineveh','Jonah 3:1–10','Jonah delivers God’s warning to the people of Nineveh.','Jonah, Ninevites, king of Nineveh','Nineveh, Assyria','8th century BC narrative setting','Yet forty days, and Nineveh shall be overthrown!','Jonah 3:4, translation-dependent',['Nineveh','Assyria','Repentance'],['Jonah enters Nineveh.','Jonah delivers the warning.','The people repent.','God relents from the announced disaster.'],2),
S('Daniel Interprets the Dream','Daniel 2:1–49','Daniel interprets King Nebuchadnezzar’s mysterious dream.','Daniel, Nebuchadnezzar','Babylon, Mesopotamia','6th century BC narrative setting','There is a God in heaven who reveals mysteries.','Daniel 2:28, excerpt',['Babylon','Exile','Dreams'],['The king is troubled by a dream.','The wise men cannot explain it.','Daniel prays for revelation.','Daniel interprets the dream.'],3)],
idea:[
S('Esther’s Courage','Esther 4:10–17; 5:1–8','A queen risks her life to protect her people.','Esther, Mordecai, Ahasuerus','Susa, Persia','5th century BC','If I perish, I perish.','Esther 4:16',['Courage','Faith','Persia'],['A decree threatens Esther’s people.','Mordecai appeals to Esther.','Esther prepares to approach the king.','Esther risks her life at the royal court.'],3),
S('David and Goliath','1 Samuel 17:1–54','A young shepherd faces a seemingly impossible opponent.','David, Goliath, Saul','Valley of Elah','Ancient Israelite monarchy','The battle is the LORD’s.','1 Samuel 17:47, excerpt',['Courage','Trust','Israel'],['Goliath challenges Israel.','David volunteers.','David rejects Saul’s armor.','David confronts Goliath.'],1),
S('Daniel and the Lions','Daniel 6:1–28','Daniel remains faithful despite a deadly decree.','Daniel, Darius','Royal court and lions’ den','6th century BC narrative setting','My God sent his angel and shut the lions’ mouths.','Daniel 6:22, excerpt',['Faith','Prayer','Persian-era setting'],['Officials plot against Daniel.','Daniel continues to pray.','Daniel enters the lions’ den.','The king discovers Daniel alive.'],2)]};
data.verse=[data.figure[1],data.idea[2],data.location[1]];
const extra=[
S('Jesus Enters Jerusalem','Matthew 21:1–11','Jesus enters Jerusalem as crowds welcome him.','Jesus, disciples, crowds','Jerusalem, Judea','Early 1st century AD','Hosanna to the Son of David!','Matthew 21:9',['Jerusalem','Jesus','Roman era'],['Jesus approaches Jerusalem.','The disciples bring a donkey.','Jesus enters the city.','Crowds welcome him.'],1),
S('The Walls of Jericho','Joshua 6:1–27','The Israelites march around Jericho.','Joshua, Israelites, Rahab','Jericho, Canaan','Conquest narrative; chronology debated','Shout, for the LORD has given you the city.','Joshua 6:16, excerpt',['Jericho','Joshua','Conquest'],['Joshua receives instructions.','The people march around Jericho.','Trumpets sound.','The walls fall.'],2),
S('Esther Approaches the King','Esther 4:10–17; 5:1–8','Esther approaches the Persian king.','Esther, Ahasuerus, Mordecai','Susa, Persia','5th century BC','If I perish, I perish.','Esther 4:16',['Susa','Persia','Esther'],['Esther learns of the danger.','She asks the people to fast.','She approaches the king.','The king receives her.'],3),
S('Jesus Calms the Storm','Mark 4:35–41','Jesus calms a storm on the Sea of Galilee.','Jesus, disciples','Sea of Galilee','Early 1st century AD','Peace! Be still!','Mark 4:39',['Galilee','Jesus','Storm'],['Jesus and disciples cross the lake.','A storm rises.','The disciples awaken Jesus.','The storm is calmed.'],2),
S('Nehemiah Rebuilds Jerusalem','Nehemiah 2–6','Nehemiah organizes the rebuilding of Jerusalem’s walls.','Nehemiah, Jerusalem’s inhabitants','Jerusalem, Judah','5th century BC','Let us rise up and build.','Nehemiah 2:18, excerpt',['Jerusalem','Persian period','Restoration'],['Nehemiah surveys the walls.','Workers organize.','Opposition threatens the work.','The walls are completed.'],3)];
const all=[...new Map([...Object.values(data).flat(),...extra].map(s=>[s.title,s])).values()];
let entry='figure',tab='discover',list=data.figure,index=0,advanced=false,query='';const drafts=new Map();const key=s=>s.title;
function current(){return list[index]}
function saveDraft(){const s=current();if(s)drafts.set(key(s),{title:$('#titleInput').value,notes:$('#refinement').value})}
function chooseEntry(v){entry=v;list=data[v];index=0;query='';$$('[data-entry]').forEach(b=>b.classList.toggle('active',b.dataset.entry===v));$('#search').value='';$('#search').placeholder={figure:'Enter a biblical figure, e.g. John the Baptist',verse:'Enter a passage, e.g. Matthew 3:13–17',location:'Enter a city, region, kingdom, or biblical period...',idea:'Describe a story about courage, faith, forgiveness...'}[v];const examples={figure:['John the Baptist','Esther','Daniel'],verse:['Matthew 3:13–17','Daniel 6','Jonah 3'],location:['Jerusalem','Babylon','Bethlehem','Roman era'],idea:['Courage','Forgiveness','Faith']};$('#examples').replaceChildren();const label=document.createElement('span');label.className='small muted';label.textContent='Try:';$('#examples').append(label);examples[v].forEach(t=>{const b=document.createElement('button');b.className='chip';b.textContent=t;b.onclick=()=>{$('#search').value=t;explore()};$('#examples').append(b)});$('#resultsTitle').textContent='Stories to inspire you';$('#resultsDesc').textContent='Choose a direction. You can change your mind at any time.';render()}
function matches(q){const terms=q.toLowerCase().split(/\s+/).filter(t=>t.length>2);return all.map(s=>{const h=[s.title,s.ref,s.desc,s.people,s.place,s.time,...s.tags].join(' ').toLowerCase();let score=terms.reduce((n,t)=>n+(h.includes(t)?1:0),0);if(h.includes(q.toLowerCase()))score+=3;return{s,score}}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.s).slice(0,9)}
function explore(){const q=$('#search').value.trim();if(!q)return;query=q;const found=matches(q);list=found.length?found:data[entry];index=0;$('#resultsTitle').textContent=found.length?`Stories related to “${q.slice(0,35)}”`:'Explore these story possibilities';$('#resultsDesc').textContent=found.length?'Matches from the sample biblical catalog.':'No direct sample match. A connected AI service would search the full biblical index.';render()}
function render(){const s=current();if(!s)return;$('#cards').replaceChildren();list.forEach((x,i)=>{const b=document.createElement('button');b.className='story'+(index===i?' active':'');b.setAttribute('aria-pressed',String(index===i));const art=document.createElement('div');art.className='art';art.style.backgroundImage=`url('scene-${x.image}.svg')`;const tag=document.createElement('span');tag.textContent=x.tags[0];art.append(tag);const copy=document.createElement('div');copy.className='storycopy';for(const [cls,value] of [['storyname',x.title],['ref',x.ref],['small muted',x.desc]]){const d=document.createElement('div');d.className=cls;d.textContent=value;copy.append(d)}b.append(art,copy);b.onclick=()=>{saveDraft();index=i;render()};$('#cards').append(b)});$('#connections').replaceChildren();[...new Set([...s.tags,s.place,s.time])].forEach(t=>{const b=document.createElement('button');b.className='chip';b.textContent=t+' ↗';b.onclick=()=>{$('#search').value=t;explore();setTab('discover')};$('#connections').append(b)});for(const [id,val] of [['workspaceTitle',s.title],['wsRef',s.ref],['wsPeople',s.people],['wsPlace',s.place],['wsTime',s.time],['wsQuote','“'+s.quote+'”'],['wsQuoteRef',s.qref]])$('#'+id).textContent=val;const draft=drafts.get(key(s));$('#titleInput').value=draft?.title??s.title;$('#refinement').value=draft?.notes??'';$('#beats').replaceChildren();s.beats.forEach((beat,i)=>{const d=document.createElement('div');d.className='metric beat';const n=document.createElement('b');n.style.color='#b18b53';n.textContent=String(i+1).padStart(2,'0');const t=document.createElement('span');t.textContent=beat;d.append(n,t);$('#beats').append(d)});snapshot();renderVerseCast()}
function setTab(v){tab=v;$$('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===v));for(const t of ['discover','develop','produce'])$('#'+t+'Pane').classList.toggle('hidden',t!==v);$('#hero').classList.toggle('hidden',v!=='discover');$('#next').textContent=v==='discover'?'Develop this story →':v==='develop'?'Configure production →':'Submit for review →';snapshot()}
const audienceAdvice={
'General / Family':'Balanced storytelling, accessible vocabulary, and moderate pacing for mixed ages.',
'Preschool (3–5)':'Very short scenes, simple words, warm visuals, repetition, and gentle handling of frightening events.',
'Children (6–10)':'Clear character goals, concrete explanations, engaging visuals, and age-appropriate tension.',
'Teens':'More nuanced motivations, historical context, moral choices, and a faster dramatic rhythm.',
'Adults':'Greater narrative complexity, historical context, theological nuance, and mature dramatic pacing.'
};
const useAdvice={
'General viewing':'Suitable for broad viewing and sharing.',
'Home / Family':'Encourage family discussion and an accessible takeaway.',
'Church / Sunday school':'Emphasize scripture references, a clear lesson, and discussion prompts.',
'Classroom / Education':'Provide historical context, key vocabulary, and verifiable references.',
'Social media / Outreach':'Favor a concise opening hook, short runtime, and clear captions.'
};
function syncAudience(origin){
 const age=origin==='develop'?$('#audience').value:$('#audienceQuick').value;
 const use=origin==='develop'?$('#audienceUseDevelop').value:$('#audienceUse').value;
 $('#audience').value=$('#audienceQuick').value=age;
 $('#audienceUse').value=$('#audienceUseDevelop').value=use;
 const guidance=audienceAdvice[age]+' '+useAdvice[use];
 $('#audienceGuidance').textContent=guidance;
 $('#audienceDevelopGuidance').textContent=guidance;
 $('#snapAudience').textContent=age;
 $('#snapUse').textContent=use;
}
function snapshot(){const m=$('#duration').value==='auto'?3:Number($('#duration').value);$('#snapTime').textContent=m+' min';$('#snapShots').textContent=(m*6)+'–'+(m*10);const r=$('#resolution').value;$('#snapRes').textContent=r.includes('4K')?'4K':r.includes('Full HD')?'1080p':r.includes('QHD')?'1440p':'720p';$('#progress').style.width=tab==='discover'?'35%':tab==='develop'?'60%':'80%';$('#progressText').textContent=tab==='discover'?'Concept selected · Script pending':tab==='develop'?'Story in development · Script pending':'Output settings configured · Renderer not connected';if(typeof renderVerseCast==='function')renderVerseCast()}
function brief(){const s=current();return `BIBLE STORY STUDIO — PRODUCTION BRIEF\nTitle: ${$('#titleInput').value||s.title}\nStarting point: ${entry}${query?' — '+query:''}\nScripture: ${s.ref}\nCharacters: ${s.people}\nLocation: ${s.place}\nBiblical period: ${s.time}\nSynopsis: ${s.desc}\nStory beats:\n${s.beats.map((b,i)=>`${i+1}. ${b}`).join('\n')}\nAudience / age group: ${$('#audience').value}\nIntended use: ${$('#audienceUse').value}\nAudience direction: ${audienceAdvice[$('#audience').value]} ${useAdvice[$('#audienceUse').value]}\nScripture treatment: ${$('#treatment').value}\nCreative direction: ${$('#refinement').value}\nVisual style: ${$('#style').value}\nDuration: ${$('#duration').value==='auto'?'Approx. 3 minutes':$('#duration').value+' minutes'}\nResolution: ${$('#resolution').value}\nAspect ratio: ${$('#aspect').value}\nAudio: ${$('#audio').value}\nFrame rate: ${$('#fps').value}\nCharacter voices / lip sync: ${$('#voices').checked}\nNarrator: ${$('#narration').checked}\nMusic: ${$('#music').checked}\nSound effects: ${$('#effects').checked}\nCaptions: ${$('#captions').checked}\n\nPrototype only. Scripture and historical details require review before production.`}
function download(){saveDraft();const blob=new Blob([brief()],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='bible-story-production-brief.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#status').textContent='Production brief downloaded'}
$$('[data-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));$$('[data-entry]').forEach(b=>b.onclick=()=>{saveDraft();chooseEntry(b.dataset.entry)});$('#explore').onclick=explore;$('#search').onkeydown=e=>{if(e.key==='Enter')explore()};$('#more').onclick=()=>{saveDraft();list=[...new Map([...data[entry],...extra].map(s=>[s.title,s])).values()];index=0;$('#resultsTitle').textContent='More biblical stories';render()};$$('[data-refine]').forEach(b=>b.onclick=()=>{setTab('develop');$('#refinement').value=b.dataset.refine;saveDraft()});$('#saveRefinement').onclick=()=>{saveDraft();$('#status').textContent='Story direction saved for this session'};$('#mode').onclick=()=>{advanced=!advanced;$('#mode').textContent=advanced?'Advanced mode':'Simple mode';$('#advanced').classList.toggle('hidden',!advanced)};$('#next').onclick=()=>tab==='discover'?setTab('develop'):tab==='develop'?setTab('produce'):submitReview();$('#download').onclick=download;$('#duration').onchange=snapshot;$('#resolution').onchange=snapshot;$('#titleInput').addEventListener('input',saveDraft);$('#refinement').addEventListener('input',saveDraft);$('#audienceQuick').addEventListener('change',()=>syncAudience('discover'));
$('#audienceUse').addEventListener('change',()=>syncAudience('discover'));
$('#audience').addEventListener('change',()=>syncAudience('develop'));
$('#audienceUseDevelop').addEventListener('change',()=>syncAudience('develop'));

/* ===== Discover hover dropdowns, verse cast list ===== */
const entryLabels={figure:'A Figure',verse:'A Verse',location:'Location & Time',idea:'An Idea'};
const entryExamples={figure:['John the Baptist','Esther','Daniel'],verse:['Matthew 3:13–17','Daniel 6','Jonah 3'],location:['Jerusalem','Babylon','Bethlehem','Roman era'],idea:['Courage','Forgiveness','Faith']};
const entryStoryHeading={figure:'People & stories',verse:'Verses & passages',location:'Places & periods',idea:'Themes & stories'};
/* Scripture-grounded characters and locations for each story (used for the A Verse list). */
const verseCast={
'The Baptism of Jesus':{characters:['Jesus','John the Baptist','The Spirit of God (descending like a dove)','A voice from heaven'],locations:['Jordan River','Galilee (where Jesus came from)']},
'Daniel and the Lions':{characters:['Daniel','King Darius','The administrators and satraps (who plot against Daniel)','The angel of God'],locations:['The royal court of King Darius','The lions’ den']},
'Jonah Warns Nineveh':{characters:['Jonah','The people of Nineveh','The king of Nineveh and his nobles','The LORD'],locations:['Nineveh']},
'John in the Wilderness':{characters:['John the Baptist','The crowds from Jerusalem, Judea and the Jordan region','Pharisees and Sadducees'],locations:['Wilderness of Judea','Jordan River']},
'John Confronts Herod':{characters:['John the Baptist','Herod Antipas','Herodias','Herodias’s daughter','The king’s guests'],locations:['Herod’s prison','Herod’s banquet hall']},
'The Birth of Jesus':{characters:['Jesus','Mary','Joseph','The shepherds','An angel of the Lord and the heavenly host','The magi (wise men)'],locations:['Bethlehem','The countryside near Bethlehem','Jerusalem']},
'Daniel Interprets the Dream':{characters:['Daniel (Belteshazzar)','King Nebuchadnezzar','Hananiah, Mishael and Azariah','The wise men, magicians and Chaldeans','Arioch, captain of the guard'],locations:['Babylon','The king’s palace']},
'Esther’s Courage':{characters:['Esther','Mordecai','King Ahasuerus','Hathach','Esther’s maids and eunuchs'],locations:['Susa (the citadel)','The king’s court and inner court']},
'David and Goliath':{characters:['David','Goliath','King Saul','Eliab (David’s brother)','The armies of Israel and the Philistines'],locations:['Valley of Elah','Socoh and Azekah','Bethlehem (Jesse’s home)']},
'Jesus Enters Jerusalem':{characters:['Jesus','Two disciples','The crowds','The children in the temple'],locations:['Bethphage','Mount of Olives','Jerusalem','The temple']},
'The Walls of Jericho':{characters:['Joshua','The priests','The armed men and people of Israel','Rahab and her family'],locations:['Jericho','The Israelite camp']},
'Esther Approaches the King':{characters:['Esther','King Ahasuerus','Mordecai'],locations:['Susa (the citadel)','The king’s inner court']},
'Jesus Calms the Storm':{characters:['Jesus','The disciples'],locations:['Sea of Galilee','The boat']},
'Nehemiah Rebuilds Jerusalem':{characters:['Nehemiah','King Artaxerxes','Sanballat, Tobiah and Geshem','The builders of Jerusalem'],locations:['Susa (the king’s court)','Jerusalem and its walls and gates','Judah']}
};
function splitList(t){return String(t||'').split(',').map(x=>x.trim()).filter(Boolean)}
function castFor(s){return verseCast[s.title]||{characters:splitList(s.people),locations:splitList(s.place)}}
/* Find a catalog story whose scripture reference matches a typed passage, e.g. "Matthew 3:14" or "Daniel 6". */
function refMatches(q,ref){
 const norm=t=>t.toLowerCase().replace(/[–—]/g,'-').replace(/\s+/g,' ').trim();
 const Q=norm(q);if(!/\d/.test(Q))return false;
 const qb=(Q.match(/^(?:\d\s)?[a-z]+/)||[''])[0],qc=Q.match(/(\d+)(?::(\d+))?/);
 if(!qb||!qc)return false;
 const ch=Number(qc[1]),v=qc[2]?Number(qc[2]):null;
 let book='';return ref.split(';').some(part=>{
  const P0=norm(part);const bm=P0.match(/^(?:\d\s)?[a-z]+/);if(bm)book=bm[0];const P=bm?P0:book+' '+P0,pb=(P.match(/^(?:\d\s)?[a-z]+/)||[''])[0];if(pb!==qb)return false;
  const m=P.match(/(\d+)(?::(\d+))?(?:\s*-\s*(?:(\d+):)?(\d+))?/);if(!m)return false;
  const c1=Number(m[1]);let c2=c1;
  if(m[3])c2=Number(m[3]);else if(m[4]&&!m[2])c2=Number(m[4]);
  if(ch<c1||ch>c2)return false;
  if(v===null||!m[2])return true;
  const v1=ch===c1?Number(m[2]):0;
  let v2=Infinity;if(ch===c2){if(m[3]&&m[4])v2=Number(m[4]);else if(m[4]&&m[2])v2=Number(m[4]);else if(!m[4])v2=Number(m[2])}
  return v>=v1&&v<=v2;
 });
}
function selectEntryOption(cat,kind,value){
 saveDraft();chooseEntry(cat);
 if(kind==='story'){const i=data[cat].findIndex(s=>s.title===value);if(i>=0){index=i;render()}}
 else{$('#search').value=value;explore()}
 $('#status').textContent=entryLabels[cat]+' · '+(kind==='story'?value:'Search: '+value);
}
function buildEntryMenus(){
 $$('.entry-item').forEach(item=>{
  const btn=item.querySelector('[data-entry]'),cat=btn.dataset.entry;
  if(item.querySelector('.entry-menu'))return;
  const menu=document.createElement('div');menu.className='entry-menu';menu.id='menu-'+cat;menu.setAttribute('role','menu');menu.setAttribute('aria-label',entryLabels[cat]+' options');
  btn.setAttribute('aria-controls',menu.id);
  const inner=document.createElement('div');inner.className='entry-menu-inner';
  const head=document.createElement('div');head.className='entry-menu-head';head.textContent=entryLabels[cat];inner.append(head);
  const addGroup=(label,items,kind,fmt)=>{
   const g=document.createElement('div');g.className='entry-menu-label';g.textContent=label;inner.append(g);
   items.forEach(v=>{const o=document.createElement('button');o.type='button';o.className='entry-option';o.setAttribute('role','menuitem');
    const [main,sub]=fmt(v);const a=document.createElement('span');a.textContent=main;o.append(a);
    if(sub){const b=document.createElement('small');b.textContent=sub;o.append(b)}
    o.onclick=e=>{e.stopPropagation();selectEntryOption(cat,kind,kind==='story'?v.title:v);item.classList.add('menu-closed');o.blur()};
    inner.append(o)})};
  addGroup(entryStoryHeading[cat],data[cat],'story',s=>[s.title,s.ref]);
  addGroup('Quick searches',entryExamples[cat],'example',t=>[t,'']);
  menu.append(inner);item.append(menu);
  const open=()=>{item.classList.remove('menu-closed');btn.setAttribute('aria-expanded','true')};
  item.addEventListener('mouseenter',open);
  item.addEventListener('mouseleave',()=>{item.classList.remove('menu-closed');btn.setAttribute('aria-expanded','false')});
  item.addEventListener('focusin',open);
  item.addEventListener('focusout',e=>{if(!item.contains(e.relatedTarget)){item.classList.remove('menu-closed');btn.setAttribute('aria-expanded','false')}});
  item.addEventListener('keydown',e=>{
   if(e.key==='Escape'){item.classList.add('menu-closed');btn.focus();btn.setAttribute('aria-expanded','false')}
   if(e.key==='ArrowDown'&&e.target===btn){e.preventDefault();open();menu.querySelector('.entry-option')?.focus()}
  });
 });
}
function renderVerseCast(){
 const box=$('#verseCast');if(!box)return;
 const show=entry==='verse'&&tab==='discover';box.classList.toggle('hidden',!show);if(!show)return;
 const s=current();if(!s)return;
 box.replaceChildren();
 const head=document.createElement('div');head.className='verse-cast-head';
 const t=document.createElement('strong');t.textContent='Characters & locations in this verse';head.append(t);
 const r=document.createElement('span');r.className='small';r.textContent=s.title+' · '+s.ref;head.append(r);box.append(head);
 let note='';
 if(query){const hit=all.find(x=>refMatches(query,x.ref));note=hit?'Showing “'+query+'” — matched to '+hit.ref+'.':'No catalog verse matches “'+query+'” directly, so the list below is for the suggested story shown ('+s.ref+'). A connected Bible index would identify the characters and locations named in any passage.'}
 if(note){const n=document.createElement('p');n.className='small verse-cast-note';n.textContent=note;box.append(n)}
 const cast=castFor(s),cols=document.createElement('div');cols.className='verse-cast-cols';
 for(const [label,items,cls] of [['Characters',cast.characters,'cast-person'],['Locations',cast.locations,'cast-place']]){
  const col=document.createElement('div');col.className='verse-cast-col';
  const h=document.createElement('div');h.className='label';h.textContent=label+' ('+items.length+')';col.append(h);
  const ul=document.createElement('ul');ul.className='cast-chips';items.forEach(x=>{const li=document.createElement('li');li.className='chip '+cls;li.textContent=x;ul.append(li)});col.append(ul);cols.append(col);
 }
 box.append(cols);
 const f=document.createElement('p');f.className='small muted verse-cast-foot';f.textContent='Based on what is written in the passage. Select another verse card or enter a different passage to update this list. Details require verification against the approved Bible version.';box.append(f);
}

buildEntryMenus();
syncAudience('discover');
chooseEntry('figure');setTab('discover');
