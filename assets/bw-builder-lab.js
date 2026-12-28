(() => {
 if (customElements.get('bw-builder-lab')) return;
 const groups = {
  edition:['Edition', ['Founder’s','Valhalla','Void','Templar','Vanguard','Mythic'].map(name=>[name,''])],
  gpu:['Graphics', [
   ['RTX 5050','8 GB GDDR6',550],['RTX 5060','8 GB GDDR7',550],['RTX 5060 Ti','8 GB GDDR7',600],['RTX 5060 Ti','16 GB GDDR7',600],
   ['RTX 5070','12 GB GDDR7',650],['RTX 5070 Ti','16 GB GDDR7',750],['RTX 5080','16 GB GDDR7',850],['RTX 5090','32 GB GDDR7',1000]]],
  cpu:['Processor', [['Ultra 5 250K Plus','18 cores'],['Ultra 7 270K Plus','24 cores'],['Ultra 9 285K','24 cores']]],
  board:['Motherboard', [['Strix B860-F','Gaming WiFi · ATX',[1,2,3,4]],['Strix Z890-F','Gaming WiFi · ATX',[1,2,3,4,5]],['Maximus Z890 Hero','ATX',[1,2,5,6]]]],
  memory:['Memory', [32,48,64,96].map(n=>[n+' GB','2 × '+n/2+' GB'])],
  supply:['Power supply', [650,750,850,1000,1200,1600].map(n=>[n+' W','',n])],
  drives:['M.2 drives', [1,2,3,4,5].map(n=>[String(n), ''])]
 };
 const headings={edition:'Choose your edition',gpu:'NVIDIA GeForce',cpu:'Intel Core',board:'ASUS ROG',memory:'DDR5 memory',supply:'Power supply',drives:'NVMe drive count'};
 const desc={edition:'Concept finishes',gpu:'RTX 50 Series',cpu:'LGA1851',board:'ATX only',memory:'Two-module kits',supply:'Reference filter',drives:'Preserve GPU slot at x16'};
 const defaults={edition:0,gpu:5,cpu:1,board:1,memory:2,supply:2,drives:2};
 function evaluate(s) {
   const floor=groups.gpu[1][s.gpu][2];
   const slots=groups.board[1][s.board][2];
   return {floor,slots,allowed:(k,i)=> k==='edition'?i===0:k==='supply'?groups.supply[1][i][2]>=floor:k==='drives'?i<slots.length:true};
 }
 class Lab extends HTMLElement {
  connectedCallback(){
   if(this.shadowRoot) return;
   const root=this.attachShadow({mode:'open'});
   const images=Array.from(this.querySelectorAll('img'),el=>el.src);
   const s={...defaults};
   const $=sel=>root.querySelector(sel);
   const groupsHTML=Object.entries(groups).map(([k,[name,items]])=>`
    <section id="${k}"><div class="row"><h3>${headings[k]}</h3><small>${desc[k]}</small></div>
    <div class="options" role="group" aria-label="${name}">${items.map(([title,sub],i)=>`<button type="button" data-key="${k}" data-index="${i}">${k==='edition'?'<img alt="" src="'+images[i]+'">':''}<b>${title}</b>${k==="edition" && i?"<span>Coming soon</span>":""}${sub?'<span>'+sub+'</span>':''}</button>`).join('')}</div>
    <p class="note" hidden></p></section>`).join('');
   root.innerHTML=`<style>
   :host{display:block;background:#0b0c0f;color:#f4f4f5;font:400 14px/1.5 BWText,Arial,sans-serif;text-align:left;letter-spacing:normal;color-scheme:dark}
   *{box-sizing:border-box} h2,h3,h4,p,dl,dd{margin:0}button{background:none;color:inherit;font:inherit;cursor:pointer;border:0;padding:0}button:focus-visible,summary:focus-visible{outline:2px solid white;outline-offset:3px}
   .shell{margin:auto;max-width:1390px;padding:44px 5% 80px}
   .row{display:flex;align-items:center;justify-content:space-between;gap:10px}
   .tag{font-size:11px;text-transform:uppercase;letter-spacing:2.1px;font-weight:700;color:#d1d1d4}
   .tag:before{content:'';display:inline-block;height:12px;width:19px;transform:skew(-23deg);background:repeating-linear-gradient(90deg,#ff3038 0 4px,transparent 4px 7px);margin-right:11px;vertical-align:-1px}
   h2,h4{font:700 clamp(42px,5vw,72px)/1 BWDisplay,Impact,sans-serif;text-transform:uppercase;transform:skew(-9deg);transform-origin:left bottom;letter-spacing:-.025em;-webkit-text-stroke:.012em}
   h2{margin:10px 0 28px}h2 em{color:#f32933;font-style:normal}
   .grid{display:grid;grid-template-columns:minmax(0,1.85fr) minmax(308px,1fr);gap:5%;align-items:start}
   section{border-top:1px solid #34353a;padding:24px 0 27px}
   h3{font-size:18px;letter-spacing:-.5px}small{font-size:12px;color:#a9aab5;text-align:right}
   .options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:14px}
   #gpu .options,#memory .options{grid-template-columns:repeat(4,minmax(0,1fr))}
   #edition .options,#supply .options{grid-template-columns:repeat(6,minmax(0,1fr))}
   #drives .options{grid-template-columns:repeat(5,minmax(0,1fr))}
   .options button{border:1px solid #36383e;border-radius:4px;text-align:left;background:#15161b;padding:14px 11px;position:relative;overflow:hidden;font-size:14px}
   .options button:not(:disabled):hover{border-color:#93939a}
   button span{display:block;font-size:12px;color:#b8bac4;margin-top:3px}
   .options button[aria-pressed=true]{background:#261416;border-color:#ff343d;box-shadow:inset 0 0 0 .5px #ff343d}
   .options button[aria-pressed=true]:after{content:'';position:absolute;top:0;right:0;border:6px solid transparent;border-right-color:#ff343d;border-top-color:#ff343d}
   .options button:disabled{cursor:not-allowed;background:#101115;color:#92939d;text-decoration:line-through;border-style:dashed}
   #edition button{padding:0 0 9px;font-size:12px;text-align:center}
   #edition img{display:block;width:100%;aspect-ratio:1;object-fit:cover;margin-bottom:9px}
   #supply button,#drives button{text-align:center;padding:13px 2px}
   .note,.fine,details{font-size:13px;line-height:1.6;color:#bdbfc8;margin-top:12px;text-wrap:pretty}
   aside{border:1px solid #323339;background:#121317;position:sticky;top:calc(var(--header-height,0px) + 18px);max-height:calc(100dvh - var(--header-height,0px) - 36px);overflow:auto;scrollbar-width:thin;border-radius:5px}
   .scene{background:#101115;position:relative;overflow:hidden;isolation:isolate}
   .scene img{display:block;object-fit:contain;width:100%;height:clamp(185px,30vh,335px);margin:auto}
   .scene:before{content:'';position:absolute;inset:-32px;background:var(--image) center/cover;filter:blur(18px) brightness(.48);z-index:-1}
   .inner{padding:22px 24px 24px}h4{font-size:36px}.reset{color:#c2c3ca;font-size:13px;text-decoration:underline;text-underline-offset:4px}
   dl{padding:12px 0}dl div{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:9px 0;font-size:13px}dt{color:#a9aab3}dd{text-align:right;font-weight:700}
   .info{padding:14px 0;border-top:1px solid #37383e;color:#ffca80;font-size:13px}
   .save{background:#d91925;font-weight:700;letter-spacing:1.35px;font-size:12px;text-transform:uppercase;padding:17px 10px;width:100%;clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%)}
   .save:hover{background:#ee232d}summary{cursor:pointer;color:#eee;font-weight:700}details p{margin:10px 0}a{color:#ddd}
   @media(max-width:1060px){.grid{gap:3%}#gpu .options{grid-template-columns:repeat(2,1fr)}#edition .options,#supply .options{grid-template-columns:repeat(3,1fr)}.options button{font-size:13px}}
   @media(max-width:820px){.grid{display:block}.shell{padding:30px 5% 54px}aside{position:static;max-height:none;margin-top:25px}#edition .options,#supply .options{grid-template-columns:repeat(6,1fr)}#gpu .options{grid-template-columns:repeat(4,1fr)}}
   @media(max-width:610px){#gpu .options,#memory .options{grid-template-columns:repeat(2,1fr)}#edition .options,#supply .options{grid-template-columns:repeat(3,1fr)}#board .options,#cpu .options{grid-template-columns:1fr}#board button,#cpu button{display:flex;justify-content:space-between;gap:5px;align-items:center;flex-wrap:wrap}button span{margin:0}#gpu span,#memory span{margin-top:4px}.shell{padding-top:26px}h2{font-size:11vw}small{font-size:11px}h3{font-size:16px}}
   #edition button:disabled{text-decoration:none;opacity:.8}#edition button:disabled img{filter:grayscale(.68) brightness(.65)}#edition button:disabled span{font-size:10px;color:#fff}
   .total{font-size:22px;font-weight:bold;color:white;margin-top:12px}.total span{display:block;font-size:12px;color:#ccc;font-weight:400}
   </style>
   <div class="shell"><div class="tag">Build planner · Preview</div>
   <h2>Configure your <em>PC.</em></h2>
   <div class="grid"><div>${groupsHTML}
   <details><summary>How the compatibility checks work</summary>
   <p>The power filter uses NVIDIA’s reference system wattage for each GPU. Specific graphics cards, power cables, processors and cooling systems can change the requirement. These reference values alone cannot approve a build.</p>
   <p>The slot plan assumes M.2 2280 NVMe drives and reserves the full primary graphics slot. Most secondary slots run at Gen 4. Check additional PCIe cards separately.</p>
   <p>Sources · <a href="https://www.nvidia.com/en-us/geforce/graphics-cards/compare/" target="_blank" rel="noopener">NVIDIA</a> · <a href="https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-f-gaming-wifi/spec/" target="_blank" rel="noopener">B860-F</a> · <a href="https://rog.asus.com/us/motherboards/rog-strix/rog-strix-z890-f-gaming-wifi/spec/" target="_blank" rel="noopener">Z890-F</a> · <a href="https://rog.asus.com/us/motherboards/rog-maximus/rog-maximus-z890-hero/spec/" target="_blank" rel="noopener">Hero</a></p></details></div>
   <aside><div class="scene"><img alt="Edition concept render"></div><div class="inner"><div class="row"><h4></h4><button type="button" class="reset">Reset</button></div>
   <div class="total" aria-live="polite"></div><dl></dl><div class="info" role="status"></div>
   <button type="button" class="save">Save build summary ↓</button>
   <p class="fine">Planning only. Exact parts, BIOS, memory, cooling, power and chassis fit still need approval. Estimates exclude taxes and customer shipping. Checkout is off.</p></div></aside></div></div>`;
   let retail={};
   try{retail=JSON.parse(this.dataset.prices||'{}')||{}}catch{retail={}}
   const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
   const ids=()=>['base',...['gpu','board','cpu','memory','supply'].map(k=>k+s[k]),...Array(s.drives+1).fill('ssd')];
   const price=()=>{const values=ids().map(key=>retail[key]);return values.every(v=>Number.isFinite(v)&&v>0&&v<10000000)?values.reduce((acc,v)=>acc+Math.round(v*100),0)/100:null};
   let report='';
   // PRIVATE_UI
   function update(){
     const {floor,slots,allowed}=evaluate(s);
     const changed=[];
     if(!allowed('supply',s.supply)){
       s.supply=groups.supply[1].findIndex(row=>row[2]>=floor);
       changed.push('Power supply raised to '+groups.supply[1][s.supply][0]+'.');
     }
     if(!allowed('drives',s.drives)){
       s.drives=slots.length-1;
       changed.push('Drive count reduced to '+slots.length+'.');
     }
     root.querySelectorAll('[data-key]').forEach(btn=>{
       const k=btn.dataset.key,i=Number(btn.dataset.index);
       btn.disabled=!allowed(k,i);
       btn.setAttribute('aria-pressed',s[k]===i?'true':'false');
     });
     const get=k=>groups[k][1][s[k]];
     const slotText=slots.slice(0,s.drives+1).map(n=>'M.2_'+n).join(', ');
     function note(k,text){const p=$('#'+k+' .note');p.hidden=false;p.textContent=text;}
     note('supply','NVIDIA reference minimum for the '+get('gpu')[0]+': '+floor+' W. Lower options are unavailable.');
     note('drives','Use '+slotText+'. '+(s.board===2?'Slots 3 and 4 reduce the primary GPU slot to x8, so this plan reserves them.':s.board===0?(s.drives===3?'Slot 4 disables the secondary PCIe Gen 4 x16 slot.':'This board has four M.2 slots.'):'This board has five M.2 slots.'));
     $('.scene img').src=images[s.edition];
     $('.scene').style.setProperty('--image','url("'+images[s.edition]+'")');
     $('h4').textContent=get('edition')[0];
     const rows=Object.keys(groups).slice(1).map(k=>[groups[k][0],get(k)[0]+(k==='gpu'?' · '+get(k)[1].split(' ').slice(0,2).join(' '):'')]);
     $('dl').innerHTML=rows.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('');
     const amount=price();
     const label=amount===null?'Awaiting prices':usd(amount);
     $('.total').innerHTML='<span>Estimated build total · USD</span>'+label;
     // PRIVATE_TOTAL
     const status='Pending hardware approval';
     $('.info').textContent=changed.concat(status).join(' ');
     report=['BATTLEWARE / '+get('edition')[0]+' / Design concept',status,'Estimated build total (USD): '+label,'',...rows.map(a=>a.join(': ')),'','Platform: Intel Core Ultra / ASUS ROG ATX / '+get('memory')[1]+' DDR5','NVIDIA reference system power: '+floor+' W',$('#drives .note').textContent,'','Review exact GPU, PSU, cabling, memory kit, cooler, BIOS, storage and case before quoting. Estimate only, excluding tax and customer shipping. No order placed.'].join('\n');
   }
   root.addEventListener('click',e=>{
     const b=e.target.closest('button');
     if(!b||b.disabled)return;
     if(b.classList.contains('save')){
       const a=document.createElement('a');
       a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));
       a.download='Battleware-Build.txt';root.append(a);a.click();a.remove();
       setTimeout(()=>URL.revokeObjectURL(a.href),5000);return;
     }
     if(b.classList.contains('reset')) Object.assign(s,defaults);
     else s[b.dataset.key]=Number(b.dataset.index);
     update();
   });
   update();
  }
 }
 customElements.define('bw-builder-lab',Lab);
})();
