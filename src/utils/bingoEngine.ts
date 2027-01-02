import { BingoRulePattern, CartelaCard, ShapeGroup } from '../types/bingo';

/**
 * Deterministic seeded PRNG (Mulberry32) so that every Cartela ID from 1 to 70,000
 * always generates the exact same unique, valid 75-ball Bingo board!
 */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickUniqueNumbers(min: number, max: number, count: number, rng: () => number): number[] {
  const pool: number[] = [];
  for (let i = min; i <= max; i++) {
    pool.push(i);
  }
  const result: number[] = [];
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(rng() * pool.length);
    result.push(pool[idx]);
    pool.splice(idx, 1);
  }
  return result;
}

export function generateCartelaById(cartelaId: number): CartelaCard {
  const safeId = Math.max(1, Math.min(70000, Math.floor(cartelaId)));
  const rng = mulberry32(safeId * 98765 + 12345);

  const colB = pickUniqueNumbers(1, 15, 5, rng);
  const colI = pickUniqueNumbers(16, 30, 5, rng);
  const colN = pickUniqueNumbers(31, 45, 5, rng);
  const colG = pickUniqueNumbers(46, 60, 5, rng);
  const colO = pickUniqueNumbers(61, 75, 5, rng);

  const cols = [colB, colI, colN, colG, colO];
  const numbers: number[][] = Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 5 }, (__, c) => {
      if (r === 2 && c === 2) return 0; // FREE space
      return cols[c][r];
    })
  );

  const manualMarks: boolean[][] = Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 5 }, (__, c) => r === 2 && c === 2)
  );

  return {
    id: safeId,
    numbers,
    isRegistered: false,
    manualMarks,
  };
}

export function getLetterForBall(ball: number): 'B' | 'I' | 'N' | 'G' | 'O' {
  if (ball <= 15) return 'B';
  if (ball <= 30) return 'I';
  if (ball <= 45) return 'N';
  if (ball <= 60) return 'G';
  return 'O';
}

export interface StrictVerificationResult {
  isValid: boolean;
  winningCells: [number, number][];
  winningShapeGroups?: ShapeGroup[];
  missingNumbers: number[];
  lastBallIncluded: boolean;
  reasonAm: string;
  needsAdminVerification?: boolean;
  isPatternComplete?: boolean;
}

export const SHAPE_GROUP_COLOR_ORDER = [
  'sky',
  'amber',
  'rose',
  'purple',
  'emerald',
  'indigo',
  'pink',
] as const;

export function getShapeCellColorStyle(colorName?: string): {
  bg: string;
  text: string;
  border: string;
  boxShadow: string;
  dotBg: string;
} {
  switch (colorName) {
    case 'purple':
      return {
        bg: '#8b5cf6',
        text: '#ffffff',
        border: '#c4b5fd',
        boxShadow: '0 0 10px rgba(139, 92, 246, 0.65)',
        dotBg: '#8b5cf6',
      };
    case 'emerald':
      return {
        bg: '#10b981',
        text: '#052e16',
        border: '#6ee7b7',
        boxShadow: '0 0 10px rgba(16, 185, 129, 0.65)',
        dotBg: '#10b981',
      };
    case 'sky':
      return {
        bg: '#06b6d4',
        text: '#082f49',
        border: '#67e8f9',
        boxShadow: '0 0 10px rgba(6, 182, 212, 0.65)',
        dotBg: '#06b6d4',
      };
    case 'amber':
      return {
        bg: '#f59e0b',
        text: '#451a03',
        border: '#fde68a',
        boxShadow: '0 0 10px rgba(245, 158, 11, 0.65)',
        dotBg: '#f59e0b',
      };
    case 'rose':
      return {
        bg: '#f43f5e',
        text: '#ffffff',
        border: '#fda4af',
        boxShadow: '0 0 10px rgba(244, 63, 94, 0.65)',
        dotBg: '#f43f5e',
      };
    case 'indigo':
      return {
        bg: '#6366f1',
        text: '#ffffff',
        border: '#a5b4fc',
        boxShadow: '0 0 10px rgba(99, 102, 241, 0.65)',
        dotBg: '#6366f1',
      };
    case 'pink':
      return {
        bg: '#ec4899',
        text: '#ffffff',
        border: '#f9a8d4',
        boxShadow: '0 0 10px rgba(236, 72, 153, 0.65)',
        dotBg: '#ec4899',
      };
    default:
      return {
        bg: '#10b981',
        text: '#052e16',
        border: '#6ee7b7',
        boxShadow: '0 0 10px rgba(16, 185, 129, 0.65)',
        dotBg: '#10b981',
      };
  }
}

export function resolveWinnerShapeGroups(
  winner: {
    winningCells?: [number, number][];
    winningShapeGroups?: ShapeGroup[];
    patternTitle?: string;
  } | null | undefined,
  candidatePatterns?: BingoRulePattern[]
): ShapeGroup[] {
  if (!winner) return [];
  if (winner.winningShapeGroups && winner.winningShapeGroups.length > 0) {
    return winner.winningShapeGroups;
  }
  const cells = winner.winningCells || [];
  if (cells.length === 0) return [];

  const targetKeys = new Set(cells.map(([r, c]) => `${r},${c}`));
  if (candidatePatterns && candidatePatterns.length > 0) {
    for (const pat of candidatePatterns) {
      for (const v of pat.variations) {
        if (!v.shapeGroups || v.shapeGroups.length === 0) continue;
        const varKeys: string[] = [];
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 5; c++) {
            if (v.grid[r][c]) varKeys.push(`${r},${c}`);
          }
        }
        if (
          varKeys.length === targetKeys.size &&
          varKeys.every((k) => targetKeys.has(k))
        ) {
          return v.shapeGroups;
        }
      }
    }
  }

  return [
    {
      nameAm: winner.patternTitle || 'አሸናፊ ቅጥ',
      nameEn: winner.patternTitle || 'Winning Shape',
      color: 'emerald',
      cells,
    },
  ];
}

/**
 * Helper to check all complete lines on a 5x5 boolean board
 */
function getCompleteLines(marked: boolean[][]) {
  const rows: number[] = [];
  const cols: number[] = [];
  let diag1 = true;
  let diag2 = true;

  for (let r = 0; r < 5; r++) {
    if (marked[r].every(Boolean)) rows.push(r);
  }
  for (let c = 0; c < 5; c++) {
    let allCol = true;
    for (let r = 0; r < 5; r++) {
      if (!marked[r][c]) allCol = false;
    }
    if (allCol) cols.push(c);
  }
  for (let i = 0; i < 5; i++) {
    if (!marked[i][i]) diag1 = false;
    if (!marked[i][4 - i]) diag2 = false;
  }

  return { rows, cols, diag1, diag2 };
}

/**
 * Strict Bingo Verification according to Ethiopian Ezi Bingo rules:
 * Rule 1: 4 corners do NOT count as a line.
 * Rule 2: Even if a cartela completes the pattern, the LAST CALLED NUMBER (activeBall)
 *         MUST be part of the winning pattern cells! Otherwise it is invalid and blocked.
 * Rule 3: Central FREE space (2,2) is always marked and included.
 */
export function verifyCartelaBingo(
  cartela: CartelaCard,
  calledBalls: number[],
  activeBall: number | null,
  rulePattern: BingoRulePattern
): StrictVerificationResult {
  const effectiveActiveBall =
    activeBall ?? (calledBalls.length > 0 ? calledBalls[calledBalls.length - 1] : null);

  if (!effectiveActiveBall || calledBalls.length === 0) {
    return {
      isValid: false,
      winningCells: [],
      missingNumbers: [],
      lastBallIncluded: false,
      reasonAm: 'ገና ምንም የወጣ ቁጥር የለም! ካርቴላው ታግዷል።',
    };
  }

  const calledSet = new Set(calledBalls.map(Number));
  if (effectiveActiveBall !== null && Number(effectiveActiveBall) > 0) {
    calledSet.add(Number(effectiveActiveBall));
  }

  // Marked matrix based on called balls (plus FREE space at 2,2)
  const marked: boolean[][] = Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 5 }, (__, c) => {
      if (r === 2 && c === 2) return true;
      const cellNum = Number(cartela.numbers[r][c]);
      return calledSet.has(cellNum);
    })
  );

  // Check if any valid candidate pattern for this rule is satisfied
  interface CandidateEntry {
    coords: [number, number][];
    shapeGroups: ShapeGroup[];
  }
  const candidateEntries: CandidateEntry[] = [];

  const { rows, cols, diag1, diag2 } = getCompleteLines(marked);

  const isFastRule = Boolean(
    rulePattern.isFastBingo ||
      rulePattern.code === 'FAST_ONE_LINE_AND_FOUR_CORNERS' ||
      rulePattern.code === 'FAST_ONE_LINE_OR_FOUR_CORNERS'
  );

  // 1. Check all explicit variations in rulePattern first (these already contain exact per-shape shapeGroups)
  if (rulePattern.variations && rulePattern.variations.length > 0) {
    for (const v of rulePattern.variations) {
      const coords: [number, number][] = [];
      let allMarked = true;
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (v.grid[r][c]) {
            coords.push([r, c]);
            if (!marked[r][c]) {
              allMarked = false;
            }
          }
        }
      }
      if (allMarked && coords.length > 0) {
        const groups: ShapeGroup[] =
          v.shapeGroups && v.shapeGroups.length > 0
            ? v.shapeGroups
            : [
                {
                  nameAm: v.label || rulePattern.titleAm,
                  nameEn: v.label || rulePattern.titleEn,
                  color: 'emerald',
                  cells: coords,
                },
              ];
        candidateEntries.push({ coords, shapeGroups: groups });
      }
    }
  }

  // 2. Also check mathematical rules for line-based and box-based rules with per-shape color groups
  const coordsContainActiveBall = (coords: [number, number][]): boolean =>
    effectiveActiveBall !== null &&
    coords.some(
      ([r, c]) => !(r === 2 && c === 2) && Number(cartela.numbers[r][c]) === Number(effectiveActiveBall)
    );

  const mergeUniqueCoords = (groups: [number, number][][]): [number, number][] => {
    const set = new Set<string>();
    const res: [number, number][] = [];
    for (const grp of groups) {
      for (const [r, c] of grp) {
        const k = `${r},${c}`;
        if (!set.has(k)) {
          set.add(k);
          res.push([r, c]);
        }
      }
    }
    return res;
  };

  const colNames = ['B', 'I', 'N', 'G', 'O'];
  type LineEntry = { nameAm: string; nameEn: string; cells: [number, number][] };

  const buildRowLine = (r: number): LineEntry => ({
    nameAm: `ረድፍ ${r + 1}`,
    nameEn: `Row ${r + 1}`,
    cells: [0, 1, 2, 3, 4].map((c) => [r, c] as [number, number]),
  });

  const buildColLine = (c: number): LineEntry => ({
    nameAm: `አምድ ${colNames[c]}`,
    nameEn: `Col ${colNames[c]}`,
    cells: [0, 1, 2, 3, 4].map((r) => [r, c] as [number, number]),
  });

  const buildDiag1Line = (): LineEntry => ({
    nameAm: 'ዋና ዲያጎናል',
    nameEn: 'Main Diagonal',
    cells: [0, 1, 2, 3, 4].map((i) => [i, i] as [number, number]),
  });

  const buildDiag2Line = (): LineEntry => ({
    nameAm: 'ተቃራኒ ዲያጎናል',
    nameEn: 'Anti Diagonal',
    cells: [0, 1, 2, 3, 4].map((i) => [i, 4 - i] as [number, number]),
  });

  const prioritizeLinesWithActiveBall = (lines: LineEntry[]): LineEntry[] => {
    return [...lines].sort((a, b) => {
      const aHas = coordsContainActiveBall(a.cells) ? 0 : 1;
      const bHas = coordsContainActiveBall(b.cells) ? 0 : 1;
      return aHas - bHas;
    });
  };

  const makeLineCandidate = (lines: LineEntry[]): CandidateEntry => {
    const shapeGroups: ShapeGroup[] = lines.map((line, idx) => ({
      nameAm: line.nameAm,
      nameEn: line.nameEn,
      color: SHAPE_GROUP_COLOR_ORDER[idx % SHAPE_GROUP_COLOR_ORDER.length],
      cells: line.cells,
    }));
    const coords = mergeUniqueCoords(lines.map((l) => l.cells));
    return { coords, shapeGroups };
  };

  // Find all completed 2x2 boxes on the 5x5 grid
  const completedBoxes: { r: number; c: number; cells: [number, number][] }[] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (marked[r][c] && marked[r][c + 1] && marked[r + 1][c] && marked[r + 1][c + 1]) {
        completedBoxes.push({
          r,
          c,
          cells: [
            [r, c],
            [r, c + 1],
            [r + 1, c],
            [r + 1, c + 1],
          ],
        });
      }
    }
  }

  const nonOverlappingBoxesEntries = (
    boxes: { r: number; c: number; cells: [number, number][] }[],
    count: number
  ): CandidateEntry[] => {
    const results: CandidateEntry[] = [];
    const boxColors = ['purple', 'emerald', 'sky', 'rose'];
    const backtrack = (
      startIdx: number,
      chosen: { r: number; c: number; cells: [number, number][] }[],
      usedKeys: Set<string>
    ) => {
      if (chosen.length === count) {
        const merged: [number, number][] = [];
        const shapeGroups: ShapeGroup[] = chosen.map((b, idx) => {
          merged.push(...b.cells);
          return {
            nameAm: `ስኴር ${idx + 1}`,
            nameEn: `Square ${idx + 1}`,
            color: boxColors[idx % boxColors.length],
            cells: b.cells,
          };
        });
        shapeGroups.push({
          nameAm: 'F ነፃ ካስ',
          nameEn: 'Free Center',
          color: 'amber',
          cells: [[2, 2]],
        });
        results.push({ coords: merged, shapeGroups });
        return;
      }
      for (let i = startIdx; i < boxes.length; i++) {
        const b = boxes[i];
        const overlaps = b.cells.some(([r, c]) => usedKeys.has(`${r},${c}`));
        if (!overlaps) {
          const nextKeys = new Set(usedKeys);
          b.cells.forEach(([r, c]) => nextKeys.add(`${r},${c}`));
          backtrack(i + 1, [...chosen, b], nextKeys);
        }
      }
    };
    backtrack(0, [], new Set());
    return results;
  };

  // Find all completed 2x3 and 3x2 boxes on the 5x5 grid
  const completed2x3Boxes: { cells: [number, number][] }[] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      if (
        marked[r][c] && marked[r][c + 1] && marked[r][c + 2] &&
        marked[r + 1][c] && marked[r + 1][c + 1] && marked[r + 1][c + 2]
      ) {
        completed2x3Boxes.push({
          cells: [
            [r, c], [r, c + 1], [r, c + 2],
            [r + 1, c], [r + 1, c + 1], [r + 1, c + 2],
          ],
        });
      }
    }
  }
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      if (
        marked[r][c] && marked[r][c + 1] &&
        marked[r + 1][c] && marked[r + 1][c + 1] &&
        marked[r + 2][c] && marked[r + 2][c + 1]
      ) {
        completed2x3Boxes.push({
          cells: [
            [r, c], [r, c + 1],
            [r + 1, c], [r + 1, c + 1],
            [r + 2, c], [r + 2, c + 1],
          ],
        });
      }
    }
  }

  const findDisjointRectPairs = (items: { cells: [number, number][] }[]): CandidateEntry[] => {
    const pairs: CandidateEntry[] = [];
    for (let i = 0; i < items.length; i++) {
      const setA = new Set(items[i].cells.map(([r, c]) => `${r},${c}`));
      for (let j = i + 1; j < items.length; j++) {
        const overlaps = items[j].cells.some(([r, c]) => setA.has(`${r},${c}`));
        if (!overlaps) {
          pairs.push({
            coords: [...items[i].cells, ...items[j].cells],
            shapeGroups: [
              { nameAm: 'ሬክታንግል 1', nameEn: 'Rectangle 1', color: 'purple', cells: items[i].cells },
              { nameAm: 'ሬክታንግል 2', nameEn: 'Rectangle 2', color: 'emerald', cells: items[j].cells },
              { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
            ],
          });
        }
      }
    }
    return pairs;
  };

  if (isFastRule) {
    // Fast Bingo Rule: ANY 1 completed line OR all 4 corners ([0,0], [0,4], [4,0], [4,4])
    rows.forEach((r) => candidateEntries.push(makeLineCandidate([buildRowLine(r)])));
    cols.forEach((c) => candidateEntries.push(makeLineCandidate([buildColLine(c)])));
    if (diag1) candidateEntries.push(makeLineCandidate([buildDiag1Line()]));
    if (diag2) candidateEntries.push(makeLineCandidate([buildDiag2Line()]));
    if (marked[0][0] && marked[0][4] && marked[4][0] && marked[4][4]) {
      const cornerCells: [number, number][] = [[0, 0], [0, 4], [4, 0], [4, 4]];
      candidateEntries.push({
        coords: cornerCells,
        shapeGroups: [
          { nameAm: '4ቱ ማዕዘን ካስ', nameEn: '4 Corners', color: 'amber', cells: cornerCells },
        ],
      });
    }
  } else if (rulePattern.code === 'TWO_2X3_DISJOINT') {
    candidateEntries.push(...findDisjointRectPairs(completed2x3Boxes));
  } else if (rulePattern.code === 'FOUR_2X2_DISJOINT') {
    candidateEntries.push(...nonOverlappingBoxesEntries(completedBoxes, 4));
  } else if (rulePattern.code === 'TWO_PARALLEL_LINES') {
    for (let i = 0; i < rows.length; i++) {
      for (let j = i + 1; j < rows.length; j++) {
        candidateEntries.push(makeLineCandidate([buildRowLine(rows[i]), buildRowLine(rows[j])]));
      }
    }
    for (let i = 0; i < cols.length; i++) {
      for (let j = i + 1; j < cols.length; j++) {
        candidateEntries.push(makeLineCandidate([buildColLine(cols[i]), buildColLine(cols[j])]));
      }
    }
    if (diag1 && diag2) {
      candidateEntries.push(makeLineCandidate([buildDiag1Line(), buildDiag2Line()]));
    }
  } else if (rulePattern.code === 'THREE_PARALLEL_LINES') {
    if (rows.length >= 3) {
      const chosenRows = prioritizeLinesWithActiveBall(rows.map(buildRowLine)).slice(0, 3);
      candidateEntries.push(makeLineCandidate(chosenRows));
    }
    if (cols.length >= 3) {
      const chosenCols = prioritizeLinesWithActiveBall(cols.map(buildColLine)).slice(0, 3);
      candidateEntries.push(makeLineCandidate(chosenCols));
    }
  } else if (rulePattern.code === 'BIG_LETTER_X_STAR' || rulePattern.code === 'LETTER_X' || rulePattern.code === 'BIG_X') {
    if (diag1 && diag2) {
      candidateEntries.push(makeLineCandidate([buildDiag1Line(), buildDiag2Line()]));
    }
  } else if (rulePattern.code === 'BIG_LETTER_O_FRAME') {
    if (marked[0].every(Boolean) && marked[4].every(Boolean) && [0, 1, 2, 3, 4].every((r) => marked[r][0] && marked[r][4])) {
      const frameCells: [number, number][] = [];
      for (let c = 0; c < 5; c++) {
        frameCells.push([0, c], [4, c]);
      }
      for (let r = 1; r < 4; r++) {
        frameCells.push([r, 0], [r, 4]);
      }
      candidateEntries.push({
        coords: frameCells,
        shapeGroups: [
          { nameAm: 'የውጭ O ፍሬም', nameEn: 'Outer Frame', color: 'emerald', cells: frameCells },
          { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
        ],
      });
    }
  } else if (rulePattern.code === 'FOUR_CORNERS_CENTER') {
    if (marked[0][0] && marked[0][4] && marked[4][0] && marked[4][4] && marked[2][2]) {
      candidateEntries.push({
        coords: [[0, 0], [0, 4], [4, 0], [4, 4], [2, 2]],
        shapeGroups: [
          { nameAm: '4 ማዕዘናት', nameEn: '4 Corners', color: 'emerald', cells: [[0, 0], [0, 4], [4, 0], [4, 4]] },
          { nameAm: 'F ነፃ ካስ', nameEn: 'Free Center', color: 'amber', cells: [[2, 2]] },
        ],
      });
    }
  } else if (rulePattern.code === 'FIVE_LINES_NO_DIAG') {
    if (rows.length + cols.length >= 5) {
      const allNoDiag = prioritizeLinesWithActiveBall([
        ...rows.map(buildRowLine),
        ...cols.map(buildColLine),
      ]).slice(0, 5);
      candidateEntries.push(makeLineCandidate(allNoDiag));
    }
  } else if (rulePattern.code === 'TWO_V_TWO_H_ONE_D') {
    if (rows.length >= 2 && cols.length >= 2 && (diag1 || diag2)) {
      const chosenRows = prioritizeLinesWithActiveBall(rows.map(buildRowLine)).slice(0, 2);
      const chosenCols = prioritizeLinesWithActiveBall(cols.map(buildColLine)).slice(0, 2);
      const diagChoices: LineEntry[] = [];
      if (diag1) diagChoices.push(buildDiag1Line());
      if (diag2) diagChoices.push(buildDiag2Line());
      const chosenDiag = prioritizeLinesWithActiveBall(diagChoices)[0];
      candidateEntries.push(makeLineCandidate([...chosenRows, ...chosenCols, chosenDiag]));
    }
  } else if (rulePattern.code === 'FOUR_LINES_NO_FREE') {
    const noFreeRows = rows.filter((r) => r !== 2);
    const noFreeCols = cols.filter((c) => c !== 2);
    if (noFreeRows.length + noFreeCols.length >= 4) {
      const chosen = prioritizeLinesWithActiveBall([
        ...noFreeRows.map(buildRowLine),
        ...noFreeCols.map(buildColLine),
      ]).slice(0, 4);
      candidateEntries.push(makeLineCandidate(chosen));
    }
  } else if (
    rulePattern.code === 'FIVE_LINES_ANY' ||
    rulePattern.code === 'SIX_LINES_ANY' ||
    rulePattern.code === 'SEVEN_LINES_ANY'
  ) {
    const needed =
      rulePattern.code === 'SEVEN_LINES_ANY' ? 7 : rulePattern.code === 'SIX_LINES_ANY' ? 6 : 5;
    const allLines = [
      ...rows.map(buildRowLine),
      ...cols.map(buildColLine),
      ...(diag1 ? [buildDiag1Line()] : []),
      ...(diag2 ? [buildDiag2Line()] : []),
    ];
    if (allLines.length >= needed) {
      candidateEntries.push(makeLineCandidate(prioritizeLinesWithActiveBall(allLines).slice(0, needed)));
    }
  } else if (rulePattern.code === 'FULL_HOUSE' || rulePattern.code === 'FULL_HOUSE_BLACKOUT') {
    let allCovered = true;
    const allCells: [number, number][] = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        allCells.push([r, c]);
        if (!marked[r][c]) allCovered = false;
      }
    }
    if (allCovered) {
      candidateEntries.push({
        coords: allCells,
        shapeGroups: [{ nameAm: 'ሙሉ ቤት (25 ካስ)', nameEn: 'Full House', color: 'emerald', cells: allCells }],
      });
    }
  }

  // If we found at least one completed pattern variation:
  // In Liyu Bingo (Regular Bingo): active number በሰራው ቢንጎ ውስጥ መኖር ግድ ነው!
  // In Fast Bingo: completed 1 line OR 4 corners wins immediately.
  if (candidateEntries.length > 0) {
    if (!isFastRule) {
      if (effectiveActiveBall === null) {
        return {
          isValid: false,
          winningCells: [],
          winningShapeGroups: [],
          missingNumbers: [],
          lastBallIncluded: false,
          reasonAm: 'የተሳሳተ ቢንጎ! የወጣው ቁጥር (Active Number) ገና አልተመዘገበም። በልዩ ቢንጎ Active Number በሰራው ቢንጎ ውስጥ መኖር ግድ ነው!',
        };
      }
      const withActiveBall = candidateEntries.find((entry) => coordsContainActiveBall(entry.coords));
      if (withActiveBall) {
        return {
          isValid: true,
          winningCells: withActiveBall.coords,
          winningShapeGroups: withActiveBall.shapeGroups,
          missingNumbers: [],
          lastBallIncluded: true,
          reasonAm: 'ትክክለኛ ቢንጎ! እንኳን ደስ አለዎት!',
        };
      }

      // Strict Liyu Bingo requirement: Active Number MUST be inside the completed winning pattern!
      return {
        isValid: false,
        needsAdminVerification: false,
        isPatternComplete: false,
        winningCells: [],
        winningShapeGroups: [],
        missingNumbers: [effectiveActiveBall],
        lastBallIncluded: false,
        reasonAm: `የተሳሳተ ቢንጎ! በልዩ ቢንጎ Active Number (${effectiveActiveBall}) በሰራው ቢንጎ ውስጥ መኖር ግድ ነው። ካርቴላ #${cartela.id} ታግዷል!`,
      };
    } else {
      // In Fast Bingo:
      const withActiveBall = candidateEntries.find((entry) => coordsContainActiveBall(entry.coords));
      const chosenPattern = withActiveBall || candidateEntries[0];
      return {
        isValid: true,
        winningCells: chosenPattern.coords,
        winningShapeGroups: chosenPattern.shapeGroups,
        missingNumbers: [],
        lastBallIncluded: Boolean(withActiveBall),
        reasonAm: 'ትክክለኛ ቢንጎ! እንኳን ደስ አለዎት!',
      };
    }
  }

  // Pattern is NOT completed: find the closest variation and list missing numbers
  let bestMissing: number[] = [];
  for (const v of rulePattern.variations) {
    const missing: number[] = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (v.grid[r][c] && !marked[r][c]) {
          missing.push(cartela.numbers[r][c]);
        }
      }
    }
    if (bestMissing.length === 0 || missing.length < bestMissing.length) {
      bestMissing = missing;
    }
  }

  return {
    isValid: false,
    winningCells: [],
    winningShapeGroups: [],
    missingNumbers: bestMissing,
    lastBallIncluded: false,
    reasonAm: `የተሳሳተ ቢንጎ! ቅጡ አልተሟላም (${bestMissing.length} ቁጥሮች ይቀራሉ፦ ${bestMissing.slice(0, 6).join(', ')})። ካርቴላ #${cartela.id} በራስ-ሰር ታግዷል።`,
  };
}

/**
 * Computes sorting metrics for a Cartela based on currently marked/called numbers:
 * - completedLines: number of complete rows, columns, and diagonals (plus near-complete lines weight)
 * - calledCount: total marked numbers on the cartela (including FREE)
 * - completedSquares: number of complete 2x2 squares on the cartela (plus 3/4 square progress weight)
 */
export function getCartelaSortMetrics(
  cartela: CartelaCard,
  calledBalls: number[],
  autoDaub: boolean
) {
  const calledSet = new Set(calledBalls);
  const marked: boolean[][] = Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 5 }, (__, c) => {
      if (r === 2 && c === 2) return true;
      return autoDaub
        ? calledSet.has(cartela.numbers[r][c]) || cartela.manualMarks[r][c]
        : cartela.manualMarks[r][c];
    })
  );

  // 1. Total Marked/Called count
  let calledCount = 0;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (marked[r][c]) calledCount++;
    }
  }

  // 2. Line score (complete lines * 100 + 4-in-a-line * 10 + calledCount)
  const { rows, cols, diag1, diag2 } = getCompleteLines(marked);
  const completeLinesCount =
    rows.length + cols.length + (diag1 ? 1 : 0) + (diag2 ? 1 : 0);

  let nearLinesCount = 0;
  for (let r = 0; r < 5; r++) {
    if (marked[r].filter(Boolean).length === 4) nearLinesCount++;
  }
  for (let c = 0; c < 5; c++) {
    let colHits = 0;
    for (let r = 0; r < 5; r++) if (marked[r][c]) colHits++;
    if (colHits === 4) nearLinesCount++;
  }

  const lineScore = completeLinesCount * 100 + nearLinesCount * 15 + calledCount;

  // 3. 2x2 Square score (complete 2x2 squares * 100 + 3-of-4 squares * 10 + calledCount)
  let completeSquares = 0;
  let nearSquares = 0;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const hits =
        (marked[r][c] ? 1 : 0) +
        (marked[r][c + 1] ? 1 : 0) +
        (marked[r + 1][c] ? 1 : 0) +
        (marked[r + 1][c + 1] ? 1 : 0);
      if (hits === 4) completeSquares++;
      else if (hits === 3) nearSquares++;
    }
  }

  const squareScore = completeSquares * 100 + nearSquares * 15 + calledCount;

  // 4. 4-Corners & Combined Fast Bingo score (ANY 1 line OR 4 corners)
  const cornerHits =
    (marked[0][0] ? 1 : 0) +
    (marked[0][4] ? 1 : 0) +
    (marked[4][0] ? 1 : 0) +
    (marked[4][4] ? 1 : 0);
  const cornerScore = (cornerHits === 4 ? 100 : cornerHits === 3 ? 25 : cornerHits * 5) + calledCount;
  const hasFastWin = completeLinesCount >= 1 || cornerHits === 4;
  const fastScore = (hasFastWin ? 1000 : 0) + Math.max(lineScore, cornerScore);

  return {
    calledCount,
    completeLinesCount,
    lineScore,
    completeSquares,
    squareScore,
    cornerHits,
    cornerScore,
    fastScore,
  };
}

/**
 * Counts complete 2x2 squares anywhere on the 5x5 cartela
 */
export function countCompletedSquares(marked: boolean[][]): number {
  let count = 0;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (marked[r][c] && marked[r][c + 1] && marked[r + 1][c] && marked[r + 1][c + 1]) {
        count++;
      }
    }
  }
  return count;
}

/**
 * Counts complete 3x2 or 2x3 rectangles anywhere on the 5x5 cartela
 */
export function countCompletedRectangles(marked: boolean[][]): number {
  let count = 0;
  // 3 rows x 2 cols
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      if (
        marked[r][c] && marked[r][c + 1] &&
        marked[r + 1][c] && marked[r + 1][c + 1] &&
        marked[r + 2][c] && marked[r + 2][c + 1]
      ) {
        count++;
      }
    }
  }
  // 2 rows x 3 cols
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      if (
        marked[r][c] && marked[r][c + 1] && marked[r][c + 2] &&
        marked[r + 1][c] && marked[r + 1][c + 1] && marked[r + 1][c + 2]
      ) {
        count++;
      }
    }
  }
  return count;
}

/**
 * Counts complete 3x3 + (cross/plus) shapes anywhere on the 5x5 cartela
 */
export function countCompletedCrosses(marked: boolean[][]): number {
  let count = 0;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (
        marked[r][c + 1] &&
        marked[r + 1][c] && marked[r + 1][c + 1] && marked[r + 1][c + 2] &&
        marked[r + 2][c + 1]
      ) {
        count++;
      }
    }
  }
  return count;
}

/**
 * Counts complete 3x3 T-shapes anywhere on the 5x5 cartela (all 4 orientations, unique shapes)
 */
export function countCompletedTShapes(marked: boolean[][]): number {
  const markedMask = gridToBitmask(marked);
  return SMALL_T_MASKS.filter((m) => (markedMask & m) === m).length;
}

/**
 * Helper to get the 5x5 marked boolean matrix
 */
export function getMarkedMatrix(
  cartela: CartelaCard,
  calledBalls: number[],
  autoDaub: boolean
): boolean[][] {
  const calledSet = new Set(calledBalls);
  return Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 5 }, (__, c) => {
      if (r === 2 && c === 2) return true; // FREE space
      return autoDaub
        ? calledSet.has(cartela.numbers[r][c]) || cartela.manualMarks[r][c]
        : cartela.manualMarks[r][c];
    })
  );
}

// ============================================================================
// Bitmask Shape Geometry & Exact Disjoint Component Progress Solver (Rules 1-38)
// ============================================================================

function coordsToBitmask(coords: [number, number][]): number {
  let mask = 0;
  for (const [r, c] of coords) {
    if (r >= 0 && r < 5 && c >= 0 && c < 5) {
      mask |= 1 << (r * 5 + c);
    }
  }
  return mask;
}

function gridToBitmask(marked: boolean[][]): number {
  let mask = 0;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (marked[r]?.[c]) {
        mask |= 1 << (r * 5 + c);
      }
    }
  }
  return mask;
}

function popcount25(mask: number): number {
  let n = mask;
  let c = 0;
  while (n !== 0) {
    n &= n - 1;
    c++;
  }
  return c;
}

function dedupeMasks(masks: number[]): number[] {
  return Array.from(new Set(masks));
}

const FREE_CENTER_BIT = 1 << (2 * 5 + 2);
const OUTER_CORNER_MASKS: number[] = [
  1 << (0 * 5 + 0),
  1 << (0 * 5 + 4),
  1 << (4 * 5 + 0),
  1 << (4 * 5 + 4),
];
const ALL_OUTER_CORNERS_MASK = OUTER_CORNER_MASKS.reduce((a, b) => a | b, 0);

const SQUARE_2X2_MASKS: number[] = (() => {
  const list: number[] = [];
  for (let r = 0; r <= 3; r++) {
    for (let c = 0; c <= 3; c++) {
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]]));
    }
  }
  return list;
})();

const SQUARE_2X2_NO_CORNERS_MASKS: number[] = SQUARE_2X2_MASKS.filter(
  (m) => (m & ALL_OUTER_CORNERS_MASK) === 0
);

const RECT_2X3_MASKS: number[] = (() => {
  const list: number[] = [];
  for (let r = 0; r <= 3; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r, c + 2], [r + 1, c], [r + 1, c + 1], [r + 1, c + 2]]));
    }
  }
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 3; c++) {
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1], [r + 2, c], [r + 2, c + 1]]));
    }
  }
  return list;
})();

const SMALL_CROSS_MASKS: number[] = (() => {
  const list: number[] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push(coordsToBitmask([[r, c + 1], [r + 1, c], [r + 1, c + 1], [r + 1, c + 2], [r + 2, c + 1]]));
    }
  }
  return list;
})();

const SMALL_H_MASKS: number[] = (() => {
  const list: number[] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push(coordsToBitmask([[r, c], [r + 1, c], [r + 2, c], [r, c + 2], [r + 1, c + 2], [r + 2, c + 2], [r + 1, c + 1]]));
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r, c + 2], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2], [r + 1, c + 1]]));
    }
  }
  return dedupeMasks(list);
})();

const SMALL_T_MASKS: number[] = (() => {
  const list: number[] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r, c + 2], [r + 1, c + 1], [r + 2, c + 1]]));
      list.push(coordsToBitmask([[r + 2, c], [r + 2, c + 1], [r + 2, c + 2], [r + 1, c + 1], [r, c + 1]]));
      list.push(coordsToBitmask([[r, c], [r + 1, c], [r + 2, c], [r + 1, c + 1], [r + 1, c + 2]]));
      list.push(coordsToBitmask([[r, c + 2], [r + 1, c + 2], [r + 2, c + 2], [r + 1, c + 1], [r + 1, c]]));
    }
  }
  return dedupeMasks(list);
})();

const TRIANGLE_3X3_MASKS: number[] = (() => {
  const list: number[] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r, c + 2], [r + 1, c], [r + 1, c + 1], [r + 2, c]]));
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r, c + 2], [r + 1, c + 1], [r + 1, c + 2], [r + 2, c + 2]]));
      list.push(coordsToBitmask([[r, c], [r + 1, c], [r + 1, c + 1], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2]]));
      list.push(coordsToBitmask([[r, c + 2], [r + 1, c + 1], [r + 1, c + 2], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2]]));
    }
  }
  return dedupeMasks(list);
})();

const SMALL_U_MASKS: number[] = (() => {
  const list: number[] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push(coordsToBitmask([[r, c], [r + 1, c], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2], [r + 1, c + 2], [r, c + 2]]));
      list.push(coordsToBitmask([[r + 2, c], [r + 1, c], [r, c], [r, c + 1], [r, c + 2], [r + 1, c + 2], [r + 2, c + 2]]));
      list.push(coordsToBitmask([[r, c + 2], [r, c + 1], [r, c], [r + 1, c], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2]]));
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r, c + 2], [r + 1, c + 2], [r + 2, c + 2], [r + 2, c + 1], [r + 2, c]]));
    }
  }
  return dedupeMasks(list);
})();

const SMALL_L_MASKS: number[] = (() => {
  const list: number[] = [];
  for (let r = 0; r <= 2; r++) {
    for (let c = 0; c <= 2; c++) {
      list.push(coordsToBitmask([[r, c], [r + 1, c], [r + 2, c], [r + 2, c + 1], [r + 2, c + 2]]));
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r, c + 2], [r + 1, c], [r + 2, c]]));
      list.push(coordsToBitmask([[r, c], [r, c + 1], [r, c + 2], [r + 1, c + 2], [r + 2, c + 2]]));
      list.push(coordsToBitmask([[r, c + 2], [r + 1, c + 2], [r + 2, c + 2], [r + 2, c], [r + 2, c + 1]]));
    }
  }
  return dedupeMasks(list);
})();

const BIG_Y_MASKS: number[] = [
  coordsToBitmask([[0, 0], [1, 1], [0, 4], [1, 3], [2, 2], [3, 2], [4, 2]]),
  coordsToBitmask([[0, 2], [1, 2], [2, 2], [3, 1], [4, 0], [3, 3], [4, 4]]),
  coordsToBitmask([[0, 0], [1, 1], [4, 0], [3, 1], [2, 2], [2, 3], [2, 4]]),
  coordsToBitmask([[0, 4], [1, 3], [4, 4], [3, 3], [2, 2], [2, 1], [2, 0]]),
];

const BOX_4X4_MASKS: number[] = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
].map(([r0, c0]) => {
  const cells: [number, number][] = [];
  for (let r = r0; r < r0 + 4; r++) {
    for (let c = c0; c < c0 + 4; c++) {
      cells.push([r, c]);
    }
  }
  return coordsToBitmask(cells);
});

const STAR_8_MASK = coordsToBitmask([
  [0, 0], [0, 2], [0, 4],
  [1, 1], [1, 2], [1, 3],
  [2, 0], [2, 1], [2, 2], [2, 3], [2, 4],
  [3, 1], [3, 2], [3, 3],
  [4, 0], [4, 2], [4, 4],
]);

const BIG_CROSS_MASK = coordsToBitmask([
  [2, 0], [2, 1], [2, 2], [2, 3], [2, 4],
  [0, 2], [1, 2], [3, 2], [4, 2],
]);

/**
 * Maximum number of mutually disjoint completed shape instances from candidate masks
 */
function maxDisjointShapeCount(
  markedMask: number,
  candidateMasks: number[],
  maxCap?: number
): number {
  const completed = candidateMasks.filter((m) => (markedMask & m) === m);
  if (completed.length === 0) return 0;
  if (completed.length === 1) return maxCap === 0 ? 0 : 1;

  const cap = maxCap ?? completed.length;
  let best = 0;

  function dfs(idx: number, usedMask: number, count: number) {
    if (count > best) best = count;
    if (best >= cap) return;
    if (count + (completed.length - idx) <= best) return;

    for (let i = idx; i < completed.length; i++) {
      const m = completed[i];
      if ((usedMask & m) === 0) {
        dfs(i + 1, usedMask | m, count + 1);
        if (best >= cap) return;
      }
    }
  }

  dfs(0, 0, 0);
  return best;
}

interface DisjointComponentSpec {
  tag: string;
  masks: number[];
  target: number;
}

/**
 * Finds the best mutually disjoint progress counts across multiple component types.
 * Prioritizes:
 * 1. Meeting all component targets simultaneously (winning configuration)
 * 2. Total completed components across groups
 * 3. Total covered distinct cells (prevents a 6-cell Triangle from being broken just to claim a 1-cell Corner)
 */
function solveDisjointComponentCounts(
  markedMask: number,
  specs: DisjointComponentSpec[]
): number[] {
  const groups = specs.map((spec) => {
    const completed = spec.masks.filter((m) => (markedMask & m) === m);
    const cellWeight = spec.masks.length > 0 ? popcount25(spec.masks[0]) : 1;
    return {
      tag: spec.tag,
      target: spec.target,
      completed,
      cellWeight,
    };
  });

  const currentCounts = new Array<number>(groups.length).fill(0);
  let bestCounts = new Array<number>(groups.length).fill(0);
  let bestScore = -1;
  const totalTarget = groups.reduce((acc, g) => acc + g.target, 0);

  function evaluateScore(counts: number[], cellsCovered: number): number {
    const totalCount = counts.reduce((a, b) => a + b, 0);
    const allMet = counts.every((c, i) => c >= groups[i].target) ? 1 : 0;
    return allMet * 1_000_000 + totalCount * 1_000 + cellsCovered;
  }

  function dfs(groupIdx: number, startIdx: number, usedMask: number, cellsCovered: number) {
    const score = evaluateScore(currentCounts, cellsCovered);
    if (score > bestScore) {
      bestScore = score;
      bestCounts = [...currentCounts];
      if (score >= 1_000_000 + totalTarget * 1_000) return;
    }

    if (groupIdx >= groups.length) return;
    const g = groups[groupIdx];

    // Upper bound prune: maximum remaining components we could possibly add
    const maxExtraHere = Math.min(g.target - currentCounts[groupIdx], g.completed.length - startIdx);
    let maxPossibleExtra = Math.max(0, maxExtraHere);
    for (let gi = groupIdx + 1; gi < groups.length; gi++) {
      maxPossibleExtra += Math.min(groups[gi].target, groups[gi].completed.length);
    }
    const curTotal = currentCounts.reduce((a, b) => a + b, 0);
    if (bestScore >= 1_000_000 && curTotal + maxPossibleExtra < totalTarget) return;

    // Option 1: pick one more shape in current group if below target
    if (currentCounts[groupIdx] < g.target) {
      for (let i = startIdx; i < g.completed.length; i++) {
        const m = g.completed[i];
        if ((usedMask & m) === 0) {
          currentCounts[groupIdx]++;
          dfs(groupIdx, i + 1, usedMask | m, cellsCovered + popcount25(m));
          currentCounts[groupIdx]--;
          if (bestScore >= 1_000_000 + totalTarget * 1_000) return;
        }
      }
    }

    // Option 2: move to next group
    if (groupIdx + 1 < groups.length) {
      dfs(groupIdx + 1, 0, usedMask, cellsCovered);
    }
  }

  dfs(0, 0, 0, 0);
  return bestCounts;
}

// Additional pattern counting helpers for the 11 categories & short codes
export function countHorizontalLines(marked: boolean[][]): number {
  let count = 0;
  for (let r = 0; r < 5; r++) {
    if (marked[r].every(Boolean)) count++;
  }
  return count;
}

export function countHorizontalTouchingFree(marked: boolean[][]): number {
  return marked[2].every(Boolean) ? 1 : 0;
}

export function countHorizontalNotTouchingFree(marked: boolean[][]): number {
  let count = 0;
  for (const r of [0, 1, 3, 4]) {
    if (marked[r].every(Boolean)) count++;
  }
  return count;
}

export function countVerticalLines(marked: boolean[][]): number {
  let count = 0;
  for (let c = 0; c < 5; c++) {
    if (marked.every((row) => row[c])) count++;
  }
  return count;
}

export function countVerticalTouchingFree(marked: boolean[][]): number {
  return marked.every((row) => row[2]) ? 1 : 0;
}

export function countVerticalNotTouchingFree(marked: boolean[][]): number {
  let count = 0;
  for (const c of [0, 1, 3, 4]) {
    if (marked.every((row) => row[c])) count++;
  }
  return count;
}

export function countDiagonalLines(marked: boolean[][]): number {
  let count = 0;
  if ([0, 1, 2, 3, 4].every((i) => marked[i][i])) count++;
  if ([0, 1, 2, 3, 4].every((i) => marked[i][4 - i])) count++;
  return count;
}

export function countAllLines(marked: boolean[][]): number {
  return countHorizontalLines(marked) + countVerticalLines(marked) + countDiagonalLines(marked);
}

export function countLinesTouchingFree(marked: boolean[][]): number {
  return countHorizontalTouchingFree(marked) + countVerticalTouchingFree(marked) + countDiagonalLines(marked);
}

export function countLinesNotTouchingFree(marked: boolean[][]): number {
  return countHorizontalNotTouchingFree(marked) + countVerticalNotTouchingFree(marked);
}

export function countNonCrossingLines(marked: boolean[][]): number {
  return Math.max(countHorizontalLines(marked), countVerticalLines(marked));
}

export function countSquaresTouchingFree(marked: boolean[][]): number {
  let count = 0;
  const coords: [number, number][] = [
    [1, 1],
    [1, 2],
    [2, 1],
    [2, 2],
  ];
  for (const [r, c] of coords) {
    if (marked[r][c] && marked[r][c + 1] && marked[r + 1][c] && marked[r + 1][c + 1]) {
      count++;
    }
  }
  return count;
}

export function countSquaresNotTouchingFree(marked: boolean[][]): number {
  return Math.max(0, countCompletedSquares(marked) - countSquaresTouchingFree(marked));
}

export function countRectanglesTouchingFree(marked: boolean[][]): number {
  let count = 0;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      if (r <= 2 && r + 2 >= 2 && c <= 2 && c + 1 >= 2) {
        if (
          marked[r][c] && marked[r][c + 1] &&
          marked[r + 1][c] && marked[r + 1][c + 1] &&
          marked[r + 2][c] && marked[r + 2][c + 1]
        ) count++;
      }
    }
  }
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      if (r <= 2 && r + 1 >= 2 && c <= 2 && c + 2 >= 2) {
        if (
          marked[r][c] && marked[r][c + 1] && marked[r][c + 2] &&
          marked[r + 1][c] && marked[r + 1][c + 1] && marked[r + 1][c + 2]
        ) count++;
      }
    }
  }
  return count;
}

export function countRectanglesNotTouchingFree(marked: boolean[][]): number {
  return Math.max(0, countCompletedRectangles(marked) - countRectanglesTouchingFree(marked));
}

export function countCornerBalls(marked: boolean[][]): number {
  return (
    (marked[0][0] ? 1 : 0) +
    (marked[0][4] ? 1 : 0) +
    (marked[4][0] ? 1 : 0) +
    (marked[4][4] ? 1 : 0)
  );
}

export function countHalfHouse(marked: boolean[][]): number {
  const halfPatterns: ((r: number, c: number) => boolean)[] = [
    (r) => r <= 2,
    (r) => r >= 2,
    (_r, c) => c <= 2,
    (_r, c) => c >= 2,
    (r, c) => r + c <= 4,
    (r, c) => r + c >= 4,
    (r, c) => c >= r,
    (r, c) => r >= c,
  ];
  let completed = 0;
  for (const pred of halfPatterns) {
    let allMarked = true;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (pred(r, c) && !marked[r][c]) {
          allMarked = false;
          break;
        }
      }
      if (!allMarked) break;
    }
    if (allMarked) completed++;
  }
  return completed;
}

export function countBigO(marked: boolean[][]): number {
  for (let c = 0; c < 5; c++) {
    if (!marked[0][c] || !marked[4][c]) return 0;
  }
  for (let r = 1; r < 4; r++) {
    if (!marked[r][0] || !marked[r][4]) return 0;
  }
  return 1;
}

export function countFullHouse(marked: boolean[][]): number {
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (!marked[r][c]) return 0;
    }
  }
  return 1;
}

export function countBigT(marked: boolean[][], anyDirection = false): number {
  let count = 0;
  if (marked[0].every(Boolean) && marked.every((row) => row[2])) count++;
  if (anyDirection) {
    if (marked[4].every(Boolean) && marked.every((row) => row[2])) count++;
    if (marked.every((row) => row[0]) && marked[2].every(Boolean)) count++;
    if (marked.every((row) => row[4]) && marked[2].every(Boolean)) count++;
  }
  return count;
}

export function countBigZ(marked: boolean[][], anyDirection = false): number {
  let count = 0;
  if (marked[0].every(Boolean) && marked[4].every(Boolean) && [0, 1, 2, 3, 4].every((i) => marked[i][4 - i])) count++;
  if (anyDirection) {
    if (marked[0].every(Boolean) && marked[4].every(Boolean) && [0, 1, 2, 3, 4].every((i) => marked[i][i])) count++;
    if (marked.every((row) => row[0]) && marked.every((row) => row[4]) && [0, 1, 2, 3, 4].every((i) => marked[i][i])) count++;
    if (marked.every((row) => row[0]) && marked.every((row) => row[4]) && [0, 1, 2, 3, 4].every((i) => marked[i][4 - i])) count++;
  }
  return count;
}

export function countBigH(marked: boolean[][], anyDirection = false): number {
  let count = 0;
  if (marked.every((row) => row[0]) && marked.every((row) => row[4]) && marked[2].every(Boolean)) count++;
  if (anyDirection) {
    if (marked[0].every(Boolean) && marked[4].every(Boolean) && marked.every((row) => row[2])) count++;
  }
  return count;
}

export function countBigL(marked: boolean[][], anyDirection = false): number {
  let count = 0;
  if (marked.every((row) => row[0]) && marked[4].every(Boolean)) count++;
  if (anyDirection) {
    if (marked.every((row) => row[0]) && marked[0].every(Boolean)) count++;
    if (marked.every((row) => row[4]) && marked[0].every(Boolean)) count++;
    if (marked.every((row) => row[4]) && marked[4].every(Boolean)) count++;
  }
  return count;
}

export function countBigU(marked: boolean[][], anyDirection = false): number {
  let count = 0;
  if (marked.every((row) => row[0]) && marked[4].every(Boolean) && marked.every((row) => row[4])) count++;
  if (anyDirection) {
    if (marked.every((row) => row[0]) && marked[0].every(Boolean) && marked.every((row) => row[4])) count++;
    if (marked[0].every(Boolean) && marked.every((row) => row[0]) && marked[4].every(Boolean)) count++;
    if (marked[0].every(Boolean) && marked.every((row) => row[4]) && marked[4].every(Boolean)) count++;
  }
  return count;
}

export function countRuleVariations(
  marked: boolean[][],
  _ruleId: number,
  variations?: { grid: boolean[][] }[]
): number {
  if (!variations || variations.length === 0) return 0;
  let count = 0;
  for (const v of variations) {
    if (v.grid.every((row, r) => row.every((required, c) => !required || marked[r][c]))) {
      count++;
    }
  }
  return count;
}

/**
 * Authoritative pattern code badge with per-component completed counts across ALL 38 rules
 * Multi-shape/combined rules count each shape separately (e.g. "Sq-2 Co-1", "V-2 H-1 D-0", "H-1 Sq-2", "Tr-1 T-1 Co-0")
 */
export function getPatternCodeBadge(
  cartela: CartelaCard,
  calledBalls: number[],
  autoDaub: boolean,
  code?: string | null,
  ruleId?: number | null,
  variations?: { id?: string; grid: boolean[][] }[]
): string {
  const marked = getMarkedMatrix(cartela, calledBalls, autoDaub);
  const markedMask = gridToBitmask(marked);
  const activeCode = (code && code.trim()) || getRuleShortCode(ruleId, code);
  const isFastWithCorners = Boolean(
    ruleId === 1 && variations?.some((v) => v.id === 'fast-corners' || v.id?.startsWith('fast-'))
  );

  // Fast Bingo: any line + 4 corners
  if (isFastWithCorners && activeCode === 'L') {
    const hasFourCorners = (markedMask & ALL_OUTER_CORNERS_MASK) === ALL_OUTER_CORNERS_MASK;
    return `L-${countAllLines(marked) + (hasFourCorners ? 1 : 0)}`;
  }

  // Rule-aware multi-component / exact-rule short codes first
  if (activeCode === '3Sq' || (ruleId === 10 && activeCode !== 'Sq' && activeCode !== 'SqT' && activeCode !== 'SqN')) {
    const [sqCount, cornerCount] = solveDisjointComponentCounts(markedMask, [
      { tag: 'Sq', masks: SQUARE_2X2_MASKS, target: 3 },
      { tag: 'Co', masks: OUTER_CORNER_MASKS, target: 3 },
    ]);
    return `Sq-${sqCount} Co-${cornerCount}`;
  }

  if (activeCode === '2+2C' || ruleId === 17) {
    const [crossCount, cornerCount] = solveDisjointComponentCounts(markedMask, [
      { tag: '+', masks: SMALL_CROSS_MASKS, target: 2 },
      { tag: 'Co', masks: OUTER_CORNER_MASKS, target: 2 },
    ]);
    return `+-${crossCount} Co-${cornerCount}`;
  }

  if (activeCode === 'H2Sq' || ruleId === 18) {
    const [hCount, sqCount] = solveDisjointComponentCounts(markedMask, [
      { tag: 'H', masks: SMALL_H_MASKS, target: 1 },
      { tag: 'Sq', masks: SQUARE_2X2_MASKS, target: 2 },
    ]);
    return `H-${hCount} Sq-${sqCount}`;
  }

  if (activeCode === 'BTD' || ruleId === 19) {
    const btCount = Math.min(1, countBigT(marked, true));
    const dCount = Math.min(1, countDiagonalLines(marked));
    return `BT-${btCount} D-${dCount}`;
  }

  if (activeCode === 'BY' || (ruleId === 20 && activeCode !== 'T')) {
    const [yCount, sqCount] = solveDisjointComponentCounts(markedMask, [
      { tag: 'BY', masks: BIG_Y_MASKS, target: 1 },
      { tag: 'Sq', masks: SQUARE_2X2_MASKS, target: 1 },
    ]);
    return `BY-${yCount} Sq-${sqCount}`;
  }

  if (activeCode === 'HST' || (ruleId === 21 && activeCode !== '+')) {
    const [hCount, sqCount, tCount] = solveDisjointComponentCounts(markedMask, [
      { tag: 'H', masks: SMALL_H_MASKS, target: 1 },
      { tag: 'Sq', masks: SQUARE_2X2_MASKS, target: 1 },
      { tag: 'T', masks: SMALL_T_MASKS, target: 1 },
    ]);
    return `H-${hCount} Sq-${sqCount} T-${tCount}`;
  }

  if (activeCode === 'HR' || ruleId === 23) {
    const [hCount, rectCount] = solveDisjointComponentCounts(markedMask, [
      { tag: 'H', masks: SMALL_H_MASKS, target: 1 },
      { tag: 'R', masks: RECT_2X3_MASKS, target: 1 },
    ]);
    return `H-${hCount} R-${rectCount}`;
  }

  if (activeCode === 'TrTC' || ruleId === 24) {
    const [trCount, tCount, cornerCount] = solveDisjointComponentCounts(markedMask, [
      { tag: 'Tr', masks: TRIANGLE_3X3_MASKS, target: 1 },
      { tag: 'T', masks: SMALL_T_MASKS, target: 1 },
      { tag: 'Co', masks: OUTER_CORNER_MASKS, target: 1 },
    ]);
    return `Tr-${trCount} T-${tCount} Co-${cornerCount}`;
  }

  if (activeCode === 'Tr+T' || ruleId === 25) {
    const [crossCount, tCount, trCount] = solveDisjointComponentCounts(markedMask, [
      { tag: '+', masks: SMALL_CROSS_MASKS, target: 1 },
      { tag: 'T', masks: SMALL_T_MASKS, target: 1 },
      { tag: 'Tr', masks: TRIANGLE_3X3_MASKS, target: 1 },
    ]);
    return `+-${crossCount} T-${tCount} Tr-${trCount}`;
  }

  // Rule 4 (2 Vertical, 2 Horizontal, 1 Diagonal)
  if (ruleId === 4 && activeCode === 'LT') {
    const v = countVerticalLines(marked);
    const h = countHorizontalLines(marked);
    const d = countDiagonalLines(marked);
    return `V-${v} H-${h} D-${d}`;
  }

  // Rule 11 (Big Cross) when using its default code NI
  if (ruleId === 11 && activeCode === 'NI') {
    return `NI-${(markedMask & BIG_CROSS_MASK) === BIG_CROSS_MASK ? 1 : 0}`;
  }

  let count = 0;
  switch (activeCode) {
    case 'L':
      count =
        ruleId === 3
          ? countHorizontalLines(marked) + countVerticalLines(marked)
          : countAllLines(marked);
      break;
    case 'LT':
      count = countLinesTouchingFree(marked);
      break;
    case 'LN':
      count = countLinesNotTouchingFree(marked);
      break;
    case 'NI':
      count = countNonCrossingLines(marked);
      break;
    case '5L':
    case '6L':
    case '7L':
      count = countAllLines(marked);
      break;
    case '2PL':
      count = Math.max(
        countHorizontalLines(marked),
        countVerticalLines(marked),
        countDiagonalLines(marked)
      );
      break;
    case '3PL':
      count = Math.max(countHorizontalLines(marked), countVerticalLines(marked));
      break;
    case 'Sq':
      count = maxDisjointShapeCount(markedMask, SQUARE_2X2_MASKS);
      break;
    case 'SqT':
      count = maxDisjointShapeCount(
        markedMask,
        SQUARE_2X2_MASKS.filter((m) => (m & FREE_CENTER_BIT) !== 0)
      );
      break;
    case 'SqN':
      count = maxDisjointShapeCount(
        markedMask,
        SQUARE_2X2_MASKS.filter((m) => (m & FREE_CENTER_BIT) === 0)
      );
      break;
    case '3SqNC':
      return `Sq-${maxDisjointShapeCount(markedMask, SQUARE_2X2_NO_CORNERS_MASKS, 3)}`;
    case 'R':
      count = maxDisjointShapeCount(markedMask, RECT_2X3_MASKS, ruleId === 2 ? 2 : undefined);
      break;
    case '3R':
      return `R-${maxDisjointShapeCount(markedMask, RECT_2X3_MASKS, 3)}`;
    case 'RT':
      count = maxDisjointShapeCount(
        markedMask,
        RECT_2X3_MASKS.filter((m) => (m & FREE_CENTER_BIT) !== 0)
      );
      break;
    case 'RN':
      count = maxDisjointShapeCount(
        markedMask,
        RECT_2X3_MASKS.filter((m) => (m & FREE_CENTER_BIT) === 0)
      );
      break;
    case 'H':
      count = countHorizontalLines(marked);
      break;
    case 'HT':
      count = countHorizontalTouchingFree(marked);
      break;
    case 'HN':
      count = countHorizontalNotTouchingFree(marked);
      break;
    case 'V':
      count = countVerticalLines(marked);
      break;
    case 'VT':
      count = countVerticalTouchingFree(marked);
      break;
    case 'VN':
      count = countVerticalNotTouchingFree(marked);
      break;
    case 'BT':
      count = countBigT(marked, false);
      break;
    case 'BTa':
      count = countBigT(marked, true);
      break;
    case 'BZ':
      count = countBigZ(marked, ruleId === 33);
      break;
    case 'BZa':
      count = countBigZ(marked, true);
      break;
    case 'BH':
      count = countBigH(marked, false);
      break;
    case 'BHa':
      count = countBigH(marked, true);
      break;
    case 'BL':
      count = countBigL(marked, ruleId === 34);
      break;
    case 'BLa':
      count = countBigL(marked, true);
      break;
    case 'BU':
      count = countBigU(marked, ruleId === 30);
      break;
    case 'BUa':
      count = countBigU(marked, true);
      break;
    case 'D':
    case 'X':
      count = countDiagonalLines(marked);
      break;
    case 'MC':
      count = countAllLines(marked);
      break;
    case 'T':
      count = countCompletedTShapes(marked);
      break;
    case '3T':
      return `T-${maxDisjointShapeCount(markedMask, SMALL_T_MASKS, 3)}`;
    case '2Tr':
      return `Tr-${maxDisjointShapeCount(markedMask, TRIANGLE_3X3_MASKS, 2)}`;
    case '3Tr':
      return `Tr-${maxDisjointShapeCount(markedMask, TRIANGLE_3X3_MASKS, 3)}`;
    case '2U':
      return `U-${maxDisjointShapeCount(markedMask, SMALL_U_MASKS, 2)}`;
    case '3L':
      return `sL-${maxDisjointShapeCount(markedMask, SMALL_L_MASKS, 3)}`;
    case '4x4':
      count = BOX_4X4_MASKS.filter((m) => (markedMask & m) === m).length;
      break;
    case 'St':
      count = (markedMask & STAR_8_MASK) === STAR_8_MASK ? 1 : 0;
      break;
    case '+':
      count = countCompletedCrosses(marked);
      break;
    case 'Co':
      count = countCornerBalls(marked);
      break;
    case 'HH':
      count = countHalfHouse(marked);
      break;
    case 'BO':
      count = countBigO(marked);
      break;
    case 'FH':
      count = countFullHouse(marked);
      break;
    default:
      if (variations && variations.length > 0) {
        count = countRuleVariations(marked, ruleId || 1, variations);
      } else {
        count = countCompletedSquares(marked);
      }
      break;
  }

  return `${activeCode}-${count}`;
}

/**
 * Returns shape badge (e.g. S-3, S-1, S-0, R-2, +-1, T-2) matching IMG_3758_1b92cc16.jpeg
 */
export function getShapeBadge(
  cartela: CartelaCard,
  calledBalls: number[],
  autoDaub: boolean,
  sortMode: string,
  activePatternCode?: string | null
): string | null {
  if (activePatternCode) {
    return getPatternCodeBadge(cartela, calledBalls, autoDaub, activePatternCode);
  }
  const marked = getMarkedMatrix(cartela, calledBalls, autoDaub);
  if (sortMode === 'by_square') {
    return `Sq-${countCompletedSquares(marked)}`;
  }
  if (sortMode === 'by_rect') {
    return `R-${countCompletedRectangles(marked)}`;
  }
  if (sortMode === 'by_cross') {
    return `+-${countCompletedCrosses(marked)}`;
  }
  if (sortMode === 'by_t') {
    return `T-${countCompletedTShapes(marked)}`;
  }
  return null;
}

/**
 * Formats a winner's phone number cleanly with middle digits masked
 * exactly matching user reference IMG_3782_7fb1d730.jpeg (e.g. "0913***371")
 */
export function formatWinnerPhone(phone?: string | null): string {
  if (!phone || phone.trim() === '') {
    return '0913***371';
  }
  const clean = phone.replace(/\D/g, '');
  if (clean.length === 10 && (clean.startsWith('09') || clean.startsWith('07'))) {
    return `${clean.slice(0, 4)}***${clean.slice(-3)}`;
  }
  if (clean.length === 12 && clean.startsWith('251')) {
    const local = `0${clean.slice(3)}`;
    return `${local.slice(0, 4)}***${local.slice(-3)}`;
  }
  if (clean.length === 9 && (clean.startsWith('9') || clean.startsWith('7'))) {
    return `0${clean.slice(0, 3)}***${clean.slice(-3)}`;
  }
  if (phone.includes('*')) {
    return phone;
  }
  if (phone.length >= 7) {
    return `${phone.slice(0, 4)}***${phone.slice(-3)}`;
  }
  return phone;
}

export const RULE_ID_TO_DEFAULT_CODE: Record<number, string> = {
  1: 'Sq',
  2: 'R',
  3: 'L',
  4: 'LT',
  5: 'HH',
  6: 'LN',
  7: '5L',
  8: '6L',
  9: '7L',
  10: '3Sq',
  11: 'NI',
  12: 'BHa',
  13: 'BO',
  14: 'X',
  15: 'Co',
  16: 'FH',
  17: '2+2C',
  18: 'H2Sq',
  19: 'BTD',
  20: 'BY',
  21: 'HST',
  22: '2PL',
  23: 'HR',
  24: 'TrTC',
  25: 'Tr+T',
  26: '2Tr',
  27: '3T',
  28: '3SqNC',
  29: '2U',
  30: 'BU',
  31: '3PL',
  32: 'St',
  33: 'BZ',
  34: 'BL',
  35: '3L',
  36: '3R',
  37: '4x4',
  38: '3Tr',
};

export const RULE_ID_TO_ALLOWED_CODES: Record<number, string[]> = {
  1: ['Sq', 'SqT', 'SqN', 'L'],
  2: ['R', 'RT', 'RN'],
  3: ['L', 'MC'],
  4: ['LT', 'D'],
  6: ['LN', 'HN', 'VN'],
  12: ['BHa', 'BH', 'H', 'HT'],
  13: ['BO', 'V', 'VT'],
  14: ['X', 'BT', 'BTa'],
  20: ['BY', 'T'],
  21: ['HST', '+'],
  30: ['BU', 'BUa'],
  33: ['BZ', 'BZa'],
  34: ['BL', 'BLa'],
};

export function getRuleShortCode(
  ruleId?: number | null,
  activePatternCode?: string | null
): string {
  const trimmed = activePatternCode?.trim() || '';
  if (ruleId && ruleId >= 1 && ruleId <= 38) {
    const allowed = RULE_ID_TO_ALLOWED_CODES[ruleId];
    if (trimmed && allowed && allowed.includes(trimmed)) {
      return trimmed;
    }
    return RULE_ID_TO_DEFAULT_CODE[ruleId] || trimmed || 'Sq';
  }
  return trimmed || 'Sq';
}

export const CODE_TO_SORT_NAME: Record<string, string> = {
  L: 'Lines',
  LT: 'Lines (Free)',
  LN: 'Lines (No Free)',
  NI: 'Non-Crossing',
  Sq: 'Squares',
  SqT: 'Squares (Free)',
  SqN: 'Squares (No Free)',
  R: 'Rectangles',
  RT: 'Rectangles (Free)',
  RN: 'Rectangles (No Free)',
  H: 'Horizontal',
  HT: 'Horizontal (Free)',
  HN: 'Horizontal (No Free)',
  V: 'Vertical',
  VT: 'Vertical (Free)',
  VN: 'Vertical (No Free)',
  BT: 'Big T',
  BTa: 'Big T (Any)',
  BZ: 'Big Z',
  BZa: 'Big Z (Any)',
  BH: 'Big H',
  BHa: 'Big H (Any)',
  BL: 'Big L',
  BLa: 'Big L (Any)',
  BU: 'Big U',
  BUa: 'Big U (Any)',
  D: 'Diagonals',
  MC: 'Most Called',
  X: 'Small X',
  T: 'Small T',
  '+': 'Cross (+)',
  Co: 'Corners',
  HH: 'Half House',
  BO: 'Big O Border',
  FH: 'Full House',
  '2+2C': '2 Crosses + 2 Corners',
  H2Sq: 'Small H + 2 Squares',
  BTD: 'Big T + Diagonal',
  BY: 'Big Y + Square',
  HST: 'H + Square + T',
  HR: 'H + Rectangle',
  TrTC: 'Triangle + T + Corner',
  'Tr+T': 'Triangle + Cross + T',
  '3Sq': '3 Squares',
  '3SqNC': '3 Squares (No Corners)',
  '2U': '2 Small U',
  '2PL': '2 Parallel Lines',
  '3PL': '3 Parallel Lines',
  St: 'Star Shape',
  '2Tr': '2 Triangles',
  '3Tr': '3 Triangles',
  '3T': '3 Small T',
  '3L': '3 Small L',
  '3R': '3 Rectangles',
  '4x4': '4x4 Box',
  '5L': '5 Lines',
  '6L': '6 Lines',
  '7L': '7 Lines',
};

/**
 * Returns human-readable label for current active sort mode badge
 * e.g., 'Sorting: Lines (L)' or 'አደራደር፦ HH'
 */
export function getActiveSortBadgeLabel(
  sortMode: string,
  activePatternCode?: string | null
): { text: string; textAm: string; textTi: string; textOm: string; isSorted: boolean } {
  if (sortMode === 'default') {
    return {
      text: 'Sorting: Default (#1, #2...)',
      textAm: 'አደራደር፦ መደበኛ (#1, #2...)',
      textTi: 'ኣሰራርዓ፦ ልሙድ (#1, #2...)',
      textOm: 'Tartiiba: Idilee (#1, #2...)',
      isSorted: false,
    };
  }
  if (sortMode === 'by_square') {
    return {
      text: 'Sorting: Sq',
      textAm: 'አደራደር፦ Sq',
      textTi: 'ኣሰራርዓ፦ Sq',
      textOm: 'Tartiiba: Sq',
      isSorted: true,
    };
  }
  if (sortMode === 'by_rect') {
    return {
      text: 'Sorting: R',
      textAm: 'አደራደር፦ R',
      textTi: 'ኣሰራርዓ፦ R',
      textOm: 'Tartiiba: R',
      isSorted: true,
    };
  }
  if (sortMode === 'by_cross') {
    return {
      text: 'Sorting: +',
      textAm: 'አደራደር፦ +',
      textTi: 'ኣሰራርዓ፦ +',
      textOm: 'Tartiiba: +',
      isSorted: true,
    };
  }
  if (sortMode === 'by_t') {
    return {
      text: 'Sorting: T',
      textAm: 'አደራደር፦ T',
      textTi: 'ኣሰራርዓ፦ T',
      textOm: 'Tartiiba: T',
      isSorted: true,
    };
  }
  if (sortMode === 'by_lines') {
    return {
      text: 'Sorting: L',
      textAm: 'አደራደር፦ L',
      textTi: 'ኣሰራርዓ፦ L',
      textOm: 'Tartiiba: L',
      isSorted: true,
    };
  }
  if (sortMode === 'by_corners') {
    return {
      text: 'Sorting: Co',
      textAm: 'አደራደር፦ Co',
      textTi: 'ኣሰራርዓ፦ Co',
      textOm: 'Tartiiba: Co',
      isSorted: true,
    };
  }
  if (sortMode === 'by_called') {
    return {
      text: 'Sorting: MC',
      textAm: 'አደራደር፦ MC',
      textTi: 'ኣሰራርዓ፦ MC',
      textOm: 'Tartiiba: MC',
      isSorted: true,
    };
  }
  const code = (activePatternCode && activePatternCode.trim()) || 'Sq';
  return {
    text: `Sorting: ${code}`,
    textAm: `አደራደር፦ ${code}`,
    textTi: `ኣሰራርዓ፦ ${code}`,
    textOm: `Tartiiba: ${code}`,
    isSorted: true,
  };
}

