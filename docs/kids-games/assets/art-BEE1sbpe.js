import{t as e}from"./array-BvMJdLvd.js";var t=`#4a3040`;function n(e={}){let n=e.mood||`happy`,r=e.bag!==!1,i=`#ffb35c`,a=`#f08a2c`,o=`#fff1dc`,s=`#ff9fb5`,c;if(n===`sleep`)c=`<path d="M-23,-22 q8,6 16,0 M7,-22 q8,6 16,0" fill="none" stroke="${t}" stroke-width="3.2" stroke-linecap="round"/>`;else if(n===`happy`)c=`<path d="M-23,-19 q8,-11 16,0 M7,-19 q8,-11 16,0" fill="none" stroke="${t}" stroke-width="3.6" stroke-linecap="round"/>`;else{let e=n===`wow`?1.12:1;c=[-15,15].map(t=>`<ellipse cx="${t}" cy="-21" rx="${8.5*e}" ry="${10.5*e}" fill="#3a2333"/>
      <ellipse cx="${t-3}" cy="-25" rx="3.6" ry="4.2" fill="#fff"/><circle cx="${t+3.2}" cy="-16.5" r="1.8" fill="#fff"/>`).join(``),n===`sad`&&(c+=`<path d="M-25,-31 l10,-5 M25,-31 l-10,-5" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>`)}return`<g class="mochi">
    <g class="tail"><path d="M18,34 C46,36 52,8 40,-4" fill="none" stroke="${i}" stroke-width="10" stroke-linecap="round"/>
      <path d="M44,16 l8,2 M46,4 l8,-1" stroke="${a}" stroke-width="3.5" stroke-linecap="round"/></g>
    ${r?`<rect x="-30" y="8" width="20" height="26" rx="7" fill="#4d96ff"/><rect x="-28" y="18" width="16" height="9" rx="3" fill="#82b6ff"/>`:``}
    <ellipse cx="0" cy="26" rx="25" ry="22" fill="${i}"/>
    <ellipse cx="0" cy="30" rx="15" ry="15" fill="${o}"/>
    ${r?`<path d="M-19,14 q6,14 2,26" stroke="#2f6fd8" stroke-width="4" fill="none" stroke-linecap="round"/>`:``}
    <ellipse class="paw-l" cx="-12" cy="46" rx="9" ry="6" fill="${o}" stroke="${a}" stroke-width="1.5"/>
    <ellipse class="paw-r" cx="12" cy="46" rx="9" ry="6" fill="${o}" stroke="${a}" stroke-width="1.5"/>
    <ellipse cx="-17" cy="24" rx="6" ry="9" fill="${i}" transform="rotate(20 -17 24)"/>
    <ellipse cx="17" cy="24" rx="6" ry="9" fill="${i}" transform="rotate(-20 17 24)"/>
    <g class="head">
      <path d="M-36,-30 L-34,-66 L-10,-46 Z" fill="${i}" stroke="${a}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-31,-36 L-31,-58 L-16,-46 Z" fill="${s}"/>
      <path d="M36,-30 L34,-66 L10,-46 Z" fill="${i}" stroke="${a}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M31,-36 L31,-58 L16,-46 Z" fill="${s}"/>
      <ellipse cx="0" cy="-20" rx="40" ry="32" fill="${i}"/>
      <path d="M-6,-51 l2,9 M0,-52 l0,10 M6,-51 l-2,9" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="0" cy="-6" rx="17" ry="12" fill="${o}"/>
      ${c}
      <ellipse cx="-26" cy="-8" rx="7" ry="4.5" fill="#ff7a9a" opacity="0.55"/>
      <ellipse cx="26" cy="-8" rx="7" ry="4.5" fill="#ff7a9a" opacity="0.55"/>
      <path d="M-3.5,-12 h7 l-3.5,4 z" fill="#ff6f91" stroke="#ff6f91" stroke-width="1.5" stroke-linejoin="round"/>
      ${n===`wow`?`<ellipse cx="0" cy="-4" rx="4" ry="5" fill="#c2405e"/>`:n===`sad`?`<path d="M-5,-3 q5,-4 10,0" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>`:`<path d="M-7,-7 q3.5,4 7,0 q3.5,4 7,0" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>`}
      <path d="M-22,-10 l-16,-3 M-22,-6 l-16,2 M22,-10 l16,-3 M22,-6 l16,2" stroke="${t}" stroke-width="1.2" stroke-linecap="round" opacity="0.6"/>
      <g transform="translate(24 -48) rotate(20)"><path d="M0,0 l-10,-7 v14 z M0,0 l10,-7 v14 z" fill="#ff4d6d"/><circle r="3.5" fill="#e63950"/></g>
    </g>
  </g>`}function r(e,t=``){return`<svg class="${t}" viewBox="-60 -72 120 128" aria-hidden="true">${n(e)}</svg>`}function i(e,t,n={}){let r=n.rim||`#ff8fab`,i=(e*60+t)%720/720*360,a=t/60*360,o=``;for(let e=0;e<60;e++){let t=e/60*Math.PI*2,n=e%5==0,r=n?69:73;o+=`<line x1="${(Math.sin(t)*r).toFixed(1)}" y1="${(-Math.cos(t)*r).toFixed(1)}" x2="${(Math.sin(t)*77).toFixed(1)}" y2="${(-Math.cos(t)*77).toFixed(1)}" stroke="${n?`#4a3040`:`#c8b6c2`}" stroke-width="${n?3:1.5}" stroke-linecap="round"/>`}let s=``;for(let e=1;e<=12;e++){let t=e/12*Math.PI*2;s+=`<text x="${(Math.sin(t)*57).toFixed(1)}" y="${(-Math.cos(t)*57+7).toFixed(1)}" text-anchor="middle" font-size="20" font-weight="800" fill="#4a3040">${e}</text>`}let c=``;if(n.minutes)for(let e=0;e<12;e++){let t=e/12*Math.PI*2;c+=`<text x="${(Math.sin(t)*90).toFixed(1)}" y="${(-Math.cos(t)*90+4).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7b5c8a">${String(e*5).padStart(2,`0`)}</text>`}let l=``;if(n.wedge){let[e,t]=n.wedge,r=e%60/60*Math.PI*2,i=Math.min(t-e,59.99),a=r+i/60*Math.PI*2;l=`<path d="M0,0 L${(Math.sin(r)*76).toFixed(1)},${(-Math.cos(r)*76).toFixed(1)} A76,76 0 ${+(i>30)} 1 ${(Math.sin(a)*76).toFixed(1)},${(-Math.cos(a)*76).toFixed(1)} Z" fill="${n.wedgeColor||`#ffe066`}" opacity="0.75"/>`}let u=n.night?`#fdf6ff`:`#fffdf8`;return`<svg class="${n.cls||`clock`}" viewBox="-104 -128 208 236" aria-hidden="true">
    <path d="M-74,-50 L-70,-118 L-24,-86 Z" fill="${r}" stroke="#4a3040" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-64,-66 L-62,-102 L-38,-86 Z" fill="#ffd1dc"/>
    <path d="M74,-50 L70,-118 L24,-86 Z" fill="${r}" stroke="#4a3040" stroke-width="4" stroke-linejoin="round"/>
    <path d="M64,-66 L62,-102 L38,-86 Z" fill="#ffd1dc"/>
    <circle r="${n.minutes?101:92}" fill="${r}" stroke="#4a3040" stroke-width="4"/>
    ${c}
    <circle r="80" fill="${u}" stroke="#4a3040" stroke-width="3"/>
    ${l}${o}${s}
    <g class="hand-h" transform="rotate(${i.toFixed(2)})"><rect x="-5" y="-42" width="10" height="50" rx="5" fill="#4a3040"/></g>
    <g class="hand-m" transform="rotate(${a.toFixed(2)})"><rect x="-3.5" y="-68" width="7" height="78" rx="3.5" fill="${n.minColor||`#4d96ff`}"/></g>
    <circle r="8" fill="${r}" stroke="#4a3040" stroke-width="3"/>
  </svg>`}var a=e=>e%1440<330||e%1440>=1230;function o(e){let t=e%1440/60;return t<5.5||t>=20.5?[`#1b1f4b`,`#3b3478`]:t<7.5?[`#ffb4a2`,`#ffe5b4`]:t<17.5?[`#62b6ff`,`#bfe6ff`]:t<19?[`#ff9e7a`,`#ffd6a5`]:[`#6a4c93`,`#f08fb0`]}var s=0;function c(e){let[t,n]=o(e),r=`sky`+ ++s;return{id:r,defs:`<defs><linearGradient id="${r}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${n}"/></linearGradient></defs>`,top:t}}var l=(e=``)=>`<svg class="scene" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${e}`;function u(e,t,n){return`<g transform="translate(${e} ${t}) scale(${n})" fill="#fff" opacity="0.92"><ellipse cx="0" cy="0" rx="22" ry="11"/><ellipse cx="-14" cy="3" rx="13" ry="9"/><ellipse cx="14" cy="3" rx="14" ry="9"/><ellipse cx="2" cy="-7" rx="12" ry="10"/></g>`}function d(e){let t=``;for(let n=0;n<14;n++)t+=`<circle cx="${(n*97+e)%400}" cy="${n*53%90+6}" r="${n%3?1.2:1.8}" fill="#fff" opacity="${.5+n%2*.4}"/>`;return t}function f(e,t,n){return`<g transform="translate(${e} ${t}) scale(${n})"><rect x="-3" y="-6" width="6" height="18" rx="2" fill="#8d5a3b"/><circle cx="0" cy="-16" r="15" fill="#4caf50"/><circle cx="-8" cy="-10" r="9" fill="#5cc460"/><circle cx="9" cy="-20" r="7" fill="#7fd67f"/></g>`}function p(e=`happy`){return n({mood:e,bag:!1}).replace(/<g class="tail">[\s\S]*?<\/g>/,``).replace(/<ellipse cx="0" cy="26"[\s\S]*?<g class="head">/,`<g class="head">`)}function m(e,n,r=0,i=0){let a=e=>`<g transform="translate(${e} 46) rotate(${r})"><circle r="10" fill="#3a3340"/><circle r="4.5" fill="#d9d4e0"/><rect x="-1.2" y="-9" width="2.4" height="6" fill="#d9d4e0"/></g>`;return`<g transform="translate(${e} ${n+i})">
    <rect x="-56" y="-2" width="116" height="48" rx="14" fill="#ffc93c" stroke="${t}" stroke-width="2.5"/>
    <rect x="-56" y="30" width="116" height="7" fill="#ff8f3c"/>
    <rect x="-48" y="6" width="22" height="18" rx="5" fill="#bfe8ff" stroke="${t}" stroke-width="2"/>
    <rect x="-21" y="6" width="22" height="18" rx="5" fill="#bfe8ff" stroke="${t}" stroke-width="2"/>
    <g transform="translate(-10 26) scale(0.27)">${p()}</g>
    <rect x="6" y="6" width="22" height="18" rx="5" fill="#bfe8ff" stroke="${t}" stroke-width="2"/>
    <path d="M34,6 h14 q8,0 8,8 v10 h-22 z" fill="#bfe8ff" stroke="${t}" stroke-width="2"/>
    <circle cx="55" cy="34" r="4" fill="#fff6a8" stroke="${t}" stroke-width="1.5"/>
    <path d="M38,30 q4,4 8,0" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>
    ${a(-32)}${a(36)}
  </g>`}function h(e,t,r=0){return`<g transform="translate(${e} ${t+Math.abs(Math.sin((r||0)/90))*-3}) scale(0.3)">${n({mood:`happy`})}</g>`}function g(e,n){let r=e.t||0,i=e.mins,o=e.walk||0,s=c(i),p=o?Math.max(0,(r-o)/(1-o)):r,g=120+p*170,v=(i%1440/60-6)/14*Math.PI,y=200-Math.cos(v)*170,b=120-Math.sin(v)*95,x=p>0&&p<1?Math.sin((e.now||0)/60)*1.2:0,S=e.done&&p>=1?Math.sin((e.now||0)/50)*25:0;return l(s.defs)+`
    <rect width="400" height="190" fill="url(#${s.id})"/>
    ${a(i)?`${d(3)}<circle cx="330" cy="36" r="16" fill="#fff6c8"/>`:`<circle cx="${y.toFixed(1)}" cy="${b.toFixed(1)}" r="24" fill="#ffe066" opacity="0.3"/><circle cx="${y.toFixed(1)}" cy="${b.toFixed(1)}" r="17" fill="#ffe066"/>`}
    ${u(70+r*10,34,1)}${u(250+r*14,22,.8)}
    <path d="M0,130 Q70,92 150,122 T300,112 T400,118 V190 H0 Z" fill="#8fd694"/>
    <path d="M0,140 Q100,118 200,138 T400,132 V190 H0 Z" fill="#6cc070"/>
    ${f(165,132,.8)}${f(230,136,.9)}${n===`school`?``:f(385,134,.7)}
    <g transform="translate(40 148)"><rect x="-26" y="-34" width="52" height="34" fill="#fff3e0" stroke="${t}" stroke-width="2"/>
    <path d="M-32,-32 L0,-58 L32,-32 Z" fill="#ff7b54" stroke="${t}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="-6" y="-18" width="12" height="18" rx="2" fill="#b5651d"/><rect x="-20" y="-26" width="11" height="10" rx="2" fill="#bfe8ff" stroke="${t}" stroke-width="1.5"/>
    <rect x="9" y="-26" width="11" height="10" rx="2" fill="#bfe8ff" stroke="${t}" stroke-width="1.5"/>
    <path d="M-4,-50 l4,-5 4,5 -4,3z" fill="#ff4d6d"/></g><g transform="translate(100 152)"><rect x="-2" y="-46" width="4" height="46" fill="#7a7f8c"/><circle cy="-52" r="11" fill="#4d96ff" stroke="#fff" stroke-width="3"/><rect x="-6" y="-57" width="12" height="9" rx="2" fill="#fff"/><circle cx="-3.5" cy="-47" r="1.5" fill="#fff"/><circle cx="3.5" cy="-47" r="1.5" fill="#fff"/></g>${n===`school`?function(e,n,r){return`<g transform="translate(${e} ${n})">
    <rect x="-40" y="-46" width="80" height="46" fill="#ffe8b0" stroke="${t}" stroke-width="2"/>
    <path d="M-46,-44 L0,-74 L46,-44 Z" fill="#e05d5d" stroke="${t}" stroke-width="2" stroke-linejoin="round"/>
    <g transform="translate(0 -56) rotate(${r||0})"><path d="M-6,4 q0,-12 6,-12 q6,0 6,12 z" fill="#ffd93d" stroke="${t}" stroke-width="1.5"/><circle cy="5" r="2" fill="${t}"/></g>
    <rect x="-9" y="-22" width="18" height="22" rx="3" fill="#b5651d"/>
    <rect x="-32" y="-36" width="14" height="12" rx="2" fill="#bfe8ff" stroke="${t}" stroke-width="1.5"/><rect x="18" y="-36" width="14" height="12" rx="2" fill="#bfe8ff" stroke="${t}" stroke-width="1.5"/>
    <path d="M38,-46 v-40" stroke="#7a7f8c" stroke-width="2.5"/><path d="M39,-86 h20 l-5,7 5,7 h-20z" fill="#4d96ff"/>
    <g fill="#fff" transform="translate(48 -79) scale(0.5)"><circle r="3.4"/><circle cx="-5" cy="-5" r="2"/><circle cx="0" cy="-7" r="2"/><circle cx="5" cy="-5" r="2"/></g>
  </g>`}(340,148,S):`<g transform="translate(320 148)">
    <path d="M-30,0 v-40 M-18,0 v-40" stroke="#e05d5d" stroke-width="3"/><path d="M-30,-10 h12 M-30,-20 h12 M-30,-30 h12" stroke="#e05d5d" stroke-width="2.5"/>
    <rect x="-32" y="-44" width="16" height="5" rx="2" fill="#ff8fab"/>
    <path d="M-16,-42 C0,-38 4,-6 22,-2" fill="none" stroke="#ffd93d" stroke-width="7" stroke-linecap="round"/>
    <path d="M30,0 L40,-42 L60,-42 L70,0" fill="none" stroke="#9b5de5" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M46,-42 v24 M54,-42 v24" stroke="#7a7f8c" stroke-width="1.5"/><rect x="43" y="-19" width="14" height="4" rx="2" fill="#4d96ff"/>
  </g>`}
    <rect y="150" width="400" height="30" fill="#8a8796"/>
    <path d="M0,165 H400" stroke="#fff" stroke-width="2.5" stroke-dasharray="14 12"/>
    <rect y="180" width="400" height="10" fill="#6cc070"/>
    <path d="M100,186 H${n===`school`?330:320}" stroke="#ff8fab" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
    <circle cx="${(100+p*(n===`school`?230:220)).toFixed(1)}" cy="186" r="4.5" fill="#ff4d6d"/>
    ${m(g,112,p*900,x)}
    ${o&&r<o?h(46+r/o*46,140,e.now):``}
    ${e.done&&p>=1?_(g+10,100,e.now):``}
  </svg>`}function _(e,t,n=0){let r=(n||0)/1400%1;return[0,.33,.66].map((n,i)=>{let a=(r+n)%1;return`<path transform="translate(${e+(i-1)*16+Math.sin(a*6)*4} ${t-a*40}) scale(${.6+a*.3})" d="M0,4 C-8,-3 -6,-10 0,-6 C6,-10 8,-3 0,4z" fill="#ff4d6d" opacity="${(1-a).toFixed(2)}"/>`}).join(``)}function v(e,r){let o=e.mins,s=c(o),u=r?!!e.done:!e.done,f=!r&&e.done?Math.sin((e.now||0)/40)*14:0,m=a(o);return l(s.defs)+`
    <rect width="400" height="190" fill="#ffe8f0"/>
    <path d="M0,0 h400 v130 h-400z" fill="#ffd6e5"/>
    <g fill="#ffc2d6">${Array.from({length:9},(e,t)=>`<circle cx="${20+t*46}" cy="${24+t%2*40}" r="4"/>`).join(``)}</g>
    <rect x="250" y="22" width="90" height="70" rx="8" fill="url(#${s.id})" stroke="#fff" stroke-width="6"/>
    ${m?`<g>${d(1).replace(/cx="(\d+)"/g,(e,t)=>`cx="${255+Number(t)%80}"`).replace(/cy="(\d+)"/g,(e,t)=>`cy="${26+Number(t)%60}"`)}</g><circle cx="320" cy="44" r="9" fill="#fff6c8"/><circle cx="325" cy="40" r="8" fill="${s.top}"/>`:`<circle cx="320" cy="44" r="9" fill="#ffe066"/>`}
    <path d="M295,22 v70 M250,57 h90" stroke="#fff" stroke-width="4"/>
    <rect y="130" width="400" height="60" fill="#e9b38a"/>
    <path d="M0,150 h400 M0,170 h400" stroke="#d99f75" stroke-width="2"/>
    <rect x="22" y="78" width="16" height="92" rx="6" fill="#c77dff" stroke="${t}" stroke-width="2"/>
    <circle cx="30" cy="76" r="9" fill="#c77dff" stroke="${t}" stroke-width="2"/>
    <rect x="206" y="112" width="14" height="58" rx="6" fill="#c77dff" stroke="${t}" stroke-width="2"/>
    <rect x="32" y="128" width="182" height="26" rx="8" fill="#fff" stroke="${t}" stroke-width="2"/>
    <rect x="40" y="104" width="58" height="28" rx="13" fill="#fff6fb" stroke="${t}" stroke-width="2"/>
    ${u?`<g transform="translate(76 128) rotate(-12) scale(0.62)">${p(`sleep`)}</g>`:`<g transform="translate(84 104) scale(0.5)">${n({mood:r?`happy`:`wow`,bag:!1})}</g>`}
    <path d="M96,124 q10,-14 40,-12 h66 q8,0 8,8 v20 q0,8 -8,8 h-106 z" fill="#ff8fab" stroke="${t}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M100,140 h108" stroke="#ff6f91" stroke-width="2" stroke-dasharray="6 6"/>
    <g fill="#fff" opacity="0.75"><circle cx="128" cy="126" r="4"/><circle cx="158" cy="132" r="4"/><circle cx="188" cy="124" r="4"/></g>
    <path d="M206,134 q18,-2 20,-20" fill="none" stroke="#ffb35c" stroke-width="7" stroke-linecap="round"/>
    ${u?`<g fill="#9b5de5" font-weight="800" transform="translate(0 ${(Math.sin((e.now||0)/500)*3).toFixed(1)})"><text x="104" y="86" font-size="16">z</text><text x="116" y="70" font-size="22">Z</text><text x="134" y="50" font-size="28">Z</text></g>`:``}
    <rect x="240" y="128" width="44" height="40" rx="5" fill="#b5793f" stroke="${t}" stroke-width="2"/><circle cx="262" cy="146" r="3" fill="${t}"/>
    <g transform="translate(262 112) rotate(${f.toFixed(1)}) scale(0.16)">${i(7,0,{}).replace(/<\/?svg[^>]*>/g,``)}</g>
    ${f?`<path d="M240,96 l-8,-6 M238,108 l-10,0 M284,96 l8,-6 M286,108 l10,0" stroke="#ff4d6d" stroke-width="2.5" stroke-linecap="round"/>`:``}
    ${r&&e.done?`<rect width="400" height="190" fill="#1b1f4b" opacity="0.38"/>${_(80,92,e.now)}`:``}
    ${!r&&e.done?_(84,70,e.now):``}
  </svg>`}function y(e){let r=c(e.mins),i=1-(e.t||0);return l(r.defs)+`
    <rect width="400" height="190" fill="#fff4d6"/>
    <g fill="#ffe7a8">${Array.from({length:10},(e,t)=>`<rect x="${t*40}" y="0" width="20" height="130"/>`).join(``)}</g>
    <rect x="40" y="22" width="90" height="66" rx="8" fill="url(#${r.id})" stroke="#fff" stroke-width="6"/>
    <path d="M85,22 v66 M40,55 h90" stroke="#fff" stroke-width="4"/>
    <path d="M36,20 q50,22 98,0" fill="#ff8fab" opacity="0.85"/>
    <rect x="270" y="30" width="80" height="10" rx="4" fill="#b5793f"/>
    <g transform="translate(290 20)"><rect x="-8" y="-6" width="16" height="16" rx="3" fill="#ff8fab"/></g>
    <g transform="translate(325 18)"><path d="M-8,10 v-14 q8,-6 16,0 v14z" fill="#4d96ff"/></g>
    <rect y="130" width="400" height="60" fill="#d9a77a"/>
    <g transform="translate(200 112) scale(0.62)">${n({mood:e.done?`happy`:`wow`,bag:!1})}</g>
    <rect x="110" y="132" width="180" height="12" rx="4" fill="#ff9f43" stroke="${t}" stroke-width="2"/>
    <rect x="124" y="144" width="8" height="40" fill="#b5651d"/><rect x="268" y="144" width="8" height="40" fill="#b5651d"/>
    <path d="M150,132 q0,-14 26,-14 q26,0 26,14z" fill="#4d96ff" stroke="${t}" stroke-width="2"/>
    ${i>.02?`<g transform="translate(176 118) scale(${i.toFixed(2)})"><path d="M-14,0 q8,-10 20,0 q-12,10 -20,0z M6,0 l8,-6 v12z" fill="#7ab8ef" stroke="${t}" stroke-width="1.5"/><circle cx="-8" cy="-1" r="1.5" fill="${t}"/></g>`:``}
    <rect x="222" y="112" width="18" height="20" rx="3" fill="#fff" stroke="${t}" stroke-width="2"/>
    <rect x="224" y="${(116+(1-i)*12).toFixed(1)}" width="14" height="${(14-(1-i)*12).toFixed(1)}" fill="#f2f7ff"/>
    ${e.done?_(200,70,e.now):``}
  </svg>`}function b(r){let i=r.done?Math.sin((r.now||0)/45)*22:0,a=e=>r.done?Math.abs(Math.sin((r.now||0)/160+e))*-6:0;return l()+`
    <rect width="400" height="190" fill="#e6f4ff"/>
    <rect y="140" width="400" height="50" fill="#c9a27a"/>
    <rect x="110" y="22" width="180" height="88" rx="6" fill="#2f6b4f" stroke="#8d5a3b" stroke-width="7"/>
    <text x="200" y="62" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">${r.board||``}</text>
    <g fill="#cdeccf" transform="translate(200 88)"><circle r="5"/><circle cx="-7" cy="-7" r="3"/><circle cx="0" cy="-10" r="3"/><circle cx="7" cy="-7" r="3"/></g>
    ${[40,360].map(e=>`<g transform="translate(${e} 0)"><rect x="-22" y="34" width="44" height="54" rx="5" fill="#bfe8ff" stroke="#fff" stroke-width="5"/>${u(0,56,.5)}</g>`).join(``)}
    <g transform="translate(320 26) rotate(${i.toFixed(1)})"><path d="M-10,8 q0,-20 10,-20 q10,0 10,20 z" fill="#ffd93d" stroke="${t}" stroke-width="2"/><circle cy="10" r="3" fill="${t}"/></g>
    ${[90,200,310].map((t,i)=>`<g transform="translate(${t} ${150+a(i)})"><g transform="translate(0 -10) scale(0.42)">${n({mood:i===1?r.done?`happy`:`wow`:`happy`,bag:!1}).replace(/#ffb35c/g,e([`#cfcfd8`,`#ffb35c`,`#5b5560`],i)).replace(/#f08a2c/g,e([`#a8a8b8`,`#f08a2c`,`#3a3540`],i))}</g></g>`).join(``)}
    ${[90,200,310].map(e=>`<g transform="translate(${e} 150)"><rect x="-36" y="0" width="72" height="12" rx="3" fill="#ff9f43"/><rect x="-30" y="12" width="6" height="26" fill="#a0603a"/><rect x="24" y="12" width="6" height="26" fill="#a0603a"/></g>`).join(``)}
  </svg>`}function x(e,t){return e===`wake`?v(t,!1):e===`bed`?v(t,!0):e===`breakfast`?y(t):e===`class`?b(t):g(t,e===`bus`?`school`:`playground`)}export{x as i,p as n,r,i as t};