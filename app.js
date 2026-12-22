var avatars=["photo-1500648767791-00dcc994a43e","photo-1494790108377-be9c29b29330","photo-1506794778202-cad84cf45f1d","photo-1438761681033-6461ffad8d80","photo-1472099645785-5658abf4ff4e"];
document.getElementById('avatars').innerHTML=avatars.map(function(a){
return '<img src="https://images.unsplash.com/'+a+'?w=100">'}).join('');

var clips=[
["Stop posting content nobody","0:38","A93","photo-1506794778202-cad84cf45f1d"],
["The real reason clients don't buy","0:44","A91","photo-1507003211169-0a1dd7228f2d"],
["Here's what I do different.","0:31","A89","photo-1500648767791-00dcc994a43e"],
["You need system not more hustle","0:47","A87","photo-1472099645785-5658abf4ff4e"],
["Post this. Get clients.","0:36","A85","photo-1519085360753-af0119f7cbe7"]];
document.getElementById('clips').innerHTML=clips.map(function(c){
return '<div class="mini" style="background-image:url(https://images.unsplash.com/'+c[3]+'?w=500)">'+
'<span class="score">'+c[2]+'</span><div><span class="time">▶ '+c[1]+'</span><b>'+c[0]+'</b></div></div>'}).join('');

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
'<p class="check"><b>✓</b> Transcribing every word<br>'+
'<b>✓</b> Finding viral moments<br>'+
'<b>✓</b> Scoring what sells<br>'+
'○ Captioning word by word</p></div>';
setTimeout(function(){document.getElementById('progress').style.width='70%'},100);
setTimeout(showEditor,1800);
}
function showEditor(){step(3);
document.getElementById('screen').innerHTML=
'<div class="editor"><div class="phone"><b>Stop posting content nobody</b>'+
'<div class="caption" id="caption">STOP POSTING</div>'+
'<div><span class="pill">Viral 94</span><span class="pill">Sales 91</span></div></div>'+
'<div class="screenCard"><h3>Editor</h3>'+
'<p class="check"><b>Hook:</b> Stop posting content nobody<br>'+
'<b>Title:</b> The real reason clients don\'t buy<br>'+
'<b>Call to action:</b> Link in bio<br>'+
'<b>Brand:</b> Your logo, colors and font</p>'+
'<button class="btn" onclick="changeCaption()">Preview captions</button> '+
'<button class="btn" onclick="showReady()">Approve clip</button></div></div>';
}
var capIndex=0;
function changeCaption(){
var words=["STOP POSTING","CONTENT","NOBODY","WANTS TO WATCH"];
capIndex=(capIndex+1)%words.length;
document.getElementById('caption').textContent=words[capIndex];
}
function showReady(){step(4);
document.getElementById('screen').innerHTML=
'<h3>Your clips are ready</h3><div class="ready">'+
clips.slice(0,3).map(function(c){
return '<div class="clip" style="background:linear-gradient(rgba(0,0,0,.1),rgba(0,0,0,.88)),url(https://images.unsplash.com/'+c[3]+'?w=600) center/cover"><b>'+c[0]+'</b>'+
'<div><span class="pill">'+c[2]+'</span><span class="pill">▶ '+c[1]+'</span></div></div>'}).join('')+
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
