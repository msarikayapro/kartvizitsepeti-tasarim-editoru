const fs=require('fs'),nm=process.env.NODE_MODULES||'';
const {minify}=require(nm+'terser'),csso=require(nm+'csso');
let lib=fs.readFileSync('src/qrcode-generator.js','utf8');lib=lib.slice(0,lib.lastIndexOf('(function (factory)'));
const css=csso.minify(fs.readFileSync('src/style.css','utf8')).css;
const src='(function(){'+lib+'\nwindow.KTE_QR=qrcode;})();\n(function(){if(!document.getElementById("kte-css")){var a=document.createElement("style");a.id="kte-css";a.textContent='+JSON.stringify(css)+';document.head.appendChild(a)}})();\n'+fs.readFileSync('src/app.js','utf8');
minify(src,{compress:true,mangle:true,format:{comments:false}}).then(r=>{fs.writeFileSync('dist/kte.min.js','/*! Kartvizit Sepeti Kartvizit Tasarım Editörü v0.1.0 · MIT · https://github.com/msarikayapro/kartvizitsepeti-tasarim-editoru · İçerir: qrcode-generator (c) Kazuhiko Arase, MIT · Gerektirir: Fabric.js 6 (MIT) */\n'+r.code+'\n');console.log(fs.statSync('dist/kte.min.js').size)});
