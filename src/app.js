/*! Kartvizit Sepeti Kartvizit Tasarım Editörü v0.1.1 · MIT Lisansı · kartvizitsepeti.com.tr */
(function(){
var A=window.KTE_AYAR||{},F=window.fabric,QR=window.KTE_QR;
var yer=document.querySelector(A.secici||'.stil-ks-editor-yer,[data-kartvizit-editoru]');
if(!yer||!F)return;
if(QR&&QR.stringToBytesFuncs)QR.stringToBytes=QR.stringToBytesFuncs['UTF-8'];

/* ---------- sabitler ---------- */
var MM=10,W=868,H=540,GUV=50,KOSE=40,K='kte-v1',WA=A.whatsapp||'905510208951',API=A.api||'',FIRMA=A.firma||'Kartvizit Sepeti';
var URUN={'350':{ad:'350 gr Ekonomik',alt:'Düz kesim, parlak selefon',oval:false},'700':{ad:'700 gr Kabartmalı',alt:'Oval kesim, kabartma lak',oval:true}};
var GF='https://fonts.googleapis.com/css2?family=';
var FONTLAR=[['Düz',['Montserrat','Poppins','Raleway','Inter','Roboto','Open Sans','Nunito','Work Sans','Rubik','Quicksand','Josefin Sans','Barlow','Manrope','DM Sans','Outfit','Mulish','Exo 2']],
['Tırnaklı',['Playfair Display','Cormorant Garamond','Lora','Merriweather','Libre Baskerville','EB Garamond','Cinzel','Crimson Text','Bodoni Moda','DM Serif Display','Marcellus','Spectral','Noto Serif']],
['Logo & başlık',['Bebas Neue','Oswald','Anton','Abril Fatface','Righteous','Bungee','Archivo Black','Alfa Slab One','Comfortaa','Audiowide','Russo One','Black Ops One','Teko','Monoton','Cinzel Decorative']],
['El yazısı',['Great Vibes','Dancing Script','Pacifico','Allura','Parisienne','Sacramento','Alex Brush','Kaushan Script','Caveat','Courgette','Yellowtail','Lobster','Pinyon Script','Italianno','Marck Script','Playball']]];
var KALIN={};FONTLAR[0][1].concat(FONTLAR[1][1]).forEach(function(f){KALIN[f]=1});
var RENK=['#111111','#ffffff','#5b5b5b','#F28F1D','#c0392b','#1f3a5f','#1e6fb8','#0b5d3b','#4b2a7b','#b8860b','#e9e2d6','#f2f2f2'];
var IKON={
 tel:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
 mail:'M3 6h18v12H3z M3 6l9 7 9-7',
 konum:'M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
 web:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21 M12 3C9.5 5.6 8.2 8.6 8.2 12s1.3 6.4 3.8 9',
 insta:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M17.5 6.5h.01',
 wa:'M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5z M9 8.5c0 3.5 2.5 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z'
};
var ILETISIM=[['tel','Telefon','0555 123 45 67'],['wa','WhatsApp','0555 123 45 67'],['mail','E-posta','info@firmaniz.com'],['web','Web sitesi','www.firmaniz.com'],['insta','Instagram','@firmaniz'],['konum','Adres','Mahalle Sokak No:1 Selçuklu / Konya']];
var DIS=['ks','selectable','evented','lockMovementX','lockMovementY','lockScalingX','lockScalingY','lockRotation','hasControls'];

/* ---------- durum ---------- */
var S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=S||{};S.urun=URUN[S.urun]?S.urun:'700';S.yuz=S.yuz||{on:null,arka:null};S.aktif=S.aktif=='arka'?'arka':'on';S.form=S.form||{};
var GERI={on:[],arka:[]},ILERI={on:[],arka:[]},kilitKayit=false,orijinal=[];

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(s){return R.querySelector(s)}
function $$(s){return[].slice.call(R.querySelectorAll(s))}

/* ---------- iskelet ---------- */
var R=document.createElement('div');R.className='kte';yer.parentNode.replaceChild(R,yer);
R.innerHTML=
'<div class="kte-ust">'+
 '<div class="kte-urun" role="group" aria-label="Ürün">'+Object.keys(URUN).map(function(k){return'<button type="button" data-urun="'+k+'"><b>'+URUN[k].ad+'</b><small>'+URUN[k].alt+'</small></button>'}).join('')+'</div>'+
 '<div class="kte-yuz" role="group" aria-label="Yüz"><button type="button" data-yuz="on">Ön yüz</button><button type="button" data-yuz="arka">Arka yüz</button></div>'+
 '<div class="kte-gecmis"><button type="button" data-is="geri" title="Geri al (Ctrl+Z)" aria-label="Geri al">↶</button><button type="button" data-is="ileri" title="Yinele (Ctrl+Y)" aria-label="Yinele">↷</button></div>'+
 '<button type="button" class="kte-gonder" data-is="gonder">Kaydet ve gönder</button>'+
'</div>'+
'<div class="kte-govde">'+
 '<div class="kte-arac" role="toolbar" aria-label="Ekle">'+
  '<button type="button" data-panel="sablon"><span>▦</span>Şablonlar</button>'+
  '<button type="button" data-panel="metin"><span>T</span>Metin</button>'+
  '<button type="button" data-panel="iletisim"><span>☎</span>İletişim</button>'+
  '<button type="button" data-panel="sekil"><span>◼</span>Şekil</button>'+
  '<button type="button" data-is="logo"><span>⬆</span>Logo / Görsel</button>'+
  '<button type="button" data-panel="qr"><span>⌗</span>QR kod</button>'+
  '<button type="button" data-panel="zemin"><span>◐</span>Zemin</button>'+
 '</div>'+
 '<div class="kte-cekmece" hidden></div>'+
 '<div class="kte-sahne"><div class="kte-kart"><canvas></canvas><svg class="kte-kilavuz" aria-hidden="true"></svg></div>'+
  '<p class="kte-ipucu">Kesikli çizgi güvenli alandır: yazı ve logoyu içinde tutun. Zemin rengi kenara kadar uzanabilir. Metni düzenlemek için çift tıklayın.</p></div>'+
 '<div class="kte-ozellik" aria-live="polite"></div>'+
'</div>'+
'<input type="file" class="kte-dosya" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden>'+
'<div class="kte-modal" hidden></div>'+
'<p class="kte-alt">'+esc(FIRMA)+' Kartvizit Tasarım Editörü · <a href="https://github.com/msarikayapro/kartvizitsepeti-tasarim-editoru" target="_blank" rel="noopener">açık kaynak (MIT)</a> · Fabric.js ile</p>';

var c=new F.Canvas($('canvas'),{stopContextMenu:true,preserveObjectStacking:true,backgroundColor:'#ffffff',selectionColor:'rgba(242,143,29,.12)',selectionBorderColor:'#F28F1D'});
F.FabricObject.prototype.set({borderColor:'#F28F1D',cornerColor:'#ffffff',cornerStrokeColor:'#F28F1D',cornerStyle:'circle',transparentCorners:false,cornerSize:11,padding:2});

/* ---------- ölçek ---------- */
var Z=1;
function olcek(){var k=$('.kte-sahne'),cs=getComputedStyle(k),w=Math.min(k.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),980);if(w<200)w=200;Z=w/W;c.setDimensions({width:Math.round(W*Z),height:Math.round(H*Z)});c.setZoom(Z);kilavuz();c.requestRenderAll()}
function kilavuz(){var s=$('.kte-kilavuz'),w=W*Z,h=H*Z,g=GUV*Z,r=KOSE*Z,u=URUN[S.urun];s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('width',w);s.setAttribute('height',h);
 var o='<rect x="'+g+'" y="'+g+'" width="'+(w-2*g)+'" height="'+(h-2*g)+'" fill="none" stroke="#1e8fd6" stroke-width="1" stroke-dasharray="5 4"/>';
 if(u.oval)o+='<path fill="rgba(30,32,35,.35)" fill-rule="evenodd" d="M0 0H'+w+'V'+h+'H0Z M'+r+' 0H'+(w-r)+'A'+r+' '+r+' 0 0 1 '+w+' '+r+'V'+(h-r)+'A'+r+' '+r+' 0 0 1 '+(w-r)+' '+h+'H'+r+'A'+r+' '+r+' 0 0 1 0 '+(h-r)+'V'+r+'A'+r+' '+r+' 0 0 1 '+r+' 0Z"/>';
 s.innerHTML=o}
var rz,sonW=0;function olcekSonra(){clearTimeout(rz);rz=setTimeout(function(){var w=$('.kte-sahne').clientWidth;if(w!==sonW){sonW=w;olcek()}},60)}window.addEventListener('resize',olcekSonra);if(window.ResizeObserver)new ResizeObserver(olcekSonra).observe($('.kte-sahne'));

/* ---------- fontlar ---------- */
var yuklu={};
function fontYukle(f){if(!f||yuklu[f])return yuklu[f]||Promise.resolve();var l=document.createElement('link');l.rel='stylesheet';l.href=GF+encodeURIComponent(f)+(KALIN[f]?':wght@400;700':'')+'&display=swap';document.head.appendChild(l);
 yuklu[f]=new Promise(function(ok){var t=setTimeout(ok,4000);l.onload=function(){Promise.all([document.fonts.load('400 40px "'+f+'"'),document.fonts.load('700 40px "'+f+'"')]).then(function(){clearTimeout(t);ok()},function(){clearTimeout(t);ok()})};l.onerror=function(){clearTimeout(t);ok()}});return yuklu[f]}
function fontlariYukle(json){var fs={};(json&&json.objects||[]).forEach(function(o){if(o.fontFamily)fs[o.fontFamily]=1});return Promise.all(Object.keys(fs).map(fontYukle))}

/* ---------- kayıt / geri al ---------- */
function snap(){return c.toObject(DIS)}
function kaydet(){if(kilitKayit)return;S.yuz[S.aktif]=snap();try{localStorage.setItem(K,JSON.stringify(S))}catch(e){if(!kaydet.u){kaydet.u=1;uyar('Tasarımınız tarayıcıya kaydedilemedi (görseller çok büyük olabilir). Göndermeden sayfayı kapatmayın.')}}}
function iz(){if(kilitKayit)return;var g=GERI[S.aktif];g.push(JSON.stringify(S.yuz[S.aktif]||snap()));if(g.length>60)g.shift();ILERI[S.aktif]=[]}
function degisti(){iz();kaydet();gecmisDugme()}
function yukle(json){kilitKayit=true;return fontlariYukle(json).then(function(){return c.loadFromJSON(json||{objects:[],background:'#ffffff'})}).then(function(){if(!c.backgroundColor)c.backgroundColor='#ffffff';c.requestRenderAll();kilitKayit=false;ozellik()})}
function geri(){var g=GERI[S.aktif];if(!g.length)return;ILERI[S.aktif].push(JSON.stringify(snap()));var j=JSON.parse(g.pop());yukle(j).then(function(){kaydet();gecmisDugme()})}
function ileri(){var g=ILERI[S.aktif];if(!g.length)return;GERI[S.aktif].push(JSON.stringify(snap()));var j=JSON.parse(g.pop());yukle(j).then(function(){kaydet();gecmisDugme()})}
function gecmisDugme(){$('[data-is="geri"]').disabled=!GERI[S.aktif].length;$('[data-is="ileri"]').disabled=!ILERI[S.aktif].length}
c.on('object:modified',degisti);c.on('text:editing:exited',degisti);
c.on('selection:created',ozellik);c.on('selection:updated',ozellik);c.on('selection:cleared',ozellik);
S.yuz[S.aktif]=S.yuz[S.aktif]||null;

/* ---------- nesne üreticiler ---------- */
function ekle(o,sec){iz();c.add(o);if(sec!==false)c.setActiveObject(o);c.requestRenderAll();kaydet();gecmisDugme();ozellik();return o}
function metin(t,o){o=o||{};var f=o.fontFamily||'Montserrat';var tb=new F.Textbox(t,Object.assign({left:GUV,top:GUV,width:360,fontSize:44,fontFamily:f,fill:'#1e2023',lineHeight:1.15,splitByGrapheme:false,ks:{tur:'metin'}},o));fontYukle(f).then(function(){tb.initDimensions&&tb.initDimensions();c.requestRenderAll()});return tb}
function ikon(ad,o){var p=new F.Path(IKON[ad],Object.assign({fill:'',stroke:'#F28F1D',strokeWidth:2,strokeLineCap:'round',strokeLineJoin:'round',ks:{tur:'ikon',ad:ad}},o||{}));var s=(o&&o.boy||38)/24;p.set({scaleX:s,scaleY:s});return p}
function iletisimSatiri(ad,metinStr,x,y,renk,ikonRenk,font){return[ikon(ad,{left:x,top:y,stroke:ikonRenk||'#F28F1D',boy:30}),metin(metinStr,{left:x+44,top:y+2,width:360,fontSize:26,fontFamily:font||'Montserrat',fill:renk||'#1e2023'})]}
function logoYer(x,y,w,h,renk){var r=new F.Rect({width:w,height:h,fill:'rgba(0,0,0,0)',stroke:renk||'#9a9da3',strokeWidth:2,strokeDashArray:[8,6],rx:8,ry:8,originX:'center',originY:'center'});
 var t=new F.Textbox('LOGO',{width:w,fontSize:Math.min(34,h/3),fontFamily:'Montserrat',fontWeight:'700',fill:renk||'#9a9da3',textAlign:'center',originX:'center',originY:'center'});
 return new F.Group([r,t],{left:x,top:y,originX:'center',originY:'center',ks:{tur:'logoyer'}})}
function qrNesne(veri,renk,boy){if(!QR)return null;var q=QR(0,'M');q.addData(veri);q.make();var n=q.getModuleCount(),d='';for(var r=0;r<n;r++)for(var k=0;k<n;k++)if(q.isDark(r,k))d+='M'+k+' '+r+'h1v1h-1z';
 var s=(boy||200)/n;var p=new F.Path(d,{fill:renk||'#111111',stroke:'',scaleX:s,scaleY:s,objectCaching:false,ks:{tur:'qr',veri:veri}});return p}

/* ---------- şablonlar ---------- */
var BOS={ad:'Ad Soyad',unvan:'Unvan',firma:'FİRMA ADI'};
function sablonlar(){return[
 {ad:'Sade beyaz',on:function(){return{bg:'#ffffff',o:[logoYer(W/2,H/2-40,220,140),metin('FİRMA ADI',{left:0,top:H/2+60,width:W,textAlign:'center',fontSize:46,fontWeight:'700',fontFamily:'Montserrat'})]}},
  arka:function(){return{bg:'#ffffff',o:[metin('Ad Soyad',{left:GUV+10,top:GUV+10,width:420,fontSize:48,fontWeight:'700'}),metin('Unvan',{left:GUV+10,top:GUV+68,width:420,fontSize:26,fill:'#5b5b5b'})].concat(iletisimSatiri('tel','0555 123 45 67',GUV+10,260),iletisimSatiri('mail','info@firmaniz.com',GUV+10,310),iletisimSatiri('konum','Selçuklu / Konya',GUV+10,360),iletisimSatiri('web','www.firmaniz.com',GUV+10,410))}}},
 {ad:'Turuncu şerit',on:function(){return{bg:'#ffffff',o:[new F.Rect({left:0,top:0,width:W,height:120,fill:'#F28F1D',ks:{tur:'sekil'}}),logoYer(W/2,H/2+50,220,140),metin('FİRMA ADI',{left:0,top:40,width:W,textAlign:'center',fontSize:40,fontWeight:'700',fill:'#ffffff'})]}},
  arka:function(){return{bg:'#ffffff',o:[new F.Rect({left:0,top:H-60,width:W,height:60,fill:'#F28F1D',ks:{tur:'sekil'}}),metin('Ad Soyad',{left:GUV+10,top:GUV+10,width:500,fontSize:48,fontWeight:'700'}),metin('Unvan',{left:GUV+10,top:GUV+68,width:500,fontSize:26,fill:'#5b5b5b'})].concat(iletisimSatiri('tel','0555 123 45 67',GUV+10,220),iletisimSatiri('mail','info@firmaniz.com',GUV+10,270),iletisimSatiri('konum','Selçuklu / Konya',GUV+10,320))}}},
 {ad:'Koyu zemin',on:function(){return{bg:'#1e2023',o:[logoYer(W/2,H/2-40,220,140,'#cfcac2'),metin('FİRMA ADI',{left:0,top:H/2+60,width:W,textAlign:'center',fontSize:46,fontWeight:'700',fill:'#ffffff',charSpacing:120})]}},
  arka:function(){return{bg:'#1e2023',o:[metin('Ad Soyad',{left:GUV+10,top:GUV+10,width:460,fontSize:48,fontWeight:'700',fill:'#ffffff'}),metin('Unvan',{left:GUV+10,top:GUV+68,width:460,fontSize:26,fill:'#F7B566'})].concat(iletisimSatiri('tel','0555 123 45 67',GUV+10,260,'#ffffff','#F7B566'),iletisimSatiri('mail','info@firmaniz.com',GUV+10,310,'#ffffff','#F7B566'),iletisimSatiri('konum','Selçuklu / Konya',GUV+10,360,'#ffffff','#F7B566'))}}},
 {ad:'Sol blok',on:function(){return{bg:'#ffffff',o:[new F.Rect({left:0,top:0,width:330,height:H,fill:'#1f3a5f',ks:{tur:'sekil'}}),logoYer(165,H/2,200,140,'#ffffff'),metin('Ad Soyad',{left:380,top:150,width:440,fontSize:46,fontWeight:'700',fill:'#1f3a5f'}),metin('Unvan',{left:380,top:208,width:440,fontSize:26,fill:'#5b5b5b'}),new F.Rect({left:382,top:262,width:70,height:5,fill:'#F28F1D',ks:{tur:'sekil'}}),metin('FİRMA ADI',{left:380,top:290,width:440,fontSize:30,fontWeight:'700',fill:'#1e2023'})]}},
  arka:function(){return{bg:'#1f3a5f',o:[].concat(iletisimSatiri('tel','0555 123 45 67',120,150,'#ffffff','#F7B566'),iletisimSatiri('mail','info@firmaniz.com',120,210,'#ffffff','#F7B566'),iletisimSatiri('web','www.firmaniz.com',120,270,'#ffffff','#F7B566'),iletisimSatiri('konum','Selçuklu / Konya',120,330,'#ffffff','#F7B566'))}}},
 {ad:'Zarif serif',on:function(){return{bg:'#f6f1ea',o:[metin('FİRMA ADI',{left:0,top:H/2-70,width:W,textAlign:'center',fontSize:58,fontFamily:'Cormorant Garamond',fontWeight:'700',fill:'#3b2f25',charSpacing:200}),new F.Line([W/2-60,H/2+10,W/2+60,H/2+10],{stroke:'#b8860b',strokeWidth:2,ks:{tur:'sekil'}}),metin('Ad Soyad · Unvan',{left:0,top:H/2+30,width:W,textAlign:'center',fontSize:28,fontFamily:'Cormorant Garamond',fill:'#3b2f25'})]}},
  arka:function(){return{bg:'#f6f1ea',o:[metin('0555 123 45 67\ninfo@firmaniz.com\nwww.firmaniz.com\nSelçuklu / Konya',{left:0,top:150,width:W,textAlign:'center',fontSize:30,fontFamily:'Cormorant Garamond',fill:'#3b2f25',lineHeight:1.5})]}}},
 {ad:'Modern köşe',on:function(){return{bg:'#ffffff',o:[new F.Circle({left:W-240,top:-180,radius:260,fill:'#F28F1D',ks:{tur:'sekil'}}),logoYer(GUV+120,H-GUV-80,220,130),metin('Ad Soyad',{left:GUV+10,top:GUV+10,width:470,fontSize:50,fontWeight:'700',fontFamily:'Poppins'}),metin('Unvan',{left:GUV+10,top:GUV+72,width:470,fontSize:26,fontFamily:'Poppins',fill:'#5b5b5b'})]}},
  arka:function(){var q=qrNesne('https://www.firmaniz.com','#111111',170);return{bg:'#ffffff',o:[].concat(iletisimSatiri('tel','0555 123 45 67',GUV+10,130,null,null,'Poppins'),iletisimSatiri('mail','info@firmaniz.com',GUV+10,190,null,null,'Poppins'),iletisimSatiri('web','www.firmaniz.com',GUV+10,250,null,null,'Poppins'),iletisimSatiri('konum','Selçuklu / Konya',GUV+10,310,null,null,'Poppins'),q?[q.set({left:W-GUV-180,top:H/2-85})]:[])}}},
 {ad:'Ortalı minimal',on:function(){return{bg:'#ffffff',o:[metin('Ad Soyad',{left:0,top:H/2-60,width:W,textAlign:'center',fontSize:54,fontWeight:'700',fontFamily:'Raleway'}),metin('UNVAN',{left:0,top:H/2+10,width:W,textAlign:'center',fontSize:24,fontFamily:'Raleway',fill:'#F28F1D',charSpacing:300})]}},
  arka:function(){return{bg:'#F28F1D',o:[logoYer(W/2,H/2-30,220,140,'#ffffff'),metin('0555 123 45 67 · www.firmaniz.com',{left:0,top:H-GUV-50,width:W,textAlign:'center',fontSize:24,fontFamily:'Raleway',fill:'#ffffff'})]}}},
 {ad:'Güçlü başlık',on:function(){return{bg:'#111111',o:[metin('FİRMA',{left:GUV,top:110,width:W-2*GUV,fontSize:120,fontFamily:'Bebas Neue',fill:'#F28F1D'}),metin('ADI',{left:GUV,top:230,width:W-2*GUV,fontSize:120,fontFamily:'Bebas Neue',fill:'#ffffff'})]}},
  arka:function(){return{bg:'#ffffff',o:[metin('Ad Soyad',{left:GUV+10,top:GUV+10,width:500,fontSize:52,fontFamily:'Bebas Neue'}),metin('Unvan',{left:GUV+10,top:GUV+70,width:500,fontSize:26,fill:'#5b5b5b'})].concat(iletisimSatiri('tel','0555 123 45 67',GUV+10,230,null,'#111111'),iletisimSatiri('insta','@firmaniz',GUV+10,280,null,'#111111'),iletisimSatiri('konum','Selçuklu / Konya',GUV+10,330,null,'#111111'))}}}
]}
function sablonUygula(i){var t=sablonlar()[i];if(!t)return;if(c.getObjects().length&&!confirm('Bu şablon ön ve arka yüzdeki mevcut tasarımın yerine geçecek. Devam edilsin mi?'))return;
 GERI.on.push(JSON.stringify(S.yuz.on||snap()));GERI.arka.push(JSON.stringify(S.yuz.arka||{objects:[],background:'#ffffff'}));
 ['on','arka'].forEach(function(y){var d=t[y](),sc=new F.StaticCanvas(document.createElement('canvas'),{width:W,height:H,backgroundColor:d.bg});d.o.forEach(function(o){sc.add(o)});S.yuz[y]=sc.toObject(DIS);sc.dispose()});
yukle(S.yuz[S.aktif]).then(function(){kaydet();gecmisDugme()});cekmece()}

/* ---------- çekmeceler ---------- */
var acik=null;
function cekmece(ad){var d=$('.kte-cekmece');acik=ad&&acik!==ad?ad:null;$$('.kte-arac [data-panel]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-panel')==acik)});if(!acik){d.hidden=true;d.innerHTML='';return}d.hidden=false;
 if(acik=='sablon')d.innerHTML='<p class="kte-b">Şablonlar</p><p class="kte-k">Ön ve arka yüz birlikte gelir; yazıları çift tıklayıp değiştirin.</p><div class="kte-sablonlar">'+sablonlar().map(function(t,i){return'<button type="button" data-sablon="'+i+'">'+esc(t.ad)+'</button>'}).join('')+'</div>';
 if(acik=='metin')d.innerHTML='<p class="kte-b">Metin ekle</p><button type="button" class="kte-genis" data-metin="baslik" style="font-size:20px;font-weight:700">Başlık ekle</button><button type="button" class="kte-genis" data-metin="alt">Alt başlık ekle</button><button type="button" class="kte-genis" data-metin="metin" style="font-size:13px">Metin ekle</button>';
 if(acik=='iletisim')d.innerHTML='<p class="kte-b">İletişim satırı</p><p class="kte-k">İkon ve yazı birlikte eklenir.</p>'+ILETISIM.map(function(x){return'<button type="button" class="kte-genis kte-ik" data-iletisim="'+x[0]+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+IKON[x[0]]+'"/></svg>'+x[1]+'</button>'}).join('');
 if(acik=='sekil')d.innerHTML='<p class="kte-b">Şekil ekle</p><div class="kte-sekiller"><button type="button" data-sekil="rect" aria-label="Dikdörtgen"><i style="width:34px;height:24px"></i></button><button type="button" data-sekil="yuvarlak" aria-label="Yuvarlak köşeli"><i style="width:34px;height:24px;border-radius:7px"></i></button><button type="button" data-sekil="daire" aria-label="Daire"><i style="width:28px;height:28px;border-radius:50%"></i></button><button type="button" data-sekil="cizgi" aria-label="Çizgi"><i style="width:36px;height:3px"></i></button><button type="button" data-sekil="serit" aria-label="Tam genişlik şerit"><i style="width:40px;height:10px"></i></button><button type="button" data-sekil="logoyer" aria-label="Logo yeri"><i style="width:34px;height:24px;background:none;border:2px dashed #9a9da3"></i></button></div>';
 if(acik=='qr')d.innerHTML='<p class="kte-b">QR kod</p><label class="kte-a"><span>Tür</span><select data-qr="tur"><option value="web">Web sitesi</option><option value="wa">WhatsApp</option><option value="tel">Telefon</option><option value="metin">Metin</option></select></label><label class="kte-a"><span>İçerik</span><input data-qr="veri" placeholder="www.firmaniz.com"></label><button type="button" class="kte-birincil" data-is="qrekle">QR ekle</button><p class="kte-k">Okutulduğunda ne açılacağını bastırmadan önce telefonunuzla deneyin. Kenarı en az 2 cm olmalı.</p>';
 if(acik=='zemin')d.innerHTML='<p class="kte-b">Zemin rengi ('+(S.aktif=='on'?'ön':'arka')+' yüz)</p>'+renkler('zemin',c.backgroundColor);
}
function renkler(hedef,secili){return'<div class="kte-renkler">'+RENK.map(function(r){return'<button type="button" data-renk="'+r+'" data-hedef="'+hedef+'" style="background:'+r+'" class="'+(String(secili).toLowerCase()==r.toLowerCase()?'on':'')+'" aria-label="Renk '+r+'"></button>'}).join('')+'<label class="kte-ozel" title="Özel renk"><input type="color" data-hedef="'+hedef+'" value="'+(/^#[0-9a-f]{6}$/i.test(secili)?secili:'#000000')+'"></label></div>'}

/* ---------- özellik paneli ---------- */
function ozellik(){var p=$('.kte-ozellik'),o=c.getActiveObject();
 if(!o){p.innerHTML='<p class="kte-b">'+(S.aktif=='on'?'Ön':'Arka')+' yüz</p><p class="kte-k">Bir öğeye tıklayarak rengini, yazı tipini ve konumunu değiştirin. Soldan yeni öğe ekleyin.</p><p class="kte-b" style="margin-top:14px">Zemin</p>'+renkler('zemin',c.backgroundColor)+'<button type="button" class="kte-ince" data-is="temizle">Bu yüzü temizle</button>';return}
 var tur=(o.ks&&o.ks.tur)||o.type,h='';
 if(o.type=='activeselection'||o.type=='activeSelection'){h='<p class="kte-b">'+o.getObjects().length+' öğe seçili</p>'+hizala()+katman();p.innerHTML=h;return}
 if(o.type=='textbox'){var fs=Math.round(o.fontSize/3.528*10)/10;
  h+='<p class="kte-b">Yazı</p><label class="kte-a"><span>Yazı tipi</span><select data-p="fontFamily">'+FONTLAR.map(function(g){return'<optgroup label="'+g[0]+'">'+g[1].map(function(f){return'<option'+(f==o.fontFamily?' selected':'')+'>'+f+'</option>'}).join('')+'</optgroup>'}).join('')+'</select></label>'+
  '<div class="kte-sira"><label class="kte-a"><span>Boyut (pt)</span><input type="number" min="4" max="60" step="0.5" data-p="pt" value="'+fs+'"></label><label class="kte-a"><span>Satır</span><input type="number" min="0.8" max="2.5" step="0.05" data-p="lineHeight" value="'+o.lineHeight+'"></label><label class="kte-a"><span>Harf aralığı</span><input type="number" min="-100" max="800" step="10" data-p="charSpacing" value="'+(o.charSpacing||0)+'"></label></div>'+
  '<div class="kte-dugmeler"><button type="button" data-p="kalin" class="'+(o.fontWeight=='700'||o.fontWeight=='bold'?'on':'')+'" aria-label="Kalın"><b>K</b></button><button type="button" data-p="italik" class="'+(o.fontStyle=='italic'?'on':'')+'" aria-label="İtalik"><i>İ</i></button><button type="button" data-p="buyuk" aria-label="Büyük harf">AA</button>'+['left','center','right'].map(function(a,i){return'<button type="button" data-hiza="'+a+'" class="'+(o.textAlign==a?'on':'')+'" aria-label="'+['Sola','Ortaya','Sağa'][i]+' hizalı yazı">'+['⯇','≡','⯈'][i]+'</button>'}).join('')+'</div>'+
  (fs<6?'<p class="kte-uyari">6 pt altındaki yazılar baskıda zor okunur.</p>':'')+
  '<p class="kte-b">Renk</p>'+renkler('fill',o.fill)}
 else if(tur=='ikon'){h+='<p class="kte-b">İkon rengi</p>'+renkler('stroke',o.stroke)}
 else if(tur=='qr'){h+='<p class="kte-b">QR kod</p><p class="kte-k">'+esc(o.ks.veri)+'</p><p class="kte-b">Renk</p>'+renkler('fill',o.fill)+(o.getScaledWidth()<200?'<p class="kte-uyari">QR kod 2 cm\'den küçük; okunmayabilir.</p>':'')}
 else if(o.type=='image'){h+='<p class="kte-b">Görsel</p><p class="kte-k">Köşelerden tutarak boyutlandırın. Baskı kalitesi için yüksek çözünürlüklü görsel kullanın.</p><button type="button" class="kte-ince" data-is="logodegis">Görseli değiştir</button>'}
 else if(tur=='logoyer'){h+='<p class="kte-b">Logo yeri</p><button type="button" class="kte-birincil" data-is="logo">Logonuzu yükleyin</button><p class="kte-k">Logonuz yoksa bu alanı silebilir ya da tasarım notunda "logo istiyorum" yazabilirsiniz.</p>'}
 else if(o.type=='line'){h+='<p class="kte-b">Çizgi rengi</p>'+renkler('stroke',o.stroke)+'<label class="kte-a"><span>Kalınlık</span><input type="number" min="1" max="30" data-p="strokeWidth" value="'+o.strokeWidth+'"></label>'}
 else{h+='<p class="kte-b">Dolgu rengi</p>'+renkler('fill',o.fill)+(o.type=='rect'?'<label class="kte-a"><span>Köşe yuvarlaklığı</span><input type="number" min="0" max="200" data-p="rx" value="'+(o.rx||0)+'"></label>':'')}
 h+='<label class="kte-a"><span>Saydamlık</span><input type="range" min="10" max="100" data-p="opacity" value="'+Math.round((o.opacity==null?1:o.opacity)*100)+'"></label>'+hizala()+katman(o);
 p.innerHTML=h}
function hizala(){return'<p class="kte-b">Hizala</p><div class="kte-dugmeler">'+[['sol','⇤','Sola'],['yorta','↔','Yatay ortala'],['sag','⇥','Sağa'],['ust','⤒','Üste'],['dorta','↕','Dikey ortala'],['alt','⤓','Alta']].map(function(x){return'<button type="button" data-yer="'+x[0]+'" aria-label="'+x[2]+'" title="'+x[2]+'">'+x[1]+'</button>'}).join('')+'</div>'}
function katman(o){var k=o&&o.ks&&o.ks.kilit;return'<p class="kte-b">Düzen</p><div class="kte-dugmeler kte-yazili"><button type="button" data-k="one">Öne</button><button type="button" data-k="arkaya">Arkaya</button><button type="button" data-k="kopya">Kopyala</button><button type="button" data-k="kilit">'+(k?'Kilidi aç':'Kilitle')+'</button><button type="button" data-k="sil" class="kte-sil">Sil</button></div>'}

/* ---------- işlemler ---------- */
function aktif(){return c.getActiveObject()}
function uygula(fn){var o=aktif();if(!o)return;iz();(o.type=='activeselection'||o.type=='activeSelection'?o.getObjects():[o]).forEach(fn);o.setCoords&&o.setCoords();c.requestRenderAll();kaydet();gecmisDugme()}
function yerlestir(y){var o=aktif();if(!o)return;iz();var b=o.getBoundingRect(),dx=0,dy=0;
 if(y=='sol')dx=GUV-b.left;if(y=='sag')dx=W-GUV-(b.left+b.width);if(y=='yorta')dx=(W-b.width)/2-b.left;if(y=='ust')dy=GUV-b.top;if(y=='alt')dy=H-GUV-(b.top+b.height);if(y=='dorta')dy=(H-b.height)/2-b.top;
 o.set({left:o.left+dx,top:o.top+dy});o.setCoords();c.requestRenderAll();kaydet();gecmisDugme()}
function kilitle(o,k){o.set({lockMovementX:k,lockMovementY:k,lockScalingX:k,lockScalingY:k,lockRotation:k,hasControls:!k});o.ks=Object.assign({},o.ks,{kilit:k})}
function sil(){var o=aktif();if(!o||o.isEditing)return;iz();(o.type=='activeselection'||o.type=='activeSelection'?o.getObjects():[o]).forEach(function(x){c.remove(x)});c.discardActiveObject();c.requestRenderAll();kaydet();gecmisDugme();ozellik()}
function kopya(){var o=aktif();if(!o)return;o.clone(DIS).then(function(k){c.discardActiveObject();k.set({left:k.left+20,top:k.top+20});if(k.type=='activeselection'||k.type=='activeSelection'){k.canvas=c;k.forEachObject(function(x){c.add(x)});k.setCoords()}else c.add(k);iz();c.setActiveObject(k);c.requestRenderAll();kaydet();gecmisDugme();ozellik()})}
function renkVer(hedef,r){if(hedef=='zemin'){iz();c.backgroundColor=r;c.requestRenderAll();kaydet();gecmisDugme();acik=='zemin'?(acik=null,cekmece('zemin')):0;ozellik();return}uygula(function(x){if(x.ks&&x.ks.tur=='ikon'&&hedef=='fill')x.set('stroke',r);else x.set(hedef,r)});ozellik()}

function gorselOku(dosya){return new Promise(function(ok,hata){if(!/^image\/(png|jpeg|webp|svg\+xml)$/.test(dosya.type))return hata('Yalnız PNG, JPG, WEBP ya da SVG yükleyebilirsiniz.');if(dosya.size>15e6)return hata('Dosya 15 MB\'tan büyük.');
 var fr=new FileReader();fr.onload=function(){if(dosya.type=='image/svg+xml')return ok(fr.result);var im=new Image();im.onload=function(){var m=1600,s=Math.min(1,m/Math.max(im.width,im.height));if(s==1&&dosya.size<1.5e6)return ok(fr.result);var cv=document.createElement('canvas');cv.width=Math.round(im.width*s);cv.height=Math.round(im.height*s);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);ok(cv.toDataURL(dosya.type=='image/jpeg'?'image/jpeg':'image/png',.92))};im.onerror=function(){hata('Görsel okunamadı.')};im.src=fr.result};fr.onerror=function(){hata('Dosya okunamadı.')};fr.readAsDataURL(dosya)})}
var degisecek=null;
function gorselEkle(dosya){gorselOku(dosya).then(function(url){return F.FabricImage.fromURL(url)}).then(function(im){orijinal.push(dosya);var hedef=degisecek||c.getObjects().filter(function(x){return x.ks&&x.ks.tur=='logoyer'})[0];
 var kw=hedef?hedef.getScaledWidth():320,kh=hedef?hedef.getScaledHeight():200,s=Math.min(kw/im.width,kh/im.height);im.set({scaleX:s,scaleY:s,ks:{tur:'gorsel',ad:dosya.name}});
 if(hedef){var cn=hedef.getCenterPoint();im.set({originX:'center',originY:'center',left:cn.x,top:cn.y});iz();c.remove(hedef);c.add(im);c.setActiveObject(im);c.requestRenderAll();kaydet();gecmisDugme();ozellik()}else{im.set({left:(W-im.width*s)/2,top:(H-im.height*s)/2});ekle(im)}degisecek=null}).catch(function(e){uyar(typeof e=='string'?e:'Görsel eklenemedi.')})}

function qrIcerik(tur,v){v=(v||'').trim();if(!v)return'';if(tur=='web')return/^[a-z]+:/i.test(v)?v:'https://'+v;var d=v.replace(/[^\d+]/g,'');if(d[0]=='+')d=d.slice(1);else if(d.slice(0,2)=='00')d=d.slice(2);else if(d[0]=='0')d='90'+d.slice(1);else if(d.length==10&&d[0]=='5')d='90'+d;
 if(tur=='wa')return d?'https://wa.me/'+d:'';if(tur=='tel')return d?'tel:+'+d:'';return v}

/* ---------- yüz / ürün ---------- */
function yuzDegis(y){if(y==S.aktif)return;kaydet();c.discardActiveObject();S.aktif=y;yukle(S.yuz[y]).then(function(){kaydet();dugmeler();gecmisDugme()});if(acik=='zemin'){acik=null;cekmece('zemin')}}
function dugmeler(){$$('[data-urun]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-urun')==S.urun)});$$('[data-yuz]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-yuz')==S.aktif)})}

/* ---------- uyarı / modal ---------- */
function uyar(m){var u=document.createElement('div');u.className='kte-toast';u.textContent=m;R.appendChild(u);setTimeout(function(){u.remove()},4200)}
function modal(h){var m=$('.kte-modal');m.innerHTML='<div class="kte-pencere" role="dialog" aria-modal="true"><button type="button" class="kte-kapat" data-is="kapat" aria-label="Kapat">×</button>'+h+'</div>';m.hidden=false;var i=m.querySelector('input,button.kte-birincil');i&&i.focus()}
function kapat(){$('.kte-modal').hidden=true;$('.kte-modal').innerHTML=''}

/* ---------- dışa aktarma ---------- */
function yuzCiz(json){var el=document.createElement('canvas'),sc=new F.StaticCanvas(el,{width:W,height:H});return fontlariYukle(json).then(function(){return sc.loadFromJSON(json||{objects:[],background:'#ffffff'})}).then(function(){sc.renderAll();
 var png=sc.toDataURL({format:'png',multiplier:2}),onizle=sc.toDataURL({format:'jpeg',quality:.7,multiplier:.45});var svg=sc.toSVG().replace(/<\?xml[^>]*\?>\s*/,'').replace(/<!DOCTYPE[^>]*>\s*/i,'').replace(/<svg([^>]*?)width="[^"]*"([^>]*?)height="[^"]*"/,'<svg$1width="86.75mm"$2height="54mm"');var bos=!sc.getObjects().length;sc.dispose();return{png:png,onizle:onizle,svg:svg,bos:bos}})}
function blob(dataUrl){var p=dataUrl.split(','),b=atob(p[1]),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Blob([a],{type:p[0].split(':')[1].split(';')[0]})}
function telNorm(x){var d=(x||'').replace(/[^\d]/g,'');if(d.slice(0,2)=='90')return d;if(d[0]=='0')return'9'+d;if(d.length==10)return'90'+d;return d}

function gonderPencere(){kaydet();var f=S.form;
 modal('<h3>Tasarımınızı gönderin</h3><p class="kte-k">Tasarımınız ekibimize ulaşır; baskıya hazırlayıp kontrol için size WhatsApp\'tan döneriz. Onayınız olmadan baskıya geçilmez.</p>'+
 '<div class="kte-onizle"><figure><span class="kte-filigran"><img data-on alt="Ön yüz önizleme" draggable="false"></span><figcaption>Ön yüz</figcaption></figure><figure><span class="kte-filigran"><img data-arka alt="Arka yüz önizleme" draggable="false"></span><figcaption>Arka yüz</figcaption></figure></div>'+
 '<form class="kte-form" novalidate><div class="kte-sira"><label class="kte-a"><span>Ad soyad *</span><input name="ad_soyad" required autocomplete="name" value="'+esc(f.ad_soyad)+'"></label><label class="kte-a"><span>Telefon (WhatsApp) *</span><input name="telefon" type="tel" required autocomplete="tel" placeholder="0555 123 45 67" value="'+esc(f.telefon)+'"></label></div>'+
 '<div class="kte-sira"><label class="kte-a"><span>Firma (isteğe bağlı)</span><input name="firma" autocomplete="organization" value="'+esc(f.firma)+'"></label><label class="kte-a"><span>Adet</span><select name="adet">'+['1000','2000','5000'].map(function(a){return'<option'+(f.adet==a?' selected':'')+'>'+a+'</option>'}).join('')+'</select></label></div>'+
 '<label class="kte-a"><span>Notunuz (isteğe bağlı)</span><textarea name="not" rows="2" placeholder="Ör. logoyu biraz büyütün, arka yüz olmasın">'+esc(f.not)+'</textarea></label>'+
 '<input name="hp" tabindex="-1" autocomplete="off" class="kte-hp" aria-hidden="true">'+
 '<p class="kte-durum" role="status"></p><button type="submit" class="kte-birincil kte-tam">Gönder · '+esc(URUN[S.urun].ad)+'</button></form>');
 var t0=Date.now(),cikti={};Promise.all([yuzCiz(S.yuz.on),yuzCiz(S.yuz.arka)]).then(function(r){cikti.on=r[0];cikti.arka=r[1];var m=$('.kte-modal');if(!m.querySelector('[data-on]'))return;m.querySelector('[data-on]').src=r[0].onizle;m.querySelector('[data-arka]').src=r[1].onizle;if(r[1].bos)m.querySelector('[data-arka]').parentNode.querySelector('figcaption').textContent='Arka yüz boş (tek yön basılır)'});
 $('.kte-form').addEventListener('submit',function(e){e.preventDefault();var fm=e.target,v={};['ad_soyad','telefon','firma','adet','not','hp'].forEach(function(k){v[k]=(fm.elements[k].value||'').trim()});
  var du=fm.querySelector('.kte-durum');if(v.ad_soyad.length<2){du.textContent='Lütfen adınızı ve soyadınızı yazın.';return}if(telNorm(v.telefon).length!=12){du.textContent='Lütfen geçerli bir telefon numarası yazın (0555 123 45 67).';return}
  if(!cikti.on){du.textContent='Önizleme hazırlanıyor, bir saniye sonra tekrar deneyin.';return}
  S.form={ad_soyad:v.ad_soyad,telefon:v.telefon,firma:v.firma,adet:v.adet};kaydet();
  var btn=fm.querySelector('button[type=submit]');btn.disabled=true;du.textContent='Gönderiliyor…';
  if(!API)return yedek(v,cikti,'');
  var fd=new FormData();fd.append('ad_soyad',v.ad_soyad);fd.append('telefon',v.telefon);fd.append('firma',v.firma);fd.append('not',v.not);fd.append('urun',S.urun);fd.append('adet',v.adet);fd.append('hp',v.hp);fd.append('ts',String(t0));
  fd.append('tasarim_json',jsonHafif({surum:1,urun:S.urun,on:S.yuz.on,arka:S.yuz.arka}));fd.append('on_png',blob(cikti.on.png),'on.png');fd.append('arka_png',blob(cikti.arka.png),'arka.png');
  fd.append('on_svg',new Blob([cikti.on.svg],{type:'image/svg+xml'}),'on.svg');fd.append('arka_svg',new Blob([cikti.arka.svg],{type:'image/svg+xml'}),'arka.svg');orijinal.slice(-5).forEach(function(d){fd.append('logolar[]',d,d.name)});
  fetch(API,{method:'POST',body:fd,credentials:'omit'}).then(function(r){return r.json().catch(function(){return{ok:false}}).then(function(j){j.status=r.status;return j})}).then(function(j){if(j.ok&&j.talep_no){basari(v,j.talep_no)}else yedek(v,cikti,j.hata||('Sunucu yanıtı: '+j.status))}).catch(function(){yedek(v,cikti,'Bağlantı kurulamadı')})});
}
function jsonHafif(d){var s=JSON.stringify(d);if(s.length<1.8e6)return s;var k=JSON.parse(s);['on','arka'].forEach(function(y){(k[y]&&k[y].objects||[]).forEach(function(o){if(o.type&&o.type.toLowerCase()=='image'&&o.src&&o.src.length>2e5)o.src='[logolar[] icinde: '+((o.ks&&o.ks.ad)||'gorsel')+']'})});return JSON.stringify(k)}
function olcum(){try{window.fbq&&fbq('trackCustom','KartvizitTasarimGonderildi',{urun:S.urun})}catch(e){}try{window.gtag&&gtag('event','kartvizit_tasarim_gonderildi',{urun:S.urun})}catch(e){}}
function basari(v,no){olcum();var msg='Merhabalar, kartvizit tasarım aracından tasarımımı gönderdim. Talep no: '+no+' ('+URUN[S.urun].ad+', '+v.adet+' adet)';
 modal('<h3>Tasarımınız ulaştı</h3><p>Talep numaranız: <b>'+esc(no)+'</b></p><p class="kte-k">Mesai saatlerinde kısa sürede WhatsApp\'tan size dönüyoruz. Beklemek istemezseniz şimdi yazabilirsiniz.</p><a class="kte-birincil kte-tam kte-wa" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'">WhatsApp\'tan yazın</a>')}
function yedek(v,cikti,neden){var msg='Merhabalar, kartvizit tasarım aracında tasarımımı hazırladım ama gönderemedim. ('+URUN[S.urun].ad+', '+v.adet+' adet, '+v.ad_soyad+')';
 modal('<h3>Tasarımınız şu an gönderilemedi</h3>'+(neden?'<p class="kte-k">'+esc(neden)+'</p>':'')+'<p>Tasarımınız bu cihazda kayıtlı, kaybolmadı. Birkaç dakika sonra tekrar deneyin ya da WhatsApp\'tan bize yazın; ekibimiz yardımcı olsun.</p><div class="kte-dugmeler kte-yazili" style="margin-top:14px"><button type="button" class="kte-birincil" data-is="gonder">Tekrar dene</button><a class="kte-birincil kte-wa" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'">WhatsApp\'tan yazın</a></div>')}

/* ---------- olaylar ---------- */
R.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!R.contains(b))return;var d=b.dataset;
 if(d.urun){S.urun=d.urun;dugmeler();kilavuz();kaydet();return}
 if(d.yuz)return yuzDegis(d.yuz);
 if(d.panel)return cekmece(d.panel);
 if(d.sablon!=null)return sablonUygula(+d.sablon);
 if(d.metin){var m={baslik:['Başlık',{fontSize:56,fontWeight:'700',width:500}],alt:['Alt başlık',{fontSize:34,width:440}],metin:['Metin yazın',{fontSize:26,width:400}]}[d.metin];var t=metin(m[0],m[1]);t.set({left:(W-t.width)/2,top:H/2-30});return ekle(t)}
 if(d.iletisim){var x=ILETISIM.filter(function(i){return i[0]==d.iletisim})[0],y=GUV+20+((c.getObjects().filter(function(o){return o.ks&&o.ks.tur=='ikon'}).length)%7)*50;var st=iletisimSatiri(x[0],x[2],GUV+10,y);iz();st.forEach(function(o){c.add(o)});c.setActiveObject(st[1]);c.requestRenderAll();kaydet();gecmisDugme();ozellik();return}
 if(d.sekil){var s;if(d.sekil=='rect')s=new F.Rect({width:240,height:140,fill:'#F28F1D'});if(d.sekil=='yuvarlak')s=new F.Rect({width:240,height:140,rx:24,ry:24,fill:'#F28F1D'});if(d.sekil=='daire')s=new F.Circle({radius:80,fill:'#F28F1D'});
  if(d.sekil=='cizgi')s=new F.Line([0,0,300,0],{stroke:'#1e2023',strokeWidth:3});if(d.sekil=='serit')s=new F.Rect({width:W,height:90,fill:'#F28F1D',left:0,top:H-90});if(d.sekil=='logoyer')s=logoYer(W/2,H/2,240,150);
  s.ks=s.ks||{tur:'sekil'};if(d.sekil!='serit'&&d.sekil!='logoyer')s.set({left:(W-s.getScaledWidth())/2,top:(H-s.getScaledHeight())/2});return ekle(s)}
 if(d.renk)return renkVer(d.hedef,d.renk);
 if(d.hiza)return(uygula(function(x){x.set('textAlign',d.hiza)}),ozellik());
 if(d.yer)return yerlestir(d.yer);
 if(d.p=='kalin')return(uygula(function(x){if(x.type=='textbox')x.set('fontWeight',x.fontWeight=='700'||x.fontWeight=='bold'?'400':'700')}),ozellik());
 if(d.p=='italik')return(uygula(function(x){if(x.type=='textbox')x.set('fontStyle',x.fontStyle=='italic'?'normal':'italic')}),ozellik());
 if(d.p=='buyuk')return uygula(function(x){if(x.type=='textbox'){var u=x.text.toLocaleUpperCase('tr-TR');x.set('text',u==x.text?x.text.toLocaleLowerCase('tr-TR'):u)}});
 if(d.k=='sil')return sil();if(d.k=='kopya')return kopya();
 if(d.k=='one')return uygula(function(x){c.bringObjectForward(x)});if(d.k=='arkaya')return uygula(function(x){c.sendObjectBackwards(x)});
 if(d.k=='kilit'){uygula(function(x){kilitle(x,!(x.ks&&x.ks.kilit))});return ozellik()}
 var is=d.is;
 if(is=='geri')return geri();if(is=='ileri')return ileri();
 if(is=='logo'){degisecek=null;return $('.kte-dosya').click()}
 if(is=='logodegis'){degisecek=aktif();return $('.kte-dosya').click()}
 if(is=='qrekle'){var tur=$('[data-qr="tur"]').value,ic=qrIcerik(tur,$('[data-qr="veri"]').value);if(!ic)return uyar('QR kod içeriğini yazın.');var q;try{q=qrNesne(ic,'#111111',220)}catch(er){return uyar('Bu içerik QR için çok uzun.')}q.set({left:W-GUV-230,top:(H-220)/2});return ekle(q)}
 if(is=='temizle'){if(!confirm('Bu yüzdeki her şey silinsin mi?'))return;iz();c.clear();c.backgroundColor='#ffffff';c.requestRenderAll();kaydet();gecmisDugme();return ozellik()}
 if(is=='gonder'){var bosmu=!(S.yuz.on&&S.yuz.on.objects&&S.yuz.on.objects.length)&&!c.getObjects().length;if(bosmu)return uyar('Önce bir şablon seçin ya da tasarımınıza öğe ekleyin.');return gonderPencere()}
 if(is=='kapat')return kapat();
});
R.addEventListener('change',function(e){var el=e.target;
 if(el.classList.contains('kte-dosya')){var f=el.files[0];el.value='';if(f)gorselEkle(f);return}
 if(el.type=='color'&&el.dataset.hedef)return renkVer(el.dataset.hedef,el.value);
 var p=el.dataset.p;if(!p)return;
 if(p=='fontFamily'){var ff=el.value;fontYukle(ff).then(function(){uygula(function(x){if(x.type=='textbox'){x.set('fontFamily',ff);x.initDimensions&&x.initDimensions()}})});return}
 var n=parseFloat(el.value);if(isNaN(n))return;
 if(p=='pt')return uygula(function(x){if(x.type=='textbox')x.set('fontSize',Math.round(n*3.528*10)/10)});
 if(p=='opacity')return uygula(function(x){x.set('opacity',n/100)});
 if(p=='rx')return uygula(function(x){if(x.type=='rect')x.set({rx:n,ry:n})});
 uygula(function(x){x.set(p,n)})});
R.addEventListener('input',function(e){var el=e.target;if(el.type=='range'&&el.dataset.p=='opacity'){var o=aktif();if(o){o.set('opacity',el.value/100);c.requestRenderAll()}}});
$('.kte-modal').addEventListener('click',function(e){if(e.target===e.currentTarget)kapat()});R.addEventListener('contextmenu',function(e){if(e.target.closest('.kte-kart,.kte-onizle'))e.preventDefault()});
document.addEventListener('keydown',function(e){if(!R.isConnected)return;var t=e.target,yaz=/INPUT|TEXTAREA|SELECT/.test(t.tagName)||t.isContentEditable,o=aktif();if(o&&o.isEditing)return;
 if(e.key=='Escape'&&!$('.kte-modal').hidden)return kapat();if(yaz)return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='z'){if(!R.contains(document.activeElement)&&document.activeElement!==document.body)return;e.preventDefault();return e.shiftKey?ileri():geri()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='y'){e.preventDefault();return ileri()}
 if(!o)return;
 if(e.key=='Delete'||e.key=='Backspace'){e.preventDefault();return sil()}
 var a={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(a){e.preventDefault();var s=e.shiftKey?10:2;o.set({left:o.left+a[0]*s,top:o.top+a[1]*s});o.setCoords();c.requestRenderAll();clearTimeout(o._kt);o._kt=setTimeout(degisti,400)}});

/* ---------- başlat ---------- */
dugmeler();olcek();
var ilk=S.yuz[S.aktif];
if(!S.yuz.on&&!S.yuz.arka){var t0=sablonlar()[0];['on','arka'].forEach(function(y){var d=t0[y](),sc=new F.StaticCanvas(document.createElement('canvas'),{width:W,height:H,backgroundColor:d.bg});d.o.forEach(function(o){sc.add(o)});S.yuz[y]=sc.toObject(DIS);sc.dispose()});ilk=S.yuz[S.aktif]}
yukle(ilk).then(function(){kaydet();gecmisDugme()});
if(window.matchMedia&&matchMedia('(max-width:760px)').matches)setTimeout(function(){uyar('Editör bilgisayarda daha rahat kullanılır; telefonda da tasarlayabilirsiniz.')},800);
window.KTE={canvas:c,durum:S,yuzCiz:yuzCiz};
})();
