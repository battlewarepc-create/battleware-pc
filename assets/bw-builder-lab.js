(() => {
 if (customElements.get('bw-builder-lab')) return;
 const kits=[
  {
    "sku": "CMK32GX5M2B6000C30",
    "gb": 32,
    "speed": 6000,
    "timing": "30-36-36-76",
    "name": "Vengeance",
    "url": "https://www.corsair.com/us/en/p/memory/cmk32gx5m2b6000c30/vengeance-32gb-2x16gb-ddr5-dram-6000mt-s-c30-memory-kit-black-cmk32gx5m2b6000c30"
  },
  {
    "sku": "CMH48GX5M2B6000C30",
    "gb": 48,
    "speed": 6000,
    "timing": "30-36-36-76",
    "name": "Vengeance RGB",
    "url": "https://www.corsair.com/us/en/p/memory/CMH48GX5M2B6000C30/vengeance-rgb-48gb-2x24gb-ddr5-dram-6000mt-s-cl30-memory-kit-black-cmh48gx5m2b6000c30"
  },
  {
    "sku": "CMH64GX5M2B6000C30",
    "gb": 64,
    "speed": 6000,
    "timing": "30-36-36-76",
    "name": "Vengeance RGB",
    "url": "https://www.corsair.com/us/en/p/memory/CMH64GX5M2B6000C30/vengeance-rgb-64gb-2x32gb-ddr5-dram-6000mt-s-cl30-memory-kit-black-cmh64gx5m2b6000c30"
  },
  {
    "sku": "CMK96GX5M2B6000C30",
    "gb": 96,
    "speed": 6000,
    "timing": "30-36-36-76",
    "name": "Vengeance",
    "url": "https://www.corsair.com/us/en/p/memory/cmk96gx5m2b6000c30/vengeance-96gb-2x48gb-ddr5-dram-6000mt-s-cl30-memory-kit-black-cmk96gx5m2b6000c30"
  },
  {
    "sku": "CMP32GX5M2B6400C32",
    "gb": 32,
    "speed": 6400,
    "timing": "32-40-40-84",
    "name": "Dominator Titanium RGB",
    "url": "https://www.corsair.com/us/en/p/memory/cmp32gx5m2b6400c32/dominator-titanium-rgb-2x16gb-ddr5-dram-6400mt-s-cl32-intel-xmp-memory-kit-cmp32gx5m2b6400c32"
  },
  {
    "sku": "CMP48GX5M2X7200C36",
    "gb": 48,
    "speed": 7200,
    "timing": "36-46-46-116",
    "name": "Dominator Titanium RGB",
    "url": "https://www.corsair.com/us/en/p/memory/cmp48gx5m2x7200c36/dominator-titanium-rgb-2x24gb-ddr5-dram-7200mt-s-cl36-intel-xmp-memory-kit-cmp48gx5m2x7200c36"
  },
  {
    "sku": "CMP64GX5M2B6400C32",
    "gb": 64,
    "speed": 6400,
    "timing": "32-40-40-84",
    "name": "Dominator Titanium RGB",
    "url": "https://www.corsair.com/us/en/p/memory/cmp64gx5m2b6400c32/dominator-titanium-rgb-2x32gb-ddr5-dram-6400mt-s-cl32-intel-xmp-memory-kit-cmp64gx5m2b6400c32"
  },
  {
    "sku": "CMP96GX5M2B6600C32",
    "gb": 96,
    "speed": 6600,
    "timing": "32-39-39-76",
    "name": "Dominator Titanium RGB",
    "url": "https://www.corsair.com/us/en/p/memory/cmp96gx5m2b6600c32/dominator-titanium-rgb-2x48gb-ddr5-dram-6600mt-s-cl32-intel-xmp-memory-kit-cmp96gx5m2b6600c32"
  }
];
 const gpus=[{"sku": "DUAL-RTX5050-O8G", "name": "RTX 5050", "family": "NVIDIA", "series": "Dual OC", "mem": "8 GB GDDR6", "psu": 550, "power": "1 x 8-pin", "dims": [203, 120.2, 40], "slots": 2, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/dual/dual-rtx5050-o8g/techspec/"}, {"sku": "DUAL-RTX5060-O8G", "name": "RTX 5060", "family": "NVIDIA", "series": "Dual OC", "mem": "8 GB GDDR7", "psu": 550, "power": "1 x 8-pin", "dims": [228, 123, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/dual/dual-rtx5060-o8g/techspec/"}, {"sku": "DUAL-RTX5060TI-O8G", "name": "RTX 5060 Ti", "family": "NVIDIA", "series": "Dual OC", "mem": "8 GB GDDR7", "psu": 550, "power": "1 x 8-pin", "dims": [229, 120, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/dual/dual-rtx5060ti-o8g/techspec/"}, {"sku": "DUAL-RTX5060TI-O16G", "name": "RTX 5060 Ti", "family": "NVIDIA", "series": "Dual OC", "mem": "16 GB GDDR7", "psu": 550, "power": "1 x 8-pin", "dims": [229, 120, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/dual/dual-rtx5060ti-o16g/techspec/"}, {"sku": "PRIME-RTX5070-O12G", "name": "RTX 5070", "family": "NVIDIA", "series": "Prime OC", "mem": "12 GB GDDR7", "psu": 750, "power": "1 x 16-pin", "dims": [304, 126, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/prime/prime-rtx5070-o12g/techspec/"}, {"sku": "PRIME-RTX5070TI-O16G", "name": "RTX 5070 Ti", "family": "NVIDIA", "series": "Prime OC", "mem": "16 GB GDDR7", "psu": 750, "power": "1 x 16-pin", "dims": [304, 126, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/prime/prime-rtx5070ti-o16g/techspec/"}, {"sku": "PRIME-RTX5080-O16G", "name": "RTX 5080", "family": "NVIDIA", "series": "Prime OC", "mem": "16 GB GDDR7", "psu": 850, "power": "1 x 16-pin", "dims": [304, 126, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/prime/prime-rtx5080-o16g/techspec/"}, {"sku": "TUF-RTX5090-O32G-GAMING", "name": "RTX 5090", "family": "NVIDIA", "series": "TUF Gaming OC", "mem": "32 GB GDDR7", "psu": 1000, "power": "1 x 16-pin", "dims": [348, 146, 72], "slots": 3.6, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/tuf-gaming/tuf-rtx5090-o32g-gaming/techspec/"}, {"sku": "DUAL-RX9050-O8G", "name": "RX 9050", "family": "AMD", "series": "Dual OC", "mem": "8 GB GDDR6", "psu": 550, "power": "1 x 8-pin", "dims": [203, 120.2, 40], "slots": 2, "url": "https://www.asus.com/in/motherboards-components/graphics-cards/dual/dual-rx9050-o8g/techspec/"}, {"sku": "DUAL-RX9060-8G", "name": "RX 9060", "family": "AMD", "series": "Dual", "mem": "8 GB GDDR6", "psu": 550, "power": "1 x 8-pin", "dims": [202, 120, 49], "slots": 2.5, "url": "https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rx9060-8g/techspec/"}, {"sku": "PRIME-RX9060XT-O8G", "name": "RX 9060 XT", "family": "AMD", "series": "Prime OC", "mem": "8 GB GDDR6", "psu": 550, "power": "1 x 8-pin", "dims": [304, 126, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/prime/prime-rx9060xt-o8g/techspec/"}, {"sku": "PRIME-RX9060XT-O16G", "name": "RX 9060 XT", "family": "AMD", "series": "Prime OC", "mem": "16 GB GDDR6", "psu": 550, "power": "1 x 8-pin", "dims": [304, 126, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/prime/prime-rx9060xt-o16g/techspec/"}, {"sku": "ATS-RX9070GRE-O12G", "name": "RX 9070 GRE", "family": "AMD", "series": "ATS OC", "mem": "12 GB GDDR6", "psu": 650, "power": "2 x 8-pin", "dims": [305, 126, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/asus/ats-rx9070gre-o12g/techspec/"}, {"sku": "PRIME-RX9070-O16G", "name": "RX 9070", "family": "AMD", "series": "Prime OC", "mem": "16 GB GDDR6", "psu": 650, "power": "2 x 8-pin", "dims": [312, 130, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/prime/prime-rx9070-o16g/techspec/"}, {"sku": "PRIME-RX9070XT-O16G", "name": "RX 9070 XT", "family": "AMD", "series": "Prime OC", "mem": "16 GB GDDR6", "psu": 750, "power": "3 x 8-pin", "dims": [312, 130, 50], "slots": 2.5, "url": "https://www.asus.com/us/motherboards-components/graphics-cards/prime/prime-rx9070xt-o16g/techspec/"}];
 const regional=["DUAL-RX9050-O8G", "DUAL-RX9060-8G"];
 const groups = {
  edition:['Edition', ['Founder’s','Valhalla','Void','Templar','Vanguard','Mythic'].map(name=>[name,''])],
  gpu:['Graphics',gpus.map(g=>[g.name,g.mem,g.psu])],
  cpu:['Processor', [['Ultra 5 250K Plus','18 cores'],['Ultra 7 270K Plus','24 cores'],['Ultra 9 285K','24 cores']]],
  board:['Motherboard', [['Strix B860-F','Gaming WiFi · ATX',[1,2,3,4]],['Strix Z890-F','Gaming WiFi · ATX',[1,2,3,4,5]],['Maximus Z890 Hero','ATX',[1,2,5,6]]]],
  memory:['Memory', []],
  supply:['Power supply', [650,750,850,1000,1200,1600].map(n=>[n+' W','',n])],
  os:['Windows', [['Windows 11 Home',''],['Windows 11 Pro','']]], drives:['NVMe storage',[]]
 };
 const headings={edition:'Choose your edition',gpu:'ASUS graphics',cpu:'Intel Core',board:'ASUS ROG',memory:'DDR5 memory',supply:'Power supply',os:'Operating system',drives:'NVMe storage'};
 const desc={edition:'Concept finishes',gpu:'Choose one card',cpu:'LGA1851',board:'ATX only',memory:'Two-module kits',supply:'ASUS guidance',os:'Installed on C:',drives:''};
 const defaults={edition:0,gpu:5,cpu:1,board:1,memory:2,supply:2,os:0};
 function evaluate(s) {
   const floor=gpus[s.gpu]?.psu||0;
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
   <p>The power filter uses ASUS’s recommended system wattage for each GPU. Specific graphics cards, power cables, processors and cooling systems can change the requirement. These reference values alone cannot approve a build.</p>
   <p>The slot plan assumes M.2 2280 NVMe drives and reserves the full primary graphics slot. Most secondary slots run at Gen 4. Check additional PCIe cards separately.</p>
   <p>See the selected card for its ASUS spec sheet · Board specs · <a href="https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-f-gaming-wifi/spec/" target="_blank" rel="noopener">B860-F</a> · <a href="https://rog.asus.com/us/motherboards/rog-strix/rog-strix-z890-f-gaming-wifi/spec/" target="_blank" rel="noopener">Z890-F</a> · <a href="https://rog.asus.com/us/motherboards/rog-maximus/rog-maximus-z890-hero/spec/" target="_blank" rel="noopener">Hero</a></p></details></div>
   <aside><div class="scene"><img alt="Edition concept render"></div><div class="inner"><div class="row"><h4></h4><button type="button" class="reset">Reset</button></div>
   <div class="total" aria-live="polite"></div><dl></dl><div class="info" role="status"></div>
   <button type="button" class="save">Save build summary ↓</button>
   <p class="fine">Planning only. Exact parts, BIOS, memory, cooling, power and chassis fit still need approval. Estimates exclude taxes and customer shipping. Checkout is off.</p></div></aside></div></div>`;
   let retail={};
   try{retail=JSON.parse(this.dataset.prices||'{}')||{}}catch{retail={}}
   const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
   const models=['WD_BLACK SN850X','Samsung 990 EVO Plus'];
   const catalog=models.flatMap((model,m)=>[1,2,4].map(tb=>({id:(m?'evo':'wd')+tb,model,tb,label:model+' · '+tb+' TB'})));
   const disk=id=>catalog.find(d=>d.id===id);
   let chosen=['wd1','','','','',''], keepCard=false, lastBoard='', notice='';
   const area=$('#drives');
   area.innerHTML=`<style>
    #os .options{grid-template-columns:1fr 1fr}
    .bay{border:1px solid #30323a;padding:15px;background:#15161b;margin-top:10px;border-radius:5px}
    .bay.boot{border-left:3px solid #ec2830}
    .bay.locked{background:#101115;border-style:dashed;color:#92969f}
    .bay .row{gap:7px;flex-wrap:wrap}
    .bay select{display:block;width:100%;font:inherit;background:#0b0c10;color:#fff;border:1px solid #525460;padding:11px 7px;margin-top:6px;border-radius:3px;min-width:0}
    .bay select:disabled{color:#90919a;border-color:#34363e}
    .bay label{font-size:13px;min-width:0;color:#dedee3}
    .bay .pick{display:grid;grid-template-columns:1.6fr 1fr;gap:12px;margin-top:12px}
    .bay .remove{color:#c9cbd2;font-size:12px;text-decoration:underline}
    .bay .add{background:#292b32;border-radius:3px;padding:8px 14px;font-size:13px}
    .bay .add:hover{background:#42454c}
    .bay .add:disabled{opacity:.55;cursor:default}
    .bay .ret{font-size:13px;color:#f8c480}
    #drives .notice{color:#ffc786;margin-top:10px}#drives #reserve{accent-color:#e72431}
    #drives .guard{margin-top:12px;font-size:13px;display:block}#drives .guard[hidden]{display:none}
    .locked small{color:#999da6}.bay small{text-align:left}
    @media(max-width:600px){.bay .pick{grid-template-columns:1fr}.bay select{font-size:16px}.bay{padding:12px}}
    </style>
    <div class="row"><h3>NVMe storage</h3><small id="usage"></small></div>
    <p class="note"></p>
    <label class="guard" hidden><input id="reserve" type="checkbox"> Reserve the secondary PCIe slot for an expansion card</label>
    <div class="notice" role="status"></div><div class="bays"></div>`;
   const activeSlots=()=>evaluate(s).slots.filter(n=>!(s.board===0&&keepCard&&n===4));
   const available=(d,i)=>{
     const n=retail.stock==null?6:retail.stock[d.id];
     return Number.isInteger(n)&&n>chosen.filter((v,j)=>v===d.id&&i!==j).length;
   };
   const pickable=i=>catalog.filter(d=>available(d,i));
   const retailText=k=>Number.isFinite(retail[k])&&retail[k]>0?usd(retail[k]):'Price pending';
   function renderStorage(){
     const slots=activeSlots(),prev=chosen.slice(),focus=root.activeElement,focusKey=focus?.dataset?.control;
     const boardKey=s.board+'-'+keepCard;
     if(lastBoard!==boardKey){
       notice='';
       const entries=prev.slice(1).filter(Boolean);
       chosen=[prev[0],'','','','',''];
       slots.slice(1).forEach((n,i)=>chosen[n-1]=entries[i]||'');
       if(entries.length>=slots.length)notice='Removed from this plan: '+entries.slice(slots.length-1).map(id=>disk(id).label).join(', ')+'. Review your revised storage.';
       else if(lastBoard && prev.join()!==chosen.join())notice='Your additional drives moved to the first compatible slots.';
       lastBoard=boardKey;
     }
     const count={};
     chosen.forEach((id,i)=>{
       if(!id)return;
       count[id]=(count[id]||0)+1;
       const n=retail.stock==null?6:retail.stock[id];
       if(!Number.isInteger(n)||count[id]>n){chosen[i]='';notice='Availability changed. Check the remaining drives and choose any replacements.'}
     });
     const capacity=chosen.reduce((a,k)=>a+(disk(k)?.tb||0),0);
     $('#usage').textContent=chosen.filter(Boolean).length+' / '+slots.length+' drives · '+capacity+' TB';
     $('.guard').hidden=s.board!==0;
     $('#reserve').checked=keepCard;
     const msg=s.board===2?'M.2_3 and M.2_4 are reserved to keep the graphics slot at x16.':s.board===0?(keepCard?'M.2_4 is reserved for the secondary PCIe slot.':'Using M.2_4 disables the secondary PCIe Gen 4 expansion slot.'):'All five M.2 sockets can accept these drives.';
     $('#drives .note').textContent=msg+(retail.stock==null?' Demo availability only.':' Availability follows the owner’s manual limits.');
     const boardTip=$('#board .note');
     boardTip.hidden=false;
     boardTip.textContent=slots.length+' usable NVMe slots including the Windows drive. '+notice;
     boardTip.setAttribute('role','status');
     $('.notice').textContent=notice+(!chosen[0]?' Select an available Windows drive to complete the plan.':'');
     $('.bays').innerHTML=chosen.map((id,i)=>{
       const n=i+1,lock=!slots.includes(n),d=disk(id),opts=pickable(i);
       const reason=s.board===2?'Reserved for GPU lanes':s.board===0&&keepCard&&n===4?'Expansion card reserved':'No socket on this board';
       const head='<b>M.2_'+n+(i===0?' · Windows (C:)':'')+'</b>';
       const action=(kind,txt,disabled=false)=>'<button type="button" data-control="'+kind+i+'" class="'+kind+'" data-bay="'+i+'" '+(disabled?'disabled':'')+'>'+txt+'</button>';
       if(lock||(!id&&i))return '<div class="bay '+(lock?'locked':'')+'"><div class="row">'+head+(lock?'<small>'+reason+'</small>':'')+action('add',lock?'Unavailable':opts.length?'+ Add drive':'Out of stock',lock||!opts.length)+'</div></div>';
       const select=(kind,name,items)=>'<label>'+name+'<select data-control="'+kind+i+'" class="'+kind+'" data-bay="'+i+'" '+(!items.length?'disabled':'')+'>'+items.join('')+'</select></label>';
       const option=(v,t,selected,disabled)=>'<option value="'+v+'" '+(selected?'selected ':'')+(disabled?'disabled':'')+'>'+t+(disabled&&v!==''?' · unavailable':'')+'</option>';
       const m=models.map((model,j)=>option(j,model,d?.model===model,!opts.some(x=>x.model===model)));
       if(!d)m.unshift(option('','Select a drive',true,true));
       const sizes=catalog.filter(x=>x.model===d?.model).map(x=>option(x.id,x.tb+' TB',x.id===id,!available(x,i)));
       return '<div class="bay '+(i?'':'boot')+'"><div class="row">'+head+'<span class="ret">'+(id?retailText(id):'Required')+'</span>'+(i?action('remove','Remove'):'')+'</div><div class="pick">'+select('model','Drive model',m)+select('capacity','Capacity',sizes)+'</div></div>';
     }).join('');
     if(focusKey)root.querySelector('[data-control="'+focusKey+'"]')?.focus({preventScroll:true});
     return capacity;
   }
   area.addEventListener('click',e=>{
     const b=e.target.closest('button[data-bay]');if(!b)return;e.stopPropagation();
     const i=+b.dataset.bay;
     chosen[i]=b.classList.contains('remove')?'':pickable(i)[0]?.id||'';
     notice='';update();
     root.querySelector('[data-control="'+(chosen[i]?'model':'add')+i+'"]')?.focus({preventScroll:true});
   });
   area.addEventListener('change',e=>{
     const el=e.target,i=Number(el.dataset.bay);
     notice='';
     if(el.id==='reserve')keepCard=el.checked;
     else if(el.classList.contains('model')){
       const list=pickable(i).filter(d=>d.model===models[+el.value]);
       chosen[i]=(list.find(d=>d.tb===disk(chosen[i])?.tb)||list[0])?.id||'';
     }else if(el.classList.contains('capacity'))chosen[i]=el.value;
     update();
   });

   const memory=$('#memory');
   const qvl=['rog-strix/rog-strix-b860-f-gaming-wifi','rog-strix/rog-strix-z890-f-gaming-wifi','rog-maximus/rog-maximus-z890-hero'].map(p=>'https://rog.asus.com/motherboards/'+p+'/helpdesk_qvl_memory/');
   const sizes=[32,48,64,96];
   const useCases=['Gaming','Game + stream','Editing + 3D','Heavy projects'];
   const why=['A starting point for games, chat and a browser.','Extra room for OBS, browser sources and a game running together.','Extra workspace for timelines, previews and 3D scenes.','More space for virtual machines, large datasets or complex compositions.'];
   // Local multinomial naive Bayes classifier. Training examples are synthetic workload descriptions.
   const examples=[
    'gaming games game play fps esports competitive shooters chivalry rivals minecraft fortnite valorant wow casual office homework browsing daily school warcraft call of duty gta gaming games gaming cyberpunk apex racing battlefield steam skyrim diablo',
    'stream game streaming stream twitch obs recording stream live gameplay broadcast streaming youtube discord clips podcast livestream capture multitasking streaming twitch streaming stream obs streamer streamlabs webcam playing while streaming',
    'edit videos editing video premiere pro davinci resolve rendering blender modeling 3d photoshop production photo editing graphic design creator content 4k rendering unreal engine cad animation after effects editing music lightroom adobe',
    'virtual machines vm vms docker simulation simulations large datasets local ai models llm 8k massive scenes heavy projects multiple containers virtualization machine learning scientific data science datasets complex workloads servers virtual machines'
   ];
   const tokens=str=>str.toLowerCase().match(/[a-z0-9]+/g)||[];
   const words=new Set(examples.flatMap(tokens));
   const train=examples.map(ex=>{const a=tokens(ex);return Object.fromEntries([...words].map(w=>[w,Math.log((1+a.filter(t=>t===w).length)/(a.length+words.size))]))});
   function infer(str){
    const hits=tokens(str).filter(w=>words.has(w));
    if(!hits.length)return -1;
    const scores=train.map(m=>hits.reduce((v,t)=>v+m[t],0));
    const first=Math.max(...scores);
    return scores.filter(n=>first-n<.15).length===1?scores.indexOf(first):-1;
   }
   let browse=64,goal=0,rec=-1;
   const ramDemo=()=>!Object.hasOwn(retail,'ram');
   const pair=()=>s.board+'-'+s.cpu;
   const lockReason=k=>{
     if(ramDemo())return '';
     const cfg=retail.ram?.[k.sku];
     if(!cfg||cfg.stock!==true)return 'Unavailable';
     if(!Array.isArray(cfg.pairs)||!cfg.pairs.includes(pair()))return 'Awaiting approval';
     return '';
   };
   const dimm=(k,i)=>`<svg aria-hidden="true" viewBox="0 0 220 46" width="178" style="max-width:100%;display:block;margin:1px auto 11px">
    <defs><linearGradient id="rgb${i}"><stop stop-color="#f85750"/><stop offset=".22" stop-color="#ffca6e"/><stop offset=".45" stop-color="#69ffb8"/><stop offset=".69" stop-color="#66bafa"/><stop offset="1" stop-color="#cc79ff"/></linearGradient>
    <pattern id="pads${i}" width="3" height="5" patternUnits="userSpaceOnUse"><rect width="2" height="5" fill="#d3a45c"/></pattern></defs>
    <path fill="url(#pads${i})" d="M6 39h97v5H6zm101 0h107v5H107z"/>
    <path d="M2 36V9l7-6h202l7 6v27h-4v4H6v-4Z" fill="${i>=4?'#434550':'#292d35'}" stroke="#707380"/>
    <rect x="10" y="4" width="200" height="${i>=4?7:4}" rx="2" fill="${k.name.endsWith('RGB')?'url(#rgb'+i+')':'#777a80'}"/>
    <path d="M7 13h206v22H7z" fill="#141619"/>
    ${[0,1,2,3,4,5,6].map(n=>'<path d="M'+(10+n*8)+' 33l6-18M'+(156+n*8)+' 33l6-18" stroke="#3c4048" stroke-width="4"/>').join('')}
    <text x="110" y="27" text-anchor="middle" fill="#ddd" font-size="8" letter-spacing="1.3" font-weight="700">${i>=4?'DOMINATOR':'VENGEANCE'}</text></svg>`;
   memory.innerHTML=`<style>
   #memory .guide{border:1px solid #393a44;border-radius:6px;padding:15px;background:linear-gradient(118deg,#1d1e25,#121318);margin:14px 0 18px}
   #memory .guide .row,#memory .foot{gap:8px;flex-wrap:wrap}
   .guide .row:first-child b{font-size:14px}.guide .row:first-child b:before{content:'✦';margin-right:8px;color:#ff535c}
   .guide input,.guide select{min-width:0;width:100%;background:#101115;border:1px solid #454752;border-radius:4px;padding:10px;color:#eee;font:inherit;font-size:13px}
   .guide .prompt{display:grid;grid-template-columns:1fr auto;gap:7px;margin-top:11px}
   .guide .prefs{display:flex;gap:7px;margin:8px 0}.guide select{flex:1}
   .guide button{font-size:13px;font-weight:bold;border-radius:4px;padding:10px 13px;background:#373945}.guide button:hover{background:#50505a}
   .guide #applyRam{background:#d91c29;width:100%;margin-top:11px}.guide #applyRam:hover{background:#e52130}
   .guide #hint{color:#fec37f;font-size:12px}.guide #best{display:block;margin-top:11px;font-size:14px}
   .guide p{color:#c4c4cb;font-size:13px;margin-top:4px}
   #memory .ramcaps button{text-align:center;padding:10px 4px}
   #memory .ramcaps{grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
   #memory .ramgrid{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:9px}
   #memory .ramgrid button{padding:15px;display:flex;flex-direction:column;align-items:flex-start;text-decoration:none;overflow-wrap:anywhere}
   #memory .ramgrid button:disabled{opacity:.62}.ramgrid strong{color:#ffca85;margin-top:9px}
   #memory .ramgrid em{font-style:normal;color:#d3d3de;font-size:12px;margin-top:4px}.ramgrid b{font-size:15px}
   #memory .foot{font-size:12px;margin-top:10px;color:#bbb;display:flex;justify-content:space-between}
   #memory .ramstate{font-size:13px;margin-top:12px;padding:10px 12px;border-left:2px solid #ee3442;background:#191a20;overflow-wrap:anywhere}
   #memory details{font-size:12px}#memory .note{color:#ffcc8c;font-size:12px;margin:8px 0}
   #memory a{text-underline-offset:3px}#memory .guide [hidden]{display:none}
   @media(max-width:650px){.guide .prefs{flex-wrap:wrap}.guide select,.guide input{font-size:16px}.guide select{flex-basis:100%}#memory .ramgrid button{padding:10px}#memory .ramgrid b{font-size:13px}#memory .ramgrid span{font-size:11px}.guide .prompt{grid-template-columns:1fr}.guide .prompt button{padding:8px}#memory .guide{padding:11px}}
   @media(max-width:365px){#memory .ramgrid{grid-template-columns:1fr}}
   </style>
   <div class="row"><h3>Corsair DDR5</h3><small>One matched pair · Intel XMP</small></div>
   <div class="guide">
   <div class="row"><b>Memory advisor</b><small>Local AI · Optional</small></div>
   <div class="prompt"><input id="task" aria-label="Describe your main workload" maxlength="180" placeholder="I stream games on Twitch with OBS"><button type="button" id="suggest">Suggest a kit</button></div>
   <div class="prefs"><select id="purpose" aria-label="Workload">${useCases.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')}</select>
   <select id="pref" aria-label="Memory preference"><option>Best value</option><option>Vengeance only</option><option>Dominator only</option><option>RGB only</option><option>Highest data rate</option></select></div>
   <div id="hint" role="status"></div><div aria-live="polite"><b id="best"></b><p id="reason"></p></div>
   <button id="applyRam" type="button">Use this kit</button>
   </div>
   <div class="row"><b>Compare by capacity</b><small>Choose a kit below</small></div>
   <div class="options ramcaps">${sizes.map(n=>'<button type="button" data-size="'+n+'">'+n+' GB</button>').join('')}</div>
   <div class="options ramgrid"></div>
   <div class="foot"></div><div class="ramstate" role="status"></div><div class="note"></div>
   <details><summary>How to read timings and recommendations</summary>
   <p>Describe a workload or choose one manually. A small classifier trained on example phrases runs here in your browser. A separate filter checks the selected CPU, board, stock and your preference. Suggestions are starting points. Review the workload before applying a kit.</p>
   <p>MT/s measures transfer rate. Timings are CL, tRCD, tRP and tRAS in clock cycles. Estimated CAS delay equals 2,000 × CL ÷ MT/s. It measures one part of memory access, not overall performance.</p>
   <p>These two-module Intel XMP kits use a tested 1.40 V profile. XMP requires BIOS setup. Exact DIMM revision, CPU memory controller, BIOS, cooling clearance and stability must be checked before sale. Use a single factory kit.</p>
   <a id="qvl" target="_blank" rel="noopener">Check this board’s ASUS memory list ↗</a></details>`;
   function advisor(){
     const pref=$('#pref').selectedIndex,target=sizes[goal];
     const cost=k=>retail[k.sku]>0?retail[k.sku]:Infinity;
     const list=kits.filter((k,i)=>!lockReason(k)&&k.gb>=target&&[true,i<4,i>=4,k.name.endsWith('RGB'),true][pref]);
     list.sort((a,b)=>a.gb-b.gb||(pref===4?b.speed-a.speed:cost(a)-cost(b))||a.speed-b.speed);
     const k=list[0];rec=kits.indexOf(k);
     $('#best').textContent=k?k.gb+' GB · '+k.name+' · '+k.speed+' MT/s · CL'+k.timing.split('-')[0]:'No matching kit for '+target+' GB or more';
     $('#reason').textContent=k?why[goal]+(k.gb>target?' The next eligible capacity is shown.':'')+(list.some(t=>t.gb===k.gb&&!Number.isFinite(cost(t)))?' Price comparison incomplete.':''):'Try another preference or review stock and approvals. Your current kit stays unchanged.';
     $('#applyRam').hidden=!k||rec===s.memory;
     if(k)$('#applyRam').textContent='Use this kit · '+retailText(k.sku);
     if(k&&s.memory===rec)$('#best').textContent+=' · Selected';
   }
   function drawRam(){
     if(!kits[s.memory]||lockReason(kits[s.memory]))s.memory=-1;
     const selected=kits[s.memory];
     const demo=ramDemo()||retail.ramExample===true;
     $('#qvl').href=qvl[s.board];
     memory.querySelectorAll('[data-size]').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.size===browse);b.disabled=false});
     const choices=kits.filter(k=>k.gb===browse);
     const active=root.activeElement?.dataset?.kit;
     $('.ramgrid').innerHTML=choices.map(k=>{
       const i=kits.indexOf(k),reason=lockReason(k);
       return '<button type="button" data-kit="'+i+'" aria-pressed="'+(s.memory===i)+'" '+(reason?'disabled':'')+'>'+dimm(k,i)+'<b>'+k.name+'</b><span>'+k.gb+' GB · 2 × '+k.gb/2+' GB</span><em>'+k.speed+' MT/s · CL'+k.timing.slice(0,2)+'</em><span>'+k.timing+' · '+(2000*parseInt(k.timing)/k.speed).toFixed(2)+' ns CAS</span><strong>'+(reason||retailText(k.sku))+'</strong></button>';
     }).join('');
     if(active)memory.querySelector('[data-kit="'+active+'"]')?.focus({preventScroll:true});
     $('#memory .foot').innerHTML=choices.map(k=>'<a href="'+k.url+'" rel="noopener" target="_blank">'+k.sku+' ↗</a>').join('');
     $('.ramstate').textContent=selected?'Selected · '+selected.gb+' GB '+selected.name+' · '+selected.sku:'Choose an available kit for this board and processor to complete the build.';
     $('#memory .note').textContent=(demo?'Demo only. Kit approvals and availability are simulated.':'Manual stock and Battleware approvals apply to this CPU and board.')+' XMP speeds require stability testing.';
     advisor();
   }
   $('#purpose').onchange=e=>{goal=+e.target.value;$('#task').value='';$('#hint').textContent='';advisor()};
   $('#pref').onchange=advisor;
   function suggest(){
     const task=$('#task').value.trim(),result=infer(task);
     if(result<0){$('#hint').textContent='Choose the closest workload from the menu below the text box.';return}
     goal=result;$('#purpose').value=result;$('#hint').textContent='Detected '+useCases[goal]+'. Change the menu if needed.';advisor();
   }
   $('#task').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();suggest()}};
   memory.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;e.stopPropagation();
    if(b.disabled)return;
    if(b.id==='suggest'){suggest();return}
    if(b.dataset.size){browse=+b.dataset.size;drawRam();return}
    const i=b.id==='applyRam'?rec:+b.dataset.kit;
    if(kits[i]&&!lockReason(kits[i])){s.memory=i;browse=kits[i].gb;update();memory.querySelector('[data-kit="'+i+'"]').focus({preventScroll:true})}
   });

   let family='NVIDIA';
   const gpuDemo=()=>!Object.hasOwn(retail,'gpuStock')||retail.gpuDemo===true;
   const enabled=g=>!!g&&(Object.hasOwn(retail,'gpuStock')?retail.gpuStock?.[g.sku]===true:!regional.includes(g.sku));
   const gpu=$('#gpu');
   gpu.querySelector('.options').remove();
   gpu.insertAdjacentHTML('beforeend',`<style>
   #gpu .brands{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:13px 0}
   #gpu .brands button{padding:12px;border:1px solid #3f424c;background:#17181d;border-radius:4px;font-weight:bold;text-align:left;line-height:1.3}
   .brands button:before{content:"";display:inline-block;width:9px;height:9px;background:var(--vendor);margin-right:9px;transform:skew(-12deg)}
   #gpu .brands [aria-pressed=true]{border-color:var(--vendor);box-shadow:inset 0 -2px var(--vendor)}
   #gpu .brands button span{font-weight:400}
   #gpu .options.cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
   #gpu .cards button{padding:13px;text-decoration:none}
   #gpu .cards button b{font-size:16px;letter-spacing:-.3px}
   #gpu .cards button strong{font-size:13px;color:#ffcc8c;margin-top:8px;display:block}
   #gpu .cards button:disabled strong{color:#aaa}
   #gpu .cards button:disabled{opacity:.67}
   .gpuDetails{border-left:3px solid #f12936;background:#1a1b21;padding:13px 15px;margin-top:12px;font-size:13px;line-height:1.65;overflow-wrap:anywhere}
   .gpuDetails a{font-size:12px;text-underline-offset:3px}.gpuDetails small{display:block;text-align:left}
   @media(max-width:540px){#gpu .cards button{padding:10px}#gpu .cards button b{font-size:14px}#gpu .cards button span{font-size:11px}#gpu .brands button{font-size:13px;padding:10px}}
   @media(max-width:350px){#gpu .options.cards{grid-template-columns:1fr}}
   </style>
   <div class="brands"><button type="button" data-brand="NVIDIA" style="--vendor:#9acc47">NVIDIA GeForce<span>RTX 50 Series</span></button><button type="button" data-brand="AMD" style="--vendor:#ff555c">AMD Radeon<span>RX 9000 Series</span></button></div>
   <div class="options cards" role="group" aria-label="ASUS graphics cards"></div>
   <div class="gpuDetails" aria-live="polite"></div>`);
   const cards=$('#gpu .cards');
   gpu.querySelector('.brands').addEventListener('click',e=>{
     e.stopPropagation();const b=e.target.closest('button');if(b){family=b.dataset.brand;drawGpu()}
   });
   function drawGpu(){
     const g=gpus[s.gpu],af=root.activeElement?.dataset?.key==='gpu'?root.activeElement.dataset.index:null;
     gpu.querySelectorAll('[data-brand]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.brand===family));
     cards.innerHTML=gpus.map((c,i)=>c.family!==family?'':`<button type="button" data-key="gpu" data-index="${i}" aria-pressed="${s.gpu===i}" ${enabled(c)?'':'disabled'}>
       <b>${c.name}</b><span>ASUS ${c.series}</span><span>${c.mem} · ${c.psu} W PSU</span>
       <strong>${enabled(c)?retailText(c.sku):regional.includes(c.sku)?'Check US supply':'Unavailable'}</strong></button>`).join('');
     if(af!=null)cards.querySelector('[data-index="'+af+'"]')?.focus({preventScroll:true});
     const note=gpu.querySelector('.note');note.hidden=false;
     note.textContent=(gpuDemo()?'Sample availability. ':'Manual availability. ')+'Switching brands lets you compare. Select a card to change your build.';
     $('.gpuDetails').innerHTML=!g?'Select an available ASUS graphics card.':`<b>Selected · ASUS ${g.series} ${g.name} · ${g.mem}</b><br>${g.dims.join(' × ')} mm · ${g.slots} slots · ${g.power} · ${g.psu} W recommended<br><a href="${g.url}" target="_blank" rel="noopener">${g.sku} ↗</a><small>Confirm clearance in the Founder’s chassis, power cables and final PSU sizing before assembly.</small>`;
   }
   const prompts={
    edition:['Which finishes are available?','Does the finish affect performance?'],
    gpu:['What do I need for 1440p?','Compare AMD and NVIDIA','Which power cables?'],
    cpu:['Which CPU for streaming?','Do AMD graphics work with Intel?'],
    board:['How many SSDs will fit?','Which board for a capture card?'],
    memory:['How much RAM for streaming?','What do CL and XMP mean?'],
    supply:['Is my PSU big enough?','Which cables do I need?'],
    os:['Home or Pro for gaming?','Where does Windows install?'],
    drives:['How many drives can I add?','Should I separate games from Windows?']
   };
   function localAnswer(key,q){
     const g=gpus[s.gpu],query=q.toLowerCase(),slots=activeSlots(),n=chosen.filter(Boolean).length;
     const avail=gpus.filter(enabled),find=names=>names.map(name=>avail.find(c=>c.name===name&&parseInt(c.mem)>=12)).filter(Boolean).map(c=>c.name+' '+parseInt(c.mem)+' GB');
     const cable=g?g.name+' uses '+g.power+'. ASUS recommends a '+g.psu+' W system PSU. You selected '+groups.supply[1][s.supply][0]+'. Confirm the exact PSU connector set, cable clearance and full system load.':'Pick an available card to check wattage and connectors.';
     const storage=groups.board[1][s.board][0]+' has '+slots.length+' usable M.2 positions in this plan. You have '+n+' selected and '+(slots.length-n)+' open. '+$('#drives .note').textContent;
     const fallback='The local guide covers the suggested questions here. For an open-ended answer, the store owner can connect the live advisor.';
     if(key==='gpu'&&/4k|1440|1080|resolution|monitor/.test(query)){
       const tier=/4k/.test(query)?'4K':/1080/.test(query)?'1080p':'1440p';
       const picks=find(tier==='4K'?['RX 9070 XT','RTX 5080','RTX 5090']:tier==='1440p'?['RX 9070','RTX 5070','RX 9070 XT','RTX 5070 Ti']:['RX 9060 XT','RTX 5060 Ti']);
       return picks.length?'For '+tier+', compare '+picks.join(', ')+'. These are starting points. Check your game, refresh target and ray tracing settings before spending more.':'No starting picks for '+tier+' are enabled. Check the current catalog.';
     }
     if((key==='supply'||key==='gpu')&&/watt|cable|pin|power|psu|supply|enough|connector/.test(query))return cable;
     if(key==='gpu'&&/amd|nvidia|radeon|geforce|compare|rtx|rx /.test(query))return 'Both families work with this Intel platform. Compare game benchmarks at your monitor resolution and check whether your apps need NVIDIA CUDA. For supported games, compare NVIDIA DLSS and AMD FSR. The brand tabs leave your selection unchanged until you pick a card.';
     if(key==='gpu'&&/size|fit|length|slot|case|clearance/.test(query))return g?g.name+' measures '+g.dims.join(' × ')+' mm and occupies '+g.slots+' slots. Chassis fit still needs confirmation.':'Choose a GPU to see dimensions.';
     if(key==='gpu'&&/memory|vram|gb/.test(query))return g?'Your '+g.name+' has '+g.mem+'. Higher texture settings and resolutions can use more VRAM. More VRAM alone does not guarantee higher frame rates.':'Select a card to check video memory.';
     if(key==='edition'&&/finish|theme|edition|available|performance|color|case/.test(query))return 'Founder’s is the only finish available. The upcoming themes are cosmetic. The prototype still needs physical fit checks.';
     if(key==='board'&&/capture|expansion|pcie/.test(query))return 'On the B860-F, reserve the secondary PCIe slot in storage. That leaves three usable M.2 positions. Confirm GPU thickness and card clearance for your capture card on any board.';
     if(key==='drives'&&/separat|games|windows|boot|primary/.test(query))return 'The first drive is required for Windows. One large SSD can hold games too. A second drive makes it easier to manage a large library separately. Keep an independent backup either way.';
     if((key==='board'||key==='drives')&&/m\.2|ssd|slot|drive|nvme|storage|fit/.test(query))return storage;
     if(key==='os'&&/install|drive|c:/.test(query))return 'Windows installs on M.2_1, the required C: drive. '+(chosen[0]?'You selected '+disk(chosen[0]).label+'.':'Choose an available boot SSD.');
     if(key==='os'&&/home|pro|game|gaming|edition|windows/.test(query))return 'Home is a good starting point for gaming. Consider Pro for Remote Desktop hosting, domain join or Hyper-V. Each build needs its own Windows license.';
     if(key==='cpu'&&/amd|radeon|intel/.test(query))return 'An AMD Radeon graphics card can work with an Intel CPU. These three boards use Intel LGA1851 CPUs. Verify the BIOS version before assembly.';
     if(key==='cpu'&&/stream|gaming|processor|cpu|edit/.test(query))return 'Start with Ultra 5 for a gaming budget, compare Ultra 7 for simultaneous gaming and streaming, and consider Ultra 9 for heavy CPU work. A GPU encoder can reduce the streaming load on the CPU.';
     if(key==='memory'&&/cl\b|latency|timing|speed|xmp/.test(query))return 'CL is a delay in memory clock cycles. Compare the nanosecond estimates alongside the transfer rate. XMP is an optional BIOS profile whose rated speeds require stability testing.';
     if(key==='memory'&&/ram|stream|gaming|gb|how much|memory/.test(query)){
       const target=/stream/.test(query)?48:/edit|video/.test(query)?64:32;
       const k=kits.filter(k=>!lockReason(k)&&k.gb>=target).sort((a,b)=>a.gb-b.gb)[0];
       return k?'Start by comparing '+k.gb+' GB '+k.name+' with the other enabled kits. The memory advisor above can narrow the choice by workload and preference.':'No enabled kit meets that starting capacity. Check the board and CPU approvals.';
     }
     return fallback;
   }
   let endpoint='';
   try{const u=new URL(this.dataset.advisor);if(u.protocol==='https:'&&!u.username&&!u.password&&u.pathname==='/ask'&&!u.search&&!u.hash)endpoint=u.href}catch{}
   const block=document.createElement('div');
   block.innerHTML=`<style>
    .ask{margin:16px 0 0;padding:13px;border:1px solid #343743;border-radius:5px;background:linear-gradient(110deg,#181922,#101116);text-align:left}
    .ask .askHead{display:flex;justify-content:space-between;align-items:center;gap:5px}
    .ask b{font-size:14px}.ask b:before{content:'✦';color:#ff4b5a;margin-right:7px}.ask small{font-size:11px}
    .ask .entry{display:flex;gap:6px;margin-top:9px}.ask input,.cloud input{background:#0d0e13;min-width:0;flex:1;border:1px solid #474853;color:white;border-radius:4px;padding:10px;font:inherit;font-size:14px}
    section .ask .entry button,#drives .ask .entry button{background:#cf1a28;padding:10px 15px;color:white;border-radius:4px;font-weight:bold}
    .chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:9px}
    section .ask .chips button,#drives .ask .chips button{font-size:12px;padding:5px 9px;border:1px solid #414351;border-radius:20px;color:#ddd;text-align:left;line-height:1.3}
    .ask .chips button:hover{background:#32343e}.ask button:disabled{opacity:.55}.reply{font-size:13px;white-space:pre-line;line-height:1.6;overflow-wrap:anywhere}
    .reply:not(:empty){margin-top:10px;border-top:1px solid #3c3d48;padding-top:10px}
    .cloud{background:#191b20;margin:8px 0 20px;padding:16px;color:#ddd;overflow-wrap:anywhere}.cloud input{display:block;width:100%;margin:10px 0}.cloud button{padding:9px;background:#393d49;border-radius:5px}
    @media(max-width:640px){.ask input,.cloud input{font-size:16px}.ask{padding:10px}}
   </style>`;
   $('.grid').before(block);
   let live=false,pass='',generation=0;
   const histories={},panels=[];
   function clearChats(){
     generation++;
     panels.forEach(el=>{el.querySelector('.reply').textContent='';el.querySelector('input').value='';el.querySelector('small').textContent=live?'Live · OpenAI':'Local guide · Preset answers';el.querySelectorAll('button').forEach(b=>b.disabled=false)});
     for(const key of Object.keys(histories))delete histories[key];
   }
   if(endpoint){
     const gate=document.createElement('details');gate.className='cloud';
     gate.innerHTML='<summary>Enable live AI for this editor session</summary><p>Test access only. Sends questions, recent follow-ups and component choices to the Battleware server and OpenAI. Leave out personal details and supplier information. AI suggestions can be wrong. Build checks stay in control.</p><p class="origin"></p><input type="password" autocomplete="off" aria-label="Editor access code" placeholder="Editor access code"><button type="button">Enable live mode</button>';
     gate.querySelector('.origin').textContent='Storefront origin for Render setup · '+location.origin;
     const pin=gate.querySelector('input'),toggle=gate.querySelector('button');
     toggle.onclick=()=>{if(!live&&!pin.value)return;pass=live?'':pin.value;pin.value='';live=!!pass;toggle.textContent=live?'Return to local mode':'Enable live mode';pin.hidden=live;clearChats()};
     block.append(gate);
   }
   function context(){
    return {gpu:gpus[s.gpu]?.sku||null,enabledCards:gpus.filter(enabled).map(x=>x.sku),cpu:s.cpu,board:s.board,ram:kits[s.memory]?.sku||null,enabledRAM:kits.filter(k=>!lockReason(k)).map(k=>k.sku),supply:s.supply,os:s.os,drives:chosen.slice(),slots:activeSlots(),driveOptions:catalog.filter(d=>available(d,-1)).map(d=>d.id),simulated:gpuDemo()||ramDemo()||!!retail.ramExample||!retail.stock};
   }
   for(const [key,questions] of Object.entries(prompts)){
     const el=document.createElement('div');el.className='ask';
     el.innerHTML=`<div class="askHead"><b>Ask AI</b><small>Local guide · Preset answers</small></div><div class="entry"><input maxlength="360" autocomplete="off" aria-label="Ask about ${groups[key][0]}" placeholder="Ask about ${groups[key][0].toLowerCase()}…"><button class="send" type="button">Ask</button></div><div class="chips">${questions.map(q=>'<button type="button">'+q+'</button>').join('')}</div><div class="reply" role="status"></div>`;
     panels.push(el);$('#'+key).append(el);
     const input=el.querySelector('input'),reply=el.querySelector('.reply'),buttons=el.querySelectorAll('button');
     async function send(question){
       question=question.trim();if(!question||buttons[0].disabled)return;
       const stamp=generation;
       input.value='';
       const answer=(mode,text)=>{reply.textContent=question+'\n'+mode+' · '+text};
       if(!live){answer('Local guide',localAnswer(key,question));return}
       buttons.forEach(b=>b.disabled=true);reply.textContent='Checking your build…';
       try{
         const history=histories[key]||[];
         const response=await fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json','Authorization':'Bearer '+pass},body:JSON.stringify({section:key,question,context:context(),history}),signal:AbortSignal.timeout(30000)});
         if(!response.ok)throw new Error(String(response.status));
         const data=await response.json();if(stamp!==generation)return;
         if(!data.answer)throw Error('empty');
         histories[key]=[...history,{question,answer:data.answer}].slice(-2);answer('Live AI',data.answer);
       }catch(e){
         if(stamp===generation)answer(e.message==='401'?'Check editor code. Local guide':e.message==='429'?'Limit reached. Local guide':'Live AI unavailable. Local guide',localAnswer(key,question));
       }finally{if(stamp===generation)buttons.forEach(b=>b.disabled=false)}
     }
     el.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(b)send(b.classList.contains('send')?input.value:b.textContent)});
     input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();send(input.value)}});
     el.addEventListener('change',e=>e.stopPropagation());
   }

   const ids=()=>['base',gpus[s.gpu]?.sku,...['board','cpu','supply'].map(k=>k+s[k]),kits[s.memory]?.sku,'os'+s.os,...chosen.filter(Boolean)];
   const price=()=>{if(!enabled(gpus[s.gpu])||!chosen[0]||!kits[s.memory]||lockReason(kits[s.memory]))return null;const values=ids().map(key=>retail[key]);return values.every(v=>Number.isFinite(v)&&v>0&&v<10000000)?values.reduce((acc,v)=>acc+Math.round(v*100),0)/100:null};
   let report='';
   // PRIVATE_UI
   function update(){
     clearChats();
     if(!enabled(gpus[s.gpu]))s.gpu=-1;
     const card=gpus[s.gpu];
     drawGpu();
     const {floor,slots,allowed}=evaluate(s);
     const changed=[];
     if(!allowed('supply',s.supply)){
       s.supply=groups.supply[1].findIndex(row=>row[2]>=floor);
       changed.push('Power supply raised to '+groups.supply[1][s.supply][0]+'.');
     }
     drawRam();
     const ram=kits[s.memory];
     const capacity=renderStorage();
     if(!ram)$('#board .note').textContent+=' Select an approved memory kit.';
     root.querySelectorAll('#os button[data-key]').forEach((b,i)=>{
       let txt=b.querySelector('span');if(!txt){txt=document.createElement('span');b.append(txt)}
       txt.textContent=retailText('os'+i);
     });
     $('.save').disabled=!card||!chosen[0]||!ram;
     $('.save').style.opacity=card&&chosen[0]&&ram?'1':'.45';
     root.querySelectorAll('[data-key]').forEach(btn=>{
       const k=btn.dataset.key,i=Number(btn.dataset.index);
       btn.disabled=k==='gpu'?!enabled(gpus[i]):!allowed(k,i);
       btn.setAttribute('aria-pressed',s[k]===i?'true':'false');
     });
     const get=k=>groups[k][1][s[k]];
     
     function note(k,text){const p=$('#'+k+' .note');p.hidden=false;p.textContent=text;}
     note('supply',card?'ASUS recommends '+floor+' W for this '+card.name+'. Check '+card.power+' and CPU load. Lower options are disabled.':'Choose a graphics card to check the power supply.');
     $('.scene img').src=images[s.edition];
     $('.scene').style.setProperty('--image','url("'+images[s.edition]+'")');
     $('h4').textContent=get('edition')[0];
     const rows=Object.keys(groups).slice(1,-1).map(k=>[groups[k][0],k==='gpu'?(card?card.name+' · '+card.mem.split(' GDDR')[0]:'Card required'):k==='memory'?(ram?ram.gb+' GB '+ram.name+' · '+ram.speed+' CL'+ram.timing.slice(0,2):'Kit required'):get(k)[0]]);
     chosen.forEach((id,i)=>{if(id)rows.push(['M.2_'+(i+1)+(i?'':' (C:)'),disk(id).label])});
     rows.push(['Storage',capacity+' TB total']);
     $('dl').innerHTML=rows.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('');
     const amount=price();
     const label=!card?'Choose graphics':!ram?'Choose memory':!chosen[0]?'Select a C: drive':amount===null?'Awaiting prices':usd(amount);
     $('.total').innerHTML='<span>Estimated build total · USD</span>'+label;
     // PRIVATE_TOTAL
     const status=!card?'Graphics card required':!ram?'Memory selection required':chosen[0]?'Pending hardware approval':'Windows drive required';
     $('.info').textContent=changed.concat(status).join(' ');
     report=['BATTLEWARE / '+get('edition')[0]+' / Design concept',status,'Estimated build total (USD): '+label,'',...rows.map(a=>a.join(': ')),'','Platform: Intel Core Ultra / ASUS ROG ATX / '+(ram?'2 × '+ram.gb/2+' GB DDR5 / Corsair '+ram.sku+' / XMP '+ram.speed+' MT/s / '+ram.timing+' / 1.40 V':'No memory selected'),(ramDemo()||retail.ramExample?'Demo memory approvals only.':'Check tested kit revision and BIOS.'),(card?'ASUS '+card.sku+' / '+card.mem+' / '+card.dims.join(' x ')+' mm / '+card.slots+' slots / '+card.power+' / '+floor+' W recommended':'No card selected'),(gpuDemo()?'Demo GPU availability only.':'Verify GPU availability before quoting.'),$('#drives .note').textContent,'','Review exact GPU, PSU, cabling, memory kit, cooler, BIOS, storage and case before quoting. Estimate only, excluding tax and customer shipping. No order placed.'].join('\n');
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
     if(b.classList.contains('reset')) {Object.assign(s,defaults);family="NVIDIA";goal=0;browse=64;$('#task').value='';$('#hint').textContent='';$('#pref').selectedIndex=0;$('#purpose').value=0;chosen=['','','','','',''];chosen[0]=pickable(0)[0]?.id||'';notice='';lastBoard='';keepCard=false;}
     else if(b.dataset.key)s[b.dataset.key]=Number(b.dataset.index);else return;
     update();
   });
   update();
  }
 }
 customElements.define('bw-builder-lab',Lab);
})();
