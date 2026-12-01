(function(){
var K="compras:tema";
var DEFC={ac:"#169B62",ac2:"#FF883E",bg:"#f4f8f3",tx:"#2d3b33"};
function hex(h){h=h.replace("#","");if(h.length===3)h=h.split("").map(function(c){return c+c}).join("");return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function mix(a,b,t){var x=hex(a),y=hex(b);return"#"+[0,1,2].map(function(i){var v=Math.round(x[i]*(1-t)+y[i]*t);return(v<16?"0":"")+v.toString(16)}).join("")}
function lum(h){var c=hex(h).map(function(v){return v/255});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
var T={
 irlanda:{n:"Irlanda",e:"🇮🇪",ac:"#169B62",ac2:"#FF883E",bg:"#f4f8f3",card:"#ffffff",tx:"#2d3b33",mut:"#6f7f75",bd:"#dce8de",bad:"#d64545",ok:"#169B62",acx:"#ffffff",hx:"#ffffff",hdr:"linear-gradient(135deg,#169B62 0%,#12a368 55%,#FF883E 135%)",btn:"linear-gradient(135deg,#169B62,#12a368)"},
 brasil:{n:"Brasil",e:"🇧🇷",ac:"#009C3B",ac2:"#FFDF00",bg:"#f4faf5",card:"#ffffff",tx:"#1f3a2a",mut:"#6a8574",bd:"#dbeadf",bad:"#d64545",ok:"#009C3B",acx:"#ffffff",hx:"#ffffff",hdr:"linear-gradient(135deg,#009C3B 0%,#009C3B 45%,#002776 140%)",btn:"linear-gradient(135deg,#009C3B,#007a2e)"},
 vivo:{n:"Cores vivas",e:"🌈",ac:"#7c3aed",ac2:"#ff2d95",bg:"#fff6fb",card:"#ffffff",tx:"#3b2552",mut:"#8d78a6",bd:"#f1dcef",bad:"#e11d48",ok:"#16a34a",acx:"#ffffff",hx:"#ffffff",hdr:"linear-gradient(135deg,#7c3aed,#ff2d95 60%,#ff8a00 135%)",btn:"linear-gradient(135deg,#7c3aed,#ff2d95)"},
 pastel:{n:"Pastel",e:"🍬",ac:"#7fa8d8",ac2:"#f2a7c3",bg:"#fbf7f4",card:"#fffdfb",tx:"#5a5f76",mut:"#9b9fb3",bd:"#eee6df",bad:"#d98a8a",ok:"#5fa88c",acx:"#2e3a58",hx:"#2e3a58",hdr:"linear-gradient(135deg,#bfd8f2,#f6c9da)",btn:"linear-gradient(135deg,#a9c8ea,#f2b6cc)"},
 oceano:{n:"Oceano",e:"🌊",ac:"#0e7490",ac2:"#38bdf8",bg:"#eef7fa",card:"#ffffff",tx:"#1e3a46",mut:"#6a8896",bd:"#d5e8ee",bad:"#d64545",ok:"#0e7490",acx:"#ffffff",hx:"#ffffff",hdr:"linear-gradient(135deg,#0e7490,#38bdf8)",btn:"linear-gradient(135deg,#0e7490,#1b95b8)"},
 noite:{n:"Noite",e:"🌙",dark:true,ac:"#34d399",ac2:"#38bdf8",bg:"#0f1419",card:"#172029",tx:"#dbe4ee",mut:"#8795a6",bd:"#263241",bad:"#f08a8a",ok:"#34d399",acx:"#06231c",hx:"#e9fff6",hdr:"linear-gradient(135deg,#0f3d3a,#123a5c)",btn:"linear-gradient(135deg,#34d399,#2bb3a0)",sh:"none"},
 classico:{n:"Clássico suave",e:"🍃",ac:"#5f8f80",ac2:"#7aa899",bg:"#f1efe9",card:"#f8f7f3",tx:"#57554f",mut:"#8c897f",bd:"#e4e1d7",bad:"#b86a5c",ok:"#5f8f80",acx:"#ffffff",hx:"#f4f8f6",hdr:"linear-gradient(135deg,#7aa899,#5f8f80)",btn:"linear-gradient(135deg,#7aa899,#5f8f80)"}
};
function build(id,c){
  if(id!=="custom")return T[id]||T.irlanda;
  c=c||DEFC;var dark=lum(c.bg)<.4;
  return{n:"Personalizado",e:"🎨",dark:dark,ac:c.ac,ac2:c.ac2,bg:c.bg,card:dark?mix(c.bg,"#ffffff",.07):mix(c.bg,"#ffffff",.65),tx:c.tx,mut:mix(c.tx,c.bg,.45),bd:mix(c.bg,c.tx,.14),bad:dark?"#f09283":"#c4493a",ok:c.ac,acx:lum(c.ac)>.55?"#1d1d1b":"#ffffff",hx:lum(mix(c.ac,c.ac2,.5))>.55?"#1d1d1b":"#ffffff",hdr:"linear-gradient(135deg,"+c.ac+","+c.ac2+")",btn:"linear-gradient(135deg,"+c.ac+","+c.ac2+")",sh:dark?"none":""};
}
function ler(){try{var j=JSON.parse(localStorage.getItem(K)||"{}");var c=Object.assign({},DEFC,j.c||{});return{id:j.id&&(T[j.id]||j.id==="custom")?j.id:"irlanda",c:c}}catch(e){return{id:"irlanda",c:Object.assign({},DEFC)}}}
function aplicar(){
  var s=ler(),t=build(s.id,s.c),r=document.documentElement.style;
  ["ac","ac2","bg","card","tx","mut","bd","bad","ok","acx","hx","hdr","btn"].forEach(function(k){r.setProperty("--"+k,t[k])});
  r.setProperty("--sh",t.sh!==undefined&&t.sh!==""?t.sh:"0 1px 6px rgba(60,55,40,.05)");
  r.colorScheme=t.dark?"dark":"light";
  var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t.ac);
}
function salvar(id,c){try{localStorage.setItem(K,JSON.stringify({id:id,c:c}))}catch(e){}aplicar()}
window.TEMAS=T;window.temaLer=ler;window.temaSalvar=salvar;window.temaAplicar=aplicar;window.temaBuild=build;
aplicar();
document.addEventListener("DOMContentLoaded",aplicar);
})();
