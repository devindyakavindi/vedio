/* ---------- sample artwork: drawn scenes, 1600 x 900 ---------- */
const SC={
 grad(c,y0,y1,...s){const g=c.createLinearGradient(0,y0,0,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g},
 path(c,f,p){c.fillStyle=f;c.beginPath();p(c);c.fill()},
 sea(c,t){c.fillStyle=SC.grad(c,0,560,'#48627c','#d98f73','#f8cf9a');c.fillRect(0,0,1600,900);
  c.fillStyle='#fff0c8';c.beginPath();c.arc(980,500-t*2,74,0,7);c.fill();
  SC.path(c,'#8a7f8a',c=>{c.moveTo(0,560);c.lineTo(0,430);c.bezierCurveTo(200,400,330,470,460,500);c.bezierCurveTo(560,520,620,548,700,560)});
  c.fillStyle=SC.grad(c,560,900,'#c98d78','#37566b','#152c3d');c.fillRect(0,560,1600,340);
  for(let i=0;i<46;i++){const y=566+i*i*.155,w=(40+i*5)*(1+.5*Math.sin(t*1.3+i*2.1)),x=980+Math.sin(t*.8+i*1.7)*(8+i*1.6);c.fillStyle=`rgba(255,226,170,${.75-i*.013})`;c.fillRect(x-w/2,y,w,1.5+i*.13)}
  const b=Math.sin(t)*4,x=470+t*7;SC.path(c,'#13212c',c=>{c.moveTo(x-90,640+b);c.quadraticCurveTo(x,690+b,x+105,630+b);c.lineTo(x+80,672+b);c.quadraticCurveTo(x,700+b,x-66,676+b)});c.fillRect(x-4,520+b,6,130);SC.path(c,'#ece0cb',c=>{c.moveTo(x+6,526+b);c.quadraticCurveTo(x+86,590+b,x+78,628+b);c.lineTo(x+6,634+b)});
  SC.path(c,'#101c25',c=>{c.moveTo(0,900);c.lineTo(0,770);c.bezierCurveTo(180,750,300,830,560,860);c.lineTo(700,900)})},
 light(c,t){c.fillStyle=SC.grad(c,0,700,'#132540','#3e4f74','#c47b72');c.fillRect(0,0,1600,900);
  for(let i=0;i<60;i++){c.fillStyle=`rgba(255,255,255,${.3+.3*Math.sin(t*2+i)})`;c.fillRect(i*271%1600,i*97%330,2.4,2.4)}
  const a=Math.cos(t*.9),L=1500*a,s=70+90*Math.abs(a),g=c.createLinearGradient(1090,0,1090+L,0);g.addColorStop(0,'rgba(255,240,190,.75)');g.addColorStop(1,'rgba(255,240,190,0)');SC.path(c,g,c=>{c.moveTo(1090,252);c.lineTo(1090+L,250-s);c.lineTo(1090+L,250+s);c.lineTo(1090,268)});
  c.fillStyle=SC.grad(c,640,900,'#6e5a6d','#1b2b40');c.fillRect(0,650,1600,250);
  SC.path(c,'#1a2233',c=>{c.moveTo(620,900);c.bezierCurveTo(760,760,850,690,1000,672);c.bezierCurveTo(1200,650,1400,690,1600,640);c.lineTo(1600,900)});
  SC.path(c,'#e9ddcf',c=>{c.moveTo(1022,690);c.lineTo(1048,320);c.lineTo(1132,320);c.lineTo(1158,690)});
  SC.path(c,'#8c7f8b',c=>{c.moveTo(1100,690);c.lineTo(1100,320);c.lineTo(1132,320);c.lineTo(1158,690)});
  c.fillStyle='#a63d33';c.fillRect(1036,470,108,70);c.fillStyle='#722b2b';c.fillRect(1101,470,46,70);
  c.fillStyle='#20283a';c.fillRect(1026,300,128,20);c.fillRect(1050,214,80,10);for(let x=1052;x<1132;x+=19)c.fillRect(x,220,4,82);
  c.fillStyle='#fff3c4';c.beginPath();c.arc(1090,260,24+4*Math.abs(Math.sin(t*.9)),0,7);c.fill();
  SC.path(c,'#20283a',c=>{c.moveTo(1040,216);c.quadraticCurveTo(1090,150,1140,216)});c.fillRect(1087,150,6,30);
  c.fillStyle='#d8cabb';c.fillRect(1180,610,150,76);SC.path(c,'#4a3f4f',c=>{c.moveTo(1168,612);c.lineTo(1200,566);c.lineTo(1312,566);c.lineTo(1344,612)});c.fillStyle='#ffd98a';c.fillRect(1225,632,30,30)},
 keeper(c,t){c.fillStyle=SC.grad(c,0,900,'#4b443c','#2b2724');c.fillRect(0,0,1600,900);
  c.fillStyle='#d7dfdc';c.fillRect(120,110,390,470);c.fillStyle='#8fa7ad';c.fillRect(120,390,390,190);c.fillStyle='#6b5b49';c.fillRect(305,110,18,470);c.fillRect(120,330,390,14);c.lineWidth=26;c.strokeStyle='#6b5b49';c.strokeRect(120,110,390,470);
  SC.path(c,'rgba(222,228,220,.12)',c=>{c.moveTo(520,110);c.lineTo(1600,420);c.lineTo(1600,900);c.lineTo(620,900)});
  c.fillStyle='#5f4e3b';c.fillRect(1250,250,300,14);['#8b4638','#45646a','#a58a55','#6d6f54','#39464d'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(1268+i*50,140+i%3*14,40,110-i%3*14)});
  const b=Math.sin(t*1.6)*3;
  SC.path(c,'#26333c',c=>{c.moveTo(640,900);c.bezierCurveTo(650,680,790,640,880,625+b);c.lineTo(1010,625+b);c.bezierCurveTo(1130,650,1240,690,1250,900)});
  SC.path(c,'#3d505a',c=>{c.moveTo(640,900);c.bezierCurveTo(650,680,790,640,880,625+b);c.lineTo(920,625+b);c.bezierCurveTo(840,700,800,800,800,900)});
  c.fillStyle='#9a6d52';c.fillRect(885,540+b,115,110);
  c.fillStyle='#b98666';c.beginPath();c.ellipse(940,440+b,108,140,0,0,7);c.fill();
  SC.path(c,'#8e6049',c=>{c.moveTo(960,302+b);c.bezierCurveTo(1070,320+b,1070,540+b,950,580+b);c.bezierCurveTo(1000,500+b,1000,380+b,960,302+b)});
  SC.path(c,'#d9d3c8',c=>{c.moveTo(838,470+b);c.bezierCurveTo(850,640+b,1030,650+b,1046,470+b);c.bezierCurveTo(1010,520+b,960,505+b,935,508+b);c.bezierCurveTo(900,508+b,860,520+b,838,470+b)});
  c.fillStyle='#6d4436';c.fillRect(900,530+b,64,5+4*Math.abs(Math.sin(t*5)));
  c.fillStyle='#2a1d18';const e=t%4<.14?2:9;c.fillRect(888,425+b,18,e);c.fillRect(968,425+b,18,e);c.fillStyle='#d9d3c8';c.fillRect(878,402+b,36,8);c.fillRect(960,402+b,36,8);
  SC.path(c,'#a3714f',c=>{c.moveTo(934,430+b);c.lineTo(914,488+b);c.lineTo(946,490+b)});
  SC.path(c,'#1d2830',c=>{c.moveTo(826,376+b);c.bezierCurveTo(820,240+b,1060,240+b,1054,376+b);c.quadraticCurveTo(940,340+b,826,376+b)});SC.path(c,'#141c22',c=>{c.moveTo(812,380+b);c.quadraticCurveTo(930,334+b,1010,366+b);c.quadraticCurveTo(910,366+b,812,392+b)})},
 lens(c,t){c.fillStyle=SC.grad(c,0,900,'#1d2422','#39352a');c.fillRect(0,0,1600,900);c.save();c.translate(800,450);
  for(let i=11;i>=0;i--){const r=70+i*36;c.fillStyle=i%2?'#6f9a94':'#9cc4b8';c.beginPath();c.arc(0,0,r,0,7);c.fill();c.lineWidth=5;c.strokeStyle='#2c4441';c.stroke();
   for(let k=0;k<3;k++){const a=t*.5*(i%2?1:-.6)+k*2.1+i*.4;c.lineWidth=15;c.strokeStyle='rgba(255,247,214,.62)';c.beginPath();c.arc(0,0,r-14,a,a+.55);c.stroke()}}
  const g=c.createRadialGradient(0,0,8,0,0,210);g.addColorStop(0,'#fffdf0');g.addColorStop(.35,'#ffe49a');g.addColorStop(1,'rgba(255,220,130,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,210,0,7);c.fill();c.restore();
  c.fillStyle='#7f6337';for(const x of[250,1310]){c.fillRect(x,0,40,900);c.fillStyle='#a88549';c.fillRect(x,0,12,900);c.fillStyle='#7f6337'}c.fillRect(0,850,1600,50);c.fillRect(0,0,1600,34)},
 boats(c,t){c.fillStyle=SC.grad(c,0,520,'#c9c6bd','#efece2');c.fillRect(0,0,1600,900);c.fillStyle='#a5a59f';c.fillRect(0,470,1600,130);
  for(let i=0;i<9;i++){c.fillStyle='rgba(255,255,255,.5)';c.fillRect((i*230+t*14)%1700-100,490+i*11,170,3)}
  SC.path(c,'#8d877a',c=>{c.moveTo(0,590);c.quadraticCurveTo(800,540,1600,610);c.lineTo(1600,900);c.lineTo(0,900)});
  [[330,640,1],[780,600,.72],[1220,680,1.15]].forEach(([x,y,s])=>{c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.05);SC.path(c,'#6b655a',c=>{c.ellipse(0,100,260,18,0,0,7)});c.fillStyle='#4b463e';c.fillRect(-8,-330,12,340);c.lineWidth=3;c.strokeStyle='#5d574d';c.beginPath();c.moveTo(-230,-10);c.lineTo(-2,-325);c.lineTo(235,-30);c.stroke();SC.path(c,'#38342e',c=>{c.moveTo(-250,-30);c.quadraticCurveTo(0,40,265,-55);c.quadraticCurveTo(190,95,60,98);c.lineTo(-110,98);c.quadraticCurveTo(-220,80,-250,-30)});c.lineWidth=7;c.strokeStyle='#d5cfc0';c.beginPath();c.moveTo(-243,-8);c.quadraticCurveTo(0,62,256,-30);c.stroke();c.restore()});
  [[600,720],[650,712],[980,740]].forEach(([x,y])=>{c.fillStyle='#2b2823';c.beginPath();c.arc(x,y-118,15,0,7);c.fill();c.fillRect(x-19,y-102,38,60);c.fillRect(x-15,y-44,12,48);c.fillRect(x+3,y-44,12,48);c.fillRect(x-22,y-130,44,6)})}
};
