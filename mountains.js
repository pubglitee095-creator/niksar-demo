const canvas=$('canvas'),ctx=canvas.getContext('2d');
function paint(){
 const W=canvas.clientWidth,H=canvas.clientHeight;if(!W)return;
 const scale=Math.min(2,devicePixelRatio);canvas.width=W*scale;canvas.height=H*scale;
 const w=900,h=900*H/W;
 ctx.scale(canvas.width/w,canvas.height/h);
 let seed=127;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 function grad(a,b,...stops){const g=ctx.createLinearGradient(0,a,0,b);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
 function poly(points,color){ctx.fillStyle=color;ctx.beginPath();for(const [x,y] of points)ctx.lineTo(x,y);ctx.closePath();ctx.fill()}
 ctx.fillStyle=grad(0,h*.64,'#395de0','#739eff','#bbcfff','#ffe0d3');ctx.fillRect(0,0,w,h);
 const sunX=605,sunY=h*.31,r=Math.min(89,h*.105);
 let glow=ctx.createRadialGradient(sunX,sunY,r,sunX,sunY,r*3.4);glow.addColorStop(0,'#fffae680');glow.addColorStop(1,'#ffedde00');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#fffbec';ctx.beginPath();ctx.arc(sunX,sunY,r,0,Math.PI*2);ctx.fill();
 function rough(a,b,f,out){if(b[0]-a[0]<2){out.push(a);return}
 const m=[(a[0]+b[0])/2,(a[1]+b[1])/2+(rand()-.5)*(b[0]-a[0])*f];rough(a,m,f,out);rough(m,b,f,out)}
 function ridge(ys,color,f=.25,trees=0){
 const pts=[],step=w/(ys.length-1);
 for(let i=1;i<ys.length;i++)rough([(i-1)*step,ys[i-1]*h],[i*step,ys[i]*h],f,pts);
 pts.push([w,ys.at(-1)*h]);poly([...pts,[w,h],[0,h]],color);
 if(trees)for(const [x,y] of pts){let t=trees*(.12+rand()**3);for(let i=0;i<4;i++){let b=y-t+i*t*.22;poly([[x,b],[x-t*(.06+i*.022),b+t*.43],[x+t*(.06+i*.022),b+t*.43]],color)}}
 return pts
 }
 ridge([.44,.4,.46,.39,.45,.42,.49,.44,.47,.42,.39,.44],'#99b3f3');
 const peaks=ridge([.47,.435,.46,.38,.352,.405,.425,.48,.437,.46,.41,.38,.405],grad(h*.34,h*.64,'#5277d5','#bbd3ff'),.34);
 for(let i=0;i<peaks.length-12;){
 const j=i+2+Math.floor(rand()*10),[x,y]=peaks[i],depth=(.04+rand()*.16)*h;
 const light=peaks[j][1]<y;
 poly([...peaks.slice(i,j+1),[x-depth*.28,y+depth],[x-depth*.19,y+depth*.46]],light?'#eef6ff80':'#365fbc45');
 if(light)poly([...peaks.slice(i,j+1),[x+4,y+depth*.12],[x-12,y+depth*.36]],'#f7fbffcc');
 i=j
 }
 ridge([.48,.5,.53,.49,.56,.52,.57,.53,.49,.47],grad(.45*h,.68*h,'#4974d4','#9dbbfc'),.19);
 ridge([.49,.54,.615,.64,.59,.56,.52],grad(.5*h,.73*h,'#315ec6','#759bf0'),.12,9);
 ridge([.58,.63,.66,.68,.66,.61,.56],grad(.57*h,.78*h,'#244fa9','#648beb'),.09,16);
 ridge([.64,.69,.73,.77,.76,.72,.7],grad(.64*h,.89*h,'#183e97','#4369c3'),.09,31);
 ridge([.84,.81,.785,.75,.695],grad(.7*h,h,'#112f79','#2853aa'),.055,49);
 ridge([.77,.82,.86,.89,.86,.83],grad(.77*h,h,'#102860','#081937'),.055,88);
 const data=ctx.getImageData(0,0,canvas.width,canvas.height);
 for(let i=0;i<data.data.length;i+=4){const d=(rand()-.5)*8;for(let j=0;j<3;j++)data.data[i+j]+=d}
 ctx.putImageData(data,0,0)
}
new ResizeObserver(paint).observe(canvas)
