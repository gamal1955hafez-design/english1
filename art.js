/* ============================================================
   Our own illustrations — hand-built SVG (no book artwork used)
   viewBox 0 0 200 200 for every piece
   ============================================================ */

const P = {
  ink: "#2E2745",
  skinA: "#F4C79E", skinB: "#DFA87C", skinC: "#C68A5E",
  hairA: "#2E1F17", hairB: "#5A3A22", hairC: "#8B4A2B",
  coral: "#FF7B8A", coralD: "#E85C6E",
  teal: "#2FC4AE", tealD: "#1FA795",
  sun: "#FFC53D", sunD: "#F0A81E",
  blue: "#4A90E2", blueD: "#3573BE",
  mint: "#8CE0C9", purple: "#9B7BF0",
  green: "#5FC77F", greenD: "#3EA662",
  cream: "#FFF7E6", white: "#FFFFFF",
  wood: "#D69A5E", woodD: "#B8793F",
  rose: "#FF9AA6"
};

const S = (inner, extra = "") =>
  `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" ${extra}>${inner}</svg>`;

/* ---------- faces & characters ---------- */
function face(cx, cy, o = {}) {
  const eyeY = cy - 2, m = o.mouth || "smile";
  let mouth = "";
  if (m === "smile") mouth = `<path d="M${cx - 7},${cy + 9} q7,7 14,0" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  if (m === "open") mouth = `<ellipse cx="${cx}" cy="${cy + 11}" rx="6" ry="5.5" fill="#8E3B4E" stroke="${P.ink}" stroke-width="2"/>`;
  if (m === "flat") mouth = `<path d="M${cx - 6},${cy + 10} q6,2 12,0" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  const look = o.look || 0;
  return `
  <circle cx="${cx - 8.5}" cy="${eyeY}" r="3.2" fill="${P.ink}"/>
  <circle cx="${cx + 8.5}" cy="${eyeY}" r="3.2" fill="${P.ink}"/>
  <circle cx="${cx - 8.5 + look}" cy="${eyeY - 1.1}" r="1.1" fill="#fff"/>
  <circle cx="${cx + 8.5 + look}" cy="${eyeY - 1.1}" r="1.1" fill="#fff"/>
  <circle cx="${cx - 15}" cy="${cy + 6}" r="4.6" fill="${P.rose}" opacity=".5"/>
  <circle cx="${cx + 15}" cy="${cy + 6}" r="4.6" fill="${P.rose}" opacity=".5"/>
  ${mouth}`;
}

function hair(style, cx, cy, color) {
  if (style === "curly") {
    let out = "";
    for (let a = 195; a <= 345; a += 25) {
      const r = 24, x = cx + r * Math.cos(a * Math.PI / 180), y = cy + r * Math.sin(a * Math.PI / 180);
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9.5" fill="${color}"/>`;
    }
    out += `<circle cx="${cx}" cy="${cy - 20}" r="10" fill="${color}"/>`;
    return `<g stroke="${P.ink}" stroke-width="2.4">${out}</g>`;
  }
  if (style === "pony") {
    return `<g stroke="${P.ink}" stroke-width="2.4">
      <path d="M${cx - 25},${cy - 4} a25,25 0 0 1 50,0 q-6,-9 -25,-9 q-19,0 -25,9 z" fill="${color}"/>
      <ellipse cx="${cx + 27}" cy="${cy + 4}" rx="8" ry="13" fill="${color}" transform="rotate(18 ${cx + 27} ${cy + 4})"/>
      <circle cx="${cx - 27}" cy="${cy + 6}" r="6" fill="${color}"/>
    </g>`;
  }
  if (style === "bun") {
    return `<g stroke="${P.ink}" stroke-width="2.4">
      <path d="M${cx - 25},${cy - 2} a25,25 0 0 1 50,0 q-6,-10 -25,-10 q-19,0 -25,10 z" fill="${color}"/>
      <circle cx="${cx}" cy="${cy - 28}" r="9" fill="${color}"/>
    </g>`;
  }
  if (style === "short") {
    return `<g stroke="${P.ink}" stroke-width="2.4">
      <path d="M${cx - 25},${cy - 2} a25,25 0 0 1 50,0 q-4,-12 -14,-13 q-10,4 -22,0 q-10,2 -14,13 z" fill="${color}"/>
    </g>`;
  }
  return "";
}

/* pose → arm markup */
function arms(pose, shirt, skin) {
  const s = shirt, sw = 9.5;
  const line = (d, extra = "") =>
    `<path d="${d}" fill="none" stroke="${s}" stroke-width="${sw}" stroke-linecap="round" ${extra}/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="5.4" fill="${skin}" stroke="${P.ink}" stroke-width="2.2"/>`;
  switch (pose) {
    case "wave":
      return line("M-15,-72 q-7,18 -5,30") + hand(-20, -40) +
        `<g class="wave-arm" style="transform-origin:15px -72px">` +
        line("M15,-72 q19,-12 22,-40") + hand(39, -118) + `</g>`;
    case "waveL":
      return line("M15,-72 q7,18 5,30") + hand(20, -40) +
        `<g class="wave-arm" style="transform-origin:-15px -72px">` +
        line("M-15,-72 q-19,-12 -22,-40") + hand(-39, -118) + `</g>`;
    case "out":
      return line("M-15,-72 q-14,3 -21,1") + hand(-38, -70) +
        line("M15,-72 q14,3 21,1") + hand(38, -70);
    case "up":
      return line("M-15,-72 q-18,-14 -22,-32") + hand(-40, -108) +
        line("M15,-72 q18,-14 22,-32") + hand(40, -108);
    case "hold":
      return line("M-15,-72 q-9,10 -7,20") + hand(-8, -50) +
        line("M15,-72 q9,10 7,20") + hand(8, -50);
    case "point":
      return line("M-15,-72 q-7,18 -5,30") + hand(-20, -40) +
        line("M15,-72 q20,-2 30,-14") + hand(47, -90);
    default:
      return line("M-15,-72 q-7,18 -5,30") + hand(-20, -40) +
        line("M15,-72 q7,18 5,30") + hand(20, -40);
  }
}

/* one child: feet at (x,y) */
function kid(o) {
  const x = o.x ?? 100, y = o.y ?? 180, sc = o.s ?? 1;
  const skin = o.skin || P.skinA, style = o.style || "pony";
  const shirt = o.shirt || P.coral, skirt = o.skirt || P.teal;
  const pose = o.pose || "down", mouth = o.mouth || "smile";
  const hc = -106;
  const legs = pose === "sit"
    ? `<g stroke="${skin}" stroke-width="10" fill="none" stroke-linecap="round">
         <path d="M-8,-38 l0,14 l20,0 l0,18"/><path d="M8,-38 l0,14 l20,0 l0,18"/></g>
       <ellipse cx="14" cy="-4" rx="9" ry="5" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>
       <ellipse cx="30" cy="-4" rx="9" ry="5" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>`
    : `<g stroke="${skin}" stroke-width="10" fill="none" stroke-linecap="round">
         <path d="M-8,-36 l0,30"/><path d="M8,-36 l0,30"/></g>
       <ellipse cx="-9" cy="-3" rx="9" ry="5" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>
       <ellipse cx="9" cy="-3" rx="9" ry="5" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>`;
  const skirtShape = o.noSkirt ? "" :
    `<path d="M-18,-40 q18,8 36,0 l6,14 q-24,8 -48,0 z" fill="${skirt}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const torso = `<rect x="-18" y="-80" width="36" height="42" rx="13" fill="${shirt}" stroke="${P.ink}" stroke-width="2.6"/>`;
  const collar = `<path d="M-6,-80 q6,7 12,0" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>`;
  const neck = `<rect x="-4.5" y="-88" width="9" height="10" fill="${skin}" stroke="${P.ink}" stroke-width="2"/>`;
  const head = `<circle cx="0" cy="${hc}" r="25" fill="${skin}" stroke="${P.ink}" stroke-width="2.6"/>
    <circle cx="-25" cy="${hc + 1}" r="4.6" fill="${skin}" stroke="${P.ink}" stroke-width="2.2"/>
    <circle cx="25" cy="${hc + 1}" r="4.6" fill="${skin}" stroke="${P.ink}" stroke-width="2.2"/>`;
  const hijab = style === "hijab" ? `
    <ellipse cx="0" cy="${hc}" rx="29" ry="30" fill="${o.hijab || P.teal}" stroke="${P.ink}" stroke-width="2.6"/>
    <ellipse cx="0" cy="${hc + 3}" rx="18" ry="19.5" fill="${skin}" stroke="${P.ink}" stroke-width="2.4"/>
    <path d="M-26,-96 q-9,22 -6,34 q12,4 17,-4" fill="${o.hijab || P.teal}" stroke="${P.ink}" stroke-width="2.4"/>
    <path d="M26,-96 q9,22 6,34 q-12,4 -17,-4" fill="${o.hijab || P.teal}" stroke="${P.ink}" stroke-width="2.4"/>` : "";
  return `<g transform="translate(${x},${y}) scale(${sc})">
    <ellipse cx="0" cy="2" rx="30" ry="6" fill="#2E2745" opacity=".10"/>
    ${legs}
    ${skirtShape}
    ${torso}
    ${collar}
    ${arms(pose, shirt, skin)}
    ${neck}
    ${head}
    ${hijab}
    ${style === "hijab" ? "" : hair(style, 0, hc, o.hair || P.hairA)}
    ${face(0, hc + (style === "hijab" ? 3 : 0), { mouth })}
  </g>`;
}

/* ---------- speech bubble ---------- */
function bubble(x, y, w, text, color = "#fff", fg = P.ink, fs = 22) {
  const h = 40;
  return `<g>
    <path d="M${x},${y} h${w} a14,14 0 0 1 14,14 v${h - 28} a14,14 0 0 1 -14,14 h${-(w - 26)} l-12,12 l2,-12 h-4 a14,14 0 0 1 -14,-14 v${-(h - 28)} a14,14 0 0 1 14,-14 z"
      fill="${color}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <text x="${x + w / 2}" y="${y + 27}" text-anchor="middle" font-family="Baloo Bhaijaan 2, Nunito, sans-serif"
      font-size="${fs}" font-weight="800" fill="${fg}">${text}</text>
  </g>`;
}

/* ---------- props ---------- */
const prop = {
  bookOpen: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M0,0 q-34,-10 -52,-4 l0,52 q18,-6 52,4 z" fill="#FFFDF6" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M0,0 q34,-10 52,-4 l0,52 q-18,-6 -52,4 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-40,10 q20,-4 32,2 M-40,22 q20,-4 32,2 M-40,34 q20,-4 32,2" stroke="#BFC8DA" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M40,10 q-20,-4 -32,2 M40,22 q-20,-4 -32,2" stroke="#BFC8DA" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M0,0 l0,52" stroke="${P.ink}" stroke-width="2.6"/>
  </g>`,
  pencil: (x, y, s = 1, rot = -18) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
    <rect x="-12" y="-60" width="24" height="96" rx="4" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="-12" y="-60" width="10" height="96" fill="#FFD97A" opacity=".8"/>
    <path d="M-12,36 l12,22 l12,-22 z" fill="#F6E3C5" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-4.5,48 l4.5,10 l4.5,-10 z" fill="${P.ink}"/>
    <rect x="-12" y="-74" width="24" height="16" rx="4" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6"/>
  </g>`,
  schoolBag: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-38,-10 q0,-42 38,-42 q38,0 38,42 l0,44 q0,10 -10,10 l-56,0 q-10,0 -10,-10 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-38,18 q38,10 76,0 l0,16 q-38,10 -76,0 z" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="-14" y="2" width="28" height="20" rx="5" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
    <path d="M-16,-34 q16,-10 32,0" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M-30,-46 q0,-14 12,-14" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
  </g>`,
  desk: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-64" y="-40" width="128" height="16" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8"/>
    <rect x="-58" y="-26" width="116" height="34" rx="5" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8"/>
    <rect x="-14" y="-16" width="28" height="7" rx="3.5" fill="#F6E3C5" stroke="${P.ink}" stroke-width="2.2"/>
    <rect x="-56" y="8" width="12" height="34" rx="4" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="44" y="8" width="12" height="34" rx="4" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="-50" y="-38" width="26" height="6" rx="3" fill="#F0B36A" stroke="${P.ink}" stroke-width="1.8"/>
  </g>`,
  chair: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-34" y="-96" width="14" height="62" rx="6" fill="${P.tealD}" stroke="${P.ink}" stroke-width="2.8"/>
    <rect x="-34" y="-46" width="72" height="14" rx="6" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.8"/>
    <rect x="-28" y="-32" width="10" height="34" rx="4" fill="${P.tealD}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="24" y="-32" width="10" height="34" rx="4" fill="${P.tealD}" stroke="${P.ink}" stroke-width="2.6"/>
  </g>`,
  board: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-70" y="-56" width="140" height="94" rx="8" fill="#2F7D5A" stroke="${P.ink}" stroke-width="3"/>
    <rect x="-62" y="-48" width="124" height="78" rx="4" fill="#3B9A6D"/>
    <text x="-30" y="-6" font-family="Baloo Bhaijaan 2, Nunito, sans-serif" font-size="30" font-weight="800" fill="#EAF7EE" opacity=".95">ABC</text>
    <path d="M12,4 q16,-14 30,0" stroke="#EAF7EE" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>
    <rect x="-70" y="30" width="140" height="10" rx="4" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6"/>
  </g>`,
  tomato: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="0" cy="4" r="46" fill="#EF4B4B" stroke="${P.ink}" stroke-width="3"/>
    <circle cx="-16" cy="-10" r="12" fill="#FF8A8A" opacity=".75"/>
    <path d="M0,-40 q-20,-6 -26,4 q14,2 20,8 q-16,2 -18,12 q12,-4 20,0 q2,-14 4,-24 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M0,-40 q20,-6 26,4 q-14,2 -20,8 q16,2 18,12 q-12,-4 -20,0 q-2,-14 -4,-24 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M0,-44 q2,-10 6,-16" stroke="${P.greenD}" stroke-width="6" stroke-linecap="round"/>
  </g>`,
  table: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-40" y="-16" width="10" height="34" rx="4" fill="#A96F38" stroke="${P.ink}" stroke-width="2.4"/>
    <rect x="30" y="-16" width="10" height="34" rx="4" fill="#A96F38" stroke="${P.ink}" stroke-width="2.4"/>
    <rect x="-68" y="-30" width="136" height="18" rx="7" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8"/>
    <rect x="-58" y="-12" width="10" height="48" rx="4" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="48" y="-12" width="10" height="48" rx="4" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
  </g>`,
  tiger: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <circle cx="-40" cy="-40" r="15" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="40" cy="-40" r="15" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="0" cy="0" r="52" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
    <path d="M-52,-16 q14,4 20,0 M-48,8 q12,4 18,0 M52,-16 q-14,4 -20,0 M48,8 q-12,4 -18,0 M-10,-50 q4,12 0,18 M10,-50 q-4,12 0,18" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="22" rx="30" ry="24" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.6"/>
    <circle cx="-18" cy="-8" r="5.4" fill="${P.ink}"/><circle cx="18" cy="-8" r="5.4" fill="${P.ink}"/>
    <circle cx="-16.5" cy="-9.5" r="1.7" fill="#fff"/><circle cx="19.5" cy="-9.5" r="1.7" fill="#fff"/>
    <path d="M0,8 l-8,6 q8,6 16,0 z" fill="${P.ink}"/>
    <path d="M0,16 q-9,10 -18,4 M0,16 q9,10 18,4" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M-30,16 l-18,-4 M-30,22 l-18,4 M30,16 l18,-4 M30,22 l18,4" stroke="${P.ink}" stroke-width="2" opacity=".7"/>
  </g>`,
  tree: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-10" y="10" width="20" height="58" rx="6" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="0" cy="-16" r="42" fill="${P.green}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="-32" cy="6" r="26" fill="${P.green}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="32" cy="6" r="26" fill="${P.green}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="-14" cy="-28" r="6" fill="#FF7B8A" stroke="${P.ink}" stroke-width="2"/>
    <circle cx="18" cy="-6" r="6" fill="#FF7B8A" stroke="${P.ink}" stroke-width="2"/>
    <circle cx="-26" cy="8" r="6" fill="#FF7B8A" stroke="${P.ink}" stroke-width="2"/>
  </g>`,
  ink: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-30,-6 l8,-34 q2,-8 22,-8 q20,0 22,8 l8,34 q2,16 -30,16 q-32,0 -30,-16 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <rect x="-24" y="-52" width="48" height="14" rx="4" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="-13" y="-62" width="26" height="10" rx="3" fill="#2B3B66" stroke="${P.ink}" stroke-width="2.4"/>
    <path d="M-18,0 q18,8 36,0 l0,8 q-18,8 -36,0 z" fill="#2B3B66"/>
    <path d="M14,-60 q26,-24 34,-52 q-30,10 -40,44 z" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M8,-56 q-6,8 -2,12" stroke="${P.ink}" stroke-width="2.4" fill="none"/>
  </g>`,
  insect: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <g stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round">
      <path d="M-30,4 l-22,-12"/><path d="M-30,22 l-22,10"/><path d="M30,4 l22,-12"/><path d="M30,22 l22,10"/>
      <path d="M-8,-24 q-8,-16 -18,-20"/><path d="M8,-24 q8,-16 18,-20"/>
    </g>
    <circle cx="-16" cy="-30" r="4" fill="${P.ink}"/><circle cx="16" cy="-30" r="4" fill="${P.ink}"/>
    <circle cx="0" cy="-6" r="24" fill="#2E2745" stroke="${P.ink}" stroke-width="2.8"/>
    <path d="M0,-22 a34,34 0 0 1 0,64 a34,34 0 0 1 0,-64" fill="#E8455A" stroke="${P.ink}" stroke-width="2.8"/>
    <path d="M0,-22 l0,64" stroke="${P.ink}" stroke-width="2.6"/>
    <circle cx="-15" cy="6" r="5" fill="${P.ink}"/><circle cx="15" cy="6" r="5" fill="${P.ink}"/>
    <circle cx="-13" cy="26" r="4.4" fill="${P.ink}"/><circle cx="13" cy="26" r="4.4" fill="${P.ink}"/>
  </g>`,
  inBox: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-52,-16 l52,-26 l52,26 l-52,26 z" fill="#7A5A3C" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="0" cy="-24" r="21" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8"/>
    <path d="M-21,-24 q21,10 42,0" fill="none" stroke="${P.ink}" stroke-width="2.4"/>
    <path d="M-52,-16 l0,44 l52,26 l0,-44 z" fill="#E0BC77" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M52,-16 l0,44 l-52,26 l0,-44 z" fill="#C9A45F" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-52,-16 l52,-26 l52,26 l-52,26 z" fill="none" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M-30,10 l0,-14 M30,10 l0,-14" stroke="#F6E3C5" stroke-width="2.4" opacity=".8"/>
  </g>`
};

/* ---------- scenes ---------- */
const MAYA = { skin: P.skinB, hair: P.hairA, style: "curly", shirt: P.coral, skirt: P.sun };
const HANA = { skin: P.skinA, hair: P.hairB, style: "pony", shirt: P.teal, skirt: P.blue };
const TEACHER = { skin: P.skinA, hair: P.hairA, style: "hijab", hijab: P.purple, shirt: P.sun, skirt: P.purple, noSkirt: false };

function sky(w = 200, h = 200) {
  return `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#skyG)"/>`;
}
const DEFS = `<defs>
  <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#CFEBFF"/><stop offset="1" stop-color="#EAF7FF"/>
  </linearGradient>
  <linearGradient id="warmG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFF3D6"/><stop offset="1" stop-color="#FFE6C7"/>
  </linearGradient>
</defs>`;

function cloud(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" fill="#fff" opacity=".95">
    <circle cx="0" cy="0" r="16"/><circle cx="18" cy="4" r="12"/><circle cx="-18" cy="5" r="11"/></g>`;
}

const ART = {};

ART.school = S(`${DEFS}${sky()}
  ${cloud(40, 40, .9)}${cloud(160, 30, .7)}
  <circle cx="170" cy="44" r="16" fill="${P.sun}"/>
  <rect x="18" y="88" width="164" height="86" rx="6" fill="#FFF0D4" stroke="${P.ink}" stroke-width="3"/>
  <path d="M8,88 l92,-42 l92,42 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="86" y="120" width="28" height="54" rx="4" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="108" cy="148" r="2.6" fill="${P.sun}"/>
  <rect x="32" y="106" width="34" height="28" rx="4" fill="#BFE3FF" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="134" y="106" width="34" height="28" rx="4" fill="#BFE3FF" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M49,106 v28 M32,120 h34 M151,106 v28 M134,120 h34" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="100" cy="66" r="12" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,66 l0,-7 M100,66 l5,3" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M0,174 q100,-16 200,0 l0,26 l-200,0 z" fill="#BFE8B0"/>
  <path d="M74,174 q26,-22 52,0 z" fill="#E9D7B4" stroke="${P.ink}" stroke-width="2"/>
`);

ART.classroom = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="0" y="150" width="200" height="50" fill="#E8D3AE"/>
  ${prop.board(100, 62, .78)}
  ${kid({ ...TEACHER, x: 46, y: 150, s: .62, pose: "point" })}
  ${prop.desk(150, 150, .6)}
  ${kid({ ...HANA, x: 150, y: 132, s: .5, pose: "sit", mouth: "smile" })}
`);

ART.hello = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#skyG)"/>
  <path d="M0,168 q100,-14 200,0 l0,32 l-200,0 z" fill="#BFE8B0"/>
  <circle cx="44" cy="42" r="21" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M44,12 v-8 M44,72 v8 M14,42 h-8 M74,42 h8 M23,21 l-6,-6 M65,21 l6,-6 M23,63 l-6,6 M65,63 l6,6"
    stroke="${P.sunD}" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M148,40 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4 z" fill="${P.coral}" opacity=".8"/>
  <path d="M170,88 l3,7 l7,3 l-7,3 l-3,7 l-3,-7 l-7,-3 l7,-3 z" fill="${P.teal}" opacity=".75"/>
  ${kid({ ...MAYA, x: 96, y: 176, s: 1.02, pose: "wave", mouth: "open" })}
`);

ART.goodbye = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#warmG)"/>
  <rect x="112" y="48" width="74" height="124" rx="5" fill="#D9B486" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="120" y="58" width="58" height="50" rx="3" fill="#BFE3FF" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="176" cy="118" r="3.4" fill="${P.ink}"/>
  <path d="M0,172 q100,-12 200,0 l0,28 l-200,0 z" fill="#EADFC8"/>
  ${kid({ ...HANA, x: 70, y: 176, s: 1.02, pose: "wave", mouth: "smile" })}
  <rect x="96" y="136" width="24" height="19" rx="3" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M108,136 v-6 q0,-4 4,-4" stroke="${P.ink}" stroke-width="2.1" fill="none" stroke-linecap="round"/>
  <path d="M34,124 q-12,-6 -16,3" stroke="${P.coral}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".65"/>
  <path d="M26,150 q-9,-1 -13,3 M34,160 q-10,-1 -15,4" stroke="${P.woodD}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".5"/>
`);

ART.shakeHands = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#skyG)"/>
  <path d="M0,168 q100,-14 200,0 l0,32 l-200,0 z" fill="#BFE8B0"/>
  <g transform="translate(100,110)">
    <path d="M-92,62 L-40,16" stroke="${P.ink}" stroke-width="34" stroke-linecap="round" fill="none"/>
    <path d="M-92,62 L-40,16" stroke="${P.coral}" stroke-width="27" stroke-linecap="round" fill="none"/>
    <path d="M92,62 L40,16" stroke="${P.ink}" stroke-width="34" stroke-linecap="round" fill="none"/>
    <path d="M92,62 L40,16" stroke="${P.teal}" stroke-width="27" stroke-linecap="round" fill="none"/>
    <rect x="-40" y="-14" width="80" height="36" rx="18" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3.6"/>
    <rect x="-34" y="-11" width="12" height="30" rx="6" fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="-19" y="-11" width="12" height="30" rx="6" fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="-4" y="-11" width="12" height="30" rx="6" fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.6"/>
    <rect x="11" y="-11" width="12" height="30" rx="6" fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.6"/>
    <ellipse cx="-14" cy="-15" rx="14" ry="8" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3.2"/>
    <path d="M-46,-40 q8,-10 18,-8 M46,-40 q-8,-10 -18,-8" stroke="${P.sun}" stroke-width="4.4" fill="none" stroke-linecap="round"/>
  </g>
  <g transform="translate(0,26) scale(.5)">
    ${kid({ ...MAYA, x: 58, y: 168, s: 1, pose: "down", mouth: "open" })}
    ${kid({ ...HANA, x: 342, y: 168, s: 1, pose: "down", mouth: "open" })}
  </g>
`);

ART.play = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#skyG)"/>
  <path d="M0,172 q100,-14 200,0 l0,28 l-200,0 z" fill="#BFE8B0"/>
  ${kid({ ...MAYA, x: 58, y: 176, s: .9, pose: "up", mouth: "open" })}
  ${kid({ ...HANA, x: 146, y: 176, s: .9, pose: "up", mouth: "open" })}
  <circle cx="102" cy="62" r="17" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M85,62 q17,-9 34,0 M102,45 q-6,17 0,34" stroke="${P.ink}" stroke-width="2.2" fill="none"/>
`);

ART.friends = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#warmG)"/>
  <path d="M0,172 q100,-14 200,0 l0,28 l-200,0 z" fill="#CDEBBF"/>
  ${kid({ ...MAYA, x: 70, y: 176, s: .95, pose: "down", mouth: "open" })}
  ${kid({ ...HANA, x: 130, y: 176, s: .95, pose: "down", mouth: "open" })}
  <path d="M100,34 C94,24 80,20 74,30 C68,40 82,52 100,64 C118,52 132,40 126,30 C120,20 106,24 100,34 Z"
        fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M46,86 q6,-8 14,-6 M154,86 q-6,-8 -14,-6" stroke="${P.sunD}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);

ART.teacher = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="0" y="158" width="200" height="42" fill="#E8D3AE"/>
  <g opacity=".9">
    <rect x="126" y="20" width="58" height="44" rx="5" fill="#2F7D5A" stroke="${P.ink}" stroke-width="2.6"/>
    <path d="M136,34 h14 M136,44 h24 M136,54 h18" stroke="#EAF7EE" stroke-width="3" stroke-linecap="round"/>
  </g>
  ${kid({ ...TEACHER, x: 84, y: 188, s: 1.18, pose: "point" })}
  <path d="M104,96 l26,-14" stroke="${P.wood}" stroke-width="3.4" stroke-linecap="round"/>
`);

ART.board = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.board(100, 100, 1.05)}
`);

ART.desk = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.desk(100, 140, 1.15)}
`);

ART.chair = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.chair(100, 172, 1.15)}
`);

ART.book = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.bookOpen(100, 66, 1.25)}
`);

ART.pencil = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.pencil(100, 96, 1.15, -22)}
`);

ART.bag = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.schoolBag(100, 110, 1.1)}
`);

ART.tomato = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.tomato(100, 106, 1.25)}
`);

ART.table = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.table(100, 130, 1.05)}
`);

ART.tiger = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.tiger(100, 100, 1.18)}
`);

ART.tigerHead = S(`${DEFS}${prop.tiger(100, 100, 1.12)}`);

ART.tree = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#skyG)"/>
  <path d="M0,172 q100,-14 200,0 l0,28 l-200,0 z" fill="#BFE8B0"/>
  ${prop.tree(100, 108, 1.25)}
`);

ART.ink = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.ink(96, 122, 1.15)}
`);

ART.insect = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M100,158 q-40,0 -56,10 q40,10 56,10 q16,0 56,-10 q-16,-10 -56,-10 z" fill="#CDEBBF" stroke="${P.ink}" stroke-width="2"/>
  ${prop.insect(100, 92, 1.15)}
`);

ART.in = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.inBox(100, 118, 1.15)}
`);

ART.ill = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#F1F5FF"/>
  <rect x="0" y="156" width="200" height="44" fill="#E1E8F7"/>
  <rect x="14" y="66" width="16" height="72" rx="6" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="170" y="96" width="16" height="42" rx="6" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="18" y="112" width="164" height="16" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="26" y="100" width="148" height="14" rx="6" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="28" y="128" width="12" height="30" rx="4" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="162" y="128" width="12" height="30" rx="4" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="34" y="84" width="46" height="20" rx="9" fill="#EAF3FF" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="60" cy="80" r="19" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M41,76 a19,19 0 0 1 38,0 q-6,-8 -19,-8 q-13,0 -19,8 z" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.2"/>
  <ellipse cx="79" cy="82" rx="7" ry="11" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="53" cy="80" r="2.6" fill="${P.ink}"/><circle cx="67" cy="80" r="2.6" fill="${P.ink}"/>
  <path d="M55,88 q5,3 10,0" stroke="${P.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="47" cy="86" r="3.6" fill="${P.rose}" opacity=".6"/>
  <rect x="70" y="86" width="5" height="24" rx="2.5" fill="#fff" stroke="${P.ink}" stroke-width="1.8" transform="rotate(28 72 98)"/>
  <circle cx="82" cy="106" r="4.4" fill="${P.coral}" stroke="${P.ink}" stroke-width="1.8"/>
  <path d="M74,96 q56,-8 100,4 l0,20 q-52,10 -100,2 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M78,106 q48,-6 92,4 M78,114 q48,-6 92,4" stroke="#fff" stroke-width="2.6" opacity=".45" fill="none"/>
  <path d="M150,60 q10,10 0,20 q-10,-10 0,-20 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2"/>
`);

ART.sitDown = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${prop.chair(132, 172, .95)}
  ${kid({ ...HANA, x: 116, y: 166, s: .82, pose: "sit" })}
  <path d="M46,74 l0,44" stroke="${P.blue}" stroke-width="5" stroke-linecap="round"/>
  <path d="M46,124 l-10,-13 M46,124 l10,-13" stroke="${P.blue}" stroke-width="5" fill="none" stroke-linecap="round"/>
`);

ART.standUp = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${kid({ ...HANA, x: 92, y: 182, s: 1.0, pose: "up" })}
  <path d="M160,140 l0,-52" stroke="${P.greenD}" stroke-width="5" stroke-linecap="round"/>
  <path d="M160,82 l-11,14 M160,82 l11,14" stroke="${P.greenD}" stroke-width="5" fill="none" stroke-linecap="round"/>
`);

ART.openBook = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${kid({ ...MAYA, x: 100, y: 186, s: 1.0, pose: "hold" })}
  ${prop.bookOpen(100, 92, .82)}
`);

/* letter cards + stroke-order letters */
function letterCard(up, low, color) {
  return S(`${DEFS}
    <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
    <rect x="26" y="18" width="148" height="164" rx="26" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
    <text x="78" y="140" text-anchor="middle" font-family="Baloo Bhaijaan 2, Nunito, sans-serif" font-size="120" font-weight="800" fill="${color}" stroke="${P.ink}" stroke-width="3" paint-order="stroke">${up}</text>
    <text x="140" y="140" text-anchor="middle" font-family="Baloo Bhaijaan 2, Nunito, sans-serif" font-size="96" font-weight="800" fill="${color}" stroke="${P.ink}" stroke-width="3" paint-order="stroke">${low}</text>
  `);
}

/* stroke-order letters: paths carry classes the player animates */
ART.letterT = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="14" y="20" width="172" height="160" rx="22" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <line x1="34" y1="56" x2="34" y2="146" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="102" x2="166" y2="102" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="146" x2="166" y2="146" stroke="#FFB3B3" stroke-width="2.6"/>
  <g class="stroke-set" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path class="s1" d="M56,58 h58" stroke="${P.blue}" stroke-width="17"/>
    <path class="s2" d="M85,58 v86" stroke="${P.blue}" stroke-width="17"/>
    <path class="s3" d="M140,86 v58" stroke="${P.coral}" stroke-width="15"/>
    <path class="s4" d="M128,104 h24" stroke="${P.coral}" stroke-width="13"/>
  </g>
`);

ART.letterI = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="14" y="20" width="172" height="160" rx="22" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <line x1="34" y1="56" x2="34" y2="146" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="102" x2="166" y2="102" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="146" x2="166" y2="146" stroke="#FFB3B3" stroke-width="2.6"/>
  <g class="stroke-set" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path class="s1" d="M74,56 v90" stroke="${P.purple}" stroke-width="17"/>
    <path class="s2" d="M74,46 h0.1" stroke="${P.purple}" stroke-width="17"/>
    <path class="s3" d="M136,86 v60" stroke="${P.teal}" stroke-width="15"/>
    <path class="s4" d="M136,76 h0.1" stroke="${P.teal}" stroke-width="15"/>
  </g>
`);

/* ============================================================
   UNIT 2 · The Garden of Colors and Shapes
   ============================================================ */

ART.garden = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#skyG)"/>
  <circle cx="30" cy="28" r="20" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M0,148 q100,-16 200,0 l0,52 l-200,0 z" fill="#BFE8B0"/>
  <path d="M0,162 q100,-12 200,0 l0,38 l-200,0 z" fill="#8CD98C"/>
  <g stroke="#3EA662" stroke-width="5" stroke-linecap="round" fill="none">
    <path d="M28,166 q-2,-24 6,-38"/><path d="M42,168 q0,-22 8,-34"/><path d="M56,166 q-2,-20 4,-32"/>
    <path d="M148,166 q-2,-24 6,-38"/><path d="M162,168 q0,-22 8,-34"/><path d="M176,166 q-2,-20 4,-32"/>
  </g>
  <g>
    <circle cx="34" cy="120" r="11" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.4"/>
    <circle cx="34" cy="120" r="4" fill="${P.sun}" stroke="${P.ink}" stroke-width="1.8"/>
    <circle cx="58" cy="128" r="9" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.4"/>
    <circle cx="58" cy="128" r="3.4" fill="${P.sun}" stroke="${P.ink}" stroke-width="1.6"/>
    <circle cx="160" cy="118" r="11" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
    <circle cx="160" cy="118" r="4" fill="${P.coral}" stroke="${P.ink}" stroke-width="1.8"/>
  </g>
  <g transform="translate(100,86)">
    <ellipse cx="0" cy="0" rx="6" ry="20" fill="${P.ink}"/>
    <path d="M-2,-12 q-30,-24 -46,-2 q-2,20 26,16 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.4"/>
    <path d="M2,-12 q30,-24 46,-2 q2,20 -26,16 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.4"/>
    <path d="M-2,8 q-22,8 -32,26 q22,8 34,-10 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.4"/>
    <path d="M2,8 q22,8 32,26 q-22,8 -34,-10 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.4"/>
  </g>
`);

ART.sky = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#skyG)"/>
  <ellipse cx="58" cy="66" rx="34" ry="20" fill="#fff" stroke="${P.ink}" stroke-width="2.4" opacity=".95"/>
  <ellipse cx="80" cy="58" rx="24" ry="18" fill="#fff" stroke="${P.ink}" stroke-width="2.4" opacity=".95"/>
  <ellipse cx="146" cy="124" rx="30" ry="17" fill="#fff" stroke="${P.ink}" stroke-width="2.4" opacity=".95"/>
  <ellipse cx="128" cy="118" rx="20" ry="15" fill="#fff" stroke="${P.ink}" stroke-width="2.4" opacity=".95"/>
  <ellipse cx="54" cy="146" rx="24" ry="13" fill="#fff" stroke="${P.ink}" stroke-width="2.2" opacity=".8"/>
`);

ART.bird = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#skyG)"/>
  <path d="M18,150 q40,-16 82,-6" stroke="${P.woodD}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <ellipse cx="104" cy="118" rx="42" ry="34" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="140" cy="94" r="24" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M162,90 l22,8 l-22,8 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="146" cy="88" r="4.2" fill="${P.ink}"/>
  <path d="M96,110 q26,-14 44,6 q-22,12 -44,-6 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M78,124 q-30,4 -44,18 q28,4 46,-6 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M96,148 v16 M112,148 v16" stroke="${P.coralD}" stroke-width="4" stroke-linecap="round"/>
`);

ART.butterfly = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="100" cy="104" rx="8" ry="34" fill="${P.ink}"/>
  <circle cx="100" cy="64" r="9" fill="${P.ink}"/>
  <path d="M100,58 q-10,-16 -22,-18" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M100,58 q10,-16 22,-18" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M96,86 q-46,-40 -70,-8 q-4,30 40,26 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M104,86 q46,-40 70,-8 q4,30 -40,26 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M96,116 q-40,10 -56,44 q34,14 58,-14 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M104,116 q40,10 56,44 q-34,14 -58,-14 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="56" cy="92" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="144" cy="92" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
`);

ART.flower = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M100,120 v64" stroke="#3EA662" stroke-width="8" stroke-linecap="round"/>
  <path d="M100,150 q-30,-4 -40,-22 q26,-8 40,12 z" fill="#8CD98C" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,164 q30,-4 40,-22 q-26,-8 -40,12 z" fill="#8CD98C" stroke="${P.ink}" stroke-width="2.6"/>
  <g>
    <circle cx="100" cy="44" r="22" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="66" cy="72" r="22" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="134" cy="72" r="22" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="82" cy="108" r="22" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="118" cy="108" r="22" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8"/>
  </g>
  <circle cx="100" cy="80" r="22" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8"/>
`);

ART.grass = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#EAF7EE"/>
  <path d="M0,158 q100,-14 200,0 l0,42 l-200,0 z" fill="#BFE8B0"/>
  <g stroke="#3EA662" stroke-width="9" stroke-linecap="round" fill="none">
    <path d="M46,158 q-14,-40 -2,-74"/>
    <path d="M66,160 q2,-46 20,-70"/>
    <path d="M88,158 q-6,-52 6,-80"/>
    <path d="M112,158 q6,-50 22,-72"/>
    <path d="M134,160 q-4,-44 10,-66"/>
    <path d="M154,158 q12,-38 24,-58"/>
  </g>
`);

ART.sun = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="url(#skyG)"/>
  <circle cx="100" cy="100" r="46" fill="${P.sun}" stroke="${P.ink}" stroke-width="3.4"/>
  <g stroke="${P.sunD}" stroke-width="7" stroke-linecap="round">
    <path d="M100,26 v-16"/><path d="M100,174 v16"/><path d="M26,100 h-16"/><path d="M174,100 h16"/>
    <path d="M48,48 l-11,-11"/><path d="M152,48 l11,-11"/><path d="M48,152 l-11,11"/><path d="M152,152 l11,11"/>
  </g>
`);

ART.star = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M100,22 L124,78 L184,86 L140,126 L152,186 L100,156 L48,186 L60,126 L16,86 L76,78 Z"
    fill="${P.sun}" stroke="${P.ink}" stroke-width="3.4" stroke-linejoin="round"/>
`);

ART.snake = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#EAF7EE"/>
  <path d="M40,166 q-20,-40 22,-50 q46,-12 62,-42 q12,-22 34,-18" stroke="#5FC77F" stroke-width="20"
    fill="none" stroke-linecap="round"/>
  <circle cx="160" cy="52" r="19" fill="#5FC77F" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="154" cy="46" r="3.6" fill="${P.ink}"/><circle cx="168" cy="46" r="3.6" fill="${P.ink}"/>
  <path d="M180,60 l16,4 M180,60 l14,12" stroke="${P.coralD}" stroke-width="3" stroke-linecap="round"/>
`);

ART.ant = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <g stroke="${P.ink}" stroke-width="4.6" stroke-linecap="round" fill="none">
    <path d="M74,120 q-24,-6 -34,-26"/><path d="M74,132 q-28,4 -40,22"/>
    <path d="M96,124 q-6,-30 8,-46"/><path d="M96,136 q2,28 -10,42"/>
    <path d="M120,120 q24,-6 34,-26"/><path d="M120,132 q28,4 40,22"/>
  </g>
  <ellipse cx="84" cy="128" rx="26" ry="22" fill="#C0562E" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="112" cy="126" rx="20" ry="17" fill="#D0662F" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="140" cy="120" r="18" fill="#C0562E" stroke="${P.ink}" stroke-width="3"/>
  <path d="M148,106 q10,-16 22,-20" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <path d="M150,110 q14,-12 26,-10" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <circle cx="145" cy="116" r="3.2" fill="${P.ink}"/>
`);

ART.axe = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="92" y="52" width="14" height="126" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M92,60 q-34,-6 -46,26 q22,20 46,16 z" fill="#9AA6B2" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M92,74 q-22,-2 -30,14" stroke="#DCE3EA" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M106,62 q34,-4 44,26 q-20,18 -44,14 z" fill="#B7C1CC" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
`);

ART.apple = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M100,74 q-6,-24 10,-34" stroke="${P.woodD}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M110,52 q22,-16 34,2 q-20,12 -34,-2 z" fill="#5FC77F" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,72 q-46,-8 -58,32 q-10,42 26,62 q18,10 32,2 q14,8 32,-2 q36,-20 26,-62 q-12,-40 -58,-32 z"
    fill="#E8524B" stroke="${P.ink}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M70,104 q-10,16 -2,34" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".45"/>
`);

ART.spoon = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="100" cy="66" rx="34" ry="42" fill="#C9D3DD" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="66" rx="22" ry="29" fill="#E7EDF3"/>
  <rect x="92" y="104" width="16" height="70" rx="8" fill="#C9D3DD" stroke="${P.ink}" stroke-width="3"/>
`);

ART.circle = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <circle cx="100" cy="100" r="66" fill="${P.blue}" stroke="${P.ink}" stroke-width="3.6"/>
`);

ART.square = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="34" y="34" width="132" height="132" rx="8" fill="#E8524B" stroke="${P.ink}" stroke-width="3.6"/>
`);

ART.triangle = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M100,30 L172,166 L28,166 Z" fill="#5FC77F" stroke="${P.ink}" stroke-width="3.6" stroke-linejoin="round"/>
`);

ART.rectangle = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="20" y="56" width="160" height="88" rx="8" fill="${P.sun}" stroke="${P.ink}" stroke-width="3.6"/>
`);

ART.colorRed = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,96 q6,-42 56,-44 q52,-2 62,38 q10,42 -28,58 q-42,16 -74,-6 q-22,-16 -16,-46 z" fill="#E8524B" stroke="${P.ink}" stroke-width="3.4"/></svg>`);
ART.colorYellow = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,96 q6,-42 56,-44 q52,-2 62,38 q10,42 -28,58 q-42,16 -74,-6 q-22,-16 -16,-46 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3.4"/></svg>`);
ART.colorGreen = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,96 q6,-42 56,-44 q52,-2 62,38 q10,42 -28,58 q-42,16 -74,-6 q-22,-16 -16,-46 z" fill="#5FC77F" stroke="${P.ink}" stroke-width="3.4"/></svg>`);
ART.colorBlue = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,96 q6,-42 56,-44 q52,-2 62,38 q10,42 -28,58 q-42,16 -74,-6 q-22,-16 -16,-46 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3.4"/></svg>`);

ART.arrow = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M28,100 h108" stroke="${P.blue}" stroke-width="16" stroke-linecap="round"/>
  <path d="M120,58 l58,42 l-58,42 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
`);

ART.letterS = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="14" y="20" width="172" height="160" rx="22" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <line x1="34" y1="56" x2="34" y2="146" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="102" x2="166" y2="102" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="146" x2="166" y2="146" stroke="#FFB3B3" stroke-width="2.6"/>
  <g class="stroke-set" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path class="s1" d="M132,58 q-44,-10 -46,22 q0,20 26,22 q30,2 30,24 q-2,26 -44,18" stroke="${P.blue}" stroke-width="15"/>
  </g>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M158,96 q-16,-6 -18,12 q0,12 12,12 q16,0 16,14 q-2,16 -18,12" stroke="${P.coral}" stroke-width="9"/>
  </g>
`);

ART.letterA = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="14" y="20" width="172" height="160" rx="22" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <line x1="34" y1="56" x2="34" y2="146" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="102" x2="166" y2="102" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="146" x2="166" y2="146" stroke="#FFB3B3" stroke-width="2.6"/>
  <g class="stroke-set" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path class="s1" d="M56,146 L88,58" stroke="${P.blue}" stroke-width="15"/>
    <path class="s2" d="M88,58 L120,146" stroke="${P.blue}" stroke-width="15"/>
    <path class="s3" d="M68,112 h40" stroke="${P.coral}" stroke-width="12"/>
  </g>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="150" cy="118" r="17" stroke="${P.coral}" stroke-width="10"/>
    <path d="M167,101 v45" stroke="${P.coral}" stroke-width="10"/>
  </g>
`);
