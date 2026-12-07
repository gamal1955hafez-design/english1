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

/* ============ UNIT 3 · I Love My Family — our own drawings ============ */
const u3Apple = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
  <circle cx="0" cy="5" r="16" fill="#EF4B4B" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="-5" cy="-1" r="5" fill="#FF9A9A" opacity=".75"/>
  <path d="M0,-10 q-9,-5 -11,2 q7,2 9,5 q-7,2 -8,7 q7,-3 10,0 z" fill="${P.green}" stroke="${P.ink}" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M0,-11 q1,-7 5,-10" stroke="${P.greenD}" stroke-width="3.2" stroke-linecap="round"/>
</g>`;
const u3Count = (n) => {
  let row = "";
  const cols = n <= 3 ? n : 3;
  for (let i = 0; i < n; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    const total = cols;
    const x = 100 + (c - (total - 1) / 2) * 52;
    const y = n <= 3 ? 100 : 82 + r * 56;
    row += u3Apple(x, y, .95);
  }
  return row;
};
const u3Cane = (x, y) => `<g stroke="${P.woodD}" stroke-width="7" fill="none" stroke-linecap="round">
  <path d="M${x},${y} l0,-52"/><path d="M${x},${y - 52} q0,-13 12,-13 q10,0 10,10"/></g>`;

ART.father = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="url(#warmG)"/>
  ${kid({ x: 100, y: 178, s: 1.16, skin: P.skinB, hair: P.hairA, style: "short", shirt: P.blue, noSkirt: true })}
`);
ART.mother = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="url(#warmG)"/>
  ${kid({ x: 100, y: 178, s: 1.12, skin: P.skinA, style: "hijab", hijab: P.teal, shirt: P.coral, skirt: P.purple })}
`);
ART.sister = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${kid({ x: 100, y: 172, s: .92, skin: P.skinA, hair: P.hairB, style: "pony", shirt: P.sun, skirt: P.coral })}
`);
ART.brother = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${kid({ x: 100, y: 172, s: .92, skin: P.skinB, hair: P.hairA, style: "short", shirt: P.teal, noSkirt: true })}
`);
ART.grandmother = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FDF1DC"/>
  ${u3Cane(158, 168)}
  ${kid({ x: 96, y: 170, s: 1.02, skin: P.skinC, style: "hijab", hijab: "#E8D9C0", shirt: P.purple, skirt: P.teal })}
`);
ART.grandfather = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FDF1DC"/>
  ${u3Cane(42, 168)}
  ${kid({ x: 104, y: 170, s: 1.06, skin: P.skinC, hair: "#D9D3E2", style: "short", shirt: "#8E86B8", noSkirt: true })}
`);
ART.family = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="url(#warmG)"/>
  <circle cx="100" cy="86" r="66" fill="#fff" opacity=".45"/>
  ${kid({ x: 46, y: 158, s: .72, skin: P.skinB, hair: P.hairA, style: "short", shirt: P.blue, noSkirt: true })}
  ${kid({ x: 154, y: 158, s: .72, skin: P.skinA, style: "hijab", hijab: P.teal, shirt: P.coral, skirt: P.purple })}
  ${kid({ x: 78, y: 172, s: .62, skin: P.skinA, hair: P.hairB, style: "pony", shirt: P.sun, skirt: P.coral })}
  ${kid({ x: 122, y: 172, s: .62, skin: P.skinB, hair: P.hairA, style: "short", shirt: P.teal, noSkirt: true })}
  <path d="M100,26 q-13,-15 -24,-2 q-9,11 24,30 q33,-19 24,-30 q-11,-13 -24,2 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

/* --- phonics Nn --- */
ART.nose = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <circle cx="100" cy="104" r="64" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,42 a62,62 0 0 0 -62,62 l0,8 q8,-28 62,-28 q54,0 62,28 l0,-8 a62,62 0 0 0 -62,-62" fill="${P.hairA}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="74" cy="94" r="6.5" fill="${P.ink}"/><circle cx="126" cy="94" r="6.5" fill="${P.ink}"/>
  <circle cx="76" cy="92" r="2.2" fill="#fff"/><circle cx="128" cy="92" r="2.2" fill="#fff"/>
  <path d="M100,84 q-17,34 -6,46 q12,10 26,-2 q-12,-16 -10,-44 z" fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <ellipse cx="92" cy="124" rx="4" ry="3" fill="${P.ink}"/>
  <ellipse cx="112" cy="124" rx="4" ry="3" fill="${P.ink}"/>
  <path d="M86,150 q14,9 28,0" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);
ART.neck = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,200 q0,-52 60,-52 q60,0 60,52 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="86" y="86" width="28" height="46" rx="10" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="100" cy="66" r="34" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M66,58 a34,34 0 0 1 68,0 q-8,-14 -34,-14 q-26,0 -34,14" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="88" cy="66" r="4.4" fill="${P.ink}"/><circle cx="112" cy="66" r="4.4" fill="${P.ink}"/>
  <path d="M92,82 q8,6 16,0" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
  <ellipse cx="100" cy="120" rx="26" ry="10" fill="#FFD9C9" opacity=".55"/>
`);
ART.net = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M30,52 l104,0 q18,0 18,18 l0,64 q0,18 -18,18 l-104,0 q-18,0 -18,-18 l0,-64 q0,-18 18,-18 z" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <g stroke="${P.blue}" stroke-width="2.6" opacity=".85">
    <path d="M22,74 l128,0 M22,98 l128,0 M22,122 l128,0 M22,146 l128,0"/>
    <path d="M40,52 l0,100 M64,52 l0,100 M88,52 l0,100 M112,52 l0,100 M136,52 l0,100"/>
  </g>
  <path d="M152,100 l34,-26" stroke="${P.woodD}" stroke-width="9" stroke-linecap="round"/>
  <circle cx="152" cy="100" r="7" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M56,84 q16,-10 30,0 q-8,16 -30,12 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="74" cy="86" r="2.6" fill="${P.ink}"/>
`);
/* --- phonics Pp --- */
ART.pizza = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M100,26 L166,164 q-66,22 -132,0 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,26 L166,164 q-66,22 -132,0 z" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,52 L148,158 q-48,16 -96,0 z" fill="#FFDE7A"/>
  <circle cx="86" cy="88" r="9" fill="#EF4B4B" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="112" cy="118" r="9" fill="#EF4B4B" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="82" cy="134" r="9" fill="#EF4B4B" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M100,26 q-8,-14 -20,-16" stroke="${P.woodD}" stroke-width="6" fill="none" stroke-linecap="round"/>
`);
ART.panda = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#F0F7F2"/>
  <circle cx="54" cy="52" r="24" fill="${P.ink}"/><circle cx="146" cy="52" r="24" fill="${P.ink}"/>
  <circle cx="100" cy="104" r="62" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="72" cy="96" rx="17" ry="20" fill="${P.ink}" transform="rotate(-16 72 96)"/>
  <ellipse cx="128" cy="96" rx="17" ry="20" fill="${P.ink}" transform="rotate(16 128 96)"/>
  <circle cx="73" cy="97" r="6.5" fill="#fff"/><circle cx="127" cy="97" r="6.5" fill="#fff"/>
  <ellipse cx="100" cy="130" rx="13" ry="9" fill="${P.ink}"/>
  <path d="M100,139 q-10,12 -20,6 M100,139 q10,12 20,6" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);
/* --- phonics Hh --- */
ART.hat = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="100" cy="140" rx="76" ry="24" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M58,138 q0,-64 42,-64 q42,0 42,64 z" fill="#FFDE7A" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M58,116 q42,12 84,0 l0,20 q-42,12 -84,0 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,74 q-26,0 -40,42" fill="none" stroke="${P.ink}" stroke-width="2.2" opacity=".25"/>
`);
ART.hair = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M56,116 q-10,-74 44,-74 q54,0 44,74 q8,44 -6,70 q-38,16 -76,0 q-14,-26 -6,-70 z" fill="${P.hairA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="100" cy="92" r="37" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M63,92 q2,-42 37,-42 q35,0 37,42 q-10,-20 -37,-20 q-27,0 -37,20 z" fill="${P.hairA}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <circle cx="87" cy="94" r="4.6" fill="${P.ink}"/><circle cx="113" cy="94" r="4.6" fill="${P.ink}"/>
  <path d="M90,110 q10,8 20,0" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M70,140 q-4,26 2,40 M130,140 q4,26 -2,40 M84,150 q-2,18 0,30 M116,150 q2,18 0,30" stroke="#5A3A22" stroke-width="2.4" fill="none" opacity=".85"/>
  <g transform="translate(158,150) rotate(-14)">
    <rect x="-26" y="-9" width="52" height="18" rx="6" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.6"/>
    <path d="M-18,9 l0,12 M-8,9 l0,12 M2,9 l0,12 M12,9 l0,12" stroke="${P.tealD}" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="-30" y="-6" width="10" height="12" rx="4" fill="${P.tealD}" stroke="${P.ink}" stroke-width="2.2"/>
  </g>
`);
ART.horse = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M62,194 q-4,-50 26,-68 l34,20 q-18,26 -22,48 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M96,58 q-24,26 -34,62 M84,66 q-18,22 -26,50" stroke="${P.hairA}" stroke-width="9" fill="none" stroke-linecap="round"/>
  <circle cx="126" cy="104" r="44" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,68 q-6,-24 6,-32 q10,10 10,28 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M128,60 q2,-22 14,-26 q4,12 0,26 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <ellipse cx="162" cy="128" rx="27" ry="20" fill="#F2D3A8" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="176" cy="126" rx="4.5" ry="3.4" fill="${P.ink}"/>
  <path d="M150,146 q12,6 24,0" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <circle cx="140" cy="94" r="6" fill="${P.ink}"/><circle cx="142" cy="92" r="2" fill="#fff"/>
  <path d="M118,58 q-4,-10 4,-14" stroke="${P.hairA}" stroke-width="7" fill="none" stroke-linecap="round"/>
`);
/* --- phonics Dd --- */
ART.door = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#F3F0FF"/>
  <rect x="26" y="18" width="148" height="168" rx="8" fill="#E3D9F7" stroke="${P.ink}" stroke-width="3"/>
  <rect x="46" y="34" width="108" height="140" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="60" y="50" width="80" height="52" rx="4" fill="#EFD3AE" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="60" y="112" width="80" height="46" rx="4" fill="#EFD3AE" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="140" cy="108" r="6.5" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="26" y="186" width="148" height="10" rx="4" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.4"/>
`);
ART.dog = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="52" cy="86" rx="22" ry="42" fill="${P.woodD}" stroke="${P.ink}" stroke-width="3" transform="rotate(14 52 86)"/>
  <ellipse cx="148" cy="86" rx="22" ry="42" fill="${P.woodD}" stroke="${P.ink}" stroke-width="3" transform="rotate(-14 148 86)"/>
  <circle cx="100" cy="96" r="56" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="126" rx="30" ry="22" fill="#F6E3C5" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="80" cy="88" r="6" fill="${P.ink}"/><circle cx="120" cy="88" r="6" fill="${P.ink}"/>
  <circle cx="82" cy="86" r="2" fill="#fff"/><circle cx="122" cy="86" r="2" fill="#fff"/>
  <ellipse cx="100" cy="118" rx="11" ry="8" fill="${P.ink}"/>
  <path d="M100,126 l0,8 M100,134 q-10,10 -18,2 M100,134 q10,10 18,2" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M96,142 q8,16 16,2 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.2" stroke-linejoin="round"/>
`);
ART.drum = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#F3F0FF"/>
  <rect x="44" y="66" width="112" height="76" rx="10" fill="${P.coral}" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="66" rx="56" ry="20" fill="#FFF3DC" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="66" rx="40" ry="13" fill="#FFE6C7" stroke="${P.ink}" stroke-width="2"/>
  <path d="M44,84 l112,42 M156,84 l-112,42" stroke="${P.sun}" stroke-width="5"/>
  <path d="M56,142 l0,26 M144,142 l0,26" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <g transform="translate(150,44) rotate(28)"><rect x="-4" y="-4" width="8" height="62" rx="4" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.4"/><circle cx="0" cy="-8" r="9" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/></g>
  <g transform="translate(50,44) rotate(-28)"><rect x="-4" y="-4" width="8" height="62" rx="4" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.4"/><circle cx="0" cy="-8" r="9" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/></g>
`);

/* --- number cards (teaching only, no numerals) --- */
const u3Num = (n) => S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF7E6"/>
  <rect x="10" y="10" width="180" height="180" rx="26" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  ${u3Count(n)}`);
ART.count1 = u3Num(1); ART.count2 = u3Num(2); ART.count3 = u3Num(3);
ART.count4 = u3Num(4); ART.count5 = u3Num(5);

/* --- letter cards --- */
const u3Letter = (big, small) => S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="14" y="20" width="172" height="160" rx="22" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <line x1="34" y1="56" x2="34" y2="146" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="102" x2="166" y2="102" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="34" y1="146" x2="166" y2="146" stroke="#FFB3B3" stroke-width="2.6"/>
  <g class="stroke-set" fill="none" stroke-linecap="round" stroke-linejoin="round">${big}</g>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">${small}</g>
`);
ART.letterN = u3Letter(
  `<path class="s1" d="M56,146 L56,58 L126,146 L126,58" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M152,124 L152,80 L172,124 L172,80" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterP = u3Letter(
  `<path class="s1" d="M62,146 L62,58 L96,58 q34,0 34,26 q0,26 -34,26 L62,110" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M150,124 L150,80 L164,80 q16,0 16,13 q0,13 -16,13 L150,106" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterH = u3Letter(
  `<path class="s1" d="M56,58 L56,146 M56,102 L120,102 M120,58 L120,146" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M150,80 L150,124 M150,102 L170,102 M170,80 L170,124" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterD = u3Letter(
  `<path class="s1" d="M60,58 L60,146 L86,146 q44,0 44,-44 q0,-44 -44,-44 L60,58" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M150,80 L150,124 L158,124 q18,0 18,-22 q0,-22 -18,-22 L150,80" stroke="${P.coral}" stroke-width="8"/>`);

/* ============ UNIT 4 · My Body and My Senses — our own drawings ============ */
ART.head = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="url(#warmG)"/>
  <circle cx="58" cy="104" r="13" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="142" cy="104" r="13" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="100" cy="100" r="58" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,42 a58,58 0 0 0 -58,58 l0,6 q10,-26 58,-26 q48,0 58,26 l0,-6 a58,58 0 0 0 -58,-58" fill="${P.hairA}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="80" cy="94" r="6" fill="${P.ink}"/><circle cx="120" cy="94" r="6" fill="${P.ink}"/>
  <circle cx="82" cy="92" r="2" fill="#fff"/><circle cx="122" cy="92" r="2" fill="#fff"/>
  <path d="M100,100 q-6,16 2,20 q8,2 10,-4" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M84,134 q16,12 32,0" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);
ART.eyes = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="66" cy="100" rx="40" ry="28" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="134" cy="100" rx="40" ry="28" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="70" cy="100" r="17" fill="${P.blueD}"/><circle cx="130" cy="100" r="17" fill="${P.blueD}"/>
  <circle cx="70" cy="100" r="8" fill="${P.ink}"/><circle cx="130" cy="100" r="8" fill="${P.ink}"/>
  <circle cx="76" cy="93" r="4" fill="#fff"/><circle cx="136" cy="93" r="4" fill="#fff"/>
  <path d="M28,74 q38,-22 76,0 M96,74 q38,-22 76,0" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <path d="M30,128 q36,16 72,0 M98,128 q36,16 72,0" stroke="${P.skinB}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);
ART.ears = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M72,40 q40,-10 44,34 q4,44 -26,60 q-24,12 -34,-8 q-8,-18 8,-26 q14,-8 16,6 q2,12 -8,14" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M78,62 q22,-4 24,20 q2,26 -16,34" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M128,40 q40,-10 44,34 q4,44 -26,60 q-24,12 -34,-8 q-8,-18 8,-26 q14,-8 16,6 q2,12 -8,14" fill="${P.skinB}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round" transform="translate(-58,4)"/>
`);
ART.mouth = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,96 q60,-30 120,0 q-8,54 -60,54 q-52,0 -60,-54 z" fill="#C2506A" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M46,92 q54,16 108,0 q-4,-26 -54,-26 q-50,0 -54,26 z" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M62,78 l0,14 M78,74 l0,16 M100,72 l0,16 M122,74 l0,16 M138,78 l0,14" stroke="${P.ink}" stroke-width="2" opacity=".35"/>
  <path d="M76,124 q24,12 48,0" stroke="${P.rose}" stroke-width="6" fill="none" stroke-linecap="round"/>
`);
ART.tongue = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M36,84 q64,-26 128,0 q-6,44 -64,44 q-58,0 -64,-44 z" fill="#C2506A" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M44,82 q56,14 112,0 q-4,-22 -56,-22 q-52,0 -56,22 z" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,120 q-34,0 -34,22 q0,20 34,20 q34,0 34,-20 q0,-22 -34,-22 z" fill="#EF7F98" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,126 l0,36" stroke="${P.ink}" stroke-width="2.4" opacity=".45"/>
`);
ART.arm = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M52,26 q34,-6 40,26 q4,24 -6,44 l-6,30" fill="none" stroke="${P.skinA}" stroke-width="26" stroke-linecap="round"/>
  <path d="M80,126 q-4,34 14,40" fill="none" stroke="${P.skinA}" stroke-width="24" stroke-linecap="round"/>
  <circle cx="104" cy="166" r="20" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M92,158 q10,-10 22,-4 M90,168 q12,-6 24,0 M94,178 q10,-4 20,0" stroke="${P.ink}" stroke-width="2.2" fill="none" opacity=".5"/>
  <path d="M52,26 q-14,-2 -18,10" stroke="${P.coral}" stroke-width="24" stroke-linecap="round" fill="none"/>
`);
ART.hand = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="66" y="96" width="68" height="62" rx="22" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <g stroke="${P.skinA}" stroke-width="17" stroke-linecap="round">
    <path d="M74,104 l0,-34"/><path d="M96,100 l0,-46"/><path d="M118,102 l0,-42"/><path d="M136,108 l0,-30"/>
  </g>
  <g stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round">
    <path d="M66,70 q8,-6 16,0 M88,54 q8,-6 16,0 M110,60 q8,-6 16,0 M128,78 q8,-6 16,0"/>
  </g>
  <path d="M64,126 q-26,-4 -30,-26 q-2,-14 12,-16 q12,-2 16,12" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M80,158 q14,10 30,2" stroke="${P.ink}" stroke-width="2.2" fill="none" opacity=".4"/>
`);
ART.leg = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M78,22 l44,0 l-4,80 l4,66 l-30,0 l-6,-60 l-10,-8 z" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M92,102 q14,6 26,0" stroke="${P.ink}" stroke-width="2.6" fill="none"/>
  <path d="M96,168 l-2,18 q0,10 12,10 l26,0 q10,0 8,-10 l-6,-18 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M78,22 l44,0 l-2,18 l-40,0 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
`);
ART.foot = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M62,34 q26,-6 30,22 q4,26 -2,50 q-4,20 6,34 q12,18 34,18 q20,0 22,14 q2,14 -22,14 l-62,0 q-18,0 -18,-20 q0,-22 6,-42 q6,-24 4,-50 q-2,-34 2,-40 z" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M150,152 q14,0 14,12 q0,10 -14,10" fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M74,120 q22,8 34,-2" stroke="${P.ink}" stroke-width="2.2" fill="none" opacity=".35"/>
  <circle cx="128" cy="70" r="5" fill="${P.rose}" opacity=".5"/>
`);
ART.toes = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M46,150 q0,-46 22,-56 q22,-10 30,16 q6,22 14,26 q14,6 26,-2 q16,-10 22,8 q6,20 -10,30 q-24,16 -56,14 q-40,-2 -48,-36 z" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <g fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.4">
    <ellipse cx="58" cy="86" rx="12" ry="15"/><ellipse cx="82" cy="74" rx="10" ry="13"/>
    <ellipse cx="102" cy="76" rx="9" ry="12"/><ellipse cx="120" cy="84" rx="8" ry="11"/>
    <ellipse cx="134" cy="96" rx="7" ry="9"/>
  </g>
  <path d="M56,140 q26,12 52,4" stroke="${P.ink}" stroke-width="2.2" fill="none" opacity=".35"/>
`);
ART.see = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <ellipse cx="100" cy="100" rx="62" ry="42" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="100" r="26" fill="${P.blueD}"/><circle cx="100" cy="100" r="12" fill="${P.ink}"/>
  <circle cx="108" cy="92" r="6" fill="#fff"/>
  <path d="M38,100 q62,-46 124,0" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <path d="M38,100 q62,46 124,0" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <g stroke="${P.sun}" stroke-width="4" stroke-linecap="round">
    <path d="M100,26 l0,-12"/><path d="M44,44 l-10,-10"/><path d="M156,44 l10,-10"/>
  </g>
`);
ART.hear = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M84,36 q44,-8 48,38 q4,42 -26,58 q-24,12 -34,-8 q-8,-18 8,-26 q14,-8 16,6 q2,12 -8,14" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M90,60 q22,-4 24,20 q2,24 -14,32" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
  <g stroke="${P.blue}" stroke-width="4" fill="none" stroke-linecap="round">
    <path d="M146,72 q18,20 0,40"/><path d="M162,58 q30,34 0,68"/><path d="M176,44 q42,48 0,96"/>
  </g>
`);
ART.smell = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M112,30 q46,0 46,54 q0,34 -22,42 q-16,6 -22,-6 q-6,-12 6,-18 q10,-6 14,4" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="150" cy="118" rx="12" ry="9" fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.4"/>
  <ellipse cx="154" cy="118" rx="4" ry="3" fill="${P.ink}"/>
  <g stroke="${P.teal}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9">
    <path d="M92,60 q-16,10 0,20 q16,10 0,20"/><path d="M66,50 q-22,14 0,28 q22,14 0,28"/><path d="M40,40 q-28,18 0,36 q28,18 0,36"/>
  </g>
`);
ART.taste = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M120,26 l56,0 q10,0 10,10 l0,10 q0,10 -10,10 l-56,0 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round" transform="rotate(18 120 36)"/>
  <path d="M120,26 l0,20 l-26,52 l52,0 l-26,-52 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="107" cy="72" r="10" fill="#fff" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M40,132 q50,-22 100,0 q-6,34 -50,34 q-44,0 -50,-34 z" fill="#C2506A" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M48,130 q46,12 92,0 q-4,-18 -46,-18 q-42,0 -46,18 z" fill="#fff" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M84,160 q-24,0 -24,16 q0,14 24,14 q24,0 24,-14 q0,-16 -24,-16 z" fill="#EF7F98" stroke="${P.ink}" stroke-width="2.6"/>
`);
ART.touch = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <circle cx="118" cy="118" r="46" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M96,100 q22,-14 44,0" stroke="${P.sunD}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <rect x="34" y="96" width="52" height="40" rx="16" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <g stroke="${P.skinA}" stroke-width="13" stroke-linecap="round">
    <path d="M44,104 l-10,-22"/><path d="M60,100 l-4,-28"/><path d="M76,102 l4,-24"/>
  </g>
  <g stroke="${P.teal}" stroke-width="3.4" fill="none" stroke-linecap="round">
    <path d="M140,44 q14,10 0,22"/><path d="M160,34 q24,18 0,42"/>
  </g>
`);
/* --- phonics Rr & Kk --- */
ART.rabbit = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <ellipse cx="76" cy="54" rx="15" ry="40" fill="#fff" stroke="${P.ink}" stroke-width="3" transform="rotate(-12 76 54)"/>
  <ellipse cx="124" cy="54" rx="15" ry="40" fill="#fff" stroke="${P.ink}" stroke-width="3" transform="rotate(12 124 54)"/>
  <ellipse cx="76" cy="58" rx="7" ry="28" fill="${P.rose}" transform="rotate(-12 76 58)"/>
  <ellipse cx="124" cy="58" rx="7" ry="28" fill="${P.rose}" transform="rotate(12 124 58)"/>
  <circle cx="100" cy="130" r="46" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="84" cy="122" r="5.4" fill="${P.ink}"/><circle cx="116" cy="122" r="5.4" fill="${P.ink}"/>
  <circle cx="86" cy="120" r="1.8" fill="#fff"/><circle cx="118" cy="120" r="1.8" fill="#fff"/>
  <ellipse cx="100" cy="140" rx="7" ry="5" fill="${P.rose}"/>
  <path d="M100,145 l0,6 M100,151 q-9,9 -16,2 M100,151 q9,9 16,2" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M62,140 l-24,-6 M62,150 l-24,6 M138,140 l24,-6 M138,150 l24,6" stroke="${P.ink}" stroke-width="2" opacity=".55"/>
`);
ART.rocket = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M100,18 q30,34 30,84 l0,40 l-60,0 l0,-40 q0,-50 30,-84 z" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,18 q14,16 22,40 l-44,0 q8,-24 22,-40 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <circle cx="100" cy="86" r="15" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M70,104 q-22,10 -22,34 l22,-10 z M130,104 q22,10 22,34 l-22,-10 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M84,142 l-6,26 l22,-14 l22,14 l-6,-26 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M100,152 q10,18 0,32 q-10,-14 0,-32" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>
`);
ART.kite = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M100,20 L164,92 L100,150 L36,92 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,20 L100,150 M36,92 L164,92" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,20 L164,92 L100,92 z" fill="${P.sun}" opacity=".9"/>
  <path d="M100,20 L36,92 L100,92 z" fill="${P.coral}" opacity=".9"/>
  <path d="M100,150 q-16,16 4,24 q20,8 4,26" fill="none" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M104,166 l14,-8 l-2,16 z M110,192 l14,-8 l-2,16 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.2"/>
`);
ART.king = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M62,54 l0,-30 l18,16 l20,-26 l20,26 l18,-16 l0,30 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="62" cy="24" r="5" fill="${P.coral}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="100" cy="14" r="5" fill="${P.coral}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="138" cy="24" r="5" fill="${P.coral}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="100" cy="112" r="46" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M58,92 q10,-24 42,-24 q32,0 42,24" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="84" cy="108" r="5.4" fill="${P.ink}"/><circle cx="116" cy="108" r="5.4" fill="${P.ink}"/>
  <path d="M76,136 q24,10 48,0 q-6,20 -24,20 q-18,0 -24,-20 z" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M100,166 q-30,0 -30,20 l60,0 q0,-20 -30,-20 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.8"/>
`);
ART.kitchen = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#F3F0FF"/>
  <rect x="16" y="118" width="168" height="16" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="16" y="134" width="168" height="50" rx="6" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="30" y="146" width="60" height="26" rx="5" fill="#F0B36A" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="110" y="146" width="60" height="26" rx="5" fill="#F0B36A" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="60" cy="159" r="3.4" fill="${P.ink}"/><circle cx="140" cy="159" r="3.4" fill="${P.ink}"/>
  <path d="M40,118 l0,-30 q0,-10 10,-10 l52,0 q10,0 10,10 l0,30 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M30,78 l92,0" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <path d="M66,78 q-6,-18 6,-24 q12,-6 10,-18" stroke="${P.white}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
  <path d="M140,118 l0,-46 q0,-8 8,-8 l26,0 q8,0 8,8 l0,46 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M162,64 l0,-14 q0,-8 8,-8" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="148" cy="118" r="0"/>
`);
ART.letterR = u3Letter(
  `<path class="s1" d="M64,146 L64,58 L104,58 q30,0 30,24 q0,24 -30,24 L64,106 M96,106 L128,146" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M152,124 L152,80 L164,80 q14,0 14,11 q0,11 -14,11 L152,102 M162,102 L172,124" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterK = u3Letter(
  `<path class="s1" d="M60,58 L60,146 M120,58 L60,104 M60,104 L120,146" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M150,80 L150,124 M170,80 L150,102 M150,102 L170,124" stroke="${P.coral}" stroke-width="8"/>`);

/* ============ UNIT 5 · On the Farm — our own drawings ============ */
ART.farm = S(`${DEFS}${sky()}
  ${cloud(42, 34, .8)}${cloud(158, 26, .6)}
  <circle cx="176" cy="40" r="15" fill="${P.sun}"/>
  <path d="M0,140 q100,-18 200,0 l0,60 l-200,0 z" fill="#BFE8B0"/>
  <path d="M54,140 l0,-46 l34,-24 l34,24 l0,46 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M48,96 l40,-28 l40,28 z" fill="#B8455A" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="80" y="112" width="18" height="28" rx="3" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M88,112 v28 M80,126 h18" stroke="${P.ink}" stroke-width="2"/>
  <g stroke="${P.woodD}" stroke-width="5" stroke-linecap="round">
    <path d="M130,152 l0,-26 M150,152 l0,-26 M170,152 l0,-26"/>
    <path d="M124,132 l54,0 M124,144 l54,0"/>
  </g>
  <circle cx="44" cy="168" r="7" fill="${P.green}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="112" cy="176" r="6" fill="${P.green}" stroke="${P.ink}" stroke-width="2"/>
`);
ART.cow = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <rect x="26" y="96" width="112" height="58" rx="22" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <path d="M60,96 q10,22 26,8 q14,-12 24,6 q8,14 -6,20 q-22,10 -44,-4 z" fill="${P.ink}" opacity=".85"/>
  <circle cx="58" cy="122" r="10" fill="${P.ink}" opacity=".85"/>
  <rect x="44" y="150" width="12" height="30" rx="5" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="70" y="150" width="12" height="30" rx="5" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="106" y="150" width="12" height="30" rx="5" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="130" y="150" width="12" height="30" rx="5" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M26,110 q-18,-4 -14,-18 q2,-10 12,-8" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <path d="M138,96 q14,-4 16,-18 q2,-14 -10,-16 q-12,-2 -16,10" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M128,66 q-8,-14 4,-18 q10,-4 12,8" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <ellipse cx="152" cy="86" rx="18" ry="13" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.8"/>
  <ellipse cx="162" cy="86" rx="5" ry="4" fill="${P.ink}"/>
  <circle cx="138" cy="74" r="4" fill="${P.ink}"/>
  <path d="M112,120 q-8,12 2,18" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
`);
ART.duck = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <ellipse cx="92" cy="124" rx="52" ry="40" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M120,96 q16,-30 34,-24 q16,6 10,24 q-4,14 -20,16" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="146" cy="78" r="24" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="152" cy="72" r="4.4" fill="${P.ink}"/>
  <path d="M168,80 q18,-2 18,8 q0,9 -18,7 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M56,140 q-20,4 -18,18 q2,12 20,8" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M76,158 l-6,18 M104,160 l4,18" stroke="${P.coralD}" stroke-width="7" stroke-linecap="round"/>
  <path d="M74,124 q16,8 32,0" stroke="${P.sunD}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M40,110 q-14,-6 -18,4" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
`);
ART.chicken = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="96" cy="126" rx="48" ry="42" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="136" cy="82" r="26" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <path d="M128,58 q-4,-16 6,-16 q6,10 4,16 M140,56 q2,-16 12,-12 q0,10 -4,14" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M158,84 q16,0 16,9 q0,8 -16,7 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="144" cy="76" r="4.2" fill="${P.ink}"/>
  <path d="M132,100 q6,8 0,12" stroke="${P.coralD}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M62,142 q-18,2 -18,14 q0,12 18,10" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,160 l-4,18 M108,160 l4,18" stroke="${P.sun}" stroke-width="7" stroke-linecap="round"/>
  <path d="M74,120 q18,-8 34,2" stroke="#E3DDF0" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="120" cy="128" r="7" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.2"/>
`);
ART.milk = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M72,54 l56,0 l10,22 l0,86 q0,10 -10,10 l-56,0 q-10,0 -10,-10 l0,-86 z" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M72,54 l56,0 l10,22 l-76,0 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M62,110 l76,0 l0,30 l-76,0 z" fill="${P.blue}" opacity=".85"/>
  <path d="M100,124 q-10,-14 -18,-4 q-6,8 18,22 q24,-14 18,-22 q-8,-10 -18,4 z" fill="#fff" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M88,60 l0,14 M112,60 l0,14" stroke="${P.ink}" stroke-width="2" opacity=".35"/>
`);
ART.cheese = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M34,132 l82,-58 l50,26 l-82,58 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M34,132 l0,26 l50,26 l0,-26 z" fill="#FFD97A" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,158 l0,26 l82,-58 l0,-26 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="72" cy="120" rx="9" ry="7" fill="#FFE9A8" stroke="${P.ink}" stroke-width="2.2"/>
  <ellipse cx="104" cy="104" rx="7" ry="5.5" fill="#FFE9A8" stroke="${P.ink}" stroke-width="2.2"/>
  <ellipse cx="118" cy="140" rx="8" ry="6" fill="#FFE9A8" stroke="${P.ink}" stroke-width="2.2"/>
`);
ART.meat = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="100" cy="150" rx="66" ry="18" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="146" rx="52" ry="12" fill="#F3EAF7"/>
  <path d="M76,120 q-14,-30 10,-42 q22,-12 38,4 q14,14 6,32 q-8,20 -30,20 q-18,0 -24,-14 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M118,84 q22,-10 30,6 q6,14 -10,20" fill="#FFF3DC" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="146" cy="98" r="4" fill="${P.ink}"/>
  <path d="M84,104 q10,10 26,6" stroke="${P.woodD}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);
ART.eggs = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,116 l120,0 q-4,52 -60,52 q-56,0 -60,-52 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40,116 q60,16 120,0" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <g fill="#FFFDF6" stroke="${P.ink}" stroke-width="2.6">
    <ellipse cx="72" cy="104" rx="20" ry="25"/><ellipse cx="104" cy="98" rx="20" ry="25"/><ellipse cx="134" cy="106" rx="18" ry="22"/>
  </g>
  <path d="M52,140 q48,14 96,0" stroke="${P.woodD}" stroke-width="2.6" fill="none" opacity=".6"/>
`);
ART.egg = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="100" cy="108" rx="48" ry="62" fill="#FFFDF6" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="84" cy="82" rx="14" ry="20" fill="#fff" opacity=".9"/>
  <ellipse cx="100" cy="176" rx="54" ry="10" fill="${P.woodD}" opacity=".25"/>
  <path d="M64,150 q36,14 72,0" stroke="${P.skinB}" stroke-width="2.4" fill="none" opacity=".5"/>
`);
ART.elephant = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <ellipse cx="104" cy="110" rx="60" ry="48" fill="#B9C3D6" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="150" cy="96" r="34" fill="#B9C3D6" stroke="${P.ink}" stroke-width="3"/>
  <path d="M168,110 q16,26 2,44 q-10,12 -20,0 q-6,-10 4,-14" fill="#B9C3D6" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="160" cy="86" r="5" fill="${P.ink}"/>
  <path d="M150,68 q10,-14 22,-6 q10,8 2,18 q-10,10 -24,2 z" fill="#A6B1C8" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="62" y="150" width="16" height="34" rx="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="92" y="150" width="16" height="34" rx="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="122" y="150" width="16" height="34" rx="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M44,96 q-12,-6 -12,10 q0,14 12,12" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);
ART.elbow = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M56,32 q26,-6 32,20 q6,24 -14,34 q-18,10 -8,28 q10,18 36,16 q22,-2 26,14" fill="none" stroke="${P.skinA}" stroke-width="30" stroke-linecap="round"/>
  <circle cx="86" cy="88" r="16" fill="${P.skinB}" opacity=".55"/>
  <path d="M70,80 q16,10 16,26" stroke="${P.ink}" stroke-width="2.6" fill="none" opacity=".5"/>
  <circle cx="128" cy="164" r="20" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M118,158 q10,-8 20,-2 M116,168 q12,-6 24,0" stroke="${P.ink}" stroke-width="2" fill="none" opacity=".45"/>
  <path d="M56,32 q-14,-2 -20,8" stroke="${P.blue}" stroke-width="28" stroke-linecap="round" fill="none"/>
`);
ART.cat = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M56,74 l4,-36 l32,22 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M144,74 l-4,-36 l-32,22 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="100" cy="112" r="52" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="80" cy="104" r="7" fill="${P.ink}"/><circle cx="120" cy="104" r="7" fill="${P.ink}"/>
  <circle cx="82" cy="102" r="2.4" fill="#fff"/><circle cx="122" cy="102" r="2.4" fill="#fff"/>
  <path d="M100,124 l-8,6 q8,7 16,0 z" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M100,130 l0,6 M100,136 q-10,10 -18,2 M100,136 q10,10 18,2" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M48,116 l-26,-6 M48,126 l-26,4 M152,116 l26,-6 M152,126 l26,4" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round"/>
`);
ART.cake = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M42,116 l116,0 l0,44 q0,10 -10,10 l-96,0 q-10,0 -10,-10 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M42,116 q58,18 116,0 l0,16 q-58,18 -116,0 z" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M42,140 q58,16 116,0" stroke="${P.ink}" stroke-width="2.2" fill="none" opacity=".35"/>
  <rect x="96" y="74" width="8" height="40" rx="4" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M100,66 q-8,-12 0,-18 q8,6 0,18" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="64" cy="132" r="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="136" cy="132" r="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <path d="M36,170 l128,0" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);
ART.cup = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M56,68 l84,0 l-8,78 q-2,16 -20,16 l-28,0 q-18,0 -20,-16 z" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M56,68 l84,0 l-3,26 l-78,0 z" fill="${P.teal}" opacity=".8"/>
  <path d="M140,86 q26,4 26,24 q0,22 -30,22" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="98" cy="164" rx="52" ry="10" fill="#F3EAF7" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M84,52 q-8,-14 4,-22 M108,50 q-8,-14 4,-22" stroke="${P.skinB}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
`);
ART.letterE = u3Letter(
  `<path class="s1" d="M62,58 L62,146 M62,58 L124,58 M62,102 L112,102 M62,146 L124,146" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M150,80 L150,124 M150,80 L172,80 M150,102 L168,102 M150,124 L172,124" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterC = u3Letter(
  `<path class="s1" d="M132,66 q-24,-14 -44,4 q-22,20 -6,46 q16,26 48,14" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M172,84 q-14,-10 -24,4 q-8,14 4,24 q12,8 20,0" stroke="${P.coral}" stroke-width="8"/>`);
/* number cards 6 to 10 (teaching only, no numerals) — 5 per row so ten fits */
const u5Num = (n) => S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF7E6"/>
  <rect x="10" y="10" width="180" height="180" rx="26" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  ${(() => { let out = ""; const cols = 5;
    for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols);
      out += u3Apple(34 + c * 33, 74 + r * 54, .62); }
    return out; })()}
`);
ART.count6 = u5Num(6); ART.count7 = u5Num(7); ART.count8 = u5Num(8);
ART.count9 = u5Num(9); ART.count10 = u5Num(10);


/* ======================= UNIT 6 · Animals Around Me ======================= */

/* --- jungle animals --- */
const maneBumps = (() => {
  let o = "";
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    o += `<circle cx="${(100 + 56 * Math.cos(a)).toFixed(1)}" cy="${(104 + 56 * Math.sin(a)).toFixed(1)}" r="19" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>`;
  }
  return o;
})();

ART.lion = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${maneBumps}
  <circle cx="100" cy="104" r="58" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="72" cy="70" r="13" fill="#F6CE86" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="128" cy="70" r="13" fill="#F6CE86" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="104" r="40" fill="#F6CE86" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="86" cy="98" r="5.5" fill="${P.ink}"/><circle cx="114" cy="98" r="5.5" fill="${P.ink}"/>
  <circle cx="88" cy="96" r="1.8" fill="#fff"/><circle cx="116" cy="96" r="1.8" fill="#fff"/>
  <ellipse cx="100" cy="122" rx="24" ry="17" fill="#FFE9C6" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M92,114 q8,-7 16,0 q-8,9 -16,0" fill="${P.ink}"/>
  <path d="M100,120 l0,6 M100,126 q-8,8 -15,1 M100,126 q8,8 15,1" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
`);

ART.monkey = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <circle cx="50" cy="98" r="18" fill="#C08A5E" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="150" cy="98" r="18" fill="#C08A5E" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="102" r="52" fill="#8B5A2B" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="114" rx="37" ry="33" fill="#E8C39E" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="84" cy="96" r="6" fill="${P.ink}"/><circle cx="116" cy="96" r="6" fill="${P.ink}"/>
  <circle cx="86" cy="94" r="2" fill="#fff"/><circle cx="118" cy="94" r="2" fill="#fff"/>
  <ellipse cx="100" cy="118" rx="5.5" ry="4" fill="${P.ink}" opacity=".75"/>
  <path d="M100,124 q-9,9 -17,1 M100,124 q9,9 17,1" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M78,136 q22,10 44,0" stroke="${P.ink}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>
`);

ART.giraffe = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF8E7"/>
  <path d="M66,192 q0,-58 18,-88 q16,-26 44,-34" fill="none" stroke="${P.ink}" stroke-width="40" stroke-linecap="round"/>
  <path d="M66,192 q0,-58 18,-88 q16,-26 44,-34" fill="none" stroke="${P.sun}" stroke-width="31" stroke-linecap="round"/>
  <g fill="${P.woodD}" stroke="${P.ink}" stroke-width="1.6">
    <ellipse cx="70" cy="150" rx="8" ry="6"/><ellipse cx="84" cy="120" rx="7" ry="5.5"/>
    <ellipse cx="100" cy="94" rx="7" ry="5.5"/><ellipse cx="120" cy="78" rx="6" ry="5"/>
  </g>
  <g stroke="${P.ink}" stroke-width="5" stroke-linecap="round"><path d="M126,70 l-7,-20"/><path d="M146,66 l5,-20"/></g>
  <circle cx="118" cy="47" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="151" cy="43" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <ellipse cx="140" cy="76" rx="26" ry="20" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="166" cy="90" rx="17" ry="12" fill="#F2D3A8" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="176" cy="88" r="3.2" fill="${P.ink}"/>
  <circle cx="134" cy="70" r="5" fill="${P.ink}"/><circle cx="136" cy="68" r="1.8" fill="#fff"/>
  <path d="M160,99 q7,4 12,0" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
`);

/* --- pets --- */
ART.turtle = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7EE"/>
  <ellipse cx="96" cy="130" rx="60" ry="42" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M96,88 l30,24 l-12,34 l-36,0 l-12,-34 z" fill="${P.greenD}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="162" cy="112" r="21" fill="#9BD98F" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="168" cy="106" r="4" fill="${P.ink}"/><circle cx="169" cy="105" r="1.4" fill="#fff"/>
  <path d="M176,120 q7,4 11,0" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <g fill="#9BD98F" stroke="${P.ink}" stroke-width="2.8">
    <ellipse cx="62" cy="168" rx="14" ry="9"/><ellipse cx="130" cy="168" rx="14" ry="9"/>
  </g>
`);

ART.couch = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="36" y="80" width="128" height="50" rx="14" fill="${P.teal}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="24" y="108" width="26" height="50" rx="11" fill="${P.tealD}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="150" y="108" width="26" height="50" rx="11" fill="${P.tealD}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="46" y="126" width="108" height="34" rx="10" fill="${P.tealD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M62,94 q38,-8 76,0" stroke="${P.ink}" stroke-width="2.2" fill="none" opacity=".35"/>
  <path d="M40,160 l0,12 M160,160 l0,12" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
`);

ART.cage = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <circle cx="100" cy="18" r="7" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,25 l0,6" stroke="${P.ink}" stroke-width="4"/>
  <path d="M58,88 q0,-58 42,-58 q42,0 42,58" fill="#EAF7FF" stroke="${P.ink}" stroke-width="3"/>
  <rect x="52" y="88" width="96" height="76" rx="6" fill="#EAF7FF" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="102" cy="130" rx="20" ry="16" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="120" cy="118" r="11" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M130,116 l12,4 l-12,4 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="123" cy="115" r="2.6" fill="${P.ink}"/>
  <g stroke="${P.ink}" stroke-width="2.4">
    <path d="M74,44 l0,120"/><path d="M87,36 l0,128"/><path d="M113,36 l0,128"/><path d="M126,44 l0,120"/>
  </g>
  <rect x="44" y="160" width="112" height="16" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
`);

/* --- position words: a cat and a crate --- */
const catSit = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M16,-16 q24,-2 19,-26" fill="none" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="0" cy="-20" rx="21" ry="20" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="0" cy="-46" r="17" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M-15,-56 l-3,-15 l14,8 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M15,-56 l3,-15 l-14,8 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="-6" cy="-48" r="2.8" fill="${P.ink}"/><circle cx="6" cy="-48" r="2.8" fill="${P.ink}"/>
  <path d="M0,-40 l-3,3 q3,3 6,0 z" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.6"/>
  <path d="M0,-37 q-7,7 -12,1 M0,-37 q7,7 12,1" stroke="${P.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>
  <ellipse cx="-9" cy="-2" rx="7" ry="4" fill="#F2D3A8" stroke="${P.ink}" stroke-width="2"/>
  <ellipse cx="9" cy="-2" rx="7" ry="4" fill="#F2D3A8" stroke="${P.ink}" stroke-width="2"/>
</g>`;
const crate = (y) => `<g><rect x="46" y="${y}" width="108" height="58" rx="7" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M46,${y + 14} l108,0 M46,${y + 42} l108,0" stroke="${P.woodD}" stroke-width="3"/>
  <path d="M62,${y} l0,58 M138,${y} l0,58" stroke="${P.woodD}" stroke-width="2.4" opacity=".7"/></g>`;

ART.prepOn = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${catSit(100, 120, .92)}${crate(122)}
`);

ART.prepIn = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${catSit(100, 152, .92)}${crate(116)}
`);

ART.prepUnder = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="34" y="84" width="132" height="14" rx="5" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M52,98 l0,78 M148,98 l0,78" stroke="${P.ink}" stroke-width="8" stroke-linecap="round"/>
  ${catSit(100, 168, .82)}
`);

/* --- phonics Bb / Ll --- */
ART.ball = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <circle cx="100" cy="104" r="62" fill="#fff" stroke="${P.ink}" stroke-width="3.4"/>
  <path d="M100,76 l23,17 l-9,27 l-28,0 l-9,-27 z" fill="${P.ink}"/>
  <g stroke="${P.ink}" stroke-width="3" fill="none">
    <path d="M100,76 l0,-26"/><path d="M123,93 l25,-14"/><path d="M114,120 l17,22"/>
    <path d="M86,120 l-17,22"/><path d="M77,93 l-25,-14"/>
  </g>
  <g fill="${P.ink}">
    <circle cx="100" cy="46" r="9"/><circle cx="151" cy="76" r="9"/><circle cx="133" cy="146" r="9"/>
    <circle cx="67" cy="146" r="9"/><circle cx="49" cy="76" r="9"/>
  </g>
  <circle cx="100" cy="104" r="62" fill="none" stroke="${P.ink}" stroke-width="3.4"/>
`);

ART.boy = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  ${kid({ x: 100, y: 184, s: 1.05, skin: P.skinB, hair: P.hairA, style: "short", shirt: P.blue, noSkirt: true })}
`);

ART.banana = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M48,54 q6,78 76,96 q28,8 32,-12 q-76,-14 -84,-88 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M48,54 l-10,-16 q16,-6 20,12 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M150,138 q10,2 8,12" stroke="${P.woodD}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M62,74 q14,54 58,68" stroke="#F0A81E" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
`);

ART.bike = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <g fill="#fff" stroke="${P.ink}" stroke-width="5"><circle cx="56" cy="140" r="30"/><circle cx="146" cy="140" r="30"/></g>
  <g fill="none" stroke="#B9C2D0" stroke-width="2"><circle cx="56" cy="140" r="20"/><circle cx="146" cy="140" r="20"/></g>
  <g fill="none" stroke="${P.coral}" stroke-width="6" stroke-linecap="round">
    <path d="M56,140 l30,-46 l40,0 l20,46"/><path d="M86,94 l0,-18"/><path d="M56,140 l40,0"/>
  </g>
  <path d="M126,94 l0,-20" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M74,72 l24,0" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M86,66 l0,12" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <rect x="132" y="58" width="30" height="24" rx="5" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M132,70 l30,0" stroke="${P.ink}" stroke-width="2"/>
`);

ART.lamp = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M60,112 l80,0 l-19,-60 l-42,0 z" fill="${P.green}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M60,112 q40,14 80,0" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="94" y="112" width="12" height="38" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
  <ellipse cx="100" cy="158" rx="36" ry="13" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <g stroke="${P.sun}" stroke-width="3" stroke-linecap="round"><path d="M78,42 l-10,-10"/><path d="M122,42 l10,-10"/><path d="M100,34 l0,-14"/></g>
`);

ART.lemon = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,112 q0,-44 60,-44 q60,0 60,44 q0,44 -60,44 q-60,0 -60,-44 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M40,112 q-14,-4 -16,-12 M160,112 q14,-4 16,-12" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M112,70 q22,-20 42,-12 q-10,22 -36,20 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M70,88 q22,30 0,52" stroke="#F0A81E" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
`);

ART.leaf = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7EE"/>
  <path d="M100,26 q54,44 40,100 q-10,44 -40,50 q-30,-6 -40,-50 q-14,-56 40,-100 z" fill="${P.green}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,40 l0,124" stroke="${P.greenD}" stroke-width="4"/>
  <g stroke="${P.greenD}" stroke-width="3" fill="none" stroke-linecap="round">
    <path d="M100,70 l-24,16"/><path d="M100,70 l24,16"/><path d="M100,100 l-28,18"/>
    <path d="M100,100 l28,18"/><path d="M100,130 l-20,14"/><path d="M100,130 l20,14"/>
  </g>
`);

ART.lunch = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="34" y="88" width="132" height="82" rx="12" fill="${P.coral}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="34" y="88" width="132" height="20" rx="8" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M86,88 l0,-14 q14,-14 28,0 l0,14" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <path d="M50,88 l0,-24 l44,0 l0,24 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M50,74 l44,0" stroke="${P.green}" stroke-width="6"/>
  <circle cx="138" cy="128" r="15" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M138,113 q2,-9 11,-11" stroke="${P.greenD}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);

/* --- phonics Uu / Jj --- */
ART.up = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M100,168 l0,-108 M62,94 l38,-42 l38,42" fill="none" stroke="${P.ink}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M100,168 l0,-108 M62,94 l38,-42 l38,42" fill="none" stroke="${P.green}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
`);

ART.unlock = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M66,98 l0,-18 q0,-30 34,-30 q34,0 34,30 l0,4" fill="none" stroke="${P.ink}" stroke-width="12" stroke-linecap="round"/>
  <rect x="56" y="96" width="88" height="68" rx="13" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="124" r="9" fill="${P.ink}"/>
  <path d="M100,131 l0,16" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
`);

ART.umbrella = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M28,104 q72,-74 144,0 q-19,-14 -36,0 q-18,-14 -36,0 q-18,-14 -36,0 q-17,-14 -36,0 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,104 l0,52 q0,17 17,17 q11,0 13,-11" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <path d="M100,30 l0,-10" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <g stroke="${P.coralD}" stroke-width="2.4" fill="none"><path d="M64,104 q36,-62 72,0"/></g>
`);

ART.jam = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="54" y="72" width="92" height="100" rx="14" fill="#F2D3A8" stroke="${P.ink}" stroke-width="3"/>
  <rect x="58" y="86" width="84" height="82" rx="10" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="48" y="54" width="104" height="22" rx="8" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="68" y="104" width="64" height="44" rx="7" fill="#fff" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="100" cy="122" r="11" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M100,111 l0,-6 M92,109 q8,-8 16,0" stroke="${P.greenD}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
`);

ART.jar = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#F3F0FF"/>
  <rect x="54" y="66" width="92" height="106" rx="16" fill="#E8F6FF" stroke="${P.ink}" stroke-width="3"/>
  <rect x="46" y="46" width="108" height="24" rx="8" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M68,96 l0,58" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/>
  <path d="M54,142 q46,14 92,0" fill="none" stroke="${P.ink}" stroke-width="2" opacity=".25"/>
`);

ART.jacket = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M70,52 q30,-12 60,0 l24,28 l-17,17 l-9,-11 l0,74 q-30,10 -60,0 l0,-74 l-9,11 l-17,-17 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,54 l0,106" stroke="${P.ink}" stroke-width="3"/>
  <path d="M84,54 q16,16 32,0" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="100" cy="112" r="4" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <rect x="64" y="118" width="15" height="18" rx="3" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="121" y="118" width="15" height="18" rx="3" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.2"/>
`);

ART.jellyfish = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#E8F6FF"/>
  <path d="M52,104 q0,-58 48,-58 q48,0 48,58 q-48,16 -96,0 z" fill="#9BD0F0" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <g stroke="${P.purple}" stroke-width="5" fill="none" stroke-linecap="round">
    <path d="M70,116 q-8,26 4,46"/><path d="M92,120 q7,24 -2,46"/>
    <path d="M114,120 q-7,24 2,46"/><path d="M134,116 q8,26 -4,46"/>
  </g>
  <circle cx="86" cy="88" r="4.6" fill="${P.ink}"/><circle cx="114" cy="88" r="4.6" fill="${P.ink}"/>
  <path d="M91,102 q9,8 18,0" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
`);

ART.jeans = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M64,44 l72,0 l8,54 l-14,70 l-22,0 l-8,-58 l-8,58 l-22,0 l-14,-70 z" fill="#4A6FA5" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M64,60 l72,0" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M100,60 l0,44" stroke="${P.ink}" stroke-width="2.2" stroke-dasharray="4 5"/>
  <rect x="70" y="46" width="16" height="9" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <rect x="114" y="46" width="16" height="9" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <path d="M74,150 l4,14 M126,150 l-4,14" stroke="${P.ink}" stroke-width="2.2" opacity=".5"/>
`);

/* --- letter cards Bb, Ll, Uu, Jj --- */
ART.letterB = u3Letter(
  `<path class="s1" d="M58,146 L58,58 L92,58 q26,0 26,22 q0,22 -26,22 L58,102 L94,102 q28,0 28,22 q0,22 -28,22 L58,146" stroke="${P.blue}" stroke-width="14"/>`,
  `<path d="M148,76 L148,124" stroke="${P.coral}" stroke-width="8"/><circle cx="159" cy="114" r="10" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterL = u3Letter(
  `<path class="s1" d="M62,58 L62,146 L124,146" stroke="${P.blue}" stroke-width="14"/>`,
  `<path d="M160,74 L160,124" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterU = u3Letter(
  `<path class="s1" d="M60,58 L60,112 q0,34 40,34 q40,0 40,-34 L140,58" stroke="${P.blue}" stroke-width="14"/>`,
  `<path d="M148,98 L148,114 q0,10 9,10 q9,0 9,-10 L166,98" stroke="${P.coral}" stroke-width="7"/>`);
ART.letterJ = u3Letter(
  `<path class="s1" d="M134,58 L134,118 q0,28 -32,28 q-26,0 -28,-22" stroke="${P.blue}" stroke-width="14"/>`,
  `<path d="M162,98 L162,118 q0,10 -9,10 q-6,0 -7,-5" stroke="${P.coral}" stroke-width="7"/><circle cx="162" cy="84" r="3.4" fill="${P.coral}"/>`);

/* --- unit 6 cover --- */
ART.jungle = S(`${DEFS}${sky()}
  ${cloud(148, 38, .7)}
  <circle cx="46" cy="40" r="15" fill="${P.sun}"/>
  <path d="M0,150 q50,-16 100,0 q50,16 100,0 l0,50 l-200,0 z" fill="${P.green}"/>
  <g stroke="${P.woodD}" stroke-width="9" stroke-linecap="round"><path d="M56,158 l0,-44"/><path d="M144,158 l0,-50"/></g>
  <circle cx="56" cy="102" r="30" fill="${P.greenD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="144" cy="96" r="34" fill="${P.greenD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="112" r="24" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="132" r="9" fill="${P.sunD}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="94" cy="130" r="1.8" fill="${P.ink}"/><circle cx="106" cy="130" r="1.8" fill="${P.ink}"/>
`);

/* ============================================================
   BANK ART — pictures for the assessment section, all drawn here
   ============================================================ */
const bankBg = (c = "#FFF6E4") => `<rect x="0" y="0" width="200" height="200" fill="${c}"/>`;

ART.car = S(`${DEFS}${bankBg("#EAF7FF")}
  <path d="M26,128 l4,-18 q3,-13 17,-16 l16,-3 l14,-16 q4,-6 11,-6 l40,0 q9,0 15,7 l15,17 l15,4 q12,3 12,15 l0,14 q0,8 -8,8 l-143,0 q-8,0 -8,-8 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M78,94 l13,-15 q3,-4 8,-4 l33,0 q5,0 8,4 l13,15 z" fill="#CFEBFF" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M124,75 l0,19" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="66" cy="146" r="17" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="66" cy="146" r="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="142" cy="146" r="17" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="142" cy="146" r="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="168" cy="122" r="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
`);

ART.carrot = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M72,66 L128,66 Q136,110 100,176 Q64,110 72,66 Z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M78,84 q22,8 44,0 M82,104 q18,7 36,0 M88,126 q12,5 24,0" stroke="#C97F14" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M100,66 q-2,-22 -18,-32 M100,66 q0,-24 2,-34 M100,66 q16,-18 30,-26" stroke="${P.greenD}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M100,66 q-14,-10 -20,-24 q16,2 22,16" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M100,66 q14,-12 26,-18 q-2,16 -18,22" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
`);

ART.doll = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M100,74 q-16,0 -18,22 l-6,44 q20,10 48,0 l-6,-44 q-2,-22 -18,-22 z" fill="${P.rose}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,96 l-16,26 M116,96 l16,26" stroke="${P.skinA}" stroke-width="9" stroke-linecap="round"/>
  <path d="M88,150 l-4,26 M112,150 l4,26" stroke="${P.skinA}" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="84" cy="178" rx="10" ry="6" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>
  <ellipse cx="116" cy="178" rx="10" ry="6" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="100" cy="56" r="26" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M74,52 q2,-26 26,-26 q24,0 26,26 q-10,-10 -26,-10 q-16,0 -26,10 z" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="66" cy="60" r="9" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="134" cy="60" r="9" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4"/>
  ${face(100, 56)}
`);

ART.eggplant = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M100,58 q34,4 40,44 q6,44 -40,62 q-46,-18 -40,-62 q6,-40 40,-44 z" fill="#8A63D2" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,96 q4,-26 16,-34" stroke="#6F4CB8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M100,58 q-30,-6 -34,-22 q18,-6 34,10 q16,-16 34,-10 q-4,16 -34,22 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M100,46 l0,-24" stroke="${P.greenD}" stroke-width="6" stroke-linecap="round"/>
`);

ART.fan = S(`${DEFS}${bankBg("#EAF7FF")}
  <circle cx="100" cy="92" r="52" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <g stroke="${P.ink}" stroke-width="2.2" fill="none">
    <circle cx="100" cy="92" r="52"/><circle cx="100" cy="92" r="40"/>
    <path d="M60,60 l80,64 M140,60 l-80,64 M100,40 l0,104 M48,92 l104,0"/>
  </g>
  <g fill="${P.blue}" stroke="${P.ink}" stroke-width="2.4">
    <path d="M100,92 q22,-16 30,2 q-10,18 -30,-2 z"/>
    <path d="M100,92 q-22,16 -30,-2 q10,-18 30,2 z"/>
    <path d="M100,92 q16,22 -2,30 q-18,-10 2,-30 z"/>
    <path d="M100,92 q-16,-22 2,-30 q18,10 -2,30 z"/>
  </g>
  <circle cx="100" cy="92" r="10" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,144 l0,14" stroke="${P.ink}" stroke-width="4"/>
  <path d="M62,176 q38,-16 76,0 q-38,10 -76,0 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
`);

ART.fish = S(`${DEFS}${bankBg("#EAF7FF")}
  <path d="M56,102 q26,-34 62,-34 q34,0 40,34 q-6,34 -40,34 q-36,0 -62,-34 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M56,102 l-30,-24 q-6,24 0,48 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M96,70 q10,-24 26,-14 q-4,14 -14,20" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="140" cy="94" r="7" fill="${P.ink}"/>
  <circle cx="142" cy="92" r="2.4" fill="#fff"/>
  <path d="M158,110 q10,4 12,-4" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M100,116 q14,10 26,0" stroke="${P.sunD}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);

ART.fork = S(`${DEFS}${bankBg("#FFF6E4")}
  <rect x="92" y="88" width="16" height="86" rx="8" fill="#C6CEE0" stroke="${P.ink}" stroke-width="3"/>
  <path d="M70,34 l0,34 q0,16 14,16 l32,0 q14,0 14,-16 l0,-34" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <rect x="68" y="28" width="10" height="42" rx="5" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="86" y="28" width="10" height="42" rx="5" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="104" y="28" width="10" height="42" rx="5" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="122" y="28" width="10" height="42" rx="5" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M68,70 q32,20 64,0 l0,10 q-32,20 -64,0 z" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

ART.fox = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M124,150 q34,-6 40,-40 q4,-20 -12,-22 q-10,0 -14,14 q-4,20 -20,30" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M156,96 q10,4 8,14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
  <ellipse cx="94" cy="140" rx="40" ry="34" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M96,120 q-20,10 -18,34 q18,8 34,-2" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M60,84 l-4,-32 l30,18 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M116,84 l4,-32 l-30,18 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M64,86 q-6,-14 2,-22 l14,10" fill="#3B3550" opacity=".55"/>
  <path d="M112,86 q6,-14 -2,-22 l-14,10" fill="#3B3550" opacity=".55"/>
  <ellipse cx="88" cy="92" rx="34" ry="30" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M56,96 q-6,18 10,26 q14,6 24,-2 q-14,-14 -34,-24 z" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="42" cy="106" r="5" fill="${P.ink}"/>
  <circle cx="78" cy="84" r="4.6" fill="${P.ink}"/>
  <circle cx="106" cy="84" r="4.6" fill="${P.ink}"/>
  <path d="M62,142 l-4,26 M84,148 l0,22" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);

ART.frog = S(`${DEFS}${bankBg("#EAF7FF")}
  <ellipse cx="104" cy="128" rx="56" ry="42" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="72" cy="74" r="24" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="132" cy="74" r="24" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="72" cy="72" r="12" fill="#fff" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="132" cy="72" r="12" fill="#fff" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="74" cy="74" r="6" fill="${P.ink}"/>
  <circle cx="134" cy="74" r="6" fill="${P.ink}"/>
  <path d="M74,120 q30,26 60,0" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <circle cx="76" cy="108" r="5" fill="${P.rose}" opacity=".6"/>
  <circle cx="134" cy="108" r="5" fill="${P.rose}" opacity=".6"/>
  <path d="M52,150 q-24,6 -22,26 q22,6 34,-10 M156,150 q24,6 22,26 q-22,6 -34,-10" fill="${P.greenD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,166 q20,10 40,0" stroke="${P.greenD}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);

ART.girl = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${kid({ ...MAYA, x: 100, y: 182, s: 1.05, pose: "down" })}
`);

ART.gloves = S(`${DEFS}${bankBg("#EAF7FF")}
  <path d="M46,96 q-8,-30 4,-34 q10,-4 14,16 l4,14 l2,-32 q1,-14 12,-14 q11,0 12,14 l2,32 l6,-20 q4,-14 14,-10 q10,4 4,22 l-10,32 q-6,26 -30,26 q-24,0 -30,-26 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M52,140 q24,12 46,0 l0,18 q-22,12 -46,0 z" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M132,96 q-6,-24 4,-28 q9,-4 12,14 l6,28 l4,-26 q2,-14 12,-12 q10,2 8,18 l-4,30 q-4,30 -28,30 q-22,0 -22,-26 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M126,142 q22,10 44,0 l0,16 q-22,10 -44,0 z" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

ART.goat = S(`${DEFS}${bankBg("#EAF7FF")}
  <rect x="52" y="140" width="17" height="48" rx="8" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="78" y="140" width="17" height="48" rx="8" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="106" y="140" width="17" height="48" rx="8" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="130" y="140" width="17" height="48" rx="8" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M60,110 q-16,-6 -18,6 q-2,12 16,14" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="98" cy="112" rx="54" ry="38" fill="#F4F2EC" stroke="${P.ink}" stroke-width="3"/>
  <path d="M74,100 q26,-14 50,4" stroke="#E3DFD4" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M148,100 q22,-2 26,-18 q2,-12 -10,-14 q-14,-2 -18,12 q-2,12 -10,20 z" fill="#F4F2EC" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M138,74 q-6,-22 4,-32 q10,10 8,26" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M154,68 q4,-24 16,-28 q4,14 -4,26" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <ellipse cx="128" cy="90" rx="8" ry="5" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.4" transform="rotate(-18 128 90)"/>
  <circle cx="156" cy="86" r="4.4" fill="${P.ink}"/>
  <path d="M172,90 q10,0 10,6 q0,6 -10,6" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M164,102 q6,14 -2,24" stroke="#DDD8CC" stroke-width="9" fill="none" stroke-linecap="round"/>
`);

ART.grapes = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M100,42 q-26,-8 -40,-24 q26,-4 40,14 q14,-18 40,-14 q-14,16 -40,24 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M100,40 l0,18" stroke="${P.woodD}" stroke-width="6" stroke-linecap="round"/>
  <g fill="#7B4FB8" stroke="${P.ink}" stroke-width="2.6">
    <circle cx="76" cy="76" r="15"/><circle cx="100" cy="70" r="15"/><circle cx="124" cy="76" r="15"/>
    <circle cx="86" cy="102" r="15"/><circle cx="114" cy="102" r="15"/>
    <circle cx="100" cy="128" r="15"/><circle cx="76" cy="128" r="13"/><circle cx="124" cy="128" r="13"/>
    <circle cx="100" cy="156" r="13"/>
  </g>
  <circle cx="94" cy="64" r="3.4" fill="#B79BE8"/>
  <circle cx="80" cy="70" r="3" fill="#B79BE8"/>
`);

ART.house = S(`${DEFS}${bankBg("#EAF7FF")}
  <rect x="42" y="96" width="116" height="76" fill="#FFF3DC" stroke="${P.ink}" stroke-width="3"/>
  <path d="M32,98 L100,44 L168,98 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="130" y="52" width="14" height="26" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="84" y="126" width="32" height="46" rx="3" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="110" cy="150" r="3.4" fill="${P.ink}"/>
  <rect x="54" y="112" width="26" height="24" fill="#CFEBFF" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="120" y="112" width="26" height="24" fill="#CFEBFF" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M67,112 l0,24 M54,124 l26,0 M133,112 l0,24 M120,124 l26,0" stroke="${P.ink}" stroke-width="2"/>
  <path d="M30,172 l140,0" stroke="${P.greenD}" stroke-width="5" stroke-linecap="round"/>
`);

ART.key = S(`${DEFS}${bankBg("#FFF6E4")}
  <circle cx="72" cy="100" r="34" fill="none" stroke="${P.sunD}" stroke-width="18"/>
  <circle cx="72" cy="100" r="34" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="72" cy="100" r="18" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <rect x="104" y="90" width="72" height="20" rx="6" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M138,110 l0,22 l14,0 l0,-22 M160,110 l0,16 l12,0 l0,-16" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M56,78 q10,-10 22,-8" stroke="#FFE28A" stroke-width="4" fill="none" stroke-linecap="round"/>
`);

ART.ladybug = S(`${DEFS}${bankBg("#EAF7FF")}
  <ellipse cx="100" cy="126" rx="60" ry="48" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,78 l0,96" stroke="${P.ink}" stroke-width="3.4"/>
  <circle cx="100" cy="82" r="26" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="88" cy="74" r="5" fill="#fff"/><circle cx="112" cy="74" r="5" fill="#fff"/>
  <circle cx="89" cy="75" r="2.4" fill="${P.ink}"/><circle cx="113" cy="75" r="2.4" fill="${P.ink}"/>
  <path d="M84,60 q-12,-14 -22,-14 M116,60 q12,-14 22,-14" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <g fill="${P.ink}">
    <circle cx="74" cy="112" r="9"/><circle cx="126" cy="112" r="9"/>
    <circle cx="74" cy="146" r="8"/><circle cx="126" cy="146" r="8"/>
    <circle cx="100" cy="126" r="7"/><circle cx="100" cy="160" r="6"/>
  </g>
  <path d="M56,110 q-18,-6 -24,4 M56,132 q-20,2 -24,14 M144,110 q18,-6 24,4 M144,132 q20,2 24,14 M66,166 q-12,8 -14,18 M134,166 q12,8 14,18" stroke="${P.ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
`);

ART.mango = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M104,58 q40,-2 46,44 q6,46 -44,66 q-48,-16 -44,-60 q4,-46 42,-50 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M108,58 q34,2 40,44 q4,40 -30,60 q22,-6 26,-46 q4,-46 -36,-58 z" fill="${P.coralD}" opacity=".55"/>
  <path d="M104,58 q40,-2 46,44" fill="none" stroke="#E85C6E" stroke-width="4" opacity=".5"/>
  <path d="M74,92 q-8,26 6,46" stroke="#FFEFB8" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M104,58 l0,-16" stroke="${P.woodD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M104,46 q24,-16 44,-6 q-12,20 -40,14 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M108,44 q16,-8 30,-2" stroke="${P.greenD}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
`);

ART.mouse = S(`${DEFS}${bankBg("#EAF7FF")}
  <ellipse cx="98" cy="128" rx="52" ry="38" fill="#C9C6D6" stroke="${P.ink}" stroke-width="3"/>
  <path d="M50,132 q-26,10 -30,40" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <circle cx="70" cy="82" r="24" fill="#C9C6D6" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="70" cy="82" r="13" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="126" cy="82" r="24" fill="#C9C6D6" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="126" cy="82" r="13" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.4"/>
  <ellipse cx="132" cy="118" rx="34" ry="28" fill="#C9C6D6" stroke="${P.ink}" stroke-width="3"/>
  <path d="M166,126 q10,4 12,-2" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <circle cx="164" cy="118" r="5" fill="${P.ink}"/>
  <circle cx="140" cy="108" r="4.4" fill="${P.ink}"/>
  <path d="M160,140 q10,6 4,12 M148,142 q6,8 0,12" stroke="${P.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M76,158 l-6,16 M104,162 l2,14" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);

ART.nail = S(`${DEFS}${bankBg("#EAF7FF")}
  <rect x="86" y="24" width="30" height="16" rx="6" fill="#B9C3D6" stroke="${P.ink}" stroke-width="3"/>
  <path d="M94,40 l14,0 l0,104 l-7,26 l-7,-26 z" fill="#C6CEE0" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M94,40 l14,0 l0,104 l-7,26 l-7,-26 z" fill="#E7ECF5" opacity=".6"/>
  <path d="M100,48 l0,96" stroke="${P.ink}" stroke-width="1.8" opacity=".35"/>
  <path d="M60,120 l24,-16 M56,140 l22,-14" stroke="#B9C3D6" stroke-width="3" stroke-linecap="round" opacity=".7"/>
`);

ART.nurse = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  ${kid({ skin: P.skinA, style: "hijab", hijab: "#8FCFC0", shirt: "#8FCFC0", skirt: "#6FB9A8", x: 82, y: 186, s: 1.1, pose: "down" })}
  <rect x="96" y="98" width="52" height="66" rx="7" fill="#fff" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="106" y="112" width="32" height="4" rx="2" fill="${P.blue}"/>
  <rect x="106" y="124" width="32" height="4" rx="2" fill="${P.blue}"/>
  <rect x="106" y="136" width="20" height="4" rx="2" fill="${P.blue}"/>
  <rect x="112" y="90" width="20" height="10" rx="4" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M122,80 l0,-10 M117,75 l10,0" stroke="${P.coralD}" stroke-width="4" stroke-linecap="round"/>
`);

ART.octopus = S(`${DEFS}${bankBg("#EAF7FF")}
  ${[-64, -42, -21, 0, 21, 42, 64].map((a) => `<g transform="rotate(${a} 100 112)"><rect x="92" y="116" width="16" height="52" rx="8" fill="${P.purple}" stroke="${P.ink}" stroke-width="3"/></g>`).join("")}
  <path d="M100,36 q46,0 46,50 q0,28 -46,28 q-46,0 -46,-28 q0,-50 46,-50 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="82" cy="76" r="12" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="118" cy="76" r="12" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="84" cy="78" r="5.4" fill="${P.ink}"/>
  <circle cx="120" cy="78" r="5.4" fill="${P.ink}"/>
  <path d="M90,96 q10,8 20,0" stroke="${P.ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <circle cx="66" cy="94" r="6" fill="${P.rose}" opacity=".7"/>
  <circle cx="134" cy="94" r="6" fill="${P.rose}" opacity=".7"/>
  <circle cx="100" cy="52" r="5" fill="#B79BE8" opacity=".9"/>
`);

ART.olives = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M34,60 q60,4 128,66" stroke="${P.greenD}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M60,70 q10,-24 34,-16 q-6,24 -34,16 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M112,86 q22,-14 36,2 q-14,18 -36,-2 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M74,104 q-6,18 12,26 q18,-8 12,-26 z" fill="none"/>
  <ellipse cx="86" cy="116" rx="17" ry="21" fill="#9BBE3E" stroke="${P.ink}" stroke-width="2.8"/>
  <ellipse cx="80" cy="108" rx="5" ry="7" fill="#C6DE84" opacity=".85"/>
  <ellipse cx="126" cy="140" rx="17" ry="21" fill="#9BBE3E" stroke="${P.ink}" stroke-width="2.8"/>
  <ellipse cx="120" cy="132" rx="5" ry="7" fill="#C6DE84" opacity=".85"/>
  <ellipse cx="92" cy="164" rx="16" ry="19" fill="#8FB235" stroke="${P.ink}" stroke-width="2.8"/>
  <ellipse cx="87" cy="157" rx="4.6" ry="6" fill="#C6DE84" opacity=".85"/>
  <path d="M86,96 l2,-12 M126,120 l2,-12 M92,146 l2,-10" stroke="${P.greenD}" stroke-width="3" stroke-linecap="round"/>
`);

ART.ostrich = S(`${DEFS}${bankBg("#FFF6E4")}
  <ellipse cx="104" cy="124" rx="50" ry="44" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <path d="M120,92 q22,-20 26,-46 q2,-14 -8,-16 q-12,-2 -16,14 q-6,26 -18,38" fill="none" stroke="#3B3550" stroke-width="13" stroke-linecap="round"/>
  <circle cx="140" cy="40" r="17" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="146" cy="36" r="4" fill="#fff"/><circle cx="147" cy="36" r="2" fill="${P.ink}"/>
  <path d="M156,44 q12,2 12,8 q-2,6 -12,4 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M120,92 q16,14 10,34" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
  <path d="M92,164 l-6,20 M118,164 l4,20" stroke="${P.rose}" stroke-width="7" stroke-linecap="round"/>
  <path d="M84,182 q-12,4 -16,-2 M122,182 q12,4 16,-2" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M62,112 q-16,4 -18,20 q16,8 26,-4" fill="#3B3550" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

ART.potato = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M58,104 q-6,-34 30,-42 q40,-10 56,22 q14,30 -12,52 q-30,24 -58,4 q-12,-14 -16,-36 z" fill="#C89B62" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M72,92 q4,-14 18,-18" stroke="#E0BC8C" stroke-width="5" fill="none" stroke-linecap="round"/>
  <g fill="#8B6534">
    <ellipse cx="86" cy="112" rx="5" ry="4"/><ellipse cx="116" cy="96" rx="5" ry="4"/>
    <ellipse cx="106" cy="132" rx="5" ry="4"/><ellipse cx="74" cy="130" rx="4" ry="3.4"/>
  </g>
`);

ART.ring = S(`${DEFS}${bankBg("#FFF6E4")}
  <circle cx="100" cy="126" r="40" fill="none" stroke="${P.sunD}" stroke-width="18"/>
  <circle cx="100" cy="126" r="40" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="126" r="26" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,34 l24,22 l-24,26 l-24,-26 z" fill="#8FD6F0" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,34 l-24,22 l24,0 z" fill="#BEE9F8"/>
  <path d="M76,56 l24,26 l24,-26" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M62,112 q8,-14 20,-20" stroke="#FFE28A" stroke-width="5" fill="none" stroke-linecap="round"/>
`);

ART.robot = S(`${DEFS}${bankBg("#EAF7FF")}
  <path d="M100,26 l0,16" stroke="${P.ink}" stroke-width="3.4"/>
  <circle cx="100" cy="22" r="8" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="58" y="42" width="84" height="62" rx="16" fill="#C6CEE0" stroke="${P.ink}" stroke-width="3"/>
  <rect x="70" y="58" width="60" height="30" rx="8" fill="#3B3550" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="84" cy="73" r="7" fill="#8FD6F0"/>
  <circle cx="116" cy="73" r="7" fill="#8FD6F0"/>
  <path d="M88,96 q12,6 24,0" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <rect x="66" y="108" width="68" height="54" rx="12" fill="${P.blue}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="88" cy="130" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="102" y="124" width="22" height="12" rx="4" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="40" y="112" width="20" height="40" rx="9" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="140" y="112" width="20" height="40" rx="9" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="76" y="162" width="16" height="24" rx="6" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="108" y="162" width="16" height="24" rx="6" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.8"/>
`);

ART.spider = S(`${DEFS}${bankBg("#EAF7FF")}
  <g stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round">
    <path d="M76,112 q-26,-16 -34,-40 M76,124 q-28,0 -40,-14 M76,134 q-26,12 -34,34 M80,144 q-18,18 -20,34"/>
    <path d="M124,112 q26,-16 34,-40 M124,124 q28,0 40,-14 M124,134 q26,12 34,34 M120,144 q18,18 20,34"/>
  </g>
  <ellipse cx="100" cy="140" rx="30" ry="28" fill="${P.woodD}" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="104" rx="24" ry="22" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="90" cy="98" r="6" fill="#fff" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="110" cy="98" r="6" fill="#fff" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="91" cy="99" r="2.8" fill="${P.ink}"/>
  <circle cx="111" cy="99" r="2.8" fill="${P.ink}"/>
  <path d="M92,116 q8,6 16,0" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M100,140 l0,16 M88,144 q10,8 24,0" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".5"/>
`);

ART.train = S(`${DEFS}${bankBg("#EAF7FF")}
  <rect x="104" y="92" width="72" height="46" rx="8" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M110,92 l0,-16 l58,0 l0,16" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <path d="M108,76 l62,0" stroke="${P.woodD}" stroke-width="8" stroke-linecap="round"/>
  <rect x="26" y="76" width="66" height="62" rx="10" fill="${P.blue}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="36" y="88" width="26" height="22" rx="5" fill="#CFEBFF" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="34" y="44" width="20" height="34" rx="6" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M34,44 q10,-10 20,0" fill="${P.ink}"/>
  <circle cx="22" cy="68" r="12" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="48" cy="146" r="18" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="48" cy="146" r="7" fill="#B9C3D6"/>
  <circle cx="92" cy="146" r="18" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="92" cy="146" r="7" fill="#B9C3D6"/>
  <circle cx="140" cy="146" r="14" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="140" cy="146" r="5" fill="#B9C3D6"/>
  <circle cx="162" cy="146" r="14" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="162" cy="146" r="5" fill="#B9C3D6"/>
  <path d="M100,132 l4,0" stroke="${P.ink}" stroke-width="4"/>
`);

ART.shakeHands = ART.shakeHands || S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M0,140 l54,-26 l0,40 l-54,22 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M200,140 l-54,-26 l0,40 l54,22 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M50,104 q22,-8 34,6 q6,6 14,6 q10,0 16,-4 q14,-10 30,-2" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M62,116 q18,-4 30,8 q10,10 22,2 q12,-8 26,-4" fill="${P.skinB}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M74,112 l0,12 M88,116 l0,12 M102,120 l0,12" stroke="${P.ink}" stroke-width="2.2" opacity=".45"/>
  <path d="M46,84 l0,26 M158,84 l0,26" stroke="${P.ink}" stroke-width="2.4" opacity=".3"/>
`);

/* ---------- assessment icon: a marked answer sheet, reads at 44px ---------- */
ART.assess = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#F3F7FF"/>
  <rect x="48" y="30" width="104" height="140" rx="10" fill="${P.white}" stroke="${P.ink}" stroke-width="3.4"/>
  <g stroke="${P.ink}" stroke-width="3" stroke-linecap="round" opacity=".5">
    <path d="M64,66 h34"/><path d="M64,92 h34"/><path d="M64,118 h26"/>
  </g>
  <g stroke="${P.greenD}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M106,66 l8,9 l16,-20"/><path d="M106,92 l8,9 l16,-20"/>
  </g>
  <circle cx="146" cy="140" r="26" fill="${P.sun}" stroke="${P.ink}" stroke-width="3.2"/>
  <path d="M146,124 l5,11 l12,1 l-9,9 l2,12 l-10,-6 l-10,6 l2,-12 l-9,-9 l12,-1 z" fill="${P.white}" stroke="${P.ink}" stroke-width="2"/>
`);
