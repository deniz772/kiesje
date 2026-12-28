/* kiesje: the character. A little molar (in Dutch also a "kiesje") with the faces from restje and buitje.
   Drawn as SVG (viewBox 200 × 190). */
const FIGURE_DEFS = (() => {
  const rad = (id, a, b, c) => `<radialGradient id="k-${id}" cx=".38" cy=".24" r=".88"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <radialGradient id="k-gloss"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="k-blush"><stop offset="0" stop-color="#FF6F92" stop-opacity=".8"/><stop offset="1" stop-color="#FF6F92" stop-opacity="0"/></radialGradient>
    ${rad('tooth', '#FFFFFF', '#FFF6F9', '#E3A9C0')}</defs></svg>`;
})();

const figure = (() => {
  const INK = '#3A1426';
  function face(mood) {
    const line = (d, w = 3.8) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const eye = (x) => `<g transform="translate(${x} 0)"><ellipse rx="6.4" ry="8.4" fill="${INK}"/><circle cx="2.2" cy="-3.2" r="2.5" fill="#fff"/><circle cx="-2" cy="3.4" r="1.2" fill="#fff" opacity=".7"/></g>`;
    // while it spins, the eyes follow the names
    const watch = (x) => `<g transform="translate(${x} -1)"><ellipse rx="9.5" ry="10.5" fill="#fff" stroke="${INK}" stroke-width="3"/><circle class="b-look" r="4.8" fill="${INK}"/></g>`;
    const eyes = { good: line('M-28 2Q-21 -8 -14 2M14 2Q21 -8 28 2', 4.2), empty: line('M-28 -2Q-21 6 -14 -2M14 -2Q21 6 28 -2', 4.2), spin: watch(-21) + watch(21) }[mood] || eye(-21) + eye(21);
    const mouth = {
      good: '<path d="M-11 10Q0 13 11 10Q9 25 0 25Q-9 25 -11 10Z" fill="#8F2D3B"/><path d="M-6.5 20.500Q0 15.5 6.5 20.500Q4 25 0 25Q-4 25 -6.5 20.500Z" fill="#FF8FA3"/>',
      calm: line('M-9 12Q0 21 9 12'), spin: '<ellipse cy="18" rx="5" ry="6" fill="#8F2D3B"/>', empty: line('M-5 13Q0 17 5 13'),
    }[mood];
    return `<g class="b-eyes">${eyes}</g>${mouth}<ellipse cx="-37" cy="13" rx="10" ry="7" fill="url(#k-blush)"/><ellipse cx="37" cy="13" rx="10" ry="7" fill="url(#k-blush)"/>`;
  }
  const gloss = (x, y, rx, ry, a = -24) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#k-gloss)" transform="rotate(${a} ${x} ${y})"/>`;
  const TOOTH = 'M100 34C112 22 130 14 148 17C176 21 190 46 187 76C185 97 176 111 171 128C166 146 163 180 142 181C122 182 124 138 100 138C76 138 78 182 58 181C37 180 34 146 29 128C24 111 15 97 13 76C10 46 24 21 52 17C70 14 88 22 100 34Z';
  return (mood = 'calm', big = false) => `<svg class="buddy${big ? ' big' : ''}" viewBox="0 0 200 190" aria-hidden="true"><g class="b-float"><path d="${TOOTH}" fill="url(#k-tooth)"/><path d="M80 40Q91 40 100 50Q109 40 120 40" fill="none" stroke="#E3A9C0" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>${gloss(50, 42, 24, 13)}<g transform="translate(100 88) scale(1.3)">${face(mood)}</g></g></svg>`;
})();
