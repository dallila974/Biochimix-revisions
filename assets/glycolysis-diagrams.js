const phosphate = 'O–PO₃²⁻';
const terminalPhosphate = `CH₂–${phosphate}`;
const aldehyde = ['CH', '', '=O'];
const ketone = ['C', '', '=O'];
const carboxylate = ['C', '=O', 'O⁻'];
const rightHydroxyl = ['C', 'H', 'OH'];
const leftHydroxyl = ['C', 'HO', 'H'];
const aldohexose = [aldehyde, rightHydroxyl, leftHydroxyl, rightHydroxyl, rightHydroxyl];
const ketohexose = [ketone, leftHydroxyl, rightHydroxyl, rightHydroxyl];

const structures = {
  glucose: [...aldohexose, 'CH₂OH'],
  g6p: [...aldohexose, terminalPhosphate],
  f6p: ['CH₂OH', ...ketohexose, terminalPhosphate],
  fbp: [terminalPhosphate, ...ketohexose, terminalPhosphate],
  dhap: ['CH₂OH', ketone, terminalPhosphate],
  gap: [aldehyde, rightHydroxyl, terminalPhosphate],
  bpg: [['C', '=O', phosphate], rightHydroxyl, terminalPhosphate],
  pg3: [carboxylate, rightHydroxyl, terminalPhosphate],
  pg2: [carboxylate, ['C', 'H', phosphate], 'CH₂OH'],
  pep: [carboxylate, ['C', '', phosphate], 'CH₂'],
  pyruvate: [carboxylate, ketone, 'CH₃'],
  lactate: [carboxylate, leftHydroxyl, 'CH₃'],
};

export const carbonCount = (id) => structures[id].length;

function horizontalBond(xStart, xEnd, y, double) {
  return (double ? [-3, 3] : [0]).map((offset) => `<path d="M${xStart} ${y + offset}H${xEnd}"/>`).join('');
}

export function drawMolecule(id, english) {
  const rows = structures[id];
  const mid = 117;
  const top = 24;
  const spacing = rows.length === 6 ? 36 : 42;
  const height = top * 2 + (rows.length - 1) * spacing;
  const bonds = [];
  const labels = [];
  const description = [];
  rows.forEach((row, index) => {
    const y = top + index * spacing;
    const [center, left, right] = Array.isArray(row) ? row : [row];
    if (index) {
      const offsets = id === 'pep' && index === 2 ? [-3, 3] : [0];
      for (const offset of offsets) bonds.push(`<path d="M${mid + offset} ${y - spacing + 12}V${y - 13}"/>`);
    }
    const terminal = center === terminalPhosphate;
    const anchored = terminal || center === 'CH₂OH';
    const ink = terminal ? `CH₂<tspan class="gly-phosphate">–${phosphate}</tspan>` : center;
    labels.push(`<text x="${anchored ? mid - 7 : mid}" y="${y}" text-anchor="${anchored ? 'start' : 'middle'}">${ink}</text>`);
    const details = [center];
    if (id === 'pep' && index === 2) details.unshift(english ? 'vertical double bond to' : 'double liaison verticale vers');
    for (const [side, group] of [[-1, left], [1, right]]) {
      if (!group) continue;
      const double = group.startsWith('=');
      const value = group.replace(/^=/, '');
      const labelX = mid + side * 47;
      const near = center === 'CH' ? 20 : 10;
      bonds.push(horizontalBond(mid + side * near, labelX - side * 3, y, double));
      labels.push(`<text x="${labelX}" y="${y}" text-anchor="${side === -1 ? 'end' : 'start'}"${value === phosphate ? ' class="gly-phosphate"' : ''}>${value}</text>`);
      const direction = side === -1 ? (english ? 'left' : 'gauche') : (english ? 'right' : 'droite');
      details.push(`${direction} ${double ? '=' : '–'} ${value}`);
    }
    description.push(details.join(', '));
  });
  const title = english ? 'Chemical structure, read from top to bottom' : 'Structure chimique, à lire de haut en bas';
  return `<svg class="gly-structure" viewBox="0 0 270 ${height}" role="img" aria-labelledby="gly-molecule-title">
    <title id="gly-molecule-title">${title} : ${description.join(' ; ')}</title>
    <g class="gly-bonds">${bonds.join('')}</g><g class="gly-atoms">${labels.join('')}</g>
  </svg>`;
}
