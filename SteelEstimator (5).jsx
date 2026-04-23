import { useState, useRef } from "react";

// ─── DESIGN TOKENS & GLOBAL CSS ──────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

:root{
  --navy:        #0f2044;
  --navy-mid:    #1a3461;
  --navy-soft:   #234080;
  --blue:        #2461d6;
  --blue-h:      #1d52c0;
  --blue-tint:   #e8f0fd;
  --blue-bdr:    #c0d4f8;
  --success:     #0d9f6e;
  --success-bg:  #ecfdf5;
  --success-bdr: #a7f3d0;
  --danger:      #c8372d;
  --warn:        #b45309;
  --bg:          #f4f6fb;
  --bg2:         #edf0f7;
  --surface:     #ffffff;
  --border:      #e2e8f0;
  --bsoft:       #f0f4f9;
  --text:        #0f2044;
  --t2:          #374151;
  --t3:          #64748b;
  --t4:          #94a3b8;
  --r:           10px;
  --rlg:         14px;
  --rxl:         18px;
  --sh:          0 1px 4px rgba(15,32,68,.07),0 2px 10px rgba(15,32,68,.05);
  --shmd:        0 2px 8px rgba(15,32,68,.06),0 8px 28px rgba(15,32,68,.07);
  --focus:       0 0 0 3px rgba(36,97,214,.18);
}

body{
  font-family:'Plus Jakarta Sans',system-ui,sans-serif;
  background:var(--bg);color:var(--text);
  min-height:100vh;-webkit-font-smoothing:antialiased;line-height:1.5;
}

/* ── HEADER ── */
.hdr{background:var(--navy);position:sticky;top:0;z-index:60;border-bottom:1px solid rgba(255,255,255,.06)}
.hdr-in{max-width:1000px;margin:0 auto;padding:0 28px;height:58px;display:flex;align-items:center;justify-content:space-between}
.logo{display:flex;align-items:center;gap:10px;user-select:none}
.logo-ico{width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#2461d6,#4a8cff);display:flex;align-items:center;justify-content:center;font-size:15px;box-shadow:0 2px 6px rgba(36,97,214,.4)}
.logo-nm{font-size:15px;font-weight:700;color:#fff;letter-spacing:-.02em}
.logo-nm b{color:#7fb3ff}
.hdr-nav{display:flex;gap:2px}
.hn{display:flex;align-items:center;gap:6px;background:transparent;border:none;color:rgba(255,255,255,.55);font-family:inherit;font-size:13px;font-weight:500;padding:7px 14px;border-radius:6px;cursor:pointer;transition:all .15s}
.hn:hover{background:rgba(255,255,255,.09);color:#fff}
.hn.on{background:rgba(255,255,255,.14);color:#fff;font-weight:600}
.hn-bdg{background:#2461d6;color:#fff;font-size:10px;font-weight:700;padding:1px 7px;border-radius:10px}

/* ── HERO ── */
.hero{background:linear-gradient(118deg,var(--navy) 0%,var(--navy-mid) 60%,#1d4a9e 100%);padding:44px 28px 40px}
.hero-in{max-width:1000px;margin:0 auto;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;flex-wrap:wrap}
.hero-pill{display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:4px 12px;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.75);margin-bottom:14px}
.hero-h{font-size:26px;font-weight:700;color:#fff;letter-spacing:-.025em;line-height:1.2;margin-bottom:8px}
.hero-sub{font-size:14px;color:rgba(255,255,255,.6);max-width:480px;line-height:1.65}
.hero-meta{display:flex;gap:28px;flex-wrap:wrap;padding:14px 20px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:10px;flex-shrink:0}
.hm-val{font-size:22px;font-weight:700;color:#fff;line-height:1}
.hm-lbl{font-size:11px;color:rgba(255,255,255,.5);margin-top:2px}

/* ── PAGE ── */
.page{max-width:1000px;margin:0 auto;padding:32px 28px 72px}

/* ── STEP BAR ── */
.steps{background:var(--surface);border:1px solid var(--border);border-radius:var(--rxl);box-shadow:var(--sh);padding:20px 24px 0;margin-bottom:24px;overflow-x:auto}
.steps-nodes{display:flex;align-items:center;padding-bottom:20px}
.steps-progress{height:3px;background:var(--border);border-radius:0 0 var(--rxl) var(--rxl);overflow:hidden;margin:0 -1px}
.steps-progress-fill{height:100%;background:linear-gradient(90deg,var(--blue),#4a8cff);border-radius:0 0 var(--rxl) var(--rxl);transition:width .4s cubic-bezier(.4,0,.2,1)}
.sn{display:flex;align-items:center;gap:9px;flex-shrink:0}
.sb{width:28px;height:28px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;border:2px solid var(--border);color:var(--t4);background:var(--surface);transition:all .2s}
.sn.done .sb{background:var(--success);border-color:var(--success);color:#fff}
.sn.cur .sb{background:var(--navy);border-color:var(--navy);color:#fff;box-shadow:0 0 0 4px rgba(15,32,68,.1)}
.slbl{font-size:12px;font-weight:600;color:var(--t4);white-space:nowrap;transition:color .2s}
.shnt{font-size:10px;color:var(--t4);white-space:nowrap}
.sn.done .slbl{color:var(--t3)}
.sn.cur .slbl{color:var(--navy)}
.sline{flex:1;height:2px;background:var(--border);margin:0 10px;border-radius:1px;min-width:16px;position:relative;overflow:hidden}
.sfill{position:absolute;top:0;left:0;height:100%;background:var(--success);transition:width .3s ease}

/* ── CARD ── */
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--rxl);box-shadow:var(--sh);margin-bottom:20px;overflow:hidden;transition:box-shadow .2s}
.card:hover{box-shadow:var(--shmd)}
.card-head{padding:18px 24px;border-bottom:1px solid var(--bsoft);display:flex;align-items:center;gap:14px}
.chl{display:flex;align-items:center;gap:14px;flex:1;min-width:0}
.card-ico{width:40px;height:40px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:18px;background:var(--blue-tint);border:1px solid var(--blue-bdr)}
.card-ttl{font-size:14px;font-weight:700;color:var(--text);letter-spacing:-.01em}
.card-sub{font-size:12px;color:var(--t3);margin-top:2px}
.card-body{padding:24px}

/* ── FIELDS ── */
.fg2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.f{display:flex;flex-direction:column;gap:5px}
.flbl{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--t3)}
.req{color:var(--danger)}
.finp{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--r);color:var(--text);font-family:inherit;font-size:14px;padding:10px 13px;outline:none;transition:border-color .15s,box-shadow .15s;width:100%}
.finp::placeholder{color:var(--t4)}
.finp:hover{border-color:#cbd5e1}
.finp:focus{border-color:var(--blue);box-shadow:var(--focus)}
.finp.bad{border-color:var(--danger);box-shadow:0 0 0 3px rgba(200,55,45,.1)}
.ferr{font-size:11px;color:var(--danger);font-weight:600;display:flex;align-items:center;gap:4px}
.finp[type=date]::-webkit-calendar-picker-indicator{opacity:.45;cursor:pointer}

/* ── SCOPE ── */
.scope-wrap{display:flex;flex-direction:column;gap:20px}
.sg-head{display:flex;align-items:center;gap:8px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--bsoft)}
.sg-dot{width:8px;height:8px;border-radius:2px;background:var(--blue);flex-shrink:0}
.sg-ttl{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--navy-soft)}
.sg-cnt{font-size:10px;color:var(--t4);background:var(--bg2);border-radius:10px;padding:1px 7px;font-weight:600}
.sg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.scb{display:flex;align-items:center;gap:9px;padding:10px 13px;border-radius:var(--r);border:1.5px solid var(--border);cursor:pointer;user-select:none;transition:all .15s;background:var(--surface)}
.scb:hover{border-color:var(--blue-bdr);background:var(--blue-tint)}
.scb.on{border-color:var(--blue);background:var(--blue-tint)}
.scb input{display:none}
.cbbox{width:17px;height:17px;border-radius:4px;flex-shrink:0;border:1.5px solid var(--border);background:var(--surface);display:flex;align-items:center;justify-content:center;transition:all .15s}
.scb.on .cbbox{background:var(--blue);border-color:var(--blue)}
.cbchk{color:#fff;font-size:10px;font-weight:800;line-height:1}
.cbnm{font-size:13px;color:var(--t2);line-height:1.3;font-weight:500}
.scb.on .cbnm{color:var(--navy);font-weight:600}

/* ── COND FIELDS ── */
@keyframes fadeUp{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
.cond{border:1.5px solid var(--blue-bdr);border-radius:var(--rlg);background:var(--blue-tint);padding:18px 20px;animation:fadeUp .22s ease;position:relative;overflow:hidden}
.cond::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--blue),#4a8cff)}
.ctag{display:inline-flex;align-items:center;gap:5px;background:var(--blue);color:#fff;font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;border-radius:4px;padding:3px 9px;margin-bottom:12px}
.cfields{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}
.cnote{margin-top:8px;font-size:11px;color:var(--blue);font-weight:600;display:flex;align-items:center;gap:4px}
.cond-stack{display:flex;flex-direction:column;gap:14px}

/* ── PROFILE TABLE ── */
.pt-wrap{overflow-x:auto}
.pt{width:100%;border-collapse:collapse;min-width:520px}
.pt th{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--t4);padding:9px 12px;text-align:left;border-bottom:2px solid var(--border);background:var(--bg);white-space:nowrap}
.pt th.r{text-align:right}
.pt td{padding:8px 10px;border-bottom:1px solid var(--bsoft);vertical-align:middle;font-size:13px}
.pt tbody tr:hover{background:var(--bg)}
.pt tbody tr:last-child td{border-bottom:none}
.pt-sel{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--r);color:var(--text);font-family:inherit;font-size:13px;padding:7px 10px;outline:none;transition:border-color .15s,box-shadow .15s;width:100%;min-width:180px}
.pt-sel:focus{border-color:var(--blue);box-shadow:var(--focus)}
.pt-num{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--r);color:var(--text);font-family:'Geist Mono',monospace;font-size:13px;padding:7px 10px;outline:none;transition:border-color .15s,box-shadow .15s;width:90px;text-align:right}
.pt-num:focus{border-color:var(--blue);box-shadow:var(--focus)}
.pt-num.bad{border-color:var(--danger)}
.pt-calc{font-family:'Geist Mono',monospace;font-size:13px;font-weight:600;color:var(--navy-soft);text-align:right;min-width:80px;display:block}
.pt-rm{background:none;border:none;cursor:pointer;color:var(--t4);font-size:16px;padding:2px 6px;line-height:1;transition:color .15s;border-radius:4px}
.pt-rm:hover{color:var(--danger);background:var(--danger-bg,#fee2e2)}
.pt-foot{display:flex;align-items:center;justify-content:space-between;padding:10px 0 0;flex-wrap:wrap;gap:8px}
.pt-total{font-family:'Geist Mono',monospace;font-size:13px;font-weight:700;color:var(--navy);background:var(--blue-tint);border:1px solid var(--blue-bdr);border-radius:var(--r);padding:6px 14px}
.pt-kgm-badge{font-size:11px;color:var(--t3);background:var(--bg2);border-radius:3px;padding:2px 7px;font-family:'Geist Mono',monospace;margin-left:6px}

/* ── FILE UPLOAD ── */
.drop{border:2px dashed #cbd5e1;border-radius:var(--rlg);padding:28px 24px;text-align:center;cursor:pointer;background:var(--surface);transition:all .2s}
.drop:hover,.drop.ov{border-color:var(--blue);background:var(--blue-tint)}
.drop-ico{font-size:32px;margin-bottom:10px;opacity:.45}
.drop-txt{font-size:13px;color:var(--t3);font-weight:500}
.drop-hint{font-size:11px;color:var(--t4);margin-top:4px}
.drop input{display:none}
.flist{display:flex;flex-direction:column;gap:6px;margin-top:12px}
.fi{display:flex;align-items:center;gap:10px;background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);padding:9px 13px}
.fi-nm{flex:1;font-size:13px;color:var(--t2);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fi-sz{font-size:11px;color:var(--t4);flex-shrink:0}
.fi-rm{background:none;border:none;cursor:pointer;color:var(--t4);font-size:15px;padding:0 2px;line-height:1;transition:color .15s;flex-shrink:0}
.fi-rm:hover{color:var(--danger)}

/* ── BOQ TABLE ── */
.boq-wrap{overflow-x:auto;border-radius:0 0 var(--rxl) var(--rxl)}
.boq{width:100%;border-collapse:collapse;min-width:620px}

/* header row */
.boq thead tr{background:var(--bg)}
.boq th{
  font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;
  color:var(--t4);padding:13px 20px;
  text-align:left;
  border-bottom:2px solid var(--border);
  white-space:nowrap;
}
.boq th.r{text-align:right}
.boq th:first-child{padding-left:24px}
.boq th:last-child{padding-right:24px}

/* body cells */
.boq td{
  padding:15px 20px;
  border-bottom:1px solid var(--bsoft);
  vertical-align:middle;
  font-size:14px;
}
.boq td:first-child{padding-left:24px}
.boq td:last-child{padding-right:24px}
.boq tbody tr{transition:background .1s}
.boq tbody tr:last-child td{border-bottom:none}
.boq tbody tr:hover{background:#fafbfd}

/* cell classes */
.td-num{color:var(--t4);font-size:12px;font-weight:600;width:40px;font-variant-numeric:tabular-nums}
.td-item{font-weight:600;color:var(--text);font-size:14px}
.td-desc{font-size:11px;color:var(--t3);margin-top:2px;font-weight:400}
.td-qty{font-family:'Geist Mono',monospace;font-size:13px;font-weight:600;color:var(--navy-soft);text-align:right;letter-spacing:-.01em}
.td-unit{color:var(--t3);font-size:12px;font-weight:500;text-align:left;padding-left:8px!important}
.td-up{font-family:'Geist Mono',monospace;font-size:13px;color:var(--t3);text-align:right;letter-spacing:-.01em}
.td-cost{font-family:'Geist Mono',monospace;font-size:14px;font-weight:700;color:var(--text);text-align:right;letter-spacing:-.02em}
.td-note{font-size:11px;color:var(--t4);max-width:160px}
.td-scope{font-size:11px;color:var(--t4);font-style:italic;text-align:right;display:block}

/* bar indicator */
.cost-bar-wrap{display:flex;align-items:center;justify-content:flex-end;gap:8px}
.cost-bar-track{width:60px;height:4px;background:var(--border);border-radius:2px;flex-shrink:0;overflow:hidden}
.cost-bar-fill{height:100%;border-radius:2px;background:var(--blue);transition:width .4s ease}

/* subtotal row */
.boq .subtotal-row td{
  background:var(--bsoft);
  padding:10px 20px;
  font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--t3);
  border-bottom:1px solid var(--border);
  border-top:1px solid var(--border);
}
.boq .subtotal-row td:first-child{padding-left:24px}
.boq .subtotal-row td:last-child{padding-right:24px}
.subtotal-amt{font-family:'Geist Mono',monospace;font-size:12px;font-weight:700;color:var(--navy-soft);text-align:right;letter-spacing:0}

/* total footer */
.boq tfoot{border-top:none}
.boq tfoot tr.tax-row td{
  background:var(--bg);
  padding:12px 20px;
  font-size:12px;color:var(--t3);
  border-bottom:1px solid var(--border);
}
.boq tfoot tr.tax-row td:first-child{padding-left:24px}
.boq tfoot tr.tax-row td:last-child{padding-right:24px}
.boq tfoot tr.grand-row td{
  background:var(--navy);
  padding:18px 20px;
  border-top:none;
}
.boq tfoot tr.grand-row td:first-child{padding-left:24px;border-radius:0 0 0 var(--rxl)}
.boq tfoot tr.grand-row td:last-child{padding-right:24px;border-radius:0 0 var(--rxl) 0}
.grand-label{
  font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  color:rgba(255,255,255,.6);
  display:block;margin-bottom:2px;
}
.grand-note{font-size:10px;color:rgba(255,255,255,.35);font-weight:500}
.grand-amt{
  font-family:'Geist Mono',monospace;
  font-size:24px;font-weight:700;color:#fff;
  text-align:right;letter-spacing:-.03em;
  display:block;
}
.grand-currency{font-size:14px;color:rgba(255,255,255,.55);margin-right:2px;font-weight:500}

/* empty state */
.boq-empty{text-align:center;padding:52px 20px}
.boq-empty-ico{font-size:36px;opacity:.25;margin-bottom:12px}
.boq-empty-t{font-size:14px;color:var(--t3);font-weight:500}
.boq-empty-sub{font-size:12px;color:var(--t4);margin-top:4px}

/* ── STAT CARDS ── */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:22px}
.sc{background:var(--surface);border:1px solid var(--border);border-radius:var(--rlg);box-shadow:0 1px 2px rgba(15,32,68,.05);padding:18px 20px}
.sc-lbl{font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--t4);margin-bottom:8px}
.sc-val{font-size:24px;font-weight:700;color:var(--navy);letter-spacing:-.02em;line-height:1;font-family:'Geist Mono',monospace}
.sc-unit{font-size:11px;color:var(--t3);margin-top:4px}
.sc.ac{border-color:var(--blue-bdr);background:linear-gradient(135deg,var(--blue-tint),#f0f6ff)}
.sc.ac .sc-val{color:var(--blue)}

/* ── BUTTONS ── */
.btn-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:24px}
.btn{display:inline-flex;align-items:center;gap:7px;padding:10px 20px;border-radius:var(--r);font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;border:none;transition:all .15s;letter-spacing:.01em}
.btn-pri{background:var(--blue);color:#fff;box-shadow:0 2px 6px rgba(36,97,214,.3)}
.btn-pri:hover{background:var(--blue-h);box-shadow:0 4px 12px rgba(36,97,214,.35);transform:translateY(-1px)}
.btn-pri:active{transform:translateY(0)}
.btn-ok{background:var(--success);color:#fff;box-shadow:0 2px 6px rgba(13,159,110,.25)}
.btn-ok:hover{background:#0a8f63;transform:translateY(-1px)}
.btn-ok:active{transform:translateY(0)}
.btn-ghost{background:var(--surface);color:var(--t3);border:1.5px solid var(--border)}
.btn-ghost:hover{border-color:#cbd5e1;color:var(--t2)}
.btn-exp{background:var(--bg2);color:var(--navy-soft);border:1.5px solid var(--border)}
.btn-exp:hover{border-color:var(--blue-bdr);background:var(--blue-tint);color:var(--blue)}

/* ── ADMIN TABLE ── */
.at{width:100%;border-collapse:collapse}
.at th{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--t4);padding:10px 16px;text-align:left;border-bottom:2px solid var(--border);background:var(--bg)}
.at td{padding:13px 16px;border-bottom:1px solid var(--bsoft);font-size:13px}
.at tbody tr{cursor:pointer;transition:background .12s}
.at tbody tr:hover{background:var(--bg)}
.pill{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;padding:3px 10px;border-radius:20px}
.pill-ok{background:var(--success-bg);color:var(--success);border:1px solid var(--success-bdr)}
.stag{display:inline-block;margin:3px;background:var(--bg2);border:1px solid var(--border);border-radius:5px;padding:4px 10px;font-size:12px;font-weight:500;color:var(--t2)}
.div{border:none;border-top:1px solid var(--border);margin:18px 0}

/* ── TOAST ── */
.toast{position:fixed;bottom:28px;right:28px;z-index:100;background:var(--navy);color:#fff;padding:13px 20px;border-radius:10px;font-size:13px;font-weight:600;box-shadow:var(--shmd);display:flex;align-items:center;gap:8px;animation:fadeUp .25s ease;border-left:4px solid var(--success)}

/* ── RESPONSIVE ── */
@media(max-width:720px){
  .fg2{grid-template-columns:1fr}
  .sg-grid{grid-template-columns:1fr 1fr}
  .stats{grid-template-columns:1fr 1fr}
  .hero-in{flex-direction:column;align-items:flex-start}
  .page{padding:20px 16px 60px}
  .card-body{padding:16px}
  .card-head{padding:14px 16px}
  .hdr-in{padding:0 16px}
}
@media(max-width:480px){
  .sg-grid{grid-template-columns:1fr}
  .stats{grid-template-columns:1fr}
  .steps{padding:14px 16px}
}
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SCOPES = [
  {cat:"Steel & Structural", icon:"🏗", items:["Steel structure","Railings","Steel stairs","Trusses","Delta beams","Tie rods"]},
  {cat:"Floor & Roof",       icon:"🔲", items:["TRP","Combideck","Prefab slabs"]},
  {cat:"Facade",             icon:"🧱", items:["Sandwich panels"]},
  {cat:"Concrete",           icon:"⚙️", items:["Concrete beams","Concrete columns","Concrete walls","Prefabricated stairs"]},
];
const CONCRETE = ["Concrete beams","Concrete columns","Concrete walls","Prefabricated stairs"];
const STEPS = [
  {name:"Project Info",   hint:"Client & project"},
  {name:"Scope",          hint:"Select items"},
  {name:"Quantities",     hint:"Enter dimensions"},
  {name:"Review & Send",  hint:"BOQ summary"},
];

// ─── EUROCODE PROFILE LIBRARY (EN / European sections) ───────────────────────
// All weights in kg/m — edit freely, data is modular JSON
const PROFILE_LIBRARY = {
  "Beams / Columns": [
    {id:"IPE80",    label:"IPE 80",        kgm:6.0},
    {id:"IPE100",   label:"IPE 100",       kgm:8.1},
    {id:"IPE120",   label:"IPE 120",       kgm:10.4},
    {id:"IPE140",   label:"IPE 140",       kgm:12.9},
    {id:"IPE160",   label:"IPE 160",       kgm:15.8},
    {id:"IPE180",   label:"IPE 180",       kgm:18.8},
    {id:"IPE200",   label:"IPE 200",       kgm:22.4},
    {id:"IPE220",   label:"IPE 220",       kgm:26.2},
    {id:"IPE240",   label:"IPE 240",       kgm:30.7},
    {id:"IPE270",   label:"IPE 270",       kgm:36.1},
    {id:"IPE300",   label:"IPE 300",       kgm:42.2},
    {id:"IPE330",   label:"IPE 330",       kgm:49.1},
    {id:"IPE360",   label:"IPE 360",       kgm:57.1},
    {id:"IPE400",   label:"IPE 400",       kgm:66.3},
    {id:"IPE450",   label:"IPE 450",       kgm:77.6},
    {id:"IPE500",   label:"IPE 500",       kgm:90.7},
    {id:"IPE550",   label:"IPE 550",       kgm:106.0},
    {id:"IPE600",   label:"IPE 600",       kgm:122.0},
    {id:"HEA100",   label:"HEA 100",       kgm:16.7},
    {id:"HEA120",   label:"HEA 120",       kgm:19.9},
    {id:"HEA140",   label:"HEA 140",       kgm:24.7},
    {id:"HEA160",   label:"HEA 160",       kgm:30.4},
    {id:"HEA180",   label:"HEA 180",       kgm:35.5},
    {id:"HEA200",   label:"HEA 200",       kgm:42.3},
    {id:"HEA220",   label:"HEA 220",       kgm:50.5},
    {id:"HEA240",   label:"HEA 240",       kgm:60.3},
    {id:"HEA260",   label:"HEA 260",       kgm:68.2},
    {id:"HEA280",   label:"HEA 280",       kgm:76.4},
    {id:"HEA300",   label:"HEA 300",       kgm:88.3},
    {id:"HEA320",   label:"HEA 320",       kgm:97.6},
    {id:"HEA340",   label:"HEA 340",       kgm:105.0},
    {id:"HEA360",   label:"HEA 360",       kgm:112.0},
    {id:"HEA400",   label:"HEA 400",       kgm:125.0},
    {id:"HEA450",   label:"HEA 450",       kgm:140.0},
    {id:"HEA500",   label:"HEA 500",       kgm:155.0},
    {id:"HEB100",   label:"HEB 100",       kgm:20.4},
    {id:"HEB120",   label:"HEB 120",       kgm:26.7},
    {id:"HEB140",   label:"HEB 140",       kgm:33.7},
    {id:"HEB160",   label:"HEB 160",       kgm:42.6},
    {id:"HEB180",   label:"HEB 180",       kgm:51.2},
    {id:"HEB200",   label:"HEB 200",       kgm:61.3},
    {id:"HEB220",   label:"HEB 220",       kgm:71.5},
    {id:"HEB240",   label:"HEB 240",       kgm:83.2},
    {id:"HEB260",   label:"HEB 260",       kgm:93.0},
    {id:"HEB280",   label:"HEB 280",       kgm:103.0},
    {id:"HEB300",   label:"HEB 300",       kgm:117.0},
    {id:"HEM200",   label:"HEM 200",       kgm:103.0},
    {id:"HEM240",   label:"HEM 240",       kgm:157.0},
    {id:"HEM300",   label:"HEM 300",       kgm:238.0},
    {id:"UB203x133",label:"UB 203×133×25", kgm:25.1},
    {id:"UB254x146",label:"UB 254×146×31", kgm:31.1},
    {id:"UB305x165",label:"UB 305×165×40", kgm:40.3},
    {id:"UB406x178",label:"UB 406×178×54", kgm:54.1},
    {id:"UC152x152",label:"UC 152×152×23", kgm:23.0},
    {id:"UC203x203",label:"UC 203×203×46", kgm:46.1},
    {id:"UC254x254",label:"UC 254×254×73", kgm:73.1},
    {id:"UC305x305",label:"UC 305×305×97", kgm:97.1},
  ],
  "Open Sections": [
    {id:"L50x50x5",  label:"L 50×50×5",    kgm:3.77},
    {id:"L60x60x6",  label:"L 60×60×6",    kgm:5.42},
    {id:"L70x70x7",  label:"L 70×70×7",    kgm:7.38},
    {id:"L80x80x8",  label:"L 80×80×8",    kgm:9.63},
    {id:"L90x90x9",  label:"L 90×90×9",    kgm:12.2},
    {id:"L100x100x10",label:"L 100×100×10",kgm:15.1},
    {id:"L120x120x12",label:"L 120×120×12",kgm:21.9},
    {id:"UPN80",     label:"UPN 80",        kgm:8.64},
    {id:"UPN100",    label:"UPN 100",       kgm:11.0},
    {id:"UPN120",    label:"UPN 120",       kgm:13.4},
    {id:"UPN140",    label:"UPN 140",       kgm:16.0},
    {id:"UPN160",    label:"UPN 160",       kgm:18.8},
    {id:"UPN180",    label:"UPN 180",       kgm:22.0},
    {id:"UPN200",    label:"UPN 200",       kgm:25.3},
    {id:"UPN220",    label:"UPN 220",       kgm:29.4},
    {id:"UPN240",    label:"UPN 240",       kgm:33.2},
    {id:"UPE80",     label:"UPE 80",        kgm:7.64},
    {id:"UPE100",    label:"UPE 100",       kgm:9.74},
    {id:"UPE120",    label:"UPE 120",       kgm:11.9},
    {id:"PLATE10",   label:"Plate t=10mm",  kgm:78.5},  // kg/m per 1m width
    {id:"PLATE12",   label:"Plate t=12mm",  kgm:94.2},
    {id:"PLATE15",   label:"Plate t=15mm",  kgm:117.8},
    {id:"PLATE20",   label:"Plate t=20mm",  kgm:157.0},
  ],
  "Hollow Sections (SHS/RHS/CHS)": [
    {id:"RHS100x50x4", label:"RHS 100×50×4",  kgm:11.0},
    {id:"RHS100x50x5", label:"RHS 100×50×5",  kgm:13.5},
    {id:"RHS120x60x4", label:"RHS 120×60×4",  kgm:13.4},
    {id:"RHS120x60x5", label:"RHS 120×60×5",  kgm:16.5},
    {id:"RHS150x100x5",label:"RHS 150×100×5", kgm:19.6},
    {id:"RHS200x100x6",label:"RHS 200×100×6", kgm:27.4},
    {id:"RHS200x120x6",label:"RHS 200×120×6", kgm:29.5},
    {id:"SHS80x80x4",  label:"SHS 80×80×4",   kgm:9.45},
    {id:"SHS100x100x4",label:"SHS 100×100×4", kgm:12.0},
    {id:"SHS100x100x5",label:"SHS 100×100×5", kgm:14.8},
    {id:"SHS120x120x5",label:"SHS 120×120×5", kgm:17.8},
    {id:"SHS150x150x6",label:"SHS 150×150×6", kgm:26.3},
    {id:"SHS200x200x6",label:"SHS 200×200×6", kgm:35.7},
    {id:"CHS42x3",     label:"CHS Ø42.4×3",   kgm:2.91},
    {id:"CHS48x3",     label:"CHS Ø48.3×3",   kgm:3.38},
    {id:"CHS60x3",     label:"CHS Ø60.3×3",   kgm:4.37},
    {id:"CHS76x4",     label:"CHS Ø76.1×4",   kgm:7.11},
    {id:"CHS88x5",     label:"CHS Ø88.9×5",   kgm:10.3},
    {id:"CHS114x5",    label:"CHS Ø114.3×5",  kgm:13.5},
    {id:"CHS139x6",    label:"CHS Ø139.7×6",  kgm:19.8},
    {id:"CHS168x6",    label:"CHS Ø168.3×6",  kgm:24.0},
  ],
  "Cold-formed (EN 10219)": [
    {id:"VKR100x50x3", label:"VKR 100×50×3",  kgm:6.5},
    {id:"VKR100x50x4", label:"VKR 100×50×4",  kgm:8.49},
    {id:"VKR120x60x3", label:"VKR 120×60×3",  kgm:7.84},
    {id:"VKR120x60x4", label:"VKR 120×60×4",  kgm:10.3},
    {id:"VKR150x100x4",label:"VKR 150×100×4", kgm:14.7},
    {id:"VKR200x100x5",label:"VKR 200×100×5", kgm:22.6},
    {id:"KKR60x60x3",  label:"KKR 60×60×3",   kgm:5.29},
    {id:"KKR80x80x3",  label:"KKR 80×80×3",   kgm:7.18},
    {id:"KKR80x80x4",  label:"KKR 80×80×4",   kgm:9.41},
    {id:"KKR100x100x4",label:"KKR 100×100×4", kgm:11.9},
    {id:"KKR100x100x5",label:"KKR 100×100×5", kgm:14.7},
    {id:"KKR120x120x4",label:"KKR 120×120×4", kgm:14.4},
    {id:"KKR120x120x5",label:"KKR 120×120×5", kgm:17.8},
    {id:"KKR150x150x5",label:"KKR 150×150×5", kgm:22.6},
  ],
};
// flat lookup map id→kgm
const PROFILE_MAP = Object.values(PROFILE_LIBRARY).flat().reduce((acc,p)=>{acc[p.id]=p;return acc;},{});
// flat list for dropdowns
const PROFILE_LIST = Object.entries(PROFILE_LIBRARY).map(([group,profiles])=>({group,profiles}));

// Railing profiles
const RAILING_PROFILES = [
  {id:"flatbar40x5",  label:"Flat bar 40×5",    kgm:1.57},
  {id:"flatbar50x6",  label:"Flat bar 50×6",    kgm:2.36},
  {id:"pipe42",       label:"Pipe Ø42.4×3",     kgm:2.91},
  {id:"pipe48",       label:"Pipe Ø48.3×3",     kgm:3.38},
  {id:"pipe60",       label:"Pipe Ø60.3×3",     kgm:4.37},
  {id:"RHS50x30x3",   label:"RHS 50×30×3",      kgm:3.59},
  {id:"SHS40x40x3",   label:"SHS 40×40×3",      kgm:3.45},
  {id:"SHS50x50x3",   label:"SHS 50×50×3",      kgm:4.35},
  {id:"VKR60x40x3",   label:"VKR 60×40×3",      kgm:5.40},
  {id:"KKR50x50x3",   label:"KKR 50×50×3",      kgm:4.35},
  {id:"custom",       label:"Custom (enter kg/m)", kgm:null},
];

// European rates (€) — modular, easy to update
const RATES = {
  steel:    {label:"Steel fabricated",  unit:"kg",  rate:2.10},  // €/kg
  railings: {label:"Railings",          unit:"m",   rate:28.0},  // €/m
  trp:      {label:"TRP panels",        unit:"m²",  rate:35.0},  // €/m²
  concrete: {label:"Concrete elements", unit:"m³",  rate:120.0}, // €/m³
};

// ─── UTILS ────────────────────────────────────────────────────────────────────
const fmt  = n => Number(n).toLocaleString("de-DE",{maximumFractionDigits:0});      // European format
const fmtD = (n,d=1) => Number(n).toLocaleString("de-DE",{minimumFractionDigits:d,maximumFractionDigits:d});
const fmtE = n => "€\u00a0"+Number(n).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtB = b => b<1024?b+" B":b<1048576?(b/1024).toFixed(1)+" KB":(b/1048576).toFixed(1)+" MB";
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const uid = () => Math.random().toString(36).slice(2,8);

// ─── PROFILE-BASED BOQ CALCULATION ───────────────────────────────────────────
function calcBOQ(scopes, q) {
  const rows = [];
  const R = RATES;

  // Steel structure — profile table
  if (scopes.includes("Steel structure") && q.steelRows?.length) {
    const totalKg = q.steelRows.reduce((sum,r)=>{
      const p = PROFILE_MAP[r.profileId];
      const len = parseFloat(r.length)||0;
      return sum + (p ? p.kgm * len : 0);
    }, 0);
    const desc = q.steelRows
      .filter(r=>PROFILE_MAP[r.profileId]&&parseFloat(r.length)>0)
      .map(r=>`${PROFILE_MAP[r.profileId].label} × ${parseFloat(r.length).toFixed(2)} m`)
      .join("; ");
    if (totalKg > 0)
      rows.push({item:"Steel structure",desc,qty:totalKg,unit:"kg",up:R.steel.rate,cost:totalKg*R.steel.rate});
  }

  // TRP
  if (scopes.includes("TRP")) {
    const a=parseFloat(q.trpArea)||0;
    if(a>0) rows.push({item:"TRP panels",qty:a,unit:"m²",up:R.trp.rate,cost:a*R.trp.rate});
  }

  // Railings — profile table
  if (scopes.includes("Railings") && q.railRows?.length) {
    const totalM = q.railRows.reduce((sum,r)=>sum+(parseFloat(r.length)||0),0);
    const totalKg = q.railRows.reduce((sum,r)=>{
      const len = parseFloat(r.length)||0;
      const kgm = r.profileId==="custom" ? (parseFloat(r.customKgm)||0) : (RAILING_PROFILES.find(p=>p.id===r.profileId)?.kgm||0);
      return sum + kgm * len;
    },0);
    const desc = q.railRows.filter(r=>parseFloat(r.length)>0).map(r=>{
      const p = RAILING_PROFILES.find(x=>x.id===r.profileId);
      return `${p?.label||r.profileId} × ${parseFloat(r.length).toFixed(2)} m`;
    }).join("; ");
    if (totalM > 0)
      rows.push({item:"Railings",desc,qty:totalM,unit:"m",up:R.railings.rate,cost:totalM*R.railings.rate,note:`${fmtD(totalKg,1)} kg total`});
  }

  // Concrete
  if (CONCRETE.some(c=>scopes.includes(c))) {
    const v=parseFloat(q.concreteQty)||0;
    if(v>0) rows.push({item:"Concrete elements",qty:v,unit:"m³",up:R.concrete.rate,cost:v*R.concrete.rate});
  }

  // Scope-only extras (no quantity input)
  scopes.filter(s=>!["Steel structure","TRP","Railings",...CONCRETE].includes(s))
    .forEach(s=>rows.push({item:s,qty:null,unit:"—",up:null,cost:0,isExtra:true}));

  return rows;
}

// ─── EXCEL EXPORT (SheetJS) ───────────────────────────────────────────────────
function exportExcel(rows, info) {
  const go = (XLSX) => {
    const priced = rows.filter(r => !r.isExtra);
    const grand  = priced.reduce((s,r) => s+r.cost, 0);
    const data = [
      ["BILL OF QUANTITY — STEEL ESTIMATION"],
      [],
      ["Project Name",   info.projectName],
      ["Company",        info.companyName],
      ["Contact Person", info.contact],
      ["Email",          info.email],
      ["Delivery Date",  info.deliveryDate],
      [],
      ["#","Item","Description","Quantity","Unit","Rate (€)","Amount (€)"],
      ...rows.map((r,i)=>[
        i+1, r.item, r.desc||r.note||"",
        r.qty!=null ? +Number(r.qty).toFixed(2) : "—",
        r.unit,
        r.up!=null ? r.up : "—",
        !r.isExtra && r.cost ? +r.cost.toFixed(2) : "Scope only",
      ]),
      [],
      ["","","","","","Grand Total (€)", +grand.toFixed(2)],
    ];
    const ws = XLSX.utils.aoa_to_sheet(data);
    ws["!cols"] = [{wch:4},{wch:22},{wch:36},{wch:12},{wch:8},{wch:12},{wch:14}];
    ws["!merges"] = [{s:{r:0,c:0},e:{r:0,c:6}}];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "BOQ");
    XLSX.writeFile(wb, `BOQ_${(info.projectName||"estimate").replace(/\s+/g,"_")}.xlsx`);
  };
  if (window.XLSX) { go(window.XLSX); return; }
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
  s.onload = () => go(window.XLSX);
  document.head.appendChild(s);
}

// ─── NUMERIC FIELD VALIDATION ─────────────────────────────────────────────────
function validateQty(q, scopes) {
  const errs = {};
  if (scopes.includes("Steel structure")) {
    const validRows = (q.steelRows||[]).filter(r=>PROFILE_MAP[r.profileId]&&parseFloat(r.length)>0);
    if (!validRows.length) errs.steelRows = "Add at least one steel profile with length > 0";
  }
  if (scopes.includes("TRP") && !(parseFloat(q.trpArea)>0))
    errs.trpArea = "Enter TRP area > 0";
  if (scopes.includes("Railings")) {
    const validRows = (q.railRows||[]).filter(r=>parseFloat(r.length)>0);
    if (!validRows.length) errs.railRows = "Add at least one railing row with length > 0";
  }
  if (CONCRETE.some(c=>scopes.includes(c)) && !(parseFloat(q.concreteQty)>0))
    errs.concreteQty = "Enter concrete quantity > 0";
  return errs;
}

// ─── EMAILJS CONFIG ───────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = "service_qk8dfuj";
const EMAILJS_TEMPLATE_ID = "template_62p413f";
const EMAILJS_PUBLIC_KEY  = "XAQMpg6TiniCjoKqq";

// Sends template params via EmailJS REST API — no external library required.
function sendEmail(params) {
  return fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id:      EMAILJS_SERVICE_ID,
      template_id:     EMAILJS_TEMPLATE_ID,
      user_id:         EMAILJS_PUBLIC_KEY,
      public_key:      EMAILJS_PUBLIC_KEY,
      template_params: params,
    }),
  }).then(res => {
    if (res.status !== 200) return res.text().then(t => { throw new Error(t || `HTTP ${res.status}`); });
    return res;
  });
}

// Builds a plain-text BOQ summary for the email body
function buildBoqText(boqRows, grand) {
  const lines = boqRows.map(r =>
    r.isExtra
      ? `${r.item}: scope only`
      : `${r.item}: ${r.qty!=null?Number(r.qty).toFixed(1):"—"} ${r.unit} × €${r.up??0} = €${Number(r.cost).toFixed(2)}`
  );
  lines.push(`\nGrand Total: €${Number(grand).toFixed(2)}`);
  return lines.join("\n");
}

// ─── STYLE INJECTOR ───────────────────────────────────────────────────────────
function Styles(){return <style>{CSS}</style>}

// ─── STEP BAR ─────────────────────────────────────────────────────────────────
function StepBar({step}){
  const pct = Math.round((step / (STEPS.length - 1)) * 100);
  return(
    <div className="steps">
      <div className="steps-nodes">
        {STEPS.map((s,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",flex:i<STEPS.length-1?1:0}}>
            <div className={`sn${step>i?" done":step===i?" cur":""}`}>
              <div className="sb">{step>i?"✓":i+1}</div>
              <div>
                <div className="slbl">{s.name}</div>
                <div className="shnt">{s.hint}</div>
              </div>
            </div>
            {i<STEPS.length-1&&(
              <div className="sline"><div className="sfill" style={{width:step>i?"100%":"0%"}}/></div>
            )}
          </div>
        ))}
      </div>
      <div className="steps-progress">
        <div className="steps-progress-fill" style={{width:`${pct}%`}}/>
      </div>
    </div>
  );
}

// ─── SCOPE CHECKBOX ───────────────────────────────────────────────────────────
function SCB({label,checked,onChange}){
  return(
    <label className={`scb${checked?" on":""}`}>
      <input type="checkbox" checked={checked} onChange={onChange}/>
      <div className="cbbox">{checked&&<span className="cbchk">✓</span>}</div>
      <span className="cbnm">{label}</span>
    </label>
  );
}

// ─── FILE UPLOAD ──────────────────────────────────────────────────────────────
const ACCEPTED_EXTS = [".pdf",".xls",".xlsx",".ifc",".dwg",".jpg",".jpeg",".png"];
const ACCEPTED_MIME = ["application/pdf","application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/jpeg","image/png"];
function fileIcon(name){
  const ext=name.split(".").pop().toLowerCase();
  if(ext==="pdf")             return "📄";
  if(["xls","xlsx"].includes(ext)) return "📊";
  if(ext==="ifc")             return "🏗";
  if(ext==="dwg")             return "📐";
  if(["jpg","jpeg","png"].includes(ext)) return "🖼";
  return "📎";
}
function isAccepted(f){
  const ext="."+f.name.split(".").pop().toLowerCase();
  return ACCEPTED_EXTS.includes(ext)||ACCEPTED_MIME.includes(f.type);
}

function FileUpload({files,setFiles}){
  const ref=useRef();
  const [over,setOver]=useState(false);
  function add(fl){setFiles(p=>[...p,...Array.from(fl).filter(isAccepted)]);}
  return(
    <div>
      <div className={`drop${over?" ov":""}`}
        onClick={()=>ref.current.click()}
        onDragOver={e=>{e.preventDefault();setOver(true)}}
        onDragLeave={()=>setOver(false)}
        onDrop={e=>{e.preventDefault();setOver(false);add(e.dataTransfer.files)}}
      >
        <div className="drop-ico">📎</div>
        <div className="drop-txt">Drop files here, or <span style={{color:"var(--blue)",fontWeight:600}}>browse files</span></div>
        <div className="drop-hint">PDF, Excel, IFC, DWG, Images · Multiple files supported</div>
        <input ref={ref} type="file" accept={ACCEPTED_EXTS.join(",")} multiple onChange={e=>add(e.target.files)}/>
      </div>
      {files.length>0&&(
        <div className="flist">
          {files.map((f,i)=>(
            <div className="fi" key={i}>
              <span style={{fontSize:16}}>{fileIcon(f.name)}</span>
              <span className="fi-nm">{f.name}</span>
              <span className="fi-sz">{fmtB(f.size)}</span>
              <button className="fi-rm" onClick={()=>setFiles(p=>p.filter((_,j)=>j!==i))}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── STEEL PROFILE TABLE ─────────────────────────────────────────────────────
function SteelProfileTable({rows, setRows, error}){
  function addRow(){
    setRows(p=>[...p,{id:uid(),profileId:"IPE200",length:""}]);
  }
  function removeRow(id){
    setRows(p=>p.filter(r=>r.id!==id));
  }
  function update(id,field,val){
    setRows(p=>p.map(r=>r.id===id?{...r,[field]:val}:r));
  }
  const totalKg = rows.reduce((sum,r)=>{
    const p=PROFILE_MAP[r.profileId]; const l=parseFloat(r.length)||0;
    return sum+(p?p.kgm*l:0);
  },0);

  return(
    <div>
      <div className="pt-wrap">
        <table className="pt">
          <thead>
            <tr>
              <th style={{width:32}}>#</th>
              <th style={{minWidth:220}}>Profile (EN section)</th>
              <th className="r" style={{width:100}}>kg/m</th>
              <th className="r" style={{width:110}}>Length (m)</th>
              <th className="r" style={{width:110}}>Weight (kg)</th>
              <th style={{width:40}}/>
            </tr>
          </thead>
          <tbody>
            {rows.length===0&&(
              <tr><td colSpan={6} style={{textAlign:"center",padding:"18px",color:"var(--t4)",fontSize:13}}>No profiles added yet — click Add Profile below</td></tr>
            )}
            {rows.map((r,i)=>{
              const p=PROFILE_MAP[r.profileId];
              const l=parseFloat(r.length)||0;
              const kg=p&&l>0?p.kgm*l:0;
              return(
                <tr key={r.id}>
                  <td style={{color:"var(--t4)",fontSize:12}}>{i+1}</td>
                  <td>
                    <select className="pt-sel" value={r.profileId} onChange={e=>update(r.id,"profileId",e.target.value)}>
                      {PROFILE_LIST.map(g=>(
                        <optgroup key={g.group} label={g.group}>
                          {g.profiles.map(pr=>(
                            <option key={pr.id} value={pr.id}>{pr.label}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </td>
                  <td style={{textAlign:"right"}}>
                    <span className="pt-kgm-badge">{p?p.kgm.toFixed(2):"—"}</span>
                  </td>
                  <td style={{textAlign:"right"}}>
                    <input className={`pt-num${!r.length&&rows.length>0?"":""}`} type="number" min="0" step="0.01"
                      placeholder="0.00" value={r.length}
                      onChange={e=>update(r.id,"length",e.target.value)}/>
                  </td>
                  <td style={{textAlign:"right"}}>
                    <span className="pt-calc">{kg>0?fmtD(kg,1):"—"}</span>
                  </td>
                  <td>
                    <button className="pt-rm" title="Remove row" onClick={()=>removeRow(r.id)}>✕</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="pt-foot">
        <button className="btn btn-ghost" style={{padding:"7px 14px",fontSize:12}} onClick={addRow}>＋ Add Profile</button>
        {totalKg>0&&(
          <span className="pt-total">Total: {fmtD(totalKg,1)} kg</span>
        )}
      </div>
      {error&&<div className="ferr" style={{marginTop:8}}>⚠ {error}</div>}
    </div>
  );
}

// ─── RAILING TABLE ────────────────────────────────────────────────────────────
function RailingTable({rows, setRows, error}){
  function addRow(){
    setRows(p=>[...p,{id:uid(),profileId:"pipe48",length:"",customKgm:""}]);
  }
  function removeRow(id){setRows(p=>p.filter(r=>r.id!==id));}
  function update(id,field,val){setRows(p=>p.map(r=>r.id===id?{...r,[field]:val}:r));}

  const totalM  = rows.reduce((s,r)=>s+(parseFloat(r.length)||0),0);
  const totalKg = rows.reduce((s,r)=>{
    const l=parseFloat(r.length)||0;
    const kgm=r.profileId==="custom"?(parseFloat(r.customKgm)||0):(RAILING_PROFILES.find(p=>p.id===r.profileId)?.kgm||0);
    return s+kgm*l;
  },0);

  return(
    <div>
      <div className="pt-wrap">
        <table className="pt">
          <thead>
            <tr>
              <th style={{width:32}}>#</th>
              <th style={{minWidth:200}}>Railing Profile</th>
              <th className="r" style={{width:90}}>kg/m</th>
              <th className="r" style={{width:110}}>Length (m)</th>
              <th className="r" style={{width:90}}>Weight (kg)</th>
              <th style={{width:40}}/>
            </tr>
          </thead>
          <tbody>
            {rows.length===0&&(
              <tr><td colSpan={6} style={{textAlign:"center",padding:"18px",color:"var(--t4)",fontSize:13}}>No railing rows — click Add Row below</td></tr>
            )}
            {rows.map((r,i)=>{
              const prof = RAILING_PROFILES.find(p=>p.id===r.profileId);
              const kgm  = r.profileId==="custom"?(parseFloat(r.customKgm)||0):(prof?.kgm||0);
              const l    = parseFloat(r.length)||0;
              const kg   = kgm*l;
              return(
                <tr key={r.id}>
                  <td style={{color:"var(--t4)",fontSize:12}}>{i+1}</td>
                  <td>
                    <select className="pt-sel" value={r.profileId} onChange={e=>update(r.id,"profileId",e.target.value)}>
                      {RAILING_PROFILES.map(p=>(
                        <option key={p.id} value={p.id}>{p.label}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{textAlign:"right"}}>
                    {r.profileId==="custom"?(
                      <input className="pt-num" type="number" min="0" step="0.01"
                        placeholder="kg/m" style={{width:70}} value={r.customKgm}
                        onChange={e=>update(r.id,"customKgm",e.target.value)}/>
                    ):(
                      <span className="pt-kgm-badge">{prof?.kgm!=null?prof.kgm.toFixed(2):"—"}</span>
                    )}
                  </td>
                  <td style={{textAlign:"right"}}>
                    <input className="pt-num" type="number" min="0" step="0.01"
                      placeholder="0.00" value={r.length}
                      onChange={e=>update(r.id,"length",e.target.value)}/>
                  </td>
                  <td style={{textAlign:"right"}}>
                    <span className="pt-calc">{kg>0?fmtD(kg,1):"—"}</span>
                  </td>
                  <td>
                    <button className="pt-rm" title="Remove row" onClick={()=>removeRow(r.id)}>✕</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="pt-foot">
        <button className="btn btn-ghost" style={{padding:"7px 14px",fontSize:12}} onClick={addRow}>＋ Add Row</button>
        {totalM>0&&(
          <span className="pt-total">{fmtD(totalM,2)} m&ensp;·&ensp;{fmtD(totalKg,1)} kg</span>
        )}
      </div>
      {error&&<div className="ferr" style={{marginTop:8}}>⚠ {error}</div>}
    </div>
  );
}

// ─── BOQ TABLE ────────────────────────────────────────────────────────────────
function BOQTable({rows}){
  if(!rows.length) return(
    <div className="boq-empty">
      <div className="boq-empty-ico">📋</div>
      <div className="boq-empty-t">No items to display yet</div>
      <div className="boq-empty-sub">Select scope items to generate the bill of quantity</div>
    </div>
  );

  const priced  = rows.filter(r=>!r.isExtra);
  const extras  = rows.filter(r=>r.isExtra);
  const grand   = priced.reduce((s,r)=>s+r.cost,0);
  const maxCost = Math.max(...priced.map(r=>r.cost),1);
  const vatRate = 0; // set to e.g. 0.15 to enable VAT row

  let idx = 0; // global row counter

  return(
    <div className="boq-wrap">
      <table className="boq">
        <thead>
          <tr>
            <th style={{width:44}}>#</th>
            <th>Item / Description</th>
            <th className="r" style={{width:110}}>Quantity</th>
            <th style={{width:64}}>Unit</th>
            <th className="r" style={{width:110}}>Rate</th>
            <th className="r" style={{width:130}}>Amount</th>
            <th style={{width:160}}>Breakdown</th>
          </tr>
        </thead>
        <tbody>
          {/* ── PRICED ITEMS ── */}
          {priced.map((r,i)=>{
            idx++;
            const pct = maxCost>0 ? Math.round((r.cost/maxCost)*100) : 0;
            return(
              <tr key={`p${i}`}>
                <td className="td-num">{idx}</td>
                <td className="td-item">
                  {r.item}
                  {(r.desc||r.note) && <div className="td-desc">{r.desc||r.note}</div>}
                </td>
                <td className="td-qty">{r.qty!==null ? fmtD(r.qty) : "—"}</td>
                <td className="td-unit">{r.unit}</td>
                <td className="td-up">{r.up!=null ? fmt(r.up) : "—"}</td>
                <td className="td-cost">{fmt(r.cost)}</td>
                <td>
                  <div className="cost-bar-wrap">
                    <div className="cost-bar-track">
                      <div className="cost-bar-fill" style={{width:`${pct}%`}}/>
                    </div>
                    <span style={{fontSize:10,color:"var(--t4)",fontFamily:"'Geist Mono',monospace",minWidth:32,textAlign:"right"}}>
                      {grand>0?Math.round((r.cost/grand)*100):0}%
                    </span>
                  </div>
                </td>
              </tr>
            );
          })}

          {/* ── SUBTOTAL ROW (only when there are extras too) ── */}
          {extras.length>0 && priced.length>0 && (
            <tr className="subtotal-row">
              <td colSpan={5}>Priced items subtotal</td>
              <td className="subtotal-amt">{fmt(grand)}</td>
              <td/>
            </tr>
          )}

          {/* ── SCOPE-ONLY EXTRAS ── */}
          {extras.map((r,i)=>{
            idx++;
            return(
              <tr key={`e${i}`}>
                <td className="td-num">{idx}</td>
                <td className="td-item">{r.item}</td>
                <td className="td-qty">—</td>
                <td className="td-unit">—</td>
                <td className="td-up">—</td>
                <td><span className="td-scope">Scope only</span></td>
                <td/>
              </tr>
            );
          })}
        </tbody>

        <tfoot>
          {/* optional VAT row */}
          {vatRate>0 && (
            <tr className="tax-row">
              <td colSpan={5} style={{textAlign:"right",fontSize:12,color:"var(--t3)"}}>VAT ({Math.round(vatRate*100)}%)</td>
              <td style={{fontFamily:"'Geist Mono',monospace",fontSize:13,fontWeight:600,color:"var(--t3)",textAlign:"right"}}>{fmt(grand*vatRate)}</td>
              <td/>
            </tr>
          )}

          {/* grand total */}
          <tr className="grand-row">
            <td colSpan={5}>
              <span className="grand-label">Grand Total Estimate</span>
              <span className="grand-note">Indicative pricing — subject to final engineering and commercial review</span>
            </td>
            <td colSpan={2} style={{textAlign:"right",verticalAlign:"middle"}}>
              <span className="grand-amt">
                <span className="grand-currency">€</span>
                {fmt(grand + grand*vatRate)}
              </span>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

// ─── FIELD — defined outside Form so it is never recreated on re-render ───────
function Field({id,label,type="text",placeholder="",span=false,value,onChange,error}){
  return(
    <div className="f" style={span?{gridColumn:"1/-1"}:{}}>
      <label className="flbl">{label} <span className="req">*</span></label>
      <input className={`finp${error?" bad":""}`} type={type} placeholder={placeholder}
        value={value} onChange={onChange}/>
      {error&&<span className="ferr">⚠ {error}</span>}
    </div>
  );
}

// ─── FORM ─────────────────────────────────────────────────────────────────────
function Form({onSubmit}){
  const [step,setStep]=useState(0);
  const [info,setInfo]=useState({projectName:"",companyName:"",contact:"",email:"",deliveryDate:""});
  const [errs,setErrs]=useState({});
  const [qErrs,setQErrs]=useState({});
  const [scopes,setScopes]=useState([]);
  const [steelRows,setSteelRows]=useState([{id:uid(),profileId:"IPE200",length:""}]);
  const [railRows, setRailRows] =useState([{id:uid(),profileId:"pipe48",length:"",customKgm:""}]);
  const [q,setQ]=useState({trpArea:"",concreteQty:""});
  const [files,setFiles]=useState([]);

  const hasSteel = scopes.includes("Steel structure");
  const hasTRP   = scopes.includes("TRP");
  const hasRail  = scopes.includes("Railings");
  const hasConcr = CONCRETE.some(c=>scopes.includes(c));
  const hasAnyQ  = hasSteel||hasTRP||hasRail||hasConcr;

  // Build merged qty object for calcBOQ
  const qFull = {...q, steelRows, railRows};
  const boqRows = calcBOQ(scopes,qFull);
  const grand   = boqRows.reduce((s,r)=>s+r.cost,0);

  function toggleScope(s){setScopes(p=>p.includes(s)?p.filter(x=>x!==s):[...p,s]);}

  function validateInfo(){
    const e={};
    if(!info.projectName.trim())e.projectName="Project name is required";
    if(!info.companyName.trim())e.companyName="Company name is required";
    if(!info.contact.trim())e.contact="Contact person is required";
    if(!info.email.trim())e.email="Email is required";
    else if(!validEmail(info.email))e.email="Enter a valid email address";
    if(!info.deliveryDate)e.deliveryDate="Delivery date is required";
    setErrs(e);return Object.keys(e).length===0;
  }

  function next(){
    if(step===0&&!validateInfo())return;
    if(step===1&&scopes.length===0){alert("Please select at least one scope item.");return;}
    if(step===2&&hasAnyQ){
      const qe=validateQty(qFull,scopes);
      setQErrs(qe);
      if(Object.keys(qe).length>0)return;
    }
    setStep(s=>Math.min(s+1,3));
  }
  function back(){setStep(s=>Math.max(s-1,0));}

  // helpers for Field props
  const fi = (id) => ({
    value: info[id],
    onChange: e => setInfo(p=>({...p,[id]:e.target.value})),
    error: errs[id],
  });

  return(
    <div>
      <StepBar step={step}/>

      {step===0&&(
        <div className="card">
          <div className="card-head">
            <div className="chl">
              <div className="card-ico">📋</div>
              <div>
                <div className="card-ttl">Project Information</div>
                <div className="card-sub">Basic details about the project and requesting party</div>
              </div>
            </div>
          </div>
          <div className="card-body">
            <div className="fg2">
              <Field id="projectName" label="Project Name"            placeholder="e.g. Industrial Hall A"    {...fi("projectName")}/>
              <Field id="companyName" label="Company Name"            placeholder="e.g. Nordic Steel AS"      {...fi("companyName")}/>
              <Field id="contact"     label="Contact Person"          placeholder="Full name"                 {...fi("contact")}/>
              <Field id="email"       label="Email Address" type="email" placeholder="contact@company.com"   {...fi("email")}/>
              <Field id="deliveryDate" label="Requested Delivery Date" type="date" placeholder=""            {...fi("deliveryDate")}/>
            </div>
            <div className="btn-row">
              <button className="btn btn-pri" onClick={next}>Continue →</button>
            </div>
          </div>
        </div>
      )}

      {step===1&&(
        <div className="card">
          <div className="card-head">
            <div className="chl">
              <div className="card-ico">☑️</div>
              <div>
                <div className="card-ttl">Scope of Work</div>
                <div className="card-sub">Select all items applicable to this project</div>
              </div>
            </div>
            {scopes.length>0&&(
              <span style={{background:"var(--blue-tint)",color:"var(--blue)",fontSize:12,fontWeight:700,padding:"4px 12px",borderRadius:20,border:"1px solid var(--blue-bdr)",flexShrink:0}}>
                {scopes.length} selected
              </span>
            )}
          </div>
          <div className="card-body">
            <div className="scope-wrap">
              {SCOPES.map(cat=>{
                const sel=cat.items.filter(i=>scopes.includes(i)).length;
                return(
                  <div key={cat.cat}>
                    <div className="sg-head">
                      <div className="sg-dot"/>
                      <span className="sg-ttl">{cat.icon} {cat.cat}</span>
                      {sel>0&&<span className="sg-cnt">{sel} selected</span>}
                    </div>
                    <div className="sg-grid">
                      {cat.items.map(item=>(
                        <SCB key={item} label={item} checked={scopes.includes(item)} onChange={()=>toggleScope(item)}/>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="btn-row">
              <button className="btn btn-ghost" onClick={back}>← Back</button>
              <button className="btn btn-pri" onClick={next}>Continue →</button>
            </div>
          </div>
        </div>
      )}

      {step===2&&(
        <div>
          {hasAnyQ&&(
            <div className="card">
              <div className="card-head">
                <div className="chl">
                  <div className="card-ico">📏</div>
                  <div>
                    <div className="card-ttl">Scope Details</div>
                    <div className="card-sub">Enter profiles and dimensions — Eurocode EN sections</div>
                  </div>
                </div>
              </div>
              <div className="card-body">
                <div className="cond-stack">

                  {/* ── STEEL STRUCTURE: profile table ── */}
                  {hasSteel&&(
                    <div className="cond">
                      <div className="ctag">🏗 Steel Structure — EN Profiles</div>
                      <SteelProfileTable rows={steelRows} setRows={setSteelRows} error={qErrs.steelRows}/>
                    </div>
                  )}

                  {/* ── RAILINGS: railing profile table ── */}
                  {hasRail&&(
                    <div className="cond">
                      <div className="ctag">🛡 Railings — Profile Based</div>
                      <RailingTable rows={railRows} setRows={setRailRows} error={qErrs.railRows}/>
                    </div>
                  )}

                  {/* ── TRP ── */}
                  {hasTRP&&(
                    <div className="cond">
                      <div className="ctag">🔲 TRP Panels</div>
                      <div className="cfields">
                        <div className="f">
                          <label className="flbl">TRP area (m²) <span className="req">*</span></label>
                          <input className={`finp${qErrs.trpArea?" bad":""}`} type="number" min="0" step="0.01" placeholder="0.00"
                            value={q.trpArea} onChange={e=>{setQ(p=>({...p,trpArea:e.target.value}));setQErrs(p=>({...p,trpArea:""}));}}/>
                          {qErrs.trpArea&&<span className="ferr">⚠ {qErrs.trpArea}</span>}
                        </div>
                        <div className="f">
                          <label className="flbl">Rate (€/m²)</label>
                          <input className="finp" type="text" readOnly value={`€ ${RATES.trp.rate.toFixed(2)} / m²`}
                            style={{color:"var(--t3)",background:"var(--bg2)",cursor:"default"}}/>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── CONCRETE ── */}
                  {hasConcr&&(
                    <div className="cond">
                      <div className="ctag">⚙️ Concrete Elements</div>
                      <div className="cfields">
                        <div className="f">
                          <label className="flbl">Concrete volume (m³) <span className="req">*</span></label>
                          <input className={`finp${qErrs.concreteQty?" bad":""}`} type="number" min="0" step="0.01" placeholder="0.00"
                            value={q.concreteQty} onChange={e=>{setQ(p=>({...p,concreteQty:e.target.value}));setQErrs(p=>({...p,concreteQty:""}));}}/>
                          {qErrs.concreteQty&&<span className="ferr">⚠ {qErrs.concreteQty}</span>}
                        </div>
                        <div className="f">
                          <label className="flbl">Rate (€/m³)</label>
                          <input className="finp" type="text" readOnly value={`€ ${RATES.concrete.rate.toFixed(2)} / m³`}
                            style={{color:"var(--t3)",background:"var(--bg2)",cursor:"default"}}/>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          )}

          <div className="card">
            <div className="card-head">
              <div className="chl">
                <div className="card-ico">📎</div>
                <div>
                  <div className="card-ttl">Upload Drawings (PDF, Excel, IFC, DWG, Images)</div>
                  <div className="card-sub">Attach project files — plans, drawings, models (optional)</div>
                </div>
              </div>
            </div>
            <div className="card-body">
              <FileUpload files={files} setFiles={setFiles}/>
            </div>
          </div>

          <div className="btn-row">
            <button className="btn btn-ghost" onClick={back}>← Back</button>
            <button className="btn btn-pri" onClick={next}>Review BOQ →</button>
          </div>
        </div>
      )}

      {step===3&&(
        <div>
          <div className="stats">
            <div className="sc ac">
              <div className="sc-lbl">Grand Total</div>
              <div className="sc-val">{fmt(grand)}</div>
              <div className="sc-unit">estimated cost</div>
            </div>
            <div className="sc">
              <div className="sc-lbl">Scope Items</div>
              <div className="sc-val">{scopes.length}</div>
              <div className="sc-unit">selected</div>
            </div>
            <div className="sc">
              <div className="sc-lbl">Drawings</div>
              <div className="sc-val">{files.length}</div>
              <div className="sc-unit">attached</div>
            </div>
            <div className="sc">
              <div className="sc-lbl">Delivery Date</div>
              <div className="sc-val" style={{fontSize:info.deliveryDate?15:24,lineHeight:1.2}}>{info.deliveryDate||"—"}</div>
              <div className="sc-unit">requested</div>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <div className="chl">
                <div className="card-ico">📊</div>
                <div>
                  <div className="card-ttl">BOQ Summary — {info.projectName}</div>
                  <div className="card-sub">{info.companyName} · {info.contact} · {info.email}</div>
                </div>
              </div>
            </div>
            <BOQTable rows={boqRows}/>
          </div>

          <div className="btn-row">
            <button className="btn btn-ghost" onClick={back}>← Back</button>
            <button className="btn btn-exp" onClick={()=>exportExcel(boqRows,info)}>⬇ Download BOQ (Excel)</button>
            <button className="btn btn-ok" onClick={async()=>{
              const sub={info,scopes,q:qFull,files:files.map(f=>f.name),boqRows,grand,submittedAt:new Date().toISOString()};
              const templateParams={
                project_name:   info.projectName   || "",
                company:        info.companyName    || "",
                contact_person: info.contact        || "",
                email:          info.email          || "",
                scope:          scopes.join(", ")   || "",
                boq:            buildBoqText(boqRows,grand) || "",
                time:           new Date().toLocaleString(),
              };
              try{
                await sendEmail(templateParams);
                onSubmit({...sub,emailSent:true});
              }catch(err){
                console.error("EmailJS error:",err);
                onSubmit({...sub,emailSent:false,emailError:err?.message});
              }
            }}>
              ✓ Submit Estimation Request
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── ADMIN VIEW ───────────────────────────────────────────────────────────────
function Admin({submissions}){
  const [sel,setSel]=useState(null);

  if(sel!==null){
    const s=submissions[sel];
    return(
      <div>
        <div style={{marginBottom:20}}>
          <button className="btn btn-ghost" onClick={()=>setSel(null)}>← All Submissions</button>
        </div>
        <div className="card">
          <div className="card-head">
            <div className="chl">
              <div className="card-ico">📁</div>
              <div>
                <div className="card-ttl">{s.info.projectName}</div>
                <div className="card-sub">{s.info.companyName} · {s.info.email}</div>
              </div>
            </div>
            <span className="pill pill-ok">Submitted</span>
          </div>
          <div className="card-body">
            <div className="fg2" style={{marginBottom:20}}>
              {[["Contact Person",s.info.contact],["Email",s.info.email],
                ["Requested Delivery",s.info.deliveryDate],
                ["Submitted At",new Date(s.submittedAt).toLocaleString()]].map(([l,v])=>(
                <div key={l}>
                  <div style={{fontSize:10,fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:"var(--t4)",marginBottom:5}}>{l}</div>
                  <div style={{fontSize:14,color:"var(--text)",fontWeight:600}}>{v||"—"}</div>
                </div>
              ))}
            </div>
            <hr className="div"/>
            <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:".08em",color:"var(--t4)",marginBottom:8}}>Scope Selected</div>
            <div style={{marginBottom:20}}>{s.scopes.map(sc=><span key={sc} className="stag">{sc}</span>)}</div>
            <BOQTable rows={s.boqRows}/>
            <div className="btn-row">
              <button className="btn btn-exp" onClick={()=>exportExcel(s.boqRows,s.info)}>⬇ Download BOQ (Excel)</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return(
    <div>
      <div className="stats" style={{gridTemplateColumns:"1fr 1fr"}}>
        <div className="sc">
          <div className="sc-lbl">Total Submissions</div>
          <div className="sc-val">{submissions.length}</div>
          <div className="sc-unit">projects received</div>
        </div>
        <div className="sc ac">
          <div className="sc-lbl">Total Estimated Value</div>
          <div className="sc-val" style={{fontSize:22}}>{fmt(submissions.reduce((s,r)=>s+r.grand,0))}</div>
          <div className="sc-unit">across all projects</div>
        </div>
      </div>
      <div className="card">
        <div className="card-head">
          <div className="chl">
            <div className="card-ico">📊</div>
            <div>
              <div className="card-ttl">All Submissions</div>
              <div className="card-sub">Click any row to view full BOQ and project details</div>
            </div>
          </div>
        </div>
        {submissions.length===0?(
          <div className="boq-empty" style={{padding:"48px 24px"}}>
            <div className="boq-empty-ico">📭</div>
            <div className="boq-empty-t">No submissions yet — completed requests will appear here</div>
          </div>
        ):(
          <div style={{overflowX:"auto"}}>
            <table className="at">
              <thead><tr><th>#</th><th>Project</th><th>Company</th><th>Contact</th><th>Delivery</th><th>Grand Total</th><th>Status</th></tr></thead>
              <tbody>
                {submissions.map((s,i)=>(
                  <tr key={i} onClick={()=>setSel(i)}>
                    <td style={{color:"var(--t4)",fontSize:12,width:36}}>{i+1}</td>
                    <td style={{fontWeight:700,color:"var(--navy)"}}>{s.info.projectName}</td>
                    <td>{s.info.companyName}</td>
                    <td style={{color:"var(--t3)"}}>{s.info.contact}</td>
                    <td style={{color:"var(--t3)"}}>{s.info.deliveryDate}</td>
                    <td style={{fontWeight:700,color:"var(--blue)",fontFamily:"'Geist Mono',monospace"}}>{fmt(s.grand)}</td>
                    <td><span className="pill pill-ok">Submitted</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App(){
  const [view,setView]=useState("new");
  const [subs,setSubs]=useState([]);
  const [toast,setToast]=useState(null);

  function handleSubmit(sub){
    setSubs(p=>[sub,...p]);
    setView("admin");
    if(sub.emailSent===false){
      setToast("Request submitted successfully — email notification failed");
    } else {
      setToast("Request submitted successfully — confirmation email sent");
    }
    setTimeout(()=>setToast(null),4500);
  }

  const HERO={
    new:{pill:"New Request",h:"Steel Estimation Request",sub:"Submit your project requirements and receive a detailed bill of quantity and price estimation."},
    admin:{pill:"Admin Panel",h:"Submission Dashboard",sub:"Review, manage, and export all received estimation requests from clients."},
  };
  const hv=HERO[view];

  return(
    <>
      <Styles/>

      <header className="hdr">
        <div className="hdr-in">
          <div className="logo">
            <div className="logo-ico">🔩</div>
            <div className="logo-nm">Steel<b>Estimate</b></div>
          </div>
          <nav className="hdr-nav">
            <button className={`hn${view==="new"?" on":""}`} onClick={()=>setView("new")}>＋ New Estimation</button>
            <button className={`hn${view==="admin"?" on":""}`} onClick={()=>setView("admin")}>
              Admin View {subs.length>0&&<span className="hn-bdg">{subs.length}</span>}
            </button>
          </nav>
        </div>
      </header>

      <div className="hero">
        <div className="hero-in">
          <div>
            <div className="hero-pill">⚙ {hv.pill}</div>
            <div className="hero-h">{hv.h}</div>
            <div className="hero-sub">{hv.sub}</div>
          </div>
          {view==="new"&&(
            <div className="hero-meta">
              <div><div className="hm-val">4</div><div className="hm-lbl">Scope categories</div></div>
              <div><div className="hm-val">14</div><div className="hm-lbl">Items covered</div></div>
              <div><div className="hm-val">BOQ</div><div className="hm-lbl">Auto-generated</div></div>
            </div>
          )}
        </div>
      </div>

      <main className="page">
        {view==="new"&&<Form onSubmit={handleSubmit}/>}
        {view==="admin"&&<Admin submissions={subs}/>}
      </main>

      {toast&&<div className="toast"><span style={{fontSize:18}}>✅</span>{toast}</div>}
    </>
  );
}
