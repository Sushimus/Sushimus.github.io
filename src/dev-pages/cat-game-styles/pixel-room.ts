/** Draws the pixel-art mock room: night outside, one warm lamp, dithered light. */

type Colour = number; // 0xRRGGBB; -1 means empty

const W = 320;
const H = 180;
const OUTLINE = 0x1a1020;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

class Layer {
  data: Int32Array;
  constructor(
    readonly w: number,
    readonly h: number,
  ) {
    this.data = new Int32Array(w * h).fill(-1);
  }
  get(x: number, y: number) {
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? -1 : this.data[y * this.w + x];
  }
  set(x: number, y: number, c: Colour) {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.data[y * this.w + x] = c;
  }
  rect(x: number, y: number, w: number, h: number, c: Colour) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c);
  }
  /** A filled box with a dark one-pixel edge. */
  box(x: number, y: number, w: number, h: number, c: Colour, light?: Colour) {
    this.rect(x, y, w, h, OUTLINE);
    this.rect(x + 1, y + 1, w - 2, h - 2, c);
    if (light !== undefined) this.rect(x + 1, y + 1, w - 2, 1, light);
  }
  /** `only`: paint just the pixels that already have one of these colours (for fur markings). */
  oval(cx: number, cy: number, rx: number, ry: number, c: Colour, only?: Colour[]) {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++)
        if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 && (!only || only.includes(this.get(x, y))))
          this.set(x, y, c);
  }
  poly(points: number[][], c: Colour, only?: Colour[]) {
    const ys = points.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const hits: number[] = [];
      points.forEach(([x1, y1], i) => {
        const [x2, y2] = points[(i + 1) % points.length];
        if (y1 <= y !== y2 <= y) hits.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1));
      });
      hits.sort((a, b) => a - b);
      for (let i = 0; i + 1 < hits.length; i += 2)
        for (let x = Math.round(hits[i]); x <= Math.round(hits[i + 1]); x++)
          if (!only || only.includes(this.get(x, y))) this.set(x, y, c);
    }
  }
  /** Picture made of text: each letter is looked up in `key`; dots are skipped. */
  sprite(x: number, y: number, rows: string[], key: Record<string, Colour>) {
    rows.forEach((row, j) => [...row].forEach((ch, i) => ch in key && this.set(x + i, y + j, key[ch])));
  }
  outline(c: Colour) {
    const before = this.data.slice();
    const filled = (x: number, y: number) =>
      x >= 0 && y >= 0 && x < this.w && y < this.h && before[y * this.w + x] !== -1;
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++)
        if (!filled(x, y) && (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)))
          this.set(x, y, c);
  }
  stamp(other: Layer, ox: number, oy: number) {
    for (let y = 0; y < other.h; y++)
      for (let x = 0; x < other.w; x++) {
        const c = other.data[y * other.w + x];
        if (c !== -1) this.set(ox + x, oy + y, c);
      }
  }
}

/** Darken/tint a colour by light level 0 (night blue) … 4 (right under the lamp). */
const LIGHT = [
  [0.42, 0.42, 0.68],
  [0.6, 0.56, 0.76],
  [0.8, 0.72, 0.78],
  [1, 0.9, 0.78],
  [1.16, 1.04, 0.82],
];
function lit(c: Colour, x: number, y: number, boost = 0) {
  const d = Math.hypot(x - 223, (y - 84) * 1.15);
  const level = 4.3 - d / 38 + boost + (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.9;
  const [r, g, b] = LIGHT[Math.max(0, Math.min(4, Math.round(level)))];
  const mix = (v: number, k: number) => Math.min(255, Math.round(v * k));
  return (mix(c >> 16, r) << 16) | (mix((c >> 8) & 255, g) << 8) | mix(c & 255, b);
}

function drawRoom() {
  const r = new Layer(W, H);
  // Wallpaper and floorboards
  r.rect(0, 0, W, 126, 0x8a6f94);
  for (let x = 4; x < W; x += 16)
    for (let y = 6; y < 122; y += 16) {
      const o = (y / 16) & 1 ? 8 : 0;
      r.sprite(x + o, y, [".a.", "aaa", ".a."], { a: 0x9b80a3 });
    }
  r.rect(0, 121, W, 1, OUTLINE);
  r.rect(0, 122, W, 5, 0xc9a98c);
  r.rect(0, 126, W, 1, OUTLINE);
  r.rect(0, 127, W, 53, 0x9c5f43);
  [134, 144, 157, 173].forEach((y, row) => {
    r.rect(0, y, W, 1, 0x6f3d33);
    for (let x = (row * 47) % 70; x < W; x += 70)
      r.rect(x, y - [7, 9, 12, 15][row], 1, [7, 9, 12, 15][row], 0x6f3d33);
  });
  for (let i = 0; i < 90; i++) r.rect((i * 73) % W, 129 + ((i * 29) % 50), 4 + (i % 5), 1, 0xa96a4b);

  // Door
  r.box(12, 32, 44, 95, 0xc9a98c);
  r.box(16, 36, 36, 91, 0x4f7c78, 0x6b9a92);
  r.box(21, 42, 26, 32, 0x416864);
  r.box(21, 80, 26, 40, 0x416864);
  r.rect(22, 72, 24, 1, 0x6b9a92);
  r.rect(22, 118, 24, 1, 0x6b9a92);
  r.box(46, 76, 5, 5, 0xf2c14e);

  // Bookshelf
  r.box(66, 39, 47, 88, 0x7a4632, 0xa0643f);
  [42, 65, 88, 111].forEach((y, i) => r.box(69, y, 41, [21, 21, 21, 14][i], 0x3b2130));
  const spines = [0xc8553d, 0xf2c14e, 0x5fa8a3, 0xe9d8b4, 0x8e5a8a, 0x6f9e5b, 0xd98b4a];
  [0, 1, 2].forEach((row) => {
    let x = 70;
    for (let i = 0; x < (row === 1 ? 92 : 106); i++) {
      const w = 3 + ((i * 7 + row * 3) % 3);
      const h = 12 + ((i * 5 + row * 7) % 6);
      const y = 42 + row * 23 + 20 - h;
      r.rect(x, y, w, h, spines[(i * 3 + row * 2) % 7]);
      r.rect(x, y + 2, w, 1, 0xfff1cf);
      r.rect(x + w, y, 1, h, OUTLINE);
      x += w + 1;
    }
  });
  // Little cactus and two baskets
  r.sprite(
    97,
    71,
    [
      "...gg...",
      ".g.gg.g.",
      ".g.gg.g.",
      ".ggggGg.",
      "...gG...",
      "..oooo..",
      ".orrrro.",
      ".orrrro.",
      "..orro..",
      "..orro..",
      "..oooo..",
    ],
    {
      g: 0x7fb069,
      G: 0x4f7d4a,
      o: OUTLINE,
      r: 0xd98b4a,
    },
  );
  r.box(71, 114, 17, 10, 0xc99a5b, 0xe6c07a);
  r.box(91, 114, 17, 10, 0xc99a5b, 0xe6c07a);
  // Treat jar, temptingly high up
  r.sprite(
    82,
    24,
    [
      "..oooooooooo..",
      "..orrrrrrrro..",
      "..oooooooooo..",
      ".owwwwwwwwwwo.",
      ".owwbwwwwbwwo.",
      ".owbbbwwbbbwo.",
      ".obbbbbbbbbbo.",
      ".obBbbBbbbBbo.",
      ".obbbbbbbbbbo.",
      ".obbBbbbBbbbo.",
      ".obbbbbbbbbbo.",
      ".obBbbbBbbBbo.",
      ".obbbbBbbbbbo.",
      ".obbbbbbbbbbo.",
      "..oooooooooo..",
      "..o........o..",
    ],
    {
      o: OUTLINE,
      r: 0xc8553d,
      w: 0xd9ecea,
      b: 0xc99a5b,
      B: 0x8a5a34,
    },
  );

  // Portrait of a mouse, for study purposes
  r.box(250, 26, 24, 26, 0xf2c14e);
  r.box(252, 28, 20, 22, 0x5c4a78);
  r.sprite(
    255,
    33,
    [
      "pp.....pp.....",
      "pPp...pPp.....",
      ".ppppppp......",
      ".pkpppkpp.....",
      ".pppppppp.....",
      "..ppRppp......",
      "...pppp.......",
      "..pppppp......",
      ".pppppppp.....",
      ".pppppppp.....",
    ],
    {
      p: 0xc9b8c8,
      P: 0xe79a9a,
      k: OUTLINE,
      R: 0xe79a9a,
    },
  );

  // Fridge, magnets, drawing and cereal
  r.box(282, 47, 36, 81, 0xcfe0d6, 0xf4fbf0);
  r.rect(313, 48, 4, 79, 0xa3b9b4);
  r.rect(283, 75, 34, 1, OUTLINE);
  r.box(285, 58, 3, 13, 0x8ba19d);
  r.box(285, 80, 3, 17, 0x8ba19d);
  r.box(293, 81, 14, 16, 0xfff1cf);
  r.sprite(295, 85, [".r....b...", "r.r..b.b..", "r.rrrb.bbb", "r........b"], { r: 0xc8553d, b: 0x5fa8a3 });
  r.rect(299, 80, 2, 2, 0xc8553d);
  r.rect(306, 58, 3, 3, 0xf2c14e);
  r.rect(301, 63, 3, 3, 0x6f9e5b);
  r.box(291, 27, 15, 21, 0xc8553d, 0xe57a56);
  r.rect(293, 30, 11, 3, 0xfff1cf);
  r.oval(298, 40, 4, 4, 0xf2c14e);
  r.oval(298, 40, 1.6, 1.6, 0xc8553d);

  // Window frame (the view itself is animated separately), curtains, rail
  r.box(127, 19, 78, 66, 0xc9a98c, 0xe6cda8);
  r.box(131, 23, 70, 57, 0x1b2148);
  r.rect(122, 15, 88, 2, 0x4a2a30);
  r.rect(120, 14, 2, 4, 0xf2c14e);
  r.rect(210, 14, 2, 4, 0xf2c14e);
  for (const [x0, dir] of [
    [124, 1],
    [208, -1],
  ])
    for (let y = 17; y < 86; y++) {
      const w = y < 58 ? 13 - Math.floor((y - 17) / 8) : 8 + Math.floor((y - 58) / 9);
      for (let i = 0; i <= w; i++)
        r.set(
          x0 + i * dir,
          y,
          i === w || y === 85 ? OUTLINE : [0xb84a52, 0xb84a52, 0x8c3448, 0xcf6660][i % 4],
        );
    }

  // Sofa with cushion and blanket
  r.rect(130, 129, 4, 6, OUTLINE);
  r.rect(204, 129, 4, 6, OUTLINE);
  r.box(127, 87, 84, 36, 0x4c8a86, 0x6fb0a6);
  r.rect(168, 89, 1, 24, 0x356a6c);
  r.box(128, 109, 41, 13, 0x5c9f98, 0x8ccabb);
  r.box(168, 109, 42, 13, 0x5c9f98, 0x8ccabb);
  r.box(121, 101, 12, 29, 0x4c8a86, 0x8ccabb);
  r.box(205, 101, 12, 29, 0x4c8a86, 0x8ccabb);
  r.box(132, 121, 74, 9, 0x356a6c);
  r.box(139, 95, 18, 17, 0xf2c14e, 0xffe08a);
  r.sprite(144, 100, ["..aa..", ".a..a.", "a....a", ".a..a.", "..aa.."], { a: 0xc8853a });
  r.box(184, 86, 18, 31, 0xc8553d);
  for (let y = 89; y < 116; y += 6) {
    r.rect(185, y, 16, 2, 0xfff1cf);
    for (let x = 185; x < 201; x += 4) r.set(x, y + 3, 0xf2c14e);
  }
  for (let x = 184; x < 202; x += 2) r.set(x, 117, 0xc8553d);

  // Lamp
  r.rect(222, 76, 3, 54, OUTLINE);
  r.rect(223, 76, 1, 54, 0xc99a5b);
  r.box(215, 129, 17, 4, 0xc99a5b);

  // Cat tree
  r.box(238, 134, 40, 6, 0x9a8fae, 0xc6bbd2);
  for (const [x, y] of [
    [246, 68],
    [264, 96],
  ]) {
    r.box(x, y, 7, 135 - y, 0xd8b98a);
    for (let j = y + 2; j < 134; j += 3) r.rect(x + 1, j, 5, 1, 0xa57f50);
  }
  r.box(257, 92, 21, 6, 0x9a8fae, 0xc6bbd2);
  r.oval(249, 63, 13, 6, OUTLINE);
  r.oval(249, 63, 12, 5, 0x9a8fae);
  r.rect(236, 57, 27, 6, OUTLINE);
  r.rect(237, 58, 25, 4, 0xc6bbd2);
  r.rect(259, 66, 1, 13, 0xe9d8b4);
  r.oval(259, 80, 2.5, 2.5, OUTLINE);
  r.oval(259, 80, 1.5, 1.5, 0xc8553d);

  // Rug
  r.oval(160, 156, 86, 17, OUTLINE);
  r.oval(160, 156, 85, 16, 0x7a3b57);
  r.oval(160, 156, 79, 14, 0xe6b566);
  r.oval(160, 156, 76, 13, 0x7a3b57);
  r.oval(160, 156, 56, 9, 0xa85563);
  for (let a = 0; a < 40; a++)
    r.rect(160 + Math.cos((a * Math.PI) / 20) * 66, 156 + Math.sin((a * Math.PI) / 20) * 11, 2, 1, 0xe6b566);

  // Cardboard box with a small green visitor peeking out
  r.poly(
    [
      [22, 144],
      [13, 151],
      [21, 155],
    ],
    0xb98249,
  );
  r.poly(
    [
      [72, 144],
      [81, 151],
      [73, 155],
    ],
    0xb98249,
  );
  r.box(21, 144, 53, 28, 0xcf9a5c);
  r.rect(22, 145, 51, 5, 0x6b4028);
  r.rect(44, 150, 6, 21, 0xe6c07a);
  r.sprite(27, 156, [".aaa..a", "a...aaa", "a.....a", "a...aaa", ".aaa..a"], { a: 0x8a5a34 });
  r.sprite(
    54,
    138,
    [
      "..ooooo...",
      ".oggggGo..",
      "oggggggGo.",
      "ogkggkgGo.",
      "ogggggggo.",
      "ogpkkpgGo.",
      ".oggggGo..",
      ".ogogogo..",
    ],
    {
      o: OUTLINE,
      g: 0xa9d15c,
      G: 0x7aa53f,
      k: OUTLINE,
      p: 0xe79a9a,
    },
  );
  return r;
}

const FUR = 0x937a62;
const FUR_LIGHT = 0xb0967a;
const STRIPE = 0x4a352c;
const WHITE = 0xfff6e2;
const SHADE = 0xd3c1b8;
const BLACK = 0x3b2a3a;
const ORANGE = 0xd97b38;
const EYES = { o: OUTLINE, y: 0xf7d154, k: 0x1a1020, w: 0xffffff };

/** Fill in the gaps between tail points; the third number is the position along the tail. */
function smooth(points: number[][]) {
  const out: number[][] = [];
  for (let i = 0; i < points.length - 1; i++)
    for (let k = 0; k < 1; k += 0.2)
      out.push([0, 1].map((a) => points[i][a] + (points[i + 1][a] - points[i][a]) * k).concat(i + k));
  return out.concat([[...points[points.length - 1], points.length - 1]]);
}

/** Brew stands side-on and looks at you. `t` picks the tail pose; `blink` closes his eyes. */
function drawBrew(t: number, blink: boolean) {
  const s = new Layer(78, 64);
  const sway = [0, 1, 2, 1][t % 4];
  // Tail: a chain of dots curling up behind him, tip darkest
  const tail = [
    [15, 34],
    [11, 32],
    [8, 28],
    [6, 24],
    [5, 19],
    [6, 14],
    [9, 10],
    [13, 8],
    [16, 10],
  ];
  smooth(tail).forEach(([x, y, i]) =>
    s.oval(x + (i > 3 ? sway * ((i - 3) / 5) : 0), y, 3, 3, i > 6.5 || i % 2 > 1.1 ? STRIPE : FUR),
  );
  // Far legs, body, near legs
  s.rect(26, 42, 6, 15, 0x7d5a42);
  s.rect(47, 42, 6, 15, 0x7d5a42);
  s.oval(37, 35, 25, 11.5, FUR);
  s.oval(20, 38, 9, 11, FUR);
  s.oval(55, 36, 9, 11, FUR);
  s.oval(38, 31, 21, 5, FUR_LIGHT, [FUR]);
  s.rect(15, 44, 8, 15, FUR);
  s.rect(54, 44, 8, 15, FUR);
  const fur = [FUR, FUR_LIGHT];
  [21, 27, 33, 39, 45].forEach((x, i) =>
    s.poly(
      [
        [x + 2, 23],
        [x + 4, 23],
        [x + 1, 32],
        [x + 3, 41 - (i % 2) * 3],
        [x + 1, 41 - (i % 2) * 3],
        [x - 1, 32],
      ],
      STRIPE,
      fur,
    ),
  );
  [47, 51].forEach((y) => {
    s.rect(15, y, 6, 1, STRIPE);
    s.rect(55, y, 6, 1, STRIPE);
  });
  s.poly(
    [
      [56, 26],
      [66, 26],
      [64, 42],
      [59, 46],
    ],
    WHITE,
  );
  s.rect(15, 56, 10, 4, WHITE);
  s.rect(54, 56, 10, 4, WHITE);
  s.rect(26, 55, 8, 3, SHADE);
  s.rect(47, 55, 8, 3, SHADE);
  s.outline(OUTLINE);
  // Head
  const h = new Layer(78, 64);
  h.poly(
    [
      [48, 14],
      [48, 1],
      [50, 1],
      [58, 8],
    ],
    FUR,
  );
  h.poly(
    [
      [73, 14],
      [73, 1],
      [71, 1],
      [63, 8],
    ],
    FUR,
  );
  h.poly(
    [
      [50, 9],
      [50, 4],
      [54, 8],
    ],
    0xe79a9a,
  );
  h.poly(
    [
      [71, 9],
      [71, 4],
      [67, 8],
    ],
    0xe79a9a,
  );
  h.oval(60.5, 17, 14, 11, FUR);
  h.oval(60.5, 13, 11, 5, FUR_LIGHT, [FUR]);
  h.oval(60.5, 24, 7, 5, WHITE, fur);
  h.rect(60, 18, 2, 4, WHITE);
  h.outline(OUTLINE);
  [56, 60, 61, 65].forEach((x) => h.rect(x, 7, 1, 4, STRIPE));
  h.rect(47, 18, 4, 1, STRIPE);
  h.rect(47, 21, 3, 1, STRIPE);
  h.rect(71, 18, 4, 1, STRIPE);
  h.rect(72, 21, 3, 1, STRIPE);
  if (blink) [52, 64].forEach((x) => h.rect(x, 18, 6, 1, OUTLINE));
  else [52, 64].forEach((x) => h.sprite(x, 15, [".oooo.", "oywkyo", "oykkyo", "oykkyo", ".oooo."], EYES));
  h.sprite(57, 21, [".ppppp.", "..ppp..", "...k...", ".k.k.k.", "..k.k.."], { p: 0xd9736a, k: STRIPE });
  s.stamp(h, 0, 0);
  return s;
}

/** Marble sits facing you: dark cap, orange cheek, white blaze, smudged nose and chin. */
function drawMarble(t: number, blink: boolean) {
  const s = new Layer(60, 64);
  const flick = [0, 0, 1, 2, 1, 0][t % 6];
  const tail = [
    [40, 55],
    [45, 56],
    [49, 54],
    [52, 50],
    [52, 45 - flick],
    [50 + flick, 41 - flick],
  ];
  smooth(tail).forEach(([x, y, i]) =>
    s.oval(x, y, 3, 3, i > 4.3 ? WHITE : i > 1.6 && i < 2.4 ? 0x8a4a2c : BLACK),
  );
  s.outline(OUTLINE);
  const b = new Layer(60, 64);
  b.poly(
    [
      [17, 26],
      [35, 26],
      [41, 40],
      [43, 54],
      [39, 60],
      [12, 60],
      [8, 54],
      [10, 40],
    ],
    WHITE,
  );
  b.poly(
    [
      [30, 26],
      [36, 26],
      [42, 40],
      [36, 42],
      [31, 36],
    ],
    BLACK,
    [WHITE],
  );
  b.oval(40, 52, 7, 6, ORANGE, [WHITE]);
  b.oval(9, 46, 5, 6, BLACK, [WHITE]);
  b.rect(20, 42, 1, 17, SHADE);
  b.rect(26, 45, 1, 14, SHADE);
  b.rect(32, 42, 1, 17, SHADE);
  b.outline(OUTLINE);
  s.stamp(b, 0, 0);
  const h = new Layer(60, 64);
  h.poly(
    [
      [13, 15],
      [12, 1],
      [14, 1],
      [23, 8],
    ],
    BLACK,
  );
  h.poly(
    [
      [39, 15],
      [40, 1],
      [38, 1],
      [29, 8],
    ],
    BLACK,
  );
  h.poly(
    [
      [15, 9],
      [14, 4],
      [19, 8],
    ],
    0xe79a9a,
  );
  h.poly(
    [
      [37, 9],
      [38, 4],
      [33, 8],
    ],
    0xe79a9a,
  );
  h.oval(26, 17, 14.5, 11, WHITE);
  h.poly(
    [
      [8, 5],
      [24, 5],
      [23, 13],
      [20, 19],
      [8, 19],
    ],
    BLACK,
    [WHITE],
  );
  h.poly(
    [
      [44, 5],
      [28, 5],
      [29, 12],
      [32, 19],
      [44, 19],
    ],
    BLACK,
    [WHITE],
  );
  h.poly(
    [
      [8, 17],
      [20, 17],
      [19, 23],
      [8, 25],
    ],
    ORANGE,
    [WHITE, BLACK],
  );
  h.poly(
    [
      [27, 5],
      [32, 5],
      [32, 13],
      [29, 11],
    ],
    ORANGE,
    [WHITE, BLACK],
  );
  h.outline(OUTLINE);
  if (blink) [16, 30].forEach((x) => h.rect(x, 18, 6, 1, OUTLINE));
  else [16, 30].forEach((x) => h.sprite(x, 15, ["oooooo", "oywkyo", "oykkyo", "oykkyo", ".oooo."], EYES));
  h.sprite(23, 20, [".kkkk.", "kkkkkk", ".kk.k.", "..k...", "k.k.k.", ".k.k.."], { k: BLACK });
  h.rect(24, 27, 4, 1, BLACK);
  s.stamp(h, 0, 0);
  return s;
}

export function startPixelRoom(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(W, H);
  const room = drawRoom();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) room.set(x, y, lit(room.get(x, y), x, y));
  // The lampshade glows, so it is painted after the lighting.
  room.poly(
    [
      [215, 60],
      [232, 60],
      [237, 77],
      [210, 77],
    ],
    OUTLINE,
  );
  room.poly(
    [
      [217, 61],
      [230, 61],
      [235, 76],
      [212, 76],
    ],
    0xffd977,
  );
  room.poly(
    [
      [221, 61],
      [226, 61],
      [228, 76],
      [219, 76],
    ],
    0xfff3c0,
  );

  const buildings = [
    [132, 14, 22],
    [146, 9, 32],
    [155, 13, 18],
    [169, 10, 28],
    [179, 9, 17],
    [188, 12, 25],
  ];

  function frame(tick: number) {
    const f = new Layer(W, H);
    f.data.set(room.data);
    // View: night sky, moon, city
    f.rect(132, 24, 68, 55, 0x232a5e);
    f.rect(132, 50, 68, 29, 0x34367a);
    for (let x = 132; x < 200; x++)
      for (let y = 46; y < 54; y++) if (BAYER[(y & 3) * 4 + (x & 3)] < (y - 45) * 2) f.set(x, y, 0x34367a);
    f.oval(186, 34, 6, 6, 0xfff3c0);
    f.oval(184, 33, 1.5, 1.5, 0xe6cda8);
    f.oval(188, 37, 1, 1, 0xe6cda8);
    for (let i = 0; i < 16; i++)
      if ((tick + i * 5) % 40 > 4)
        f.set(133 + ((i * 41) % 66), 26 + ((i * 17) % 24), i % 3 ? 0x9aa6dd : 0xffffff);
    buildings.forEach(([x, w, h], n) => {
      f.rect(x, 79 - h, w, h, n % 2 ? 0x161a40 : 0x1d2150);
      for (let wy = 82 - h; wy < 77; wy += 4)
        for (let wx = x + 2; wx < x + w - 2; wx += 3)
          if ((wx * 7 + wy * 13 + Math.floor((tick + wx) / 90)) % 5 < 2) f.rect(wx, wy, 1, 2, 0xf2c14e);
    });
    f.rect(165, 24, 2, 55, 0x8c7488);
    f.rect(132, 49, 68, 2, 0x8c7488);

    // Cats, with a shadow each and a little extra light so they always stand out
    const shadow = (cx: number, cy: number, rx: number) => {
      for (let x = cx - rx; x <= cx + rx; x++)
        for (let y = cy - 3; y <= cy + 3; y++)
          if (((x - cx) / rx) ** 2 + ((y - cy) / 3) ** 2 <= 1 && (x + y) & 1) f.set(x, y, 0x2a1628);
    };
    const cat = (s: Layer, ox: number, oy: number) => {
      for (let y = 0; y < s.h; y++)
        for (let x = 0; x < s.w; x++) {
          const c = s.get(x, y);
          if (c !== -1) f.set(ox + x, oy + y, c === OUTLINE ? c : lit(c, ox + x, oy + y, 1.6));
        }
    };
    shadow(134, 168, 32);
    cat(drawBrew(Math.floor(tick / 4), tick % 44 < 2), 96, 108);
    shadow(217, 168, 24);
    cat(drawMarble(Math.floor(tick / 3), (tick + 20) % 37 < 2), 190, 107);

    for (let i = 0; i < f.data.length; i++) {
      const c = f.data[i];
      image.data[i * 4] = c >> 16;
      image.data[i * 4 + 1] = (c >> 8) & 255;
      image.data[i * 4 + 2] = c & 255;
      image.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
  }

  let tick = 10;
  frame(tick);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    setInterval(() => canvas.offsetParent && frame(++tick), 125);
}
