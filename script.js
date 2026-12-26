const $=id=>document.getElementById(id);
const SOLUTIONS=[
 ['010101','101010','001101','110100','001011','110010'],
 ['101010','001101','010011','100110','011001','110100'],
 ['011010','100101','011001','010110','100110','101001']];
const CLUES=[[0,2,5,7,10,13,15,18,21,24,27,30,33,35],[1,4,6,9,12,14,17,20,22,25,28,31,34,3],[0,3,6,8,11,14,16,19,23,26,29,32,35,10]];
let level=0,grid=[],fixed=new Set(),seconds=0,timer=null,done=false;
function start(){level=+$('level').value;fixed=new Set(CLUES[level]);seconds=0;done=false;
 grid=Array.from({length:36},(_,i)=>fixed.has(i)?+SOLUTIONS[level][Math.floor(i/6)][i%6]:-1);
 clearInterval(timer);timer=setInterval(()=>{if(!done){seconds++;$('time').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');}},1000);
 $('time').textContent='0:00';render();
 $('status').className='status';$('status').textContent='Puzzle '+(level+1)+' ready. Three suns and three moons in every row and column.';}
function lines(){const out=[];for(let r=0;r<6;r++)out.push([0,1,2,3,4,5].map(c=>grid[r*6+c]));
 for(let c=0;c<6;c++)out.push([0,1,2,3,4,5].map(r=>grid[r*6+c]));return out;}
function ruleBreaks(){let bad=new Set(),count=0;
 const check=(cells,idxs)=>{for(let i=0;i<4;i++)if(cells[i]!==-1&&cells[i]===cells[i+1]&&cells[i]===cells[i+2]){count++;[i,i+1,i+2].forEach(k=>bad.add(idxs[k]));}
  [0,1].forEach(v=>{if(cells.filter(x=>x===v).length>3){count++;cells.forEach((x,k)=>{if(x===v)bad.add(idxs[k]);});}});};
 for(let r=0;r<6;r++)check([0,1,2,3,4,5].map(c=>grid[r*6+c]),[0,1,2,3,4,5].map(c=>r*6+c));
 for(let c=0;c<6;c++)check([0,1,2,3,4,5].map(r=>grid[r*6+c]),[0,1,2,3,4,5].map(r=>r*6+c));
 const full=lines().filter(l=>l.every(x=>x!==-1)).map(l=>l.join(''));
 if(new Set(full).size!==full.length)count++;
 return{bad,count};}
function render(){const{bad,count}=ruleBreaks();
 $('board').innerHTML=grid.map((v,i)=>'<button class="cell '+(v===1?'sun':v===0?'moon':'')+(fixed.has(i)?' fixed':'')+(bad.has(i)?' bad':'')+'" data-i="'+i+'" aria-label="cell '+(i+1)+'">'+(v===1?'☀':v===0?'☾':'·')+'</button>').join('');
 document.querySelectorAll('.cell').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(fixed.has(i)||done)return;
  grid[i]=grid[i]===-1?1:grid[i]===1?0:-1;render();});
 $('filled').textContent=grid.filter(x=>x!==-1).length+'/36';$('mistakes').textContent=count;}
$('checkBtn').onclick=()=>{const{count}=ruleBreaks();const empty=grid.filter(x=>x===-1).length;
 if(empty){$('status').className='status bad';$('status').textContent=empty+' cells are still empty. Fill the whole grid, then check.';return;}
 if(count){$('status').className='status bad';$('status').textContent='Not yet — '+count+' rule break(s). Red cells break a rule: three in a row, too many of one symbol, or a repeated line.';return;}
 done=true;$('status').className='status ok';$('status').textContent='✓ Solved in '+$('time').textContent+'! Every row and column obeys all three Binairo rules.';};
$('hintBtn').onclick=()=>{const empty=grid.map((v,i)=>v===-1?i:-1).filter(i=>i>=0);
 const wrong=grid.map((v,i)=>v!==-1&&!fixed.has(i)&&v!==+SOLUTIONS[level][Math.floor(i/6)][i%6]?i:-1).filter(i=>i>=0);
 const pool=wrong.length?wrong:empty;if(!pool.length){$('status').textContent='Grid is full — press Check.';return;}
 const i=pool[Math.floor(Math.random()*pool.length)];
 grid[i]=+SOLUTIONS[level][Math.floor(i/6)][i%6];render();
 $('status').className='status';$('status').textContent='Hint placed at row '+(Math.floor(i/6)+1)+', column '+(i%6+1)+'.';};
$('newBtn').onclick=start;$('level').onchange=start;start();
