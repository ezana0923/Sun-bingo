import { ShapeGroup } from '../types/bingo';

export interface GeneratedVariation {
  id: string;
  label: string;
  description: string;
  grid: boolean[][];
  shapeGroups?: ShapeGroup[];
}

function createEmptyGrid(): boolean[][] {
  return Array.from({ length: 5 }, () => Array(5).fill(false));
}

function coordsToGrid(coords: [number, number][]): boolean[][] {
  const grid = createEmptyGrid();
  for (const [r, c] of coords) {
    if (r >= 0 && r < 5 && c >= 0 && c < 5) {
      grid[r][c] = true;
    }
  }
  return grid;
}

function gridKey(grid: boolean[][]): string {
  return grid.map((row) => row.map((v) => (v ? '1' : '0')).join('')).join('|');
}

function areDisjoint(...groups: [number, number][][]): boolean {
  const seen = new Set<number>();
  for (const g of groups) {
    for (const [r, c] of g) {
      const k = r * 5 + c;
      if (seen.has(k)) return false;
      seen.add(k);
    }
  }
  return true;
}

const OUTER_CORNERS: [number, number][] = [[0, 0], [0, 4], [4, 0], [4, 4]];

function getAll2x2Squares(): [number, number][][] {
  const list: [number, number][][] = [];
  for (let r = 0; r <= 3; r++) {
    for (let c = 0; c <= 3; c++) {
      list.push([[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]]);
    }
  }
  return list;
}

function getAll2x3Rects(): [number, number][][] {
  const list: [number, number][][] = [];
  for (let r = 0; r <= 3; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push([[r, c], [r, c + 1], [r, c + 2], [r + 1, c], [r + 1, c + 1], [r + 1, c + 2]]);
    }
  }
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 3; c++) {
      list.push([[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1], [r + 2, c], [r + 2, c + 1]]);
    }
  }
  return list;
}

function getAllSmallCrosses(): [number, number][][] {
  const list: [number, number][][] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push([[r, c + 1], [r + 1, c], [r + 1, c + 1], [r + 1, c + 2], [r + 2, c + 1]]);
    }
  }
  return list;
}

function getAllSmallH(): { labelAm: string; cells: [number, number][] }[] {
  const list: { labelAm: string; cells: [number, number][] }[] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push({
        labelAm: 'ቋሚ ትንሽ H',
        cells: [[r, c], [r + 1, c], [r + 2, c], [r, c + 2], [r + 1, c + 2], [r + 2, c + 2], [r + 1, c + 1]],
      });
      list.push({
        labelAm: 'አግድም ትንሽ H',
        cells: [[r, c], [r, c + 1], [r, c + 2], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2], [r + 1, c + 1]],
      });
    }
  }
  return list;
}

function getAllSmallT(): [number, number][][] {
  const list: [number, number][][] = [];
  const seen = new Set<string>();
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      const shapes: [number, number][][] = [
        [[r, c], [r, c + 1], [r, c + 2], [r + 1, c + 1], [r + 2, c + 1]],
        [[r + 2, c], [r + 2, c + 1], [r + 2, c + 2], [r + 1, c + 1], [r, c + 1]],
        [[r, c], [r + 1, c], [r + 2, c], [r + 1, c + 1], [r + 1, c + 2]],
        [[r, c + 2], [r + 1, c + 2], [r + 2, c + 2], [r + 1, c + 1], [r + 1, c]],
      ];
      for (const s of shapes) {
        const key = s.map(([sr, sc]) => sr * 5 + sc).sort((a, b) => a - b).join(',');
        if (!seen.has(key)) {
          seen.add(key);
          list.push(s);
        }
      }
    }
  }
  return list;
}

function getAll3x3Triangles(): [number, number][][] {
  const list: [number, number][][] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push([[r, c], [r, c + 1], [r, c + 2], [r + 1, c], [r + 1, c + 1], [r + 2, c]]);
      list.push([[r, c], [r, c + 1], [r, c + 2], [r + 1, c + 1], [r + 1, c + 2], [r + 2, c + 2]]);
      list.push([[r, c], [r + 1, c], [r + 1, c + 1], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2]]);
      list.push([[r, c + 2], [r + 1, c + 1], [r + 1, c + 2], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2]]);
    }
  }
  return list;
}

// Combinations helper nCr
function getCombinations<T>(arr: T[], k: number): T[][] {
  const result: T[][] = [];
  function backtrack(start: number, current: T[]) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }
    for (let i = start; i < arr.length; i++) {
      current.push(arr[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }
  backtrack(0, []);
  return result;
}

interface LineItem {
  id: string;
  nameAm: string;
  type: 'row' | 'col' | 'diag';
  cells: [number, number][];
}

const ALL_12_LINES: LineItem[] = [
  { id: 'r0', nameAm: 'ረድፍ 1 (Row 1)', type: 'row', cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]] },
  { id: 'r1', nameAm: 'ረድፍ 2 (Row 2)', type: 'row', cells: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]] },
  { id: 'r2', nameAm: 'ረድፍ 3 (Row 3)', type: 'row', cells: [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]] },
  { id: 'r3', nameAm: 'ረድፍ 4 (Row 4)', type: 'row', cells: [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4]] },
  { id: 'r4', nameAm: 'ረድፍ 5 (Row 5)', type: 'row', cells: [[4, 0], [4, 1], [4, 2], [4, 3], [4, 4]] },
  { id: 'c0', nameAm: 'አምድ B (Col 1)', type: 'col', cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]] },
  { id: 'c1', nameAm: 'አምድ I (Col 2)', type: 'col', cells: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1]] },
  { id: 'c2', nameAm: 'አምድ N (Col 3)', type: 'col', cells: [[0, 2], [1, 2], [2, 2], [3, 2], [4, 2]] },
  { id: 'c3', nameAm: 'አምድ G (Col 4)', type: 'col', cells: [[0, 3], [1, 3], [2, 3], [3, 3], [4, 3]] },
  { id: 'c4', nameAm: 'አምድ O (Col 5)', type: 'col', cells: [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4]] },
  { id: 'd1', nameAm: 'ዋና ዲያጎናል (Diag 1)', type: 'diag', cells: [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]] },
  { id: 'd2', nameAm: 'ተቃራኒ ዲያጎናል (Diag 2)', type: 'diag', cells: [[0, 4], [1, 3], [2, 2], [3, 1], [4, 0]] },
];

/**
 * RULE 27: 3 Disjoint 3x3 T-Shapes (All 56 Combinations)
 * Exact user algorithm
 */
export function generateRule27Variations(): GeneratedVariation[] {
  const tShapes: number[][] = [];
  const seenKeys = new Set<string>();

  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      const down = [r * 5 + c, r * 5 + (c + 1), r * 5 + (c + 2), (r + 1) * 5 + (c + 1), (r + 2) * 5 + (c + 1)];
      const up = [(r + 2) * 5 + c, (r + 2) * 5 + (c + 1), (r + 2) * 5 + (c + 2), (r + 1) * 5 + (c + 1), r * 5 + (c + 1)];
      const right = [r * 5 + c, (r + 1) * 5 + c, (r + 2) * 5 + c, (r + 1) * 5 + (c + 1), (r + 1) * 5 + (c + 2)];
      const left = [r * 5 + (c + 2), (r + 1) * 5 + (c + 2), (r + 2) * 5 + (c + 2), (r + 1) * 5 + (c + 1), (r + 1) * 5 + c];

      [down, up, right, left].forEach((shape) => {
        const key = [...shape].sort((a, b) => a - b).join(',');
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          tShapes.push(shape);
        }
      });
    }
  }

  const variations: GeneratedVariation[] = [];
  let optIndex = 1;

  for (let i = 0; i < tShapes.length; i++) {
    const setI = new Set(tShapes[i]);
    for (let j = i + 1; j < tShapes.length; j++) {
      if (tShapes[j].some((x) => setI.has(x))) continue;
      const setJ = new Set(tShapes[j]);

      for (let k = j + 1; k < tShapes.length; k++) {
        if (tShapes[k].some((x) => setI.has(x) || setJ.has(x))) continue;

        const t1Coords: [number, number][] = tShapes[i].map((idx) => [Math.floor(idx / 5), idx % 5]);
        const t2Coords: [number, number][] = tShapes[j].map((idx) => [Math.floor(idx / 5), idx % 5]);
        const t3Coords: [number, number][] = tShapes[k].map((idx) => [Math.floor(idx / 5), idx % 5]);

        const grid = coordsToGrid([...t1Coords, ...t2Coords, ...t3Coords]);
        grid[2][2] = true;

        variations.push({
          id: `27-opt-${optIndex}`,
          label: `አማራጭ ${optIndex}`,
          description: `3 የማይደራረቡ T ቅርጾች (አማራጭ ${optIndex} ከ 56)`,
          grid,
          shapeGroups: [
            { nameAm: 'T ቅርጽ 1', nameEn: 'T-Shape 1', color: 'purple', cells: t1Coords },
            { nameAm: 'T ቅርጽ 2', nameEn: 'T-Shape 2', color: 'emerald', cells: t2Coords },
            { nameAm: 'T ቅርጽ 3', nameEn: 'T-Shape 3', color: 'sky', cells: t3Coords },
            { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
          ],
        });

        optIndex++;
      }
    }
  }

  return variations;
}

/**
 * RULE 26: Two Disjoint 3x3 Triangles (All 110 Unique Combinations)
 */
export function generateRule26Variations(): GeneratedVariation[] {
  const triangles = getAll3x3Triangles();
  const seenGrids = new Set<string>();
  const raw: { t1: [number, number][]; t2: [number, number][]; grid: boolean[][] }[] = [];

  for (let i = 0; i < triangles.length; i++) {
    for (let j = i + 1; j < triangles.length; j++) {
      if (!areDisjoint(triangles[i], triangles[j])) continue;
      const grid = coordsToGrid([...triangles[i], ...triangles[j]]);
      grid[2][2] = true;
      const key = gridKey(grid);
      if (seenGrids.has(key)) continue;
      seenGrids.add(key);
      raw.push({ t1: triangles[i], t2: triangles[j], grid });
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `26-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `2 የማይደራረቡ ትርያንግሎች (አማራጭ ${opt} ከ ${raw.length})`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትርያንግል 1', nameEn: 'Triangle 1', color: 'sky', cells: item.t1 },
        { nameAm: 'ትርያንግል 2', nameEn: 'Triangle 2', color: 'amber', cells: item.t2 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 1: 4 Disjoint 2x2 Squares (All 79 Unique Combinations)
 */
export function generateRule1Variations(): GeneratedVariation[] {
  const squares = getAll2x2Squares();
  const seenGrids = new Set<string>();
  const raw: {
    sq1: [number, number][];
    sq2: [number, number][];
    sq3: [number, number][];
    sq4: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (let a = 0; a < squares.length; a++) {
    for (let b = a + 1; b < squares.length; b++) {
      if (!areDisjoint(squares[a], squares[b])) continue;
      for (let c = b + 1; c < squares.length; c++) {
        if (!areDisjoint(squares[a], squares[b], squares[c])) continue;
        for (let d = c + 1; d < squares.length; d++) {
          if (!areDisjoint(squares[a], squares[b], squares[c], squares[d])) continue;
          const grid = coordsToGrid([...squares[a], ...squares[b], ...squares[c], ...squares[d]]);
          grid[2][2] = true;
          const key = gridKey(grid);
          if (seenGrids.has(key)) continue;
          seenGrids.add(key);
          raw.push({ sq1: squares[a], sq2: squares[b], sq3: squares[c], sq4: squares[d], grid });
        }
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `1-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `4 ራሳቸውን የቻሉ ስኴሮች ያለ መደራረብ (አማራጭ ${opt} ከ ${raw.length})`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ስኴር 1', nameEn: 'Square 1', color: 'purple', cells: item.sq1 },
        { nameAm: 'ስኴር 2', nameEn: 'Square 2', color: 'emerald', cells: item.sq2 },
        { nameAm: 'ስኴር 3', nameEn: 'Square 3', color: 'sky', cells: item.sq3 },
        { nameAm: 'ስኴር 4', nameEn: 'Square 4', color: 'rose', cells: item.sq4 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 2: 2 Disjoint 2x3 or 3x2 Rectangles (All 98 Unique Combinations)
 */
export function generateRule2Variations(): GeneratedVariation[] {
  const allRects = getAll2x3Rects();
  const seenGrids = new Set<string>();
  const raw: { r1: [number, number][]; r2: [number, number][]; grid: boolean[][] }[] = [];

  for (let i = 0; i < allRects.length; i++) {
    for (let j = i + 1; j < allRects.length; j++) {
      if (!areDisjoint(allRects[i], allRects[j])) continue;
      const grid = coordsToGrid([...allRects[i], ...allRects[j]]);
      grid[2][2] = true;
      const key = gridKey(grid);
      if (seenGrids.has(key)) continue;
      seenGrids.add(key);
      raw.push({ r1: allRects[i], r2: allRects[j], grid });
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `2-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `2 ራሳቸውን የቻሉ ሬክታንግሎች ያለ መደራረብ (አማራጭ ${opt} ከ ${raw.length})`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ሬክታንግል 1', nameEn: 'Rectangle 1', color: 'purple', cells: item.r1 },
        { nameAm: 'ሬክታንግል 2', nameEn: 'Rectangle 2', color: 'emerald', cells: item.r2 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 3: 5 Lines Without Diagonals (All 252 Combinations)
 */
export function generateRule3Variations(): GeneratedVariation[] {
  type LineDef = { type: 'row' | 'col'; index: number };
  const allLines: LineDef[] = [
    { type: 'row', index: 0 }, { type: 'row', index: 1 }, { type: 'row', index: 2 },
    { type: 'row', index: 3 }, { type: 'row', index: 4 },
    { type: 'col', index: 0 }, { type: 'col', index: 1 }, { type: 'col', index: 2 },
    { type: 'col', index: 3 }, { type: 'col', index: 4 },
  ];

  const combos = getCombinations(allLines, 5);

  return combos.map((combo, idx) => {
    const coords: [number, number][] = [];
    const rIndices: number[] = [];
    const cIndices: number[] = [];
    const lineColors = ['sky', 'amber', 'rose', 'purple', 'emerald'];
    const colNames = ['B', 'I', 'N', 'G', 'O'];
    const shapeGroups: ShapeGroup[] = [];

    combo.forEach((line, lIdx) => {
      const lineCells: [number, number][] = [];
      if (line.type === 'row') {
        rIndices.push(line.index);
        for (let c = 0; c < 5; c++) {
          lineCells.push([line.index, c]);
          coords.push([line.index, c]);
        }
        shapeGroups.push({
          nameAm: `ረድፍ ${line.index + 1}`,
          nameEn: `Row ${line.index + 1}`,
          color: lineColors[lIdx % lineColors.length],
          cells: lineCells,
        });
      } else {
        cIndices.push(line.index);
        for (let r = 0; r < 5; r++) {
          lineCells.push([r, line.index]);
          coords.push([r, line.index]);
        }
        shapeGroups.push({
          nameAm: `አምድ ${colNames[line.index]}`,
          nameEn: `Col ${colNames[line.index]}`,
          color: lineColors[lIdx % lineColors.length],
          cells: lineCells,
        });
      }
    });

    const grid = coordsToGrid(coords);
    grid[2][2] = true;

    return {
      id: `3-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${rIndices.length} የተኙ + ${cIndices.length} የቆሙ)`,
      description: `ማንኛውም 5 መስመር ከዲያጎናል ውጪ (${rIndices.length} አግድም፣ ${cIndices.length} የቆሙ) - አማራጭ ${idx + 1} ከ 252`,
      grid,
      shapeGroups,
    };
  });
}

/**
 * RULE 4: 2 Vertical + 2 Horizontal + 1 Diagonal (All 200 Combinations)
 */
export function generateRule4Variations(): GeneratedVariation[] {
  const rowPairs = getCombinations([0, 1, 2, 3, 4], 2);
  const colPairs = getCombinations([0, 1, 2, 3, 4], 2);
  const diags: ('d1' | 'd2')[] = ['d1', 'd2'];

  const variations: GeneratedVariation[] = [];
  let optIndex = 1;

  for (const rPair of rowPairs) {
    for (const cPair of colPairs) {
      for (const diag of diags) {
        const coords: [number, number][] = [];
        const shapeGroups: ShapeGroup[] = [];
        const colNames = ['B', 'I', 'N', 'G', 'O'];
        const lineColors = ['sky', 'amber', 'rose', 'purple', 'emerald'];
        let colorCursor = 0;

        for (const r of rPair) {
          const rCells: [number, number][] = [];
          for (let c = 0; c < 5; c++) {
            rCells.push([r, c]);
            coords.push([r, c]);
          }
          shapeGroups.push({
            nameAm: `ረድፍ ${r + 1}`,
            nameEn: `Row ${r + 1}`,
            color: lineColors[colorCursor++ % lineColors.length],
            cells: rCells,
          });
        }
        for (const c of cPair) {
          const cCells: [number, number][] = [];
          for (let r = 0; r < 5; r++) {
            cCells.push([r, c]);
            coords.push([r, c]);
          }
          shapeGroups.push({
            nameAm: `አምድ ${colNames[c]}`,
            nameEn: `Col ${colNames[c]}`,
            color: lineColors[colorCursor++ % lineColors.length],
            cells: cCells,
          });
        }
        const diagCells: [number, number][] = [];
        if (diag === 'd1') {
          for (let i = 0; i < 5; i++) {
            diagCells.push([i, i]);
            coords.push([i, i]);
          }
        } else {
          for (let i = 0; i < 5; i++) {
            diagCells.push([i, 4 - i]);
            coords.push([i, 4 - i]);
          }
        }
        shapeGroups.push({
          nameAm: diag === 'd1' ? 'ዋና ዲያጎናል' : 'ተቃራኒ ዲያጎናል',
          nameEn: diag === 'd1' ? 'Main Diagonal' : 'Anti Diagonal',
          color: lineColors[colorCursor++ % lineColors.length],
          cells: diagCells,
        });

        const grid = coordsToGrid(coords);
        grid[2][2] = true;

        variations.push({
          id: `4-opt-${optIndex}`,
          label: `አማራጭ ${optIndex}`,
          description: `2 የቆሙ + 2 የተኙ + 1 ${diag === 'd1' ? 'ዋና' : 'ተቃራኒ'} ዲያጎናል - አማራጭ ${optIndex} ከ 200`,
          grid,
          shapeGroups,
        });

        optIndex++;
      }
    }
  }

  return variations;
}

/**
 * RULE 5: Half House 15 Cells (All 8 Directions)
 */
export function generateRule5Variations(): GeneratedVariation[] {
  const directions: { labelAm: string; descAm: string; cells: [number, number][] }[] = [
    {
      labelAm: 'የላይኛው ግማሽ (Rows 1, 2, 3)',
      descAm: 'የላይኛው 3 ረድፎች ከነፃ F ጋር',
      cells: [
        [0, 0], [0, 1], [0, 2], [0, 3], [0, 4],
        [1, 0], [1, 1], [1, 2], [1, 3], [1, 4],
        [2, 0], [2, 1], [2, 2], [2, 3], [2, 4],
      ],
    },
    {
      labelAm: 'የታችኛው ግማሽ (Rows 3, 4, 5)',
      descAm: 'የታችኛው 3 ረድፎች ከነፃ F ጋር',
      cells: [
        [2, 0], [2, 1], [2, 2], [2, 3], [2, 4],
        [3, 0], [3, 1], [3, 2], [3, 3], [3, 4],
        [4, 0], [4, 1], [4, 2], [4, 3], [4, 4],
      ],
    },
    {
      labelAm: 'የግራ ግማሽ (Cols B, I, N)',
      descAm: 'የግራ 3 አምዶች ከነፃ F ጋር',
      cells: [
        [0, 0], [0, 1], [0, 2],
        [1, 0], [1, 1], [1, 2],
        [2, 0], [2, 1], [2, 2],
        [3, 0], [3, 1], [3, 2],
        [4, 0], [4, 1], [4, 2],
      ],
    },
    {
      labelAm: 'የቀኝ ግማሽ (Cols N, G, O)',
      descAm: 'የቀኝ 3 አምዶች ከነፃ F ጋር',
      cells: [
        [0, 2], [0, 3], [0, 4],
        [1, 2], [1, 3], [1, 4],
        [2, 2], [2, 3], [2, 4],
        [3, 2], [3, 3], [3, 4],
        [4, 2], [4, 3], [4, 4],
      ],
    },
    {
      labelAm: 'የላይ ግራ ትሪያንግል ግማሽ',
      descAm: 'ከላይ ግራ ዲያጎናል በታች ያሉ ከ F ጋር',
      cells: [
        [0, 0], [0, 1], [0, 2], [0, 3], [0, 4],
        [1, 0], [1, 1], [1, 2], [1, 3],
        [2, 0], [2, 1], [2, 2],
        [3, 0], [3, 1],
        [4, 0],
      ],
    },
    {
      labelAm: 'የታች ቀኝ ትሪያንግል ግማሽ',
      descAm: 'ከታች ቀኝ ዲያጎናል በላይ ያሉ ከ F ጋር',
      cells: [
        [0, 4],
        [1, 3], [1, 4],
        [2, 2], [2, 3], [2, 4],
        [3, 1], [3, 2], [3, 3], [3, 4],
        [4, 0], [4, 1], [4, 2], [4, 3], [4, 4],
      ],
    },
    {
      labelAm: 'የላይ ቀኝ ትሪያንግል ግማሽ',
      descAm: 'ከላይ ቀኝ ዲያጎናል በታች ያሉ ከ F ጋር',
      cells: [
        [0, 0], [0, 1], [0, 2], [0, 3], [0, 4],
        [1, 1], [1, 2], [1, 3], [1, 4],
        [2, 2], [2, 3], [2, 4],
        [3, 3], [3, 4],
        [4, 4],
      ],
    },
    {
      labelAm: 'የታች ግራ ትሪያንግል ግማሽ',
      descAm: 'ከታች ግራ ዲያጎናል በላይ ያሉ ከ F ጋር',
      cells: [
        [0, 0],
        [1, 0], [1, 1],
        [2, 0], [2, 1], [2, 2],
        [3, 0], [3, 1], [3, 2], [3, 3],
        [4, 0], [4, 1], [4, 2], [4, 3], [4, 4],
      ],
    },
  ];

  return directions.map((d, idx) => {
    const grid = coordsToGrid(d.cells);
    grid[2][2] = true;
    return {
      id: `5-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${d.labelAm})`,
      description: d.descAm,
      grid,
      shapeGroups: [
        { nameAm: 'ግማሽ ቤት', nameEn: 'Half House', color: 'emerald', cells: d.cells },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 6: 4 Lines avoiding Free space (All 70 Combinations)
 */
export function generateRule6Variations(): GeneratedVariation[] {
  const lineDefinitions: { id: string; nameAm: string; cells: [number, number][] }[] = [
    { id: 'r0', nameAm: 'ረድፍ 1 (Row 1)', cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]] },
    { id: 'r1', nameAm: 'ረድፍ 2 (Row 2)', cells: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]] },
    { id: 'r3', nameAm: 'ረድፍ 4 (Row 4)', cells: [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4]] },
    { id: 'r4', nameAm: 'ረድፍ 5 (Row 5)', cells: [[4, 0], [4, 1], [4, 2], [4, 3], [4, 4]] },
    { id: 'c0', nameAm: 'አምድ B (Col 1)', cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]] },
    { id: 'c1', nameAm: 'አምድ I (Col 2)', cells: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1]] },
    { id: 'c3', nameAm: 'አምድ G (Col 4)', cells: [[0, 3], [1, 3], [2, 3], [3, 3], [4, 3]] },
    { id: 'c4', nameAm: 'አምድ O (Col 5)', cells: [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4]] },
  ];

  const combos = getCombinations(lineDefinitions, 4);

  return combos.map((combo, idx) => {
    const allCells: [number, number][] = [];
    const shapeGroups: ShapeGroup[] = [];
    const colors: ('purple' | 'emerald' | 'sky' | 'rose')[] = ['purple', 'emerald', 'sky', 'rose'];

    combo.forEach((l, lIdx) => {
      allCells.push(...l.cells);
      shapeGroups.push({
        nameAm: l.nameAm,
        nameEn: l.id,
        color: colors[lIdx % colors.length],
        cells: l.cells,
      });
    });

    const grid = coordsToGrid(allCells);
    grid[2][2] = true;
    shapeGroups.push({ nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] });

    const lineNames = combo.map((c) => c.nameAm.split(' ')[0]).join(' + ');

    return {
      id: `6-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${lineNames})`,
      description: `4 መስመር መሃል Fን የማይነኩ (${lineNames}) - አማራጭ ${idx + 1} ከ 70`,
      grid,
      shapeGroups,
    };
  });
}

/**
 * RULE 7: Any 5 Lines (All 792 Combinations)
 */
export function generateRule7Variations(): GeneratedVariation[] {
  const combos = getCombinations(ALL_12_LINES, 5);
  const lineColors = ['sky', 'amber', 'rose', 'purple', 'emerald'];
  return combos.map((combo, idx) => {
    const coords: [number, number][] = [];
    const shapeGroups: ShapeGroup[] = combo.map((line, lIdx) => {
      coords.push(...line.cells);
      return {
        nameAm: line.nameAm,
        nameEn: line.id.toUpperCase(),
        color: lineColors[lIdx % lineColors.length],
        cells: line.cells,
      };
    });
    const grid = coordsToGrid(coords);
    grid[2][2] = true;
    const names = combo.map((c) => c.id.toUpperCase()).join('+');
    return {
      id: `7-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${names})`,
      description: `ማንኛውም 5 መስመሮች (${names}) - አማራጭ ${idx + 1} ከ 792`,
      grid,
      shapeGroups,
    };
  });
}

/**
 * RULE 8: Any 6 Lines (All 924 Combinations)
 */
export function generateRule8Variations(): GeneratedVariation[] {
  const combos = getCombinations(ALL_12_LINES, 6);
  const lineColors = ['sky', 'amber', 'rose', 'purple', 'emerald', 'indigo'];
  return combos.map((combo, idx) => {
    const coords: [number, number][] = [];
    const shapeGroups: ShapeGroup[] = combo.map((line, lIdx) => {
      coords.push(...line.cells);
      return {
        nameAm: line.nameAm,
        nameEn: line.id.toUpperCase(),
        color: lineColors[lIdx % lineColors.length],
        cells: line.cells,
      };
    });
    const grid = coordsToGrid(coords);
    grid[2][2] = true;
    const names = combo.map((c) => c.id.toUpperCase()).join('+');
    return {
      id: `8-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${names})`,
      description: `ማንኛውም 6 መስመሮች (${names}) - አማራጭ ${idx + 1} ከ 924`,
      grid,
      shapeGroups,
    };
  });
}

/**
 * RULE 9: Any 7 Lines (All 792 Combinations)
 */
export function generateRule9Variations(): GeneratedVariation[] {
  const combos = getCombinations(ALL_12_LINES, 7);
  const lineColors = ['sky', 'amber', 'rose', 'purple', 'emerald', 'indigo', 'pink'];
  return combos.map((combo, idx) => {
    const coords: [number, number][] = [];
    const shapeGroups: ShapeGroup[] = combo.map((line, lIdx) => {
      coords.push(...line.cells);
      return {
        nameAm: line.nameAm,
        nameEn: line.id.toUpperCase(),
        color: lineColors[lIdx % lineColors.length],
        cells: line.cells,
      };
    });
    const grid = coordsToGrid(coords);
    grid[2][2] = true;
    const names = combo.map((c) => c.id.toUpperCase()).join('+');
    return {
      id: `9-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${names})`,
      description: `ማንኛውም 7 መስመሮች (${names}) - አማራጭ ${idx + 1} ከ 792`,
      grid,
      shapeGroups,
    };
  });
}

/**
 * RULE 10: 3 Disjoint 2x2 Squares + 3 Outer Corners Disjoint (All 184 Unique Combinations)
 */
export function generateRule10Variations(): GeneratedVariation[] {
  const squares = getAll2x2Squares();
  const cornerTriplets = getCombinations(OUTER_CORNERS, 3);
  const seenGrids = new Set<string>();
  const raw: {
    sq1: [number, number][];
    sq2: [number, number][];
    sq3: [number, number][];
    corners: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (let a = 0; a < squares.length; a++) {
    for (let b = a + 1; b < squares.length; b++) {
      if (!areDisjoint(squares[a], squares[b])) continue;
      for (let c = b + 1; c < squares.length; c++) {
        if (!areDisjoint(squares[a], squares[b], squares[c])) continue;
        for (const chosenCorners of cornerTriplets) {
          if (!areDisjoint(squares[a], squares[b], squares[c], chosenCorners)) continue;
          const grid = coordsToGrid([...squares[a], ...squares[b], ...squares[c], ...chosenCorners]);
          grid[2][2] = true;
          const key = gridKey(grid);
          if (seenGrids.has(key)) continue;
          seenGrids.add(key);
          raw.push({
            sq1: squares[a],
            sq2: squares[b],
            sq3: squares[c],
            corners: chosenCorners,
            grid,
          });
        }
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `10-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `3 ራሳቸውን የቻሉ ስኴሮች እና 3 የማዕዘን ካሶች - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ስኴር 1', nameEn: 'Square 1', color: 'sky', cells: item.sq1 },
        { nameAm: 'ስኴር 2', nameEn: 'Square 2', color: 'purple', cells: item.sq2 },
        { nameAm: 'ስኴር 3', nameEn: 'Square 3', color: 'amber', cells: item.sq3 },
        { nameAm: '3 የማዕዘን ካሶች', nameEn: '3 Corners', color: 'rose', cells: item.corners },
      ],
    };
  });
}

/**
 * RULE 11: Big Cross (ትልቁ መስቀል - 1 Variation Only)
 */
export function generateRule11Variations(): GeneratedVariation[] {
  return [
    {
      id: '11-v1',
      label: 'መሀል መስቀል (Center Cross)',
      description: 'መካከለኛው አምድ N እና ረድፍ 3 አንድ ላይ ተደምረው (+)',
      grid: [
        [false, false, true, false, false],
        [false, false, true, false, false],
        [true, true, true, true, true],
        [false, false, true, false, false],
        [false, false, true, false, false],
      ],
      shapeGroups: [
        { nameAm: 'ትልቁ መስቀል (+)', nameEn: 'Big Cross', color: 'emerald', cells: [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [0, 2], [1, 2], [3, 2], [4, 2]] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
  ];
}

/**
 * RULE 12: Big Letter H (ትልቁ H - 2 Variations: Vertical H and Horizontal H)
 */
export function generateRule12Variations(): GeneratedVariation[] {
  return [
    {
      id: '12-v1',
      label: 'ቋሚ H (Vertical H)',
      description: 'አምድ B እና O ሙሉ ሆነው በመካከለኛው መስመር የተገናኙ',
      grid: [
        [true, false, false, false, true],
        [true, false, false, false, true],
        [true, true, true, true, true],
        [true, false, false, false, true],
        [true, false, false, false, true],
      ],
      shapeGroups: [
        { nameAm: 'ቋሚ H ፊደል', nameEn: 'Vertical H', color: 'sky', cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [2, 1], [2, 2], [2, 3]] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
    {
      id: '12-v2',
      label: 'አግድም H (Horizontal H)',
      description: 'የላይ እና የታች ረድፎች በመካከለኛው አምድ N የተገናኙ',
      grid: [
        [true, true, true, true, true],
        [false, false, true, false, false],
        [false, false, true, false, false],
        [false, false, true, false, false],
        [true, true, true, true, true],
      ],
      shapeGroups: [
        { nameAm: 'አግድም H ፊደል', nameEn: 'Horizontal H', color: 'sky', cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4], [1, 2], [2, 2], [3, 2]] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
  ];
}

/**
 * RULE 13: Big Letter O Frame (All 3 Unique Combinations)
 */
export function generateRule13Variations(): GeneratedVariation[] {
  const outerCells: [number, number][] = [];
  for (let c = 0; c < 5; c++) outerCells.push([0, c], [4, c]);
  for (let r = 1; r < 4; r++) outerCells.push([r, 0], [r, 4]);

  const innerCells: [number, number][] = [];
  for (let c = 1; c < 4; c++) innerCells.push([1, c], [3, c]);
  innerCells.push([2, 1], [2, 3]);

  return [
    {
      id: '13-opt-1',
      label: 'አማራጭ 1 (የውጭ ፍሬም 16 ካስ)',
      description: 'የውጭ ዙሪያ 16ቱ ካሶች ሙሉ ፍሬም (መሃሉ ክፍት ከ F ጋር)',
      grid: coordsToGrid(outerCells),
      shapeGroups: [
        { nameAm: 'የውጭ O ፍሬም', nameEn: 'Outer Frame', color: 'emerald', cells: outerCells },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
    {
      id: '13-opt-2',
      label: 'አማራጭ 2 (የውስጥ ፍሬም 8 ካስ + 4 ማዕዘናት)',
      description: 'የውስጥ ፍሬም እና 4ቱ የውጭ ማዕዘናት ከ F ጋር',
      grid: coordsToGrid([...innerCells, [0, 0], [0, 4], [4, 0], [4, 4]]),
      shapeGroups: [
        { nameAm: 'የውስጥ ፍሬም', nameEn: 'Inner Frame', color: 'sky', cells: innerCells },
        { nameAm: '4 ማዕዘናት', nameEn: '4 Corners', color: 'rose', cells: [[0, 0], [0, 4], [4, 0], [4, 4]] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
    {
      id: '13-opt-3',
      label: 'አማራጭ 3 (ድርብ ፍሬም Double O)',
      description: 'ሁለቱም የውጭ እና የውስጥ ፍሬሞች በአንድ ላይ',
      grid: coordsToGrid([...outerCells, ...innerCells]),
      shapeGroups: [
        { nameAm: 'ድርብ ፍሬም', nameEn: 'Double Frame', color: 'purple', cells: [...outerCells, ...innerCells] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
  ];
}

/**
 * RULE 14: Big X (ትልቁ X - 1 Variation Only: Main Diagonals)
 */
export function generateRule14Variations(): GeneratedVariation[] {
  const d1: [number, number][] = [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]];
  const d2: [number, number][] = [[0, 4], [1, 3], [2, 2], [3, 1], [4, 0]];
  return [
    {
      id: '14-v1',
      label: 'ዋና ዲያጎናል X (Main X)',
      description: 'ሁለቱም ዋና ዲያጎናል መስመሮች ተገናኝተው X ሲሰሩ',
      grid: [
        [true, false, false, false, true],
        [false, true, false, true, false],
        [false, false, true, false, false],
        [false, true, false, true, false],
        [true, false, false, false, true],
      ],
      shapeGroups: [
        { nameAm: 'ዲያጎናል 1', nameEn: 'Diagonal 1', color: 'sky', cells: d1 },
        { nameAm: 'ዲያጎናል 2', nameEn: 'Diagonal 2', color: 'emerald', cells: d2 },
      ],
    },
  ];
}

/**
 * RULE 15: 4 Corners + Free Center (All 4 Combinations)
 */
export function generateRule15Variations(): GeneratedVariation[] {
  return [
    {
      id: '15-opt-1',
      label: 'አማራጭ 1 (4ቱ የውጭ ማዕዘናት + F)',
      description: '4ቱ የካርቴላው ጥጎች [0,0], [0,4], [4,0], [4,4] እና መካከለኛው F',
      grid: coordsToGrid([[0, 0], [0, 4], [4, 0], [4, 4], [2, 2]]),
      shapeGroups: [
        { nameAm: '4 ማዕዘናት', nameEn: '4 Corners', color: 'emerald', cells: [[0, 0], [0, 4], [4, 0], [4, 4]] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
    {
      id: '15-opt-2',
      label: 'አማራጭ 2 (4ቱ የውስጥ ማዕዘናት + F)',
      description: '4ቱ የውስጥ ጥጎች [1,1], [1,3], [3,1], [3,3] እና መካከለኛው F',
      grid: coordsToGrid([[1, 1], [1, 3], [3, 1], [3, 3], [2, 2]]),
      shapeGroups: [
        { nameAm: 'የውስጥ ማዕዘናት', nameEn: 'Inner Corners', color: 'sky', cells: [[1, 1], [1, 3], [3, 1], [3, 3]] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
    {
      id: '15-opt-3',
      label: 'አማራጭ 3 (የውጭ እና የውስጥ ማዕዘናት + F)',
      description: 'ሁለቱም የውጭና የውስጥ ማዕዘናት ከ F ጋር',
      grid: coordsToGrid([[0, 0], [0, 4], [4, 0], [4, 4], [1, 1], [1, 3], [3, 1], [3, 3], [2, 2]]),
      shapeGroups: [
        { nameAm: 'ድርብ ማዕዘናት', nameEn: 'Double Corners', color: 'purple', cells: [[0, 0], [0, 4], [4, 0], [4, 4], [1, 1], [1, 3], [3, 1], [3, 3]] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
    {
      id: '15-opt-4',
      label: 'አማራጭ 4 (4 ማዕዘናት ከዲያጎናል መስመር ጋር)',
      description: '4 ማዕዘናት እና ዲያጎናል መስመር',
      grid: coordsToGrid([[0, 0], [0, 4], [4, 0], [4, 4], [1, 1], [2, 2], [3, 3]]),
      shapeGroups: [
        { nameAm: '4 ማዕዘናት', nameEn: '4 Corners', color: 'rose', cells: [[0, 0], [0, 4], [4, 0], [4, 4]] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
      ],
    },
  ];
}

/**
 * RULE 16: Full House / Blackout 25 Cells (1 Unique Combination)
 */
export function generateRule16Variations(): GeneratedVariation[] {
  const all25Cells: [number, number][] = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) all25Cells.push([r, c]);
  }

  return [
    {
      id: '16-opt-1',
      label: 'አማራጭ 1 (ሙሉ ቤት 25 ካስ ሙሉ በሙሉ)',
      description: 'ሁሉንም 25 ካሶች ሙሉ በሙሉ መሙላት (Blackout)',
      grid: coordsToGrid(all25Cells),
      shapeGroups: [
        { nameAm: 'ሙሉ ቤት (25 ካስ)', nameEn: 'Full House', color: 'emerald', cells: all25Cells },
      ],
    },
  ];
}

/**
 * RULE 17: Two Small Crosses + 2 Corner Cells Disjoint (All 60 Unique Combinations)
 */
export function generateRule17Variations(): GeneratedVariation[] {
  const crosses = getAllSmallCrosses();
  const cornerPairs = getCombinations(OUTER_CORNERS, 2);
  const seenGrids = new Set<string>();
  const raw: {
    c1: [number, number][];
    c2: [number, number][];
    corners: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (let i = 0; i < crosses.length; i++) {
    for (let j = i + 1; j < crosses.length; j++) {
      if (!areDisjoint(crosses[i], crosses[j])) continue;
      for (const pair of cornerPairs) {
        if (!areDisjoint(crosses[i], crosses[j], pair)) continue;
        const grid = coordsToGrid([...crosses[i], ...crosses[j], ...pair]);
        grid[2][2] = true;
        const key = gridKey(grid);
        if (seenGrids.has(key)) continue;
        seenGrids.add(key);
        raw.push({ c1: crosses[i], c2: crosses[j], corners: pair, grid });
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `17-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `2 ትናንሽ መስቀሎች እና 2 የማዕዘን ካሶች - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትንሽ መስቀል 1', nameEn: 'Small Cross 1', color: 'sky', cells: item.c1 },
        { nameAm: 'ትንሽ መስቀል 2', nameEn: 'Small Cross 2', color: 'amber', cells: item.c2 },
        { nameAm: '2 የማዕዘን ካሶች', nameEn: '2 Corners', color: 'rose', cells: item.corners },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 18: Small H + Two 2x2 Squares Disjoint (All 136 Unique Combinations)
 */
export function generateRule18Variations(): GeneratedVariation[] {
  const hList = getAllSmallH();
  const squares = getAll2x2Squares();
  const seenGrids = new Set<string>();
  const raw: {
    hLabel: string;
    h: [number, number][];
    sq1: [number, number][];
    sq2: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (const hObj of hList) {
    for (let i = 0; i < squares.length; i++) {
      if (!areDisjoint(hObj.cells, squares[i])) continue;
      for (let j = i + 1; j < squares.length; j++) {
        if (!areDisjoint(hObj.cells, squares[i], squares[j])) continue;
        const grid = coordsToGrid([...hObj.cells, ...squares[i], ...squares[j]]);
        grid[2][2] = true;
        const key = gridKey(grid);
        if (seenGrids.has(key)) continue;
        seenGrids.add(key);
        raw.push({ hLabel: hObj.labelAm, h: hObj.cells, sq1: squares[i], sq2: squares[j], grid });
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `18-opt-${opt}`,
      label: `አማራጭ ${opt} (${item.hLabel})`,
      description: `ትንሽ H እና ሁለት ስኴሮች - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትንሽ H', nameEn: 'Small H', color: 'sky', cells: item.h },
        { nameAm: 'ስኴር 1', nameEn: 'Square 1', color: 'amber', cells: item.sq1 },
        { nameAm: 'ስኴር 2', nameEn: 'Square 2', color: 'rose', cells: item.sq2 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 19: Big Letter T + 1 Diagonal Line (All 8 Combinations)
 * 4 Big T orientations * 2 Diagonals = 8 combinations
 */
export function generateRule19Variations(): GeneratedVariation[] {
  const tOrientations = [
    { nameAm: 'ትልቁ T ወደታች (ላይኛው ረድፍ)', hLine: 0, vLine: 2 },
    { nameAm: 'የተገላበጠ T ወደላይ (የታችኛው ረድፍ)', hLine: 4, vLine: 2 },
    { nameAm: 'ወደ ቀኝ ያየ T (የግራ አምድ)', hLine: 2, vLine: 0 },
    { nameAm: 'ወደ ግራ ያየ T (የቀኝ አምድ)', hLine: 2, vLine: 4 },
  ];
  const diags: ('d1' | 'd2')[] = ['d1', 'd2'];

  const variations: GeneratedVariation[] = [];
  let optIdx = 1;

  tOrientations.forEach((t) => {
    diags.forEach((diag) => {
      const tCells: [number, number][] = [];
      for (let c = 0; c < 5; c++) tCells.push([t.hLine, c]);
      for (let r = 0; r < 5; r++) tCells.push([r, t.vLine]);

      const dCells: [number, number][] = [];
      if (diag === 'd1') {
        for (let i = 0; i < 5; i++) dCells.push([i, i]);
      } else {
        for (let i = 0; i < 5; i++) dCells.push([i, 4 - i]);
      }

      const grid = coordsToGrid([...tCells, ...dCells]);
      grid[2][2] = true;

      variations.push({
        id: `19-opt-${optIdx}`,
        label: `አማራጭ ${optIdx} (${diag === 'd1' ? 'ዋና ዲያጎናል' : 'ተቃራኒ ዲያጎናል'})`,
        description: `${t.nameAm} እና 1 ${diag === 'd1' ? 'ዋና' : 'ተቃራኒ'} ዲያጎናል - አማራጭ ${optIdx} ከ 8`,
        grid,
        shapeGroups: [
          { nameAm: 'ትልቁ T', nameEn: 'Big T', color: 'sky', cells: tCells },
          { nameAm: '1 ዲያጎናል', nameEn: 'Diagonal', color: 'amber', cells: dCells },
          { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
        ],
      });

      optIdx++;
    });
  });

  return variations;
}

/**
 * RULE 20: Big Letter Y + One 2x2 Square Disjoint (All 16 Truly Disjoint Combinations)
 */
export function generateRule20Variations(): GeneratedVariation[] {
  const yOrientations = [
    {
      name: 'Y ወደላይ (የተለመደ)',
      cells: [[0, 0], [1, 1], [0, 4], [1, 3], [2, 2], [3, 2], [4, 2]] as [number, number][],
    },
    {
      name: 'የተገላበጠ Y ወደታች',
      cells: [[0, 2], [1, 2], [2, 2], [3, 1], [4, 0], [3, 3], [4, 4]] as [number, number][],
    },
    {
      name: 'ወደ ቀኝ ያየ Y',
      cells: [[0, 0], [1, 1], [4, 0], [3, 1], [2, 2], [2, 3], [2, 4]] as [number, number][],
    },
    {
      name: 'ወደ ግራ ያየ Y',
      cells: [[0, 4], [1, 3], [4, 4], [3, 3], [2, 2], [2, 1], [2, 0]] as [number, number][],
    },
  ];

  const allSquares = getAll2x2Squares();
  const seenGrids = new Set<string>();
  const raw: {
    yName: string;
    yCells: [number, number][];
    sqCells: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (const y of yOrientations) {
    for (const sq of allSquares) {
      if (!areDisjoint(y.cells, sq)) continue;
      const grid = coordsToGrid([...y.cells, ...sq]);
      grid[2][2] = true;
      const key = gridKey(grid);
      if (seenGrids.has(key)) continue;
      seenGrids.add(key);
      raw.push({ yName: y.name, yCells: y.cells, sqCells: sq, grid });
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `20-opt-${opt}`,
      label: `አማራጭ ${opt} (${item.yName})`,
      description: `ትልቁ Y (${item.yName}) እና 1 የማይገናኝ ስኴር - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትልቁ Y', nameEn: 'Big Y', color: 'sky', cells: item.yCells },
        { nameAm: 'ስኴር', nameEn: 'Square', color: 'amber', cells: item.sqCells },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 21: Small H + 2x2 Square + Small T Disjoint (All 120 Unique Combinations)
 */
export function generateRule21Variations(): GeneratedVariation[] {
  const hList = getAllSmallH();
  const squares = getAll2x2Squares();
  const tShapes = getAllSmallT();
  const seenGrids = new Set<string>();
  const raw: {
    h: [number, number][];
    sq: [number, number][];
    t: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (const hObj of hList) {
    for (const sq of squares) {
      if (!areDisjoint(hObj.cells, sq)) continue;
      for (const t of tShapes) {
        if (!areDisjoint(hObj.cells, sq, t)) continue;
        const grid = coordsToGrid([...hObj.cells, ...sq, ...t]);
        grid[2][2] = true;
        const key = gridKey(grid);
        if (seenGrids.has(key)) continue;
        seenGrids.add(key);
        raw.push({ h: hObj.cells, sq, t, grid });
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `21-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `ትንሽ H፣ ስኴር እና ትንሽ T ያለ መደራረብ - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትንሽ H', nameEn: 'Small H', color: 'sky', cells: item.h },
        { nameAm: 'ስኴር', nameEn: 'Square', color: 'amber', cells: item.sq },
        { nameAm: 'ትንሽ T', nameEn: 'Small T', color: 'rose', cells: item.t },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 22: Two Parallel Lines (All 21 Combinations)
 * 10 horizontal pairs + 10 vertical pairs + 1 diagonal pair = 21 pairs
 */
export function generateRule22Variations(): GeneratedVariation[] {
  const variations: GeneratedVariation[] = [];
  let optIdx = 1;

  // 10 Horizontal pairs
  const rowPairs = getCombinations([0, 1, 2, 3, 4], 2);
  rowPairs.forEach(([r1, r2]) => {
    const cells1: [number, number][] = [];
    const cells2: [number, number][] = [];
    for (let c = 0; c < 5; c++) {
      cells1.push([r1, c]);
      cells2.push([r2, c]);
    }
    const grid = coordsToGrid([...cells1, ...cells2]);
    grid[2][2] = true;

    variations.push({
      id: `22-opt-${optIdx}`,
      label: `አማራጭ ${optIdx} (ረድፍ ${r1 + 1} እና ${r2 + 1})`,
      description: `2 አግድም ትይዩ መስመሮች (ረድፍ ${r1 + 1} እና ረድፍ ${r2 + 1}) - አማራጭ ${optIdx} ከ 21`,
      grid,
      shapeGroups: [
        { nameAm: `ረድፍ ${r1 + 1}`, nameEn: `Row ${r1 + 1}`, color: 'sky', cells: cells1 },
        { nameAm: `ረድፍ ${r2 + 1}`, nameEn: `Row ${r2 + 1}`, color: 'amber', cells: cells2 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    });
    optIdx++;
  });

  // 10 Vertical pairs
  const colPairs = getCombinations([0, 1, 2, 3, 4], 2);
  const colNames = ['B', 'I', 'N', 'G', 'O'];
  colPairs.forEach(([c1, c2]) => {
    const cells1: [number, number][] = [];
    const cells2: [number, number][] = [];
    for (let r = 0; r < 5; r++) {
      cells1.push([r, c1]);
      cells2.push([r, c2]);
    }
    const grid = coordsToGrid([...cells1, ...cells2]);
    grid[2][2] = true;

    variations.push({
      id: `22-opt-${optIdx}`,
      label: `አማራጭ ${optIdx} (አምድ ${colNames[c1]} እና ${colNames[c2]})`,
      description: `2 የቆሙ ትይዩ መስመሮች (አምድ ${colNames[c1]} እና አምድ ${colNames[c2]}) - አማራጭ ${optIdx} ከ 21`,
      grid,
      shapeGroups: [
        { nameAm: `አምድ ${colNames[c1]}`, nameEn: `Col ${colNames[c1]}`, color: 'sky', cells: cells1 },
        { nameAm: `አምድ ${colNames[c2]}`, nameEn: `Col ${colNames[c2]}`, color: 'amber', cells: cells2 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    });
    optIdx++;
  });

  // 1 Diagonal pair
  const d1Cells: [number, number][] = [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]];
  const d2Cells: [number, number][] = [[0, 4], [1, 3], [2, 2], [3, 1], [4, 0]];
  const dGrid = coordsToGrid([...d1Cells, ...d2Cells]);
  dGrid[2][2] = true;

  variations.push({
    id: `22-opt-${optIdx}`,
    label: `አማራጭ ${optIdx} (ሁለቱም ዲያጎናሎች)`,
    description: `ዋና እና ተቃራኒ ዲያጎናል መስመሮች - አማራጭ ${optIdx} ከ 21`,
    grid: dGrid,
    shapeGroups: [
      { nameAm: 'ዋና ዲያጎናል', nameEn: 'Main Diag', color: 'sky', cells: d1Cells },
      { nameAm: 'ተቃራኒ ዲያጎናል', nameEn: 'Anti Diag', color: 'amber', cells: d2Cells },
      { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
    ],
  });

  return variations;
}

/**
 * RULE 23: Small H + One 2x3 or 3x2 Rectangle Disjoint (All 72 Unique Combinations)
 */
export function generateRule23Variations(): GeneratedVariation[] {
  const hList = getAllSmallH();
  const rects = getAll2x3Rects();
  const seenGrids = new Set<string>();
  const raw: { hLabel: string; h: [number, number][]; rect: [number, number][]; grid: boolean[][] }[] = [];

  for (const hObj of hList) {
    for (const rect of rects) {
      if (!areDisjoint(hObj.cells, rect)) continue;
      const grid = coordsToGrid([...hObj.cells, ...rect]);
      grid[2][2] = true;
      const key = gridKey(grid);
      if (seenGrids.has(key)) continue;
      seenGrids.add(key);
      raw.push({ hLabel: hObj.labelAm, h: hObj.cells, rect, grid });
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `23-opt-${opt}`,
      label: `አማራጭ ${opt} (${item.hLabel})`,
      description: `ትንሽ H እና ሬክታንግል ያለ መደራረብ - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትንሽ H', nameEn: 'Small H', color: 'sky', cells: item.h },
        { nameAm: 'ሬክታንግል', nameEn: 'Rectangle', color: 'amber', cells: item.rect },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 24: 3x3 Triangle + Small T + Corner Cell Disjoint (All 760 Unique Combinations)
 */
export function generateRule24Variations(): GeneratedVariation[] {
  const triangles = getAll3x3Triangles();
  const tShapes = getAllSmallT();
  const seenGrids = new Set<string>();
  const raw: {
    tri: [number, number][];
    t: [number, number][];
    corner: [number, number];
    grid: boolean[][];
  }[] = [];

  for (const tri of triangles) {
    for (const t of tShapes) {
      if (!areDisjoint(tri, t)) continue;
      for (const corner of OUTER_CORNERS) {
        if (!areDisjoint(tri, t, [corner])) continue;
        const grid = coordsToGrid([...tri, ...t, corner]);
        grid[2][2] = true;
        const key = gridKey(grid);
        if (seenGrids.has(key)) continue;
        seenGrids.add(key);
        raw.push({ tri, t, corner, grid });
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `24-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `ትርያንግል፣ ትንሽ T እና የማዕዘን ካስ - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትርያንግል', nameEn: 'Triangle', color: 'sky', cells: item.tri },
        { nameAm: 'ትንሽ T', nameEn: 'Small T', color: 'amber', cells: item.t },
        { nameAm: 'የማዕዘን ካስ', nameEn: 'Corner', color: 'rose', cells: [item.corner] },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 25: Small Cross + Small T + 3x3 Triangle Disjoint (All 88 Unique Combinations)
 */
export function generateRule25Variations(): GeneratedVariation[] {
  const crosses = getAllSmallCrosses();
  const tShapes = getAllSmallT();
  const triangles = getAll3x3Triangles();
  const seenGrids = new Set<string>();
  const raw: {
    tri: [number, number][];
    cross: [number, number][];
    t: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (const cross of crosses) {
    for (const t of tShapes) {
      if (!areDisjoint(cross, t)) continue;
      for (const tri of triangles) {
        if (!areDisjoint(cross, t, tri)) continue;
        const grid = coordsToGrid([...tri, ...cross, ...t]);
        grid[2][2] = true;
        const key = gridKey(grid);
        if (seenGrids.has(key)) continue;
        seenGrids.add(key);
        raw.push({ tri, cross, t, grid });
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `25-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `ትንሽ መስቀል፣ ትንሽ T እና ትርያንግል - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትርያንግል', nameEn: 'Triangle', color: 'sky', cells: item.tri },
        { nameAm: 'ትንሽ መስቀል', nameEn: 'Cross', color: 'amber', cells: item.cross },
        { nameAm: 'ትንሽ T', nameEn: 'Small T', color: 'rose', cells: item.t },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 28: 3 Disjoint 2x2 Squares Avoiding All 4 Corners (All 28 Unique Combinations)
 */
export function generateRule28Variations(): GeneratedVariation[] {
  const cornerKeys = new Set(['0,0', '0,4', '4,0', '4,4']);
  const squares = getAll2x2Squares().filter(
    (sq) => !sq.some(([r, c]) => cornerKeys.has(`${r},${c}`))
  );
  const seenGrids = new Set<string>();
  const raw: {
    sq1: [number, number][];
    sq2: [number, number][];
    sq3: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (let a = 0; a < squares.length; a++) {
    for (let b = a + 1; b < squares.length; b++) {
      if (!areDisjoint(squares[a], squares[b])) continue;
      for (let c = b + 1; c < squares.length; c++) {
        if (!areDisjoint(squares[a], squares[b], squares[c])) continue;
        const grid = coordsToGrid([...squares[a], ...squares[b], ...squares[c]]);
        grid[2][2] = true;
        const key = gridKey(grid);
        if (seenGrids.has(key)) continue;
        seenGrids.add(key);
        raw.push({ sq1: squares[a], sq2: squares[b], sq3: squares[c], grid });
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `28-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `3 የማይገናኙ ስኴሮች ማዕዘናትን የማይነኩ - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ስኴር 1', nameEn: 'Square 1', color: 'sky', cells: item.sq1 },
        { nameAm: 'ስኴር 2', nameEn: 'Square 2', color: 'purple', cells: item.sq2 },
        { nameAm: 'ስኴር 3', nameEn: 'Square 3', color: 'rose', cells: item.sq3 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 29: 2 Disjoint Small U-Shapes (3x3 U shapes in all 4 orientations = 16 Unique Combinations)
 */
export function generateRule29Variations(): GeneratedVariation[] {
  const smallUList: [number, number][][] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      // Open Up (U)
      smallUList.push([[r, c], [r + 1, c], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2], [r + 1, c + 2], [r, c + 2]]);
      // Open Down (∩)
      smallUList.push([[r + 2, c], [r + 1, c], [r, c], [r, c + 1], [r, c + 2], [r + 1, c + 2], [r + 2, c + 2]]);
      // Open Right (⊂)
      smallUList.push([[r, c + 2], [r, c + 1], [r, c], [r + 1, c], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2]]);
      // Open Left (⊃)
      smallUList.push([[r, c], [r, c + 1], [r, c + 2], [r + 1, c + 2], [r + 2, c + 2], [r + 2, c + 1], [r + 2, c]]);
    }
  }

  const seenGrids = new Set<string>();
  const raw: { u1: [number, number][]; u2: [number, number][]; grid: boolean[][] }[] = [];

  for (let i = 0; i < smallUList.length; i++) {
    for (let j = i + 1; j < smallUList.length; j++) {
      if (!areDisjoint(smallUList[i], smallUList[j])) continue;
      const grid = coordsToGrid([...smallUList[i], ...smallUList[j]]);
      grid[2][2] = true;
      const key = gridKey(grid);
      if (seenGrids.has(key)) continue;
      seenGrids.add(key);
      raw.push({ u1: smallUList[i], u2: smallUList[j], grid });
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `29-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `2 የማይገናኙ ትናንሽ (3×3) U ቅርጾች - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትንሽ U 1', nameEn: 'Small U 1', color: 'sky', cells: item.u1 },
        { nameAm: 'ትንሽ U 2', nameEn: 'Small U 2', color: 'amber', cells: item.u2 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 30: Big Letter U (All 4 Orientations)
 */
export function generateRule30Variations(): GeneratedVariation[] {
  const orientations: { labelAm: string; descAm: string; cells: [number, number][] }[] = [
    {
      labelAm: 'ቀጥተኛ U (Upright U)',
      descAm: 'አምድ B፣ ረድፍ 5 እና አምድ O ሙሉ U ሲሰሩ',
      cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [1, 4], [0, 4]],
    },
    {
      labelAm: 'የተገላበጠ U (Inverted ∩)',
      descAm: 'አምድ B፣ ረድፍ 1 እና አምድ O የተገላበጠ U ሲሰሩ',
      cells: [[4, 0], [3, 0], [2, 0], [1, 0], [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4]],
    },
    {
      labelAm: 'ወደ ቀኝ የዞረ U (⊂)',
      descAm: 'ረድፍ 1፣ አምድ B እና ረድፍ 5 ወደ ቀኝ የዞረ U ሲሰሩ',
      cells: [[0, 4], [0, 3], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4]],
    },
    {
      labelAm: 'ወደ ግራ የዞረ U (⊃)',
      descAm: 'ረድፍ 1፣ አምድ O እና ረድፍ 5 ወደ ግራ የዞረ U ሲሰሩ',
      cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [4, 1], [4, 0]],
    },
  ];

  return orientations.map((o, idx) => {
    const grid = coordsToGrid(o.cells);
    grid[2][2] = true;
    return {
      id: `30-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${o.labelAm})`,
      description: o.descAm,
      grid,
      shapeGroups: [
        { nameAm: 'ትልቁ U', nameEn: 'Big U', color: 'sky', cells: o.cells },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 31: Three Parallel Lines (All 20 Combinations: 10 Row Triples + 10 Col Triples)
 */
export function generateRule31Variations(): GeneratedVariation[] {
  const variations: GeneratedVariation[] = [];
  let optIdx = 1;

  const rowTriples = getCombinations([0, 1, 2, 3, 4], 3);
  rowTriples.forEach(([r1, r2, r3]) => {
    const c1: [number, number][] = [];
    const c2: [number, number][] = [];
    const c3: [number, number][] = [];
    for (let c = 0; c < 5; c++) {
      c1.push([r1, c]);
      c2.push([r2, c]);
      c3.push([r3, c]);
    }
    const grid = coordsToGrid([...c1, ...c2, ...c3]);
    grid[2][2] = true;
    variations.push({
      id: `31-opt-${optIdx}`,
      label: `አማራጭ ${optIdx} (ረድፍ ${r1 + 1}, ${r2 + 1}, ${r3 + 1})`,
      description: `3 አግድም ትይዩ መስመሮች (ረድፍ ${r1 + 1}፣ ${r2 + 1} እና ${r3 + 1}) - አማራጭ ${optIdx} ከ 20`,
      grid,
      shapeGroups: [
        { nameAm: `ረድፍ ${r1 + 1}`, nameEn: `Row ${r1 + 1}`, color: 'sky', cells: c1 },
        { nameAm: `ረድፍ ${r2 + 1}`, nameEn: `Row ${r2 + 1}`, color: 'amber', cells: c2 },
        { nameAm: `ረድፍ ${r3 + 1}`, nameEn: `Row ${r3 + 1}`, color: 'rose', cells: c3 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    });
    optIdx++;
  });

  const colNames = ['B', 'I', 'N', 'G', 'O'];
  const colTriples = getCombinations([0, 1, 2, 3, 4], 3);
  colTriples.forEach(([col1, col2, col3]) => {
    const c1: [number, number][] = [];
    const c2: [number, number][] = [];
    const c3: [number, number][] = [];
    for (let r = 0; r < 5; r++) {
      c1.push([r, col1]);
      c2.push([r, col2]);
      c3.push([r, col3]);
    }
    const grid = coordsToGrid([...c1, ...c2, ...c3]);
    grid[2][2] = true;
    variations.push({
      id: `31-opt-${optIdx}`,
      label: `አማራጭ ${optIdx} (አምድ ${colNames[col1]}, ${colNames[col2]}, ${colNames[col3]})`,
      description: `3 የቆሙ ትይዩ መስመሮች (አምድ ${colNames[col1]}፣ ${colNames[col2]} እና ${colNames[col3]}) - አማራጭ ${optIdx} ከ 20`,
      grid,
      shapeGroups: [
        { nameAm: `አምድ ${colNames[col1]}`, nameEn: `Col ${colNames[col1]}`, color: 'sky', cells: c1 },
        { nameAm: `አምድ ${colNames[col2]}`, nameEn: `Col ${colNames[col2]}`, color: 'amber', cells: c2 },
        { nameAm: `አምድ ${colNames[col3]}`, nameEn: `Col ${colNames[col3]}`, color: 'rose', cells: c3 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    });
    optIdx++;
  });

  return variations;
}

/**
 * RULE 32: Star Shape (Only the 1st Variation: 8-Point Star)
 */
export function generateRule32Variations(): GeneratedVariation[] {
  const star8: [number, number][] = [
    [0, 0], [0, 2], [0, 4],
    [1, 1], [1, 2], [1, 3],
    [2, 0], [2, 1], [2, 2], [2, 3], [2, 4],
    [3, 1], [3, 2], [3, 3],
    [4, 0], [4, 2], [4, 4],
  ];

  const grid = coordsToGrid(star8);
  grid[2][2] = true;

  return [
    {
      id: '32-opt-1',
      label: 'አማራጭ 1 (ባለ 8 ጫፍ ስታር)',
      description: 'መካከለኛው መስቀል (+) እና ሁለቱ ዲያጎናሎች (X) ኮከብ ሲሰሩ',
      grid,
      shapeGroups: [
        { nameAm: 'ስታር ሼፕ', nameEn: 'Star Shape', color: 'amber', cells: star8 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    },
  ];
}

/**
 * RULE 33: Big Letter Z (All 4 Orientations)
 */
export function generateRule33Variations(): GeneratedVariation[] {
  const orientations: { labelAm: string; descAm: string; cells: [number, number][] }[] = [
    {
      labelAm: 'ቀጥተኛ Z (Standard Z)',
      descAm: 'ረድፍ 1፣ ተቃራኒ ዲያጎናል እና ረድፍ 5',
      cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 3], [2, 2], [3, 1], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4]],
    },
    {
      labelAm: 'ተቃራኒ Z (Reverse Z / S)',
      descAm: 'ረድፍ 1፣ ዋና ዲያጎናል እና ረድፍ 5',
      cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 1], [2, 2], [3, 3], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4]],
    },
    {
      labelAm: 'ቋሚ Z / N (Vertical Z)',
      descAm: 'አምድ B፣ ዋና ዲያጎናል እና አምድ O',
      cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [1, 1], [2, 2], [3, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4]],
    },
    {
      labelAm: 'የተገላበጠ ቋሚ Z (И)',
      descAm: 'አምድ B፣ ተቃራኒ ዲያጎናል እና አምድ O',
      cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [1, 3], [2, 2], [3, 1], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4]],
    },
  ];

  return orientations.map((o, idx) => {
    const grid = coordsToGrid(o.cells);
    grid[2][2] = true;
    return {
      id: `33-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${o.labelAm})`,
      description: o.descAm,
      grid,
      shapeGroups: [
        { nameAm: 'ትልቁ Z', nameEn: 'Big Z', color: 'purple', cells: o.cells },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 34: Big Letter L (All 4 Orientations)
 */
export function generateRule34Variations(): GeneratedVariation[] {
  const orientations: { labelAm: string; descAm: string; cells: [number, number][] }[] = [
    {
      labelAm: 'ቀጥተኛ L (Bottom-Left L)',
      descAm: 'አምድ B እና ረድፍ 5 ትልቁ L ሲሰሩ',
      cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4]],
    },
    {
      labelAm: 'ከላይ ግራ L (Top-Left Γ)',
      descAm: 'ረድፍ 1 እና አምድ B ከላይ ግራ L ሲሰሩ',
      cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 0], [2, 0], [3, 0], [4, 0]],
    },
    {
      labelAm: 'ከላይ ቀኝ L (Top-Right ┐)',
      descAm: 'ረድፍ 1 እና አምድ O ከላይ ቀኝ L ሲሰሩ',
      cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4]],
    },
    {
      labelAm: 'ከታች ቀኝ L (Bottom-Right ┘)',
      descAm: 'አምድ O እና ረድፍ 5 ከታች ቀኝ L ሲሰሩ',
      cells: [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [4, 0], [4, 1], [4, 2], [4, 3]],
    },
  ];

  return orientations.map((o, idx) => {
    const grid = coordsToGrid(o.cells);
    grid[2][2] = true;
    return {
      id: `34-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${o.labelAm})`,
      description: o.descAm,
      grid,
      shapeGroups: [
        { nameAm: 'ትልቁ L', nameEn: 'Big L', color: 'sky', cells: o.cells },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 35: 3 Disjoint Small L-Shapes (All 136 Unique Combinations)
 */
export function generateRule35Variations(): GeneratedVariation[] {
  const smallLs: [number, number][][] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      smallLs.push([[r, c], [r + 1, c], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2]]);
      smallLs.push([[r, c], [r, c + 1], [r, c + 2], [r + 1, c], [r + 2, c]]);
      smallLs.push([[r, c], [r, c + 1], [r, c + 2], [r + 1, c + 2], [r + 2, c + 2]]);
      smallLs.push([[r, c + 2], [r + 1, c + 2], [r + 2, c + 2], [r + 2, c], [r + 2, c + 1]]);
    }
  }

  const seenGrids = new Set<string>();
  const raw: {
    l1: [number, number][];
    l2: [number, number][];
    l3: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (let a = 0; a < smallLs.length; a++) {
    for (let b = a + 1; b < smallLs.length; b++) {
      if (!areDisjoint(smallLs[a], smallLs[b])) continue;
      for (let c = b + 1; c < smallLs.length; c++) {
        if (!areDisjoint(smallLs[a], smallLs[b], smallLs[c])) continue;
        const grid = coordsToGrid([...smallLs[a], ...smallLs[b], ...smallLs[c]]);
        grid[2][2] = true;
        const key = gridKey(grid);
        if (seenGrids.has(key)) continue;
        seenGrids.add(key);
        raw.push({ l1: smallLs[a], l2: smallLs[b], l3: smallLs[c], grid });
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `35-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `3 ትናንሽ L ፊደሎች ያለ መደራረብ - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትንሽ L 1', nameEn: 'Small L 1', color: 'sky', cells: item.l1 },
        { nameAm: 'ትንሽ L 2', nameEn: 'Small L 2', color: 'amber', cells: item.l2 },
        { nameAm: 'ትንሽ L 3', nameEn: 'Small L 3', color: 'rose', cells: item.l3 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 36: 3 Disjoint 2x3 or 3x2 Rectangles (All 68 Unique Combinations)
 */
export function generateRule36Variations(): GeneratedVariation[] {
  const rects = getAll2x3Rects();
  const seenGrids = new Set<string>();
  const raw: {
    r1: [number, number][];
    r2: [number, number][];
    r3: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (let a = 0; a < rects.length; a++) {
    for (let b = a + 1; b < rects.length; b++) {
      if (!areDisjoint(rects[a], rects[b])) continue;
      for (let c = b + 1; c < rects.length; c++) {
        if (!areDisjoint(rects[a], rects[b], rects[c])) continue;
        const grid = coordsToGrid([...rects[a], ...rects[b], ...rects[c]]);
        grid[2][2] = true;
        const key = gridKey(grid);
        if (seenGrids.has(key)) continue;
        seenGrids.add(key);
        raw.push({ r1: rects[a], r2: rects[b], r3: rects[c], grid });
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `36-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `3 የማይገናኙ ሬክታንግሎች (2×3 / 3×2) - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ሬክታንግል 1', nameEn: 'Rectangle 1', color: 'sky', cells: item.r1 },
        { nameAm: 'ሬክታንግል 2', nameEn: 'Rectangle 2', color: 'purple', cells: item.r2 },
        { nameAm: 'ሬክታንግል 3', nameEn: 'Rectangle 3', color: 'rose', cells: item.r3 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 37: 4x4 Rectangle / Box (All 4 Combinations)
 */
export function generateRule37Variations(): GeneratedVariation[] {
  const positions = [
    { r0: 0, c0: 0, labelAm: 'ከላይ ግራ 4×4 (Top-Left 4×4)' },
    { r0: 0, c0: 1, labelAm: 'ከላይ ቀኝ 4×4 (Top-Right 4×4)' },
    { r0: 1, c0: 0, labelAm: 'ከታች ግራ 4×4 (Bottom-Left 4×4)' },
    { r0: 1, c0: 1, labelAm: 'ከታች ቀኝ 4×4 (Bottom-Right 4×4)' },
  ];

  return positions.map((pos, idx) => {
    const cells: [number, number][] = [];
    for (let r = pos.r0; r < pos.r0 + 4; r++) {
      for (let c = pos.c0; c < pos.c0 + 4; c++) {
        cells.push([r, c]);
      }
    }
    const grid = coordsToGrid(cells);
    grid[2][2] = true;
    return {
      id: `37-opt-${idx + 1}`,
      label: `አማራጭ ${idx + 1} (${pos.labelAm})`,
      description: `4×4 ሳጥን (16 ካሶች ከ F ጋር) - ${pos.labelAm}`,
      grid,
      shapeGroups: [
        { nameAm: '4×4 ሳጥን', nameEn: '4×4 Box', color: 'sky', cells },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

/**
 * RULE 38: 3 Disjoint 3x3 Triangles (All 20 Unique Combinations)
 */
export function generateRule38Variations(): GeneratedVariation[] {
  const triangles = getAll3x3Triangles();
  const seenGrids = new Set<string>();
  const raw: {
    t1: [number, number][];
    t2: [number, number][];
    t3: [number, number][];
    grid: boolean[][];
  }[] = [];

  for (let a = 0; a < triangles.length; a++) {
    for (let b = a + 1; b < triangles.length; b++) {
      if (!areDisjoint(triangles[a], triangles[b])) continue;
      for (let c = b + 1; c < triangles.length; c++) {
        if (!areDisjoint(triangles[a], triangles[b], triangles[c])) continue;
        const grid = coordsToGrid([...triangles[a], ...triangles[b], ...triangles[c]]);
        grid[2][2] = true;
        const key = gridKey(grid);
        if (seenGrids.has(key)) continue;
        seenGrids.add(key);
        raw.push({ t1: triangles[a], t2: triangles[b], t3: triangles[c], grid });
      }
    }
  }

  return raw.map((item, idx) => {
    const opt = idx + 1;
    return {
      id: `38-opt-${opt}`,
      label: `አማራጭ ${opt}`,
      description: `3 የማይገናኙ ትርያንግሎች - አማራጭ ${opt} ከ ${raw.length}`,
      grid: item.grid,
      shapeGroups: [
        { nameAm: 'ትርያንግል 1', nameEn: 'Triangle 1', color: 'sky', cells: item.t1 },
        { nameAm: 'ትርያንግል 2', nameEn: 'Triangle 2', color: 'amber', cells: item.t2 },
        { nameAm: 'ትርያንግል 3', nameEn: 'Triangle 3', color: 'rose', cells: item.t3 },
        { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'emerald', cells: [[2, 2]] },
      ],
    };
  });
}

