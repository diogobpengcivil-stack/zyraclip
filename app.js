var clips=[
["Nobody cares about your offer",94,91,"#14532d"],
["Stop posting and hoping",92,89,"#7c2d12"],
["Your next client is watching",90,93,"#1e3a8a"],
["One episode. Ten clips.",91,88,"#581c87"]];
document.getElementById('clips').innerHTML=clips.map(function(c){
return '<div class="clip" style="background:linear-gradient(160deg,'+c[3]+',#000 68%)"><b>'+c[0]+'</b><div><span class="pill">Viral '+c[1]+'</span><span class="pill">Sales '+c[2]+'</span></div></div>'}).join('');

var features=[
["Viral Score + Sales Score","Every clip gets two scores, so you know what spreads and what sells before you post."],
["Word-by-word captions","Captions people read without sound, in your logo, colors and font."],
["Hook, title and post copy","Written for you, with your call to action on every clip."]];
document.getElementById('features').innerHTML=features.map(function(f){
return '<div class="card"><h3>'+f[0]+'</h3><p>'+f[1]+'</p></div>'}).join('');

var who=[
["For Coaches","Your next client is hiding in your last video.","Get my first clips free"],
["Para Inmobiliarias","Un tour, diez videos que venden la casa.","Crear mis clips gratis"],
["Para Podcasts","Seu episódio inteiro trabalhando por você.","Gerar meus cortes grátis"]];
document.getElementById('who').innerHTML=who.map(function(w){
return '<div class="card"><h3>'+w[0]+'</h3><p>'+w[1]+'</p><a class="btn" href="#start">'+w[2]+'</a></div>'}).join('');

var plans=[
["Starter",29,23,"4 episodes/month, up to 40 clips|Viral Score + Sales Score|Captions in 1 language|Your logo, colors and font|Hook, title and post copy","https://buy.stripe.com/6oU14mdwga9466q84CeUU00","https://buy.stripe.com/eVq3cu3VGchc9iC70yeUU05",""],
["Growth",59,47,"10 episodes/month, up to 100 clips|Everything in Starter|English, Spanish and Portuguese|Sales call to action on every clip|Priority rendering queue","https://buy.stripe.com/3cI14mgIs3KG0M63OmeUU01","https://buy.stripe.com/eVqcN477SepkeCW1GeeUU04","hot"],
["Pro",99,79,"25 episodes/month, up to 250 clips|Everything in Growth|3 team users|Unlimited brand templates|Priority support","https://buy.stripe.com/9B69AS2RC0yubqKdoWeUU03","https://buy.stripe.com/eVq14m1NygxsfH084CeUU07",""]];
function setP(a){
document.getElementById('bm').className=a?'':'on';
document.getElementById('ba').className=a?'on':'';
document.getElementById('plans').innerHTML=plans.map(function(p){
return '<div class="card '+p[6]+'">'+(p[6]?'<div class="badge">MOST POPULAR</div>':'')+
'<h3>'+p[0]+'</h3><div class="price">$'+(a?p[2]:p[1])+'<small>/month</small></div>'+
'<ul><li>'+p[3].split('|').join('</li><li>')+'</li></ul>'+
'<a class="btn" href="'+(a?p[5]:p[4])+'">Start with '+p[0]+'</a></div>'}).join('');
}
setP(0);

function step(n){for(var i=1;i<5;i++)document.getElementById('s'+i).className=i<=n?'on':''}
function showPaste(){step(1);
document.getElementById('screen').innerHTML=
'<div class="screenCard"><h3>Paste your episode</h3>'+
'<p class="check">Podcast, live, YouTube video or property tour.</p>'+
'<input id="demoLink" placeholder="Paste your link here">'+
'<p><b>Goal:</b> Go Viral &nbsp; Sell More &nbsp; <span>Both</span></p>'+
'<p><b>Language:</b> <span>English</span> &nbsp; Spanish &nbsp; Portuguese</p>'+
'<button class="btn" onclick="showProcessing()">Create my clips</button></div>';
}
function showProcessing(){step(2);
document.getElementById('screen').innerHTML=
'<div class="screenCard"><h3>Processing your episode...</h3>'+
'<div class="bar"><i id="progress"></i></div>'+
'<p class="check" id="checks"><b>✓</b> Transcribing every word<br>'+
'<b>✓</b> Finding viral moments<br>'+
'<b>✓</b> Scoring what sells<br>'+
'○ Captioning word by word</p></div>';
setTimeout(function(){document.getElementById('progress').style.width='70%'},100);
setTimeout(showEditor,1800);
}
function showEditor(){step(3);
document.getElementById('screen').innerHTML=
'<div class="editor"><div class="phone"><b>Nobody cares about your offer</b>'+
'<div class="caption" id="caption">NOBODY CARES</div>'+
'<div><span class="pill">Viral 94</span><span class="pill">Sales 91</span></div></div>'+
'<div class="screenCard"><h3>Editor</h3>'+
'<p class="check"><b>Hook:</b> Nobody cares about your offer<br>'+
'<b>Title:</b> The offer mistake costing you clients<br>'+
'<b>Call to action:</b> Link in bio<br>'+
'<b>Brand:</b> Your logo, colors and font</p>'+
'<button class="btn" onclick="changeCaption()">Preview captions</button> '+
'<button class="btn" onclick="showReady()">Approve clip</button></div></div>';
}
var capIndex=0;
function changeCaption(){
var words=["NOBODY CARES","ABOUT YOUR","OFFER","THEY CARE","ABOUT RESULTS"];
capIndex=(capIndex+1)%words.length;
document.getElementById('caption').textContent=words[capIndex];
}
function showReady(){step(4);
document.getElementById('screen').innerHTML=
'<h3>Your clips are ready</h3><div class="ready">'+
clips.slice(0,3).map(function(c){
return '<div class="clip" style="background:linear-gradient(160deg,'+c[3]+',#000 68%)"><b>'+c[0]+'</b>'+
'<div><span class="pill">Viral '+c[1]+'</span><span class="pill">Sales '+c[2]+'</span></div></div>'}).join('')+
'</div><p class="check">Hook, title, post copy and call to action included with every clip.</p>'+
'<a class="btn" href="#start">Get my first clips free</a> '+
'<button class="btn" onclick="showPaste()">Try another episode</button>';
}
function startDemo(){
var value=document.getElementById('link').value;
if(value)document.getElementById('episodeLink').value=value;
document.getElementById('product').scrollIntoView({behavior:'smooth'});
showProcessing();
}
function copyRef(btn){
navigator.clipboard.writeText(location.href.split('#')[0]+'#start');
btn.textContent='Referral link copied';
}
showPaste();
