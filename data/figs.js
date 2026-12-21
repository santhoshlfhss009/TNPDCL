/* Inline SVG diagrams for deep lessons (theme-aware: uses currentColor) */
window.FIG=(function(){
var A='<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor" stroke="none"/></marker></defs>';
function S(w,h,b){return '<svg class="fig" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg" role="img" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" font-size="13">'+A+b+'</svg>'}
function T(x,y,s,a,c){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" fill="'+(c||'currentColor')+'" stroke="none">'+s+'</text>'}
function L(x1,y1,x2,y2,x){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" '+(x||'')+'/>'}
function AR(x1,y1,x2,y2,c){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" marker-end="url(#ah)" '+(c?'stroke="'+c+'" ':'')+'/>'}
function RES(x,y){return '<path d="M'+x+' '+y+' l8 0 l6 -10 l12 20 l12 -20 l12 20 l6 -10 l8 0"/>'}   /* ends at x+64 */
function RESV(x,y){return '<g transform="translate('+x+' '+y+') rotate(90)">'+RES(0,0)+'</g>'}   /* ends at y+64 */
function BAT(x,y){return L(x-14,y,x+14,y)+L(x-8,y+12,x+8,y+12,'stroke-width="4"')}
function BULB(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="18"/>'+L(x-12,y-12,x+12,y+12)+L(x-12,y+12,x+12,y-12)}
var C1='#d97706',C2='#2563eb',C3='#dc2626',C4='#16a34a';
var F={};
F.atom=function(){var e='';for(var i=0;i<9;i++){var x=40+Math.random()*0+ (i%5)*50+20,y=70+Math.floor(i/5)*50+(i%2)*10;e+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+C2+'" stroke="none"/>'+AR(x+8,y,x+24,y,C2)}
 return S(320,180,'<rect x="10" y="30" width="300" height="110" rx="12"/>'+'<circle cx="60" cy="50" r="10" fill="'+C3+'" stroke="none"/>'+'<circle cx="160" cy="125" r="10" fill="'+C3+'" stroke="none"/>'+'<circle cx="260" cy="50" r="10" fill="'+C3+'" stroke="none"/>'+e+T(160,20,'Metal wire: fixed + ions (red), free electrons (blue) drifting')+T(160,165,'Free electrons drift towards the + terminal','middle'))};
F.basic=function(){return S(320,190,
 L(40,30,40,72)+L(28,72,52,72)+L(34,84,46,84,'stroke-width="5"')+L(40,84,40,150)+T(62,76,'+','start',C3)+T(62,92,'−','start',C2)+T(18,80,'12 V','end')+
 L(40,30,110,30)+L(110,30,140,14)+L(150,30,260,30)+'<circle cx="110" cy="30" r="3" fill="currentColor"/><circle cx="150" cy="30" r="3" fill="currentColor"/>'+T(130,10,'switch')+
 L(260,30,260,62)+BULB(260,80)+L(260,98,260,150)+L(260,150,40,150)+
 AR(170,48,230,48,C1)+T(200,64,'I (conventional)','middle',C1)+AR(230,134,160,134,C2)+T(195,128,'electrons','middle',C2)+T(150,176,'Conventional current flows + → − outside the source; electrons move the opposite way'))};
F.analogy=function(){return S(340,190,
 '<rect x="20" y="25" width="60" height="50" rx="4"/>'+T(50,55,'Tank')+T(50,95,'height h','middle')+T(50,110,'= pressure','middle')+L(80,60,160,60)+L(80,75,160,75)+'<rect x="115" y="62" width="18" height="12" fill="currentColor" stroke="none" opacity=".5"/>'+AR(100,50,150,50,C2)+T(120,40,'flow','middle',C2)+T(124,92,'narrow pipe = R','middle')+
 T(170,100,'⇔','middle')+
 '<rect x="200" y="25" width="30" height="50" rx="4"/>'+BAT(215,36)+T(215,95,'battery','middle')+T(215,110,'= voltage V','middle')+L(230,60,310,60)+L(230,75,310,75)+RES(238,67).replace('<path','<path transform="translate(0 -7)"')+T(290,92,'resistor R','middle')+AR(250,48,300,48,C1)+T(270,40,'current I','middle',C1)+
 T(170,150,'Pressure ↔ Voltage    Water flow ↔ Current    Narrow pipe ↔ Resistance'))};
F.wire=function(){return S(320,150,'<ellipse cx="60" cy="70" rx="14" ry="30"/><path d="M60 40 H250 M60 100 H250"/><ellipse cx="250" cy="70" rx="14" ry="30"/>'+AR(75,70,235,70,C1)+T(155,62,'I','middle',C1)+'<line x1="60" y1="130" x2="250" y2="130" marker-start="url(#ah)" marker-end="url(#ah)"/>'+T(155,146,'length L')+T(34,70,'A','end')+T(155,25,'R = ρ L / A  (ρ = resistivity of the material)'))};
F.ohm=function(){return S(340,200,
 L(40,40,40,80)+BAT(40,80)+L(40,92,40,160)+L(40,40,120,40)+RES(120,40)+L(184,40,260,40)+L(260,40,260,160)+L(260,160,40,160)+
 T(152,28,'R')+AR(60,58,100,58,C1)+T(80,74,'I','middle',C1)+T(20,90,'V','end')+
 '<polygon points="290,50 330,50 310,18" fill="none"/>'+
 T(150,185,'V = I × R   →   I = V / R   →   R = V / I'))};
F.vi=function(){return S(340,210,
 AR(40,170,40,20)+AR(40,170,320,170)+T(325,188,'V','end')+T(24,24,'I','end')+
 L(40,170,260,50,'stroke="'+C2+'" stroke-width="3"')+T(215,50,'Ohmic: straight line','end',C2)+T(150,128,'slope = 1/R','start',C2)+
 '<path d="M40 170 C120 168 200 140 260 36" stroke="'+C3+'" stroke-width="3"/>'+T(250,100,'Diode / lamp','end',C3)+T(170,200,'Straight line through origin ⇒ Ohm’s law holds'))};
F.ptri=function(){return S(320,190,
 '<circle cx="110" cy="95" r="70"/>'+L(40,95,180,95)+L(110,95,110,25)+L(110,95,50,140)+L(110,95,170,140)+
 T(110,70,'P (W)')+T(58,120,'V')+T(160,120,'I')+T(78,150,'V', 'middle')+
 T(250,40,'P = V I','start',C1)+T(250,66,'P = I²R','start',C1)+T(250,92,'P = V²/R','start',C1)+T(250,128,'E = P × t','start',C2)+T(250,150,'1 kWh = 3.6 MJ','start',C2))};
F.series=function(){return S(340,180,
 L(30,40,30,70)+BAT(30,70)+L(30,82,30,140)+L(30,40,60,40)+RES(60,40)+RES(150,40).replace('l8 0 l6','l8 0 l6')+L(124,40,150,40)+L(214,40,300,40)+L(300,40,300,140)+L(300,140,30,140)+
 T(92,28,'R1')+T(182,28,'R2')+AR(230,60,280,60,C1)+T(255,78,'same I','middle',C1)+T(120,170,'Req = R1 + R2 ;  V = V1 + V2 ;  V1 = V·R1/(R1+R2)'))};
F.parallel=function(){return S(340,200,
 L(30,40,30,70)+BAT(30,70)+L(30,82,30,160)+L(30,40,300,40)+L(30,160,300,160)+
 L(130,40,130,60)+RESV(130,60)+L(130,124,130,160)+T(160,96,'R1','start')+
 L(230,40,230,60)+RESV(230,60)+L(230,124,230,160)+T(260,96,'R2','start')+
 L(300,40,300,40)+AR(80,56,110,56,C1)+T(78,50,'I','end',C1)+AR(138,70,138,98,C2)+AR(238,70,238,98,C2)+T(110,190,'same V across each ; I = I1 + I2 ; 1/Req = 1/R1 + 1/R2')) };
F.magnet=function(){var p='';for(var i=0;i<4;i++){var r=30+i*18;p+='<path d="M90 '+(90-r)+' C'+(90+r*1.6)+' '+(90-r)+' '+(230-r*1.6)+' '+(90-r)+' 230 '+(90-r)+'" opacity="0"/>'}
 return S(340,200,'<rect x="100" y="80" width="60" height="40" fill="'+C3+'" fill-opacity=".25"/><rect x="160" y="80" width="60" height="40" fill="'+C2+'" fill-opacity=".25"/>'+T(130,105,'N')+T(190,105,'S')+
 '<path d="M130 80 C130 20 190 20 190 80" marker-end="url(#ah)"/><path d="M120 80 C110 -5 200 -5 200 80" marker-end="url(#ah)" transform="translate(0 6)"/><path d="M130 120 C130 180 190 180 190 120" marker-start="url(#ah)"/><path d="M100 90 C40 90 40 130 100 112" opacity="0"/>'+
 T(160,192,'Field lines leave N, enter S (outside the magnet)')+T(160,15,'closer lines ⇒ stronger field B','middle'))};
F.induct=function(){return S(340,210,
 '<rect x="60" y="85" width="50" height="26" fill="'+C3+'" fill-opacity=".25"/><rect x="110" y="85" width="50" height="26" fill="'+C2+'" fill-opacity=".25"/>'+T(85,103,'N')+T(135,103,'S')+AR(55,98,20,98,C1)+T(36,84,'move','middle',C1)+
 '<path d="M190 70 q16 -16 16 0 q0 16 16 0 q0 -16 16 0 q0 16 16 0 q0 -16 16 0 q0 16 16 0"/>'+'<path d="M190 70 L190 40 L300 40 L300 70" opacity="0"/>'+
 L(190,70,190,150)+L(190,150,290,150)+L(290,150,290,70)+'<circle cx="240" cy="150" r="22" fill="var(--card,transparent)"/>'+T(240,155,'G')+T(240,125,'coil, N turns','middle')+
 T(170,190,'e = − N dΦ/dt    (Faraday)   — negative sign: Lenz’s law')+T(170,20,'Moving the magnet changes flux Φ through the coil ⇒ emf'))};
F.sine=function(){var p='M30 100',pts=[];for(var i=0;i<=100;i++){var x=30+i*2.8,y=100-60*Math.sin(i/100*2*Math.PI);pts.push((i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1))}
 return S(340,210,AR(20,100,330,100)+L(30,30,30,170)+'<path d="'+pts.join(' ')+'" stroke="'+C2+'" stroke-width="3"/>'+L(30,40,310,40,'stroke-dasharray="4 4" opacity=".6"')+T(26,44,'Vm','end')+L(170,100,170,100)+T(310,116,'T','end')+'<line x1="30" y1="190" x2="310" y2="190" marker-start="url(#ah)" marker-end="url(#ah)"/>'+T(170,184,'one period T = 1/f')+T(170,16,'v = Vm sin(ωt) ,  ω = 2πf ,  Vrms = Vm/√2 = 0.707 Vm'))};
F.three=function(){function w(ph,c){var a=[];for(var i=0;i<=100;i++){a.push((i?'L':'M')+(30+i*2.8).toFixed(1)+' '+(100-55*Math.sin(i/100*2*Math.PI-ph)).toFixed(1))}return '<path d="'+a.join(' ')+'" stroke="'+c+'" stroke-width="2.5"/>'}
 return S(340,210,AR(20,100,330,100)+L(30,30,30,170)+w(0,C3)+w(2*Math.PI/3,C2)+w(4*Math.PI/3,C4)+T(300,40,'R','end',C3)+T(300,56,'Y','end',C2)+T(300,72,'B','end',C4)+T(170,190,'Three voltages, 120° apart:  VL = √3 · Vph  (star)',null))};
F.node=function(){return S(320,190,'<circle cx="160" cy="95" r="6" fill="currentColor"/>'+AR(40,95,150,95,C1)+T(80,85,'I1 = 5 A','middle',C1)+AR(160,30,160,88,C1)+T(205,50,'I2 = 3 A (in)','middle',C1)+AR(168,95,280,95,C3)+T(240,85,'I3 (out)','middle',C3)+AR(160,102,160,165,C3)+T(205,150,'I4 = 2 A (out)','middle',C3)+T(160,183,'KCL: ΣI(in) = ΣI(out) → 5 + 3 = I3 + 2 → I3 = 6 A'))};
F.loop=function(){return S(340,210,
 L(40,40,40,70)+BAT(40,70)+L(40,82,40,160)+L(40,40,100,40)+RES(100,40)+L(164,40,300,40)+L(300,40,300,70)+RESV(300,70)+L(300,134,300,160)+L(300,160,40,160)+
 T(132,28,'R1 = 2 Ω')+T(325,105,'R2 = 4 Ω','end')+T(18,78,'12 V','end')+AR(190,60,250,60,C1)+T(220,78,'I','middle',C1)+
 T(170,190,'KVL: 12 − 2I − 4I = 0 → I = 2 A ; drops: 4 V and 8 V'))};
F.phasor=function(){return S(340,210,
 AR(60,150,300,150)+AR(60,150,60,20)+AR(60,150,250,60,C3)+AR(60,150,280,150,C2)+T(258,52,'V','start',C3)+T(285,148,'I','start',C2)+'<path d="M120 150 A60 60 0 0 0 112 122" stroke="'+C4+'"/>'+T(135,132,'φ','start',C4)+
 T(170,185,'RL series: V leads I by φ = tan⁻¹(XL/R)')+T(170,200,'Z = R + jXL = √(R² + XL²) ∠φ','middle'))};

F.atom=function(){var e='';var pts=[[60,80],[120,110],[180,75],[240,115],[290,85],[80,125],[200,125]];pts.forEach(function(p){e+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="'+C2+'" stroke="none"/>'+AR(p[0]-6,p[1],p[0]-24,p[1],C2)});
 return S(340,170,'<rect x="10" y="40" width="320" height="100" rx="12"/>'+'<circle cx="40" cy="60" r="9" fill="'+C3+'" stroke="none"/><circle cx="150" cy="100" r="9" fill="'+C3+'" stroke="none"/><circle cx="260" cy="60" r="9" fill="'+C3+'" stroke="none"/><circle cx="105" cy="55" r="9" fill="'+C3+'" stroke="none"/>'+e+T(170,22,'Metal: fixed + ions (red), free electrons (blue)')+T(170,160,'Electrons drift towards the + end'))};
F.basic=function(){return S(340,200,
 L(60,30,60,72)+L(48,72,72,72)+L(54,84,66,84,'stroke-width="5"')+L(60,84,60,160)+T(82,76,'+','start',C3)+T(82,94,'−','start',C2)+T(30,82,'12 V','end')+
 L(60,30,120,30)+L(120,30,150,14)+L(160,30,280,30)+'<circle cx="120" cy="30" r="3" fill="currentColor"/><circle cx="160" cy="30" r="3" fill="currentColor"/>'+T(140,10,'switch')+
 L(280,30,280,62)+BULB(280,80)+L(280,98,280,160)+L(280,160,60,160)+
 AR(180,50,240,50,C1)+T(210,68,'I (conventional)','middle',C1)+AR(240,144,180,144,C2)+T(210,138,'electrons','middle',C2)+T(170,188,'Current: + → − outside; electrons: opposite'))};
F.analogy=function(){return S(380,200,
 '<rect x="20" y="30" width="60" height="50" rx="4"/>'+T(50,60,'Tank')+L(80,70,170,70)+L(80,82,170,82)+'<rect x="115" y="70" width="14" height="12" fill="currentColor" stroke="none" opacity=".5"/>'+AR(95,56,160,56,C2)+T(128,46,'flow','middle',C2)+T(10,100,'height = pressure','start')+T(125,100,'narrow pipe','start')+
 T(190,76,'⇔')+
 L(230,50,230,62)+BAT(230,62)+L(230,74,230,100)+L(230,50,360,50)+RES(262,90).replace('d="M','d="M')+L(230,100,262,100)+L(326,100,360,100)+L(360,50,360,100)+AR(255,38,320,38,C1)+T(288,30,'current I','middle',C1)+T(230,120,'battery = voltage V')+T(294,120,'')+T(330,120,'R','start')+
 T(190,160,'pressure ↔ voltage    flow ↔ current')+T(190,180,'narrow pipe ↔ resistance'))};
F.ohm=function(){return S(340,190,
 L(50,40,50,80)+BAT(50,80)+L(50,92,50,150)+L(50,40,120,40)+RES(120,40)+L(184,40,280,40)+L(280,40,280,150)+L(280,150,50,150)+
 T(152,28,'R')+AR(200,58,250,58,C1)+T(225,76,'I','middle',C1)+T(30,88,'V','end')+T(165,178,'V = I R   |   I = V / R   |   R = V / I'))};
F.vi=function(){return S(340,210,
 AR(40,170,40,20)+AR(40,170,320,170)+T(322,188,'V','end')+T(30,24,'I','end')+
 L(40,170,260,50,'stroke="'+C2+'" stroke-width="3"')+T(170,70,'Ohmic: straight line','end',C2)+
 '<path d="M40 170 C150 168 220 140 270 36" stroke="'+C3+'" stroke-width="3"/>'+T(330,60,'Diode / lamp','end',C3)+T(170,200,'Straight line through origin: Ohm’s law holds'))};
F.ptri=function(){return S(340,190,
 '<polygon points="100,15 20,150 180,150"/>'+L(60,100,140,100)+L(100,100,100,150)+T(100,85,'P',null)+T(60,135,'V')+T(140,135,'I')+
 T(210,40,'P = V I','start',C1)+T(210,66,'P = I²R','start',C1)+T(210,92,'P = V²/R','start',C1)+T(210,128,'E = P × t','start',C2)+T(210,150,'1 kWh=3.6 MJ','start',C2)+T(100,178,'cover the one you want'))};
F.series=function(){return S(360,190,
 L(40,40,40,76)+BAT(40,76)+L(40,88,40,150)+L(40,40,80,40)+RES(80,40)+L(144,40,170,40)+RES(170,40)+L(234,40,320,40)+L(320,40,320,150)+L(320,150,40,150)+
 T(112,28,'R1')+T(202,28,'R2')+AR(240,62,300,62,C1)+T(270,80,'same I','middle',C1)+T(180,178,'Req = R1 + R2  |  V = V1 + V2'))};
F.parallel=function(){return S(360,210,
 L(40,40,40,76)+BAT(40,76)+L(40,88,40,170)+L(40,40,320,40)+L(40,170,320,170)+
 L(150,40,150,60)+RESV(150,60)+L(150,124,150,170)+T(136,98,'R1','end')+
 L(250,40,250,60)+RESV(250,60)+L(250,124,250,170)+T(236,98,'R2','end')+
 AR(80,56,120,56,C1)+T(100,48,'I','middle',C1)+AR(190,60,190,100,C2)+T(205,84,'I1','start',C2)+AR(290,60,290,100,C2)+T(305,84,'I2','start',C2)+T(180,198,'same V  |  I = I1 + I2  |  1/Req = 1/R1 + 1/R2'))};
F.magnet=function(){return S(340,210,
 '<rect x="100" y="90" width="60" height="36" fill="'+C3+'" fill-opacity=".25"/><rect x="160" y="90" width="60" height="36" fill="'+C2+'" fill-opacity=".25"/>'+T(130,114,'N')+T(190,114,'S')+
 '<path d="M130 90 C130 50 190 50 190 90" marker-end="url(#ah)"/><path d="M115 90 C115 20 205 20 205 90" marker-end="url(#ah)"/><path d="M100 90 C100 -10 220 -10 220 90" marker-end="url(#ah)" transform="translate(0 8)"/>'+
 '<path d="M130 126 C130 166 190 166 190 126" marker-end="url(#ah)" transform="rotate(0)" opacity="0"/>'+'<path d="M190 126 C190 166 130 166 130 126" marker-end="url(#ah)" opacity="0"/>'+
 T(170,198,'Lines leave N, enter S; closer lines = stronger B'))};
F.induct=function(){var c='';for(var i=0;i<6;i++){c+='<ellipse cx="'+(200+i*18)+'" cy="80" rx="9" ry="30"/>'}
 return S(360,210,
 '<rect x="60" y="68" width="50" height="26" fill="'+C3+'" fill-opacity=".25"/><rect x="110" y="68" width="50" height="26" fill="'+C2+'" fill-opacity=".25"/>'+T(85,86,'N')+T(135,86,'S')+AR(170,81,190,81,C1)+T(105,58,'magnet moves in','middle',C1)+
 c+L(200,110,200,150)+L(290,110,290,150)+L(200,150,230,150)+'<circle cx="245" cy="150" r="15"/>'+T(245,155,'G')+L(260,150,290,150)+T(245,40,'coil, N turns')+
 T(180,190,'e = − N dΦ/dt   (Faraday; − sign = Lenz)'))};
F.sine=function(){var pts=[];for(var i=0;i<=100;i++){var x=30+i*2.8,y=100-60*Math.sin(i/100*2*Math.PI);pts.push((i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1))}
 return S(340,210,AR(20,100,330,100)+L(30,30,30,170)+'<path d="'+pts.join(' ')+'" stroke="'+C2+'" stroke-width="3"/>'+L(30,40,310,40,'stroke-dasharray="4 4" opacity=".6"')+T(26,44,'Vm','end')+'<line x1="30" y1="160" x2="310" y2="160" marker-start="url(#ah)" marker-end="url(#ah)"/>'+T(170,180,'one period T = 1/f')+T(170,16,'v = Vm sin ωt ,  Vrms = Vm/√2'))};
F.three=function(){function w(ph,c){var a=[];for(var i=0;i<=100;i++){a.push((i?'L':'M')+(30+i*2.8).toFixed(1)+' '+(100-55*Math.sin(i/100*2*Math.PI-ph)).toFixed(1))}return '<path d="'+a.join(' ')+'" stroke="'+c+'" stroke-width="2.5"/>'}
 return S(340,210,AR(20,100,330,100)+L(30,30,30,170)+w(0,C3)+w(2*Math.PI/3,C2)+w(4*Math.PI/3,C4)+T(60,30,'R','middle',C3)+T(80,30,'Y','middle',C2)+T(100,30,'B','middle',C4)+T(170,195,'120° apart;  VL = √3 · Vph (star)'))};
F.loop=function(){return S(360,210,
 L(50,40,50,76)+BAT(50,76)+L(50,88,50,160)+L(50,40,110,40)+RES(110,40)+L(174,40,310,40)+L(310,40,310,70)+RESV(310,70)+L(310,134,310,160)+L(310,160,50,160)+
 T(142,28,'R1 = 2 Ω')+T(292,106,'R2 = 4 Ω','end')+T(70,84,'12 V','start')+AR(200,60,260,60,C1)+T(230,78,'I','middle',C1)+
 T(180,192,'12 − 2I − 4I = 0  ⇒  I = 2 A'))};
F.phasor=function(){return S(340,210,
 AR(60,150,300,150)+AR(60,150,60,20)+AR(60,150,250,60,C3)+AR(60,150,270,150,C2)+T(255,52,'V','start',C3)+T(280,170,'I','start',C2)+'<path d="M110 150 A50 50 0 0 0 103 126" stroke="'+C4+'"/>'+T(122,138,'φ','start',C4)+
 T(170,184,'V leads I by φ = tan⁻¹(XL/R)')+T(170,202,'Z = R + jXL'))};
return F})();
