/*
  QUESTION GENERATORS (used until the AI backend is connected).

  Every function below builds a NEW numeric question each time it is called, so a
  student does not see the same numbers twice. The answer is worked out by the
  formula, so it is always correct.

  GEN[band][subject] = [ { d: difficulty (1 medium, 2 hard), fn } , ... ]
    band: junior (Class 6-8) | see (Class 9-10) | plus2 (Class 11-12)
*/
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[rnd(0, arr.length - 1)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rnd(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const minus = (s) => String(s).replace("-", "−");
const num = (n) => minus(+Number(n).toFixed(2));
const sgn = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const rs = (n) => `Rs ${Number(+Number(n).toFixed(2)).toLocaleString("en-IN")}`;
const frac = (n, d) => {
  const g = gcd(n, d);
  n /= g;
  d /= g;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  return d === 1 ? minus(n) : minus(`${n}/${d}`);
};
const C = (n, r) => {
  let x = 1;
  for (let i = 1; i <= r; i++) x = (x * (n - r + i)) / i;
  return Math.round(x);
};

/* Build a question: the first option given is the right one; the rest are wrong choices. */
function make(question, correct, decoys, explanation) {
  const tidy = (t) => String(t).replace(/(^|[\s(=,])-(?=\d)/g, "$1−");
  const opts = [tidy(correct)];
  for (const x of decoys) {
    const s = tidy(x);
    if (!opts.includes(s)) opts.push(s);
    if (opts.length === 4) break;
  }
  const c = Number(opts[0].replace("−", "-"));
  if (opts.length < 4 && /^[−-]?[\d.]+$/.test(opts[0])) {
    for (let step = 1; opts.length < 4 && step < 40; step++) {
      for (const cand of [c + step, c - step]) {
        const s = num(cand);
        if (opts.length < 4 && !opts.includes(s)) opts.push(s);
      }
    }
  }
  if (opts.length < 4) return null;
  const order = shuffle([0, 1, 2, 3]);
  return { question: tidy(question), options: order.map((i) => opts[i]), answerIndex: order.indexOf(0), explanation: tidy(explanation) };
}

const sup = (n) => String(n).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
const g = (d, fn) => ({ d, fn });

/* ───────────── MATHEMATICS: Class 6 to 8 ───────────── */
const mathJunior = [
  g(1, () => {
    const x = rnd(2, 12), a = rnd(3, 5), p = rnd(1, 5), q = rnd(1, 9);
    const s = x - a * p + q;
    if (s === 0) return null;
    return make(
      `Solve for x:  ${a}(x − ${p}) + ${q} = ${a - 1}x ${sgn(s)}`,
      x,
      [x + 1, x - 1, x + 2],
      `${a}x − ${a * p} + ${q} = ${a - 1}x ${sgn(s)}, so x = ${s} + ${a * p} − ${q} = ${x}.`
    );
  }),
  g(2, () => {
    const [m, d] = pick([[20, 10], [25, 10], [40, 20], [50, 20], [60, 25], [30, 10], [50, 10], [40, 10]]);
    const profit = ((100 + m) * (100 - d)) / 100 - 100;
    return make(
      `A shopkeeper marks an article ${m}% above its cost price and then allows a discount of ${d}%. Find his profit percent.`,
      `${num(profit)}%`,
      [`${m - d}%`, `${num(profit + 4)}%`, `${num(profit - 3)}%`],
      `Take CP = 100. MP = ${100 + m}. SP = ${100 + m} × ${100 - d}/100 = ${num(profit + 100)}. Profit = ${num(profit)}%.`
    );
  }),
  g(1, () => {
    const [a, b, c] = pick([[2, 3, 4], [1, 2, 3], [3, 4, 5], [2, 5, 3], [1, 3, 6]]);
    const u = pick([100, 200, 300, 400, 500]);
    const total = u * (a + b + c);
    return make(
      `Rs ${total.toLocaleString("en-IN")} is divided among A, B and C in the ratio ${a} : ${b} : ${c}. Find B's share.`,
      rs(u * b),
      [rs(u * a), rs(u * c), rs(Math.round(total / 3))],
      `One part = ${total.toLocaleString("en-IN")} ÷ ${a + b + c} = ${u}. B gets ${b} × ${u} = ${u * b}.`
    );
  }),
  g(1, () => {
    const w = rnd(6, 15), diff = rnd(3, 8);
    const P = 2 * (2 * w + diff);
    return make(
      `The length of a rectangle is ${diff} m more than its width. If its perimeter is ${P} m, find its area (in m²).`,
      w * (w + diff),
      [w * w, (w + diff) * (w + diff), w * (w + diff) + diff],
      `2(w + w + ${diff}) = ${P} gives w = ${w}, length = ${w + diff}. Area = ${w} × ${w + diff} = ${w * (w + diff)}.`
    );
  }),
  g(2, () => {
    const [P, r] = pick([[4000, 5], [8000, 5], [5000, 10], [10000, 5], [20000, 10], [4000, 10]]);
    const diff = (P * r * r) / 10000;
    return make(
      `Find the difference between the compound interest and the simple interest on Rs ${P.toLocaleString("en-IN")} for 2 years at ${r}% per annum (compounded yearly).`,
      rs(diff),
      [rs(diff * 2), rs((P * r * 2) / 100), rs(diff + 10)],
      `For 2 years, CI − SI = P(r/100)² = ${P} × (${r}/100)² = ${diff}.`
    );
  }),
  g(1, () => {
    const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = rnd(1, 3);
    return make(
      `A ladder ${c * k} m long rests against a vertical wall and reaches a height of ${b * k} m. How far is the foot of the ladder from the wall (in m)?`,
      a * k,
      [c * k - b * k, a * k + 1, a * k - 1],
      `Distance² = ${c * k}² − ${b * k}² = ${(a * k) ** 2}, so the distance is ${a * k} m.`
    );
  }),
  g(2, () => {
    const n = rnd(5, 8), avg1 = rnd(20, 40), avg2 = avg1 - rnd(2, 5);
    const removed = n * avg1 - (n - 1) * avg2;
    return make(
      `The average of ${n} numbers is ${avg1}. When one number is removed, the average of the remaining numbers becomes ${avg2}. Find the number that was removed.`,
      removed,
      [avg1 - avg2, n * (avg1 - avg2), removed + n],
      `Sum before = ${n} × ${avg1} = ${n * avg1}. Sum after = ${n - 1} × ${avg2} = ${(n - 1) * avg2}. Removed = ${removed}.`
    );
  }),
  g(1, () => {
    const a = rnd(2, 8), b = rnd(a + 1, 10);
    const s = a + b, p = a * b;
    return make(
      `If a + b = ${s} and ab = ${p}, find the value of a² + b².`,
      s * s - 2 * p,
      [s * s - p, s * s + 2 * p, s * s],
      `a² + b² = (a + b)² − 2ab = ${s * s} − ${2 * p} = ${s * s - 2 * p}.`
    );
  }),
  g(1, () => {
    const ext = pick([20, 24, 30, 36, 40, 45, 60, 72]);
    const n = 360 / ext;
    return make(
      `Each exterior angle of a regular polygon is ${ext}°. Find the sum of all its interior angles.`,
      `${(n - 2) * 180}°`,
      [`${n * 180}°`, `${(n - 1) * 180}°`, `${(n + 2) * 180}°`],
      `Number of sides = 360 ÷ ${ext} = ${n}. Sum of interior angles = (${n} − 2) × 180° = ${(n - 2) * 180}°.`
    );
  }),
  g(2, () => {
    const v = pick([10, 15, 20]), t = pick([6, 8, 10]), m = pick([10, 15, 20]);
    const L = v * t, T = t + m, P = v * m;
    return make(
      `A train ${L} m long crosses a pole in ${t} seconds. How long will it take to completely cross a platform ${P} m long at the same speed?`,
      `${T} s`,
      [`${m} s`, `${T + t} s`, `${T + 5} s`],
      `Speed = ${L} ÷ ${t} = ${v} m/s. Distance = ${L} + ${P} = ${L + P} m. Time = ${L + P} ÷ ${v} = ${T} s.`
    );
  }),
  g(1, () => {
    const a = rnd(2, 5), b = rnd(1, 3), c = rnd(1, 3);
    const e = a + 2 * b - 3 * c;
    if (e < 2 || e > 8) return null;
    return make(
      `Simplify:  (2^${a} × 4^${b}) ÷ 8^${c}`,
      2 ** e,
      [2 ** (e + 1), 2 ** (e - 1), 2 ** (a + b - c)],
      `Write everything as a power of 2: 2^${a} × 2^${2 * b} ÷ 2^${3 * c} = 2^${e} = ${2 ** e}.`
    );
  }),
  g(1, () => {
    const h = pick([3, 4, 6, 12]);
    const [x, y] = pick([[2, 3], [3, 5], [4, 5], [2, 5], [3, 4], [5, 6]]);
    const lcm = h * x * y;
    return make(
      `The HCF of two numbers is ${h} and their LCM is ${lcm}. If one of the numbers is ${h * x}, find the other number.`,
      h * y,
      [lcm - h * x, h * y + h, h * x * y],
      `Product of the numbers = HCF × LCM = ${h * lcm}. Other number = ${h * lcm} ÷ ${h * x} = ${h * y}.`
    );
  }),
];

/* ───────────── MATHEMATICS: SEE (Class 9 to 10) ───────────── */
const mathSee = [
  g(2, () => {
    const p = rnd(-4, 6), q = rnd(-4, 6);
    if (p + q === 0 || p * q === 0 || p === q) return null;
    return make(
      `If α and β are the roots of the equation x² ${sgn(-(p + q))}x ${sgn(p * q)} = 0, find the value of α² + β².`,
      p * p + q * q,
      [(p + q) ** 2, p * p + q * q + 2, p * p + q * q - 2],
      `α + β = ${p + q}, αβ = ${p * q}. α² + β² = (α + β)² − 2αβ = ${(p + q) ** 2} − ${2 * p * q} = ${p * p + q * q}.`
    );
  }),
  g(1, () => {
    const total = pick([60, 80, 100]), A = rnd(30, 45), B = rnd(25, 40), none = rnd(5, 12);
    const both = A + B - (total - none);
    if (both < 3) return null;
    return make(
      `In a group of ${total} students, ${A} like Mathematics, ${B} like Science and ${none} like neither subject. How many students like both subjects?`,
      both,
      [A + B, total - none - both, Math.abs(A - B)],
      `n(A ∪ B) = ${total} − ${none} = ${total - none}. n(A ∩ B) = ${A} + ${B} − ${total - none} = ${both}.`
    );
  }),
  g(1, () => {
    const P = pick([50000, 80000, 100000, 125000]), r = pick([10, 20, 5]);
    const val = (P * (100 - r) * (100 - r)) / 10000;
    return make(
      `A machine bought for Rs ${P.toLocaleString("en-IN")} depreciates at ${r}% per year. Find its value after 2 years.`,
      rs(val),
      [rs((P * (100 - 2 * r)) / 100), rs((P * (100 + r) * (100 + r)) / 10000), rs(P - (P * r) / 100)],
      `Value = ${P} × (1 − ${r}/100)² = ${val}.`
    );
  }),
  g(2, () => {
    const price = pick([2000, 4000, 6000, 8000]), d = pick([10, 20, 25]);
    const pay = (price * (100 - d) * 113) / 10000;
    return make(
      `The marked price of an article is Rs ${price.toLocaleString("en-IN")}. A ${d}% discount is given and then 13% VAT is charged on the discounted price. How much does the customer pay?`,
      rs(pay),
      [rs((price * (100 - d)) / 100), rs((price * 113) / 100), rs((price * (100 - d + 13)) / 100)],
      `Discounted price = ${price} × ${100 - d}/100 = ${(price * (100 - d)) / 100}. Add 13% VAT: × 1.13 = ${pay}.`
    );
  }),
  g(1, () => {
    const kind = rnd(0, 2);
    const r = pick([7, 14, 21]);
    if (kind === 0) {
      const h = rnd(2, 10), V = (22 * r * r * h) / 7;
      return make(
        `Find the volume of a cylinder of radius ${r} cm and height ${h} cm. (Take π = 22/7)`,
        `${V} cm³`,
        [`${(2 * 22 * r * h) / 7} cm³`, `${num(V / 3)} cm³`, `${num((22 * r * h) / 7)} cm³`],
        `V = πr²h = 22/7 × ${r}² × ${h} = ${V} cm³.`
      );
    }
    if (kind === 1) {
      const h = pick([6, 9, 12, 15]), V = (22 * r * r * h) / 21;
      return make(
        `Find the volume of a cone of base radius ${r} cm and height ${h} cm. (Take π = 22/7)`,
        `${V} cm³`,
        [`${V * 3} cm³`, `${num(V / 2)} cm³`, `${num((22 * r * h) / 7)} cm³`],
        `V = ⅓πr²h = ⅓ × 22/7 × ${r}² × ${h} = ${V} cm³.`
      );
    }
    const S = (4 * 22 * r * r) / 7;
    return make(
      `Find the curved surface area of a sphere of radius ${r} cm. (Take π = 22/7)`,
      `${S} cm²`,
      [`${num(S / 2)} cm²`, `${S * 2} cm²`, `${num((4 * 22 * r * r * r) / 21)} cm²`],
      `Surface area = 4πr² = 4 × 22/7 × ${r}² = ${S} cm².`
    );
  }),
  g(1, () => {
    const a = rnd(2, 9), d = rnd(2, 6), n = rnd(10, 25);
    const S = (n * (2 * a + (n - 1) * d)) / 2;
    return make(
      `Find the sum of the first ${n} terms of the arithmetic progression ${a}, ${a + d}, ${a + 2 * d}, ...`,
      S,
      [S - n * d, (n * (a + (n - 1) * d)) , S + a],
      `S = n/2 × [2a + (n − 1)d] = ${n}/2 × [${2 * a} + ${(n - 1) * d}] = ${S}.`
    );
  }),
  g(2, () => {
    const H = pick([10, 15, 20, 30, 50]), ang = pick([30, 60]);
    const ans = ang === 30 ? `${H}√3 m` : `${H}√3/3 m`;
    const wrong = ang === 30 ? [`${H}√3/3 m`, `${H} m`, `${2 * H} m`] : [`${H}√3 m`, `${H} m`, `${2 * H} m`];
    return make(
      `The angle of elevation of the top of a ${H} m high tower from a point on the ground is ${ang}°. Find the distance of the point from the foot of the tower.`,
      ans,
      wrong,
      ang === 30
        ? `tan 30° = ${H}/d, so d = ${H} ÷ (1/√3) = ${H}√3 m.`
        : `tan 60° = ${H}/d, so d = ${H} ÷ √3 = ${H}√3/3 m.`
    );
  }),
  g(1, () => {
    const a = rnd(2, 6), b = rnd(2, 8), k = rnd(2, 4);
    const c = a * k;
    return make(
      `In triangle ABC, DE ∥ BC, with D on AB and E on AC. If AD = ${a} cm, DB = ${b} cm and AE = ${c} cm, find EC (in cm).`,
      b * k,
      [b * k + 1, c + b, b * k - 1],
      `By the basic proportionality theorem AD/DB = AE/EC, so EC = ${c} × ${b} ÷ ${a} = ${b * k}.`
    );
  }),
  g(1, () => {
    const m = rnd(2, 5), x1 = rnd(1, 4), y1 = rnd(2, 9);
    const c = y1 - m * x1;
    if (c === 0) return null;
    const eq = (cc) => `y = ${m}x ${sgn(cc)}`;
    return make(
      `Find the equation of the straight line passing through (${x1}, ${y1}) with slope ${m}.`,
      eq(c),
      [eq(-c), eq(y1 + m * x1), eq(c + 1)],
      `y − ${y1} = ${m}(x − ${x1}), so y = ${m}x ${sgn(c)}.`
    );
  }),
  g(2, () => {
    const R = rnd(4, 6), B = rnd(4, 7), G = rnd(3, 6), n = R + B + G;
    const num1 = R * (R - 1), den = n * (n - 1);
    return make(
      `A bag contains ${R} red, ${B} blue and ${G} green balls. Two balls are drawn one after another without replacement. Find the probability that both are red.`,
      frac(num1, den),
      [frac(R * R, n * n), frac(R, n), frac(2 * R, n + n - 1)],
      `P = ${R}/${n} × ${R - 1}/${n - 1} = ${frac(num1, den)}.`
    );
  }),
  g(1, () => {
    const vals = [rnd(4, 9), rnd(8, 14), rnd(10, 16), rnd(12, 20)];
    const mean = rnd(10, 16);
    const x = mean * 5 - vals.reduce((a, b) => a + b, 0);
    if (x < 1) return null;
    return make(
      `The mean of ${vals.join(", ")} and x is ${mean}. Find x.`,
      x,
      [x + 5, x - 3, mean],
      `Sum = ${mean} × 5 = ${mean * 5}. x = ${mean * 5} − ${vals.reduce((a, b) => a + b, 0)} = ${x}.`
    );
  }),
  g(1, () => {
    const b = pick([2, 3, 5]), e = rnd(3, 5), k = rnd(1, 2);
    const x = e - k;
    return make(
      `If ${b}^(x + ${k}) = ${b ** e}, find the value of x.`,
      x,
      [e, x + 1, e + k],
      `${b ** e} = ${b}^${e}, so x + ${k} = ${e} and x = ${x}.`
    );
  }),
  g(2, () => {
    const p = rnd(2, 8), q = rnd(1, 6);
    if (p === q) return null;
    const f = (u, v) => `(x ${sgn(u)})(x ${sgn(v)})`;
    return make(
      `Factorise:  x² ${sgn(q - p)}x ${sgn(-p * q)}`,
      f(-p, q),
      [f(p, -q), f(p, q), f(-p, -q)],
      `Find two numbers with product ${-p * q} and sum ${q - p}: they are ${-p} and ${q}.`
    );
  }),
];

/* ───────────── MATHEMATICS: +2 (Class 11 to 12) ───────────── */
const mathPlus2 = [
  g(1, () => {
    const a = rnd(1, 4), b = pick([-5, -3, -2, 2, 3, 5]), c = pick([-6, -4, -2, 3, 5, 6]), k = pick([1, 2, 3, -1, -2]);
    const ans = 3 * a * k * k + 2 * b * k + c;
    return make(
      `If f(x) = ${a === 1 ? "" : a}x³ ${sgn(b)}x² ${sgn(c)}x, find f′(${k}).`,
      ans,
      [3 * a * k * k + 2 * b * k - c, a * k * k + b * k + c, 3 * a * k + 2 * b],
      `f′(x) = ${3 * a}x² ${sgn(2 * b)}x ${sgn(c)}. At x = ${k}: ${ans}.`
    );
  }),
  g(1, () => {
    const k = rnd(2, 5);
    if (rnd(0, 1)) {
      return make(`Evaluate:  lim (x → ${k})  (x² − ${k * k}) / (x − ${k})`, 2 * k, [k, k * k, 2 * k * k], `(x² − ${k * k})/(x − ${k}) = x + ${k}, which tends to ${2 * k}.`);
    }
    return make(`Evaluate:  lim (x → ${k})  (x³ − ${k ** 3}) / (x − ${k})`, 3 * k * k, [k * k, 3 * k, 2 * k * k], `The limit equals 3k² for k = ${k}, which is ${3 * k * k}.`);
  }),
  g(2, () => {
    const b = pick([2, 3, 4]);
    if (rnd(0, 1)) {
      const m = rnd(2, 6), n = rnd(1, 5);
      return make(
        `Evaluate:  ∫ from 0 to ${b} of (${m}x + ${n}) dx`,
        (m * b * b) / 2 + n * b,
        [m * b * b + n * b, (m * b * b) / 2 + n, m * b + n],
        `∫(${m}x + ${n})dx = ${m}x²/2 + ${n}x. At ${b}: ${(m * b * b) / 2} + ${n * b} = ${(m * b * b) / 2 + n * b}.`
      );
    }
    const a = rnd(1, 4) * 3, c = rnd(1, 5);
    return make(
      `Evaluate:  ∫ from 0 to ${b} of (${a}x² + ${c}) dx`,
      a * b ** 3 / 3 + c * b,
      [a * b ** 3 + c * b, a * b * b / 2 + c * b, a * b ** 3 / 3 + c],
      `∫(${a}x² + ${c})dx = ${a / 3}x³ + ${c}x. At ${b}: ${(a * b ** 3) / 3 + c * b}.`
    );
  }),
  g(2, () => {
    const u = rnd(2, 6), v = -rnd(1, 5);
    const r = -(u + v);
    if (r === 0) return null;
    return make(
      `The determinant of the matrix with first row (x, ${-v}) and second row (${u}, x ${sgn(r)}) is zero. Find the positive value of x.`,
      u,
      [-v, u + 1, -u],
      `x(x ${sgn(r)}) − ${-v * u} = 0 gives x² ${sgn(r)}x ${sgn(v * u)} = 0, i.e. (x − ${u})(x ${sgn(-v)}) = 0. The positive root is ${u}.`
    );
  }),
  g(1, () => {
    const a = rnd(2, 5), r = rnd(2, 3), n = rnd(4, 6);
    const S = (a * (r ** n - 1)) / (r - 1);
    return make(
      `Find the sum of the first ${n} terms of the geometric series ${a} + ${a * r} + ${a * r * r} + ...`,
      S,
      [S - a, a * r ** n, (a * (r ** n + 1)) / (r + 1)],
      `S = a(rⁿ − 1)/(r − 1) = ${a}(${r ** n} − 1)/${r - 1} = ${S}.`
    );
  }),
  g(2, () => {
    const S = rnd(2, 6), P = rnd(1, 8);
    const ans = S ** 3 - 3 * P * S;
    return make(
      `If α and β are the roots of x² − ${S}x + ${P} = 0, find α³ + β³.`,
      ans,
      [S ** 3 - P * S, S ** 3 + 3 * P * S, S ** 3 - 3 * P],
      `α³ + β³ = (α + β)³ − 3αβ(α + β) = ${S ** 3} − ${3 * P * S} = ${ans}.`
    );
  }),
  g(2, () => {
    const h = pick([1, 2, 3, 4, -1, -2, -3]), k = pick([1, 2, 3, -1, -2, -4]), r = rnd(3, 8);
    const c = h * h + k * k - r * r;
    if (c === 0) return null;
    return make(
      `Find the radius of the circle  x² + y² ${sgn(-2 * h)}x ${sgn(-2 * k)}y ${sgn(c)} = 0.`,
      r,
      [r * r, r + 1, r - 1],
      `Centre = (${h}, ${k}). Radius = √(${h * h} + ${k * k} − (${c})) = √${r * r} = ${r}.`
    );
  }),
  g(1, () => {
    const v = () => pick([-3, -2, -1, 1, 2, 3, 4]);
    const a = [v(), v(), v()], b = [v(), v(), v()];
    const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    return make(
      `If a = ${a[0]}i ${sgn(a[1])}j ${sgn(a[2])}k and b = ${b[0]}i ${sgn(b[1])}j ${sgn(b[2])}k, find a · b.`,
      dot,
      [a[0] * b[0] + a[1] * b[1] - a[2] * b[2], a[0] + a[1] + a[2] + b[0] + b[1] + b[2], dot + 2],
      `a · b = (${a[0]})(${b[0]}) + (${a[1]})(${b[1]}) + (${a[2]})(${b[2]}) = ${dot}.`
    );
  }),
  g(2, () => {
    const m = rnd(4, 6), w = rnd(3, 5), k = 3;
    const ans = C(m + w, k) - C(m, k);
    return make(
      `A committee of ${k} is to be chosen from ${m} men and ${w} women. In how many ways can it be chosen so that it has at least one woman?`,
      ans,
      [C(m + w, k), C(m, k), C(w, 1) * C(m, 2)],
      `Total = ${m + w}C${k} = ${C(m + w, k)}. With no woman = ${m}C${k} = ${C(m, k)}. At least one woman = ${ans}.`
    );
  }),
  g(2, () => {
    const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    return make(
      `If sin θ = ${a}/${c} and θ is acute, find cos 2θ.`,
      frac(b * b - a * a, c * c),
      [frac(2 * a * b, c * c), frac(a * a - b * b, c * c), frac(b * b, c * c)],
      `cos 2θ = 1 − 2sin²θ = 1 − 2(${a * a}/${c * c}) = ${frac(b * b - a * a, c * c)}.`
    );
  }),
  g(1, () => {
    const p = pick([0.2, 0.3, 0.4, 0.5]), q = pick([0.5, 0.6, 0.7, 0.4]);
    const ans = p + q - p * q;
    return make(
      `A and B are independent events with P(A) = ${p} and P(B) = ${q}. Find P(A ∪ B).`,
      num(ans),
      [num(p + q), num(p * q), num(1 - p * q)],
      `P(A ∪ B) = P(A) + P(B) − P(A)P(B) = ${p} + ${q} − ${num(p * q)} = ${num(ans)}.`
    );
  }),
  g(2, () => {
    const [A, B, den] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10]]);
    const x1 = rnd(1, 4), y1 = rnd(1, 4), dist = rnd(1, 5), sign = pick([1, -1]);
    const Cc = sign * dist * den - (A * x1 + B * y1);
    if (Cc === 0) return null;
    return make(
      `Find the perpendicular distance of the point (${x1}, ${y1}) from the line ${A}x + ${B}y ${sgn(Cc)} = 0.`,
      dist,
      [dist * den, dist + 1, dist * 2],
      `Distance = |${A}(${x1}) + ${B}(${y1}) ${sgn(Cc)}| / √(${A}² + ${B}²) = ${dist * den}/${den} = ${dist}.`
    );
  }),
];

/* ───────────── SCIENCE: Class 6 to 8 ───────────── */
const scienceJunior = [
  g(1, () => {
    const d = pick([2, 3, 5, 8]), V = pick([20, 30, 40, 50]);
    return make(`A metal block has a mass of ${d * V} g and a volume of ${V} cm³. What is its density?`, `${d} g/cm³`, [`${d * 2} g/cm³`, `${V} g/cm³`, `${num(d / 2)} g/cm³`], `Density = mass ÷ volume = ${d * V} ÷ ${V} = ${d} g/cm³.`);
  }),
  g(2, () => {
    const v1 = pick([30, 40, 60]), v2 = pick([20, 50, 80]), t1 = pick([1, 2, 3]), t2 = pick([2, 4]);
    if (t1 === t2) return null;
    const avg = (v1 * t1 + v2 * t2) / (t1 + t2);
    return make(
      `A bus travels at ${v1} km/h for ${t1} hour(s) and then at ${v2} km/h for ${t2} hours. What is its average speed for the whole journey (km/h)?`,
      num(avg),
      [num((v1 + v2) / 2), num(avg + 5), num(avg - 4)],
      `Distance = ${v1 * t1} + ${v2 * t2} = ${v1 * t1 + v2 * t2} km in ${t1 + t2} h. Average = ${num(avg)} km/h.`
    );
  }),
  g(1, () => {
    const A = pick([2, 4, 5]), F = pick([200, 400, 600, 800]);
    return make(`A force of ${F} N acts uniformly on a surface of area ${A} m². Find the pressure (in Pa).`, F / A, [F * A, F / A + 50, (F / A) * 2], `Pressure = force ÷ area = ${F} ÷ ${A} = ${F / A} Pa.`);
  }),
  g(2, () => {
    const m = pick([10, 20, 30]), h = pick([2, 4, 6, 8]), t = pick([2, 4, 5]);
    const P = (m * 10 * h) / t;
    if (!Number.isInteger(P)) return null;
    return make(
      `A boy lifts a ${m} kg bucket through a height of ${h} m in ${t} seconds. Find his power in watts. (g = 10 m/s²)`,
      P,
      [m * h / t, m * 10 * h, P * t],
      `Work = mgh = ${m} × 10 × ${h} = ${m * 10 * h} J. Power = work ÷ time = ${m * 10 * h} ÷ ${t} = ${P} W.`
    );
  }),
];

/* ───────────── SCIENCE: SEE (Class 9 to 10) ───────────── */
const scienceSee = [
  g(1, () => {
    const R = pick([[2, 3, 5], [4, 6, 10], [1, 2, 3], [3, 5, 7]]), sum = R[0] + R[1] + R[2];
    const V = sum * rnd(2, 4);
    return make(
      `Three resistors of ${R[0]} Ω, ${R[1]} Ω and ${R[2]} Ω are connected in series across a ${V} V battery. Find the current in the circuit.`,
      `${V / sum} A`,
      [`${num(V / R[0])} A`, `${V * sum} A`, `${num(V / (sum + 2))} A`],
      `Total resistance = ${sum} Ω. I = V ÷ R = ${V} ÷ ${sum} = ${V / sum} A.`
    );
  }),
  g(1, () => {
    const m = pick([2, 4, 6, 10]), v = pick([2, 3, 4, 5, 6]);
    return make(`Find the kinetic energy of a ${m} kg body moving with a speed of ${v} m/s.`, `${0.5 * m * v * v} J`, [`${m * v} J`, `${m * v * v} J`, `${0.5 * m * v} J`], `KE = ½mv² = ½ × ${m} × ${v}² = ${0.5 * m * v * v} J.`);
  }),
  g(2, () => {
    const m = pick([5, 10, 20]), a = rnd(2, 5), f = rnd(10, 30);
    const F = m * a + f;
    return make(
      `A ${m} kg block is pushed by a force of ${F} N on a rough floor. The force of friction is ${f} N. Find its acceleration.`,
      `${a} m/s²`,
      [`${num(F / m)} m/s²`, `${num((F + f) / m)} m/s²`, `${a + 1} m/s²`],
      `Net force = ${F} − ${f} = ${m * a} N. a = F ÷ m = ${m * a} ÷ ${m} = ${a} m/s².`
    );
  }),
  g(2, () => {
    const a = rnd(2, 6), t = rnd(3, 8);
    return make(
      `A car starts from rest and moves with a uniform acceleration of ${a} m/s². How far does it travel in ${t} seconds?`,
      `${(a * t * t) / 2} m`,
      [`${a * t * t} m`, `${a * t} m`, `${(a * t * t) / 4} m`],
      `s = ut + ½at² = 0 + ½ × ${a} × ${t}² = ${(a * t * t) / 2} m.`
    );
  }),
  g(2, () => {
    const m = pick([0.5, 2, 4]), c = pick([4200, 900]), dT = pick([10, 20, 30]);
    return make(
      `How much heat is needed to raise the temperature of ${m} kg of a substance of specific heat capacity ${c} J/kg°C by ${dT}°C?`,
      `${m * c * dT} J`,
      [`${m * c} J`, `${c * dT} J`, `${(m * c * dT) / 2} J`],
      `Q = mcΔT = ${m} × ${c} × ${dT} = ${m * c * dT} J.`
    );
  }),
];

/* ───────────── PHYSICS (+2) ───────────── */
const physicsPlus2 = [
  g(1, () => {
    const u = pick([10, 20, 30, 40]);
    return make(`A ball is thrown vertically upward with a speed of ${u} m/s. What maximum height does it reach? (g = 10 m/s²)`, `${(u * u) / 20} m`, [`${(u * u) / 10} m`, `${u / 10} m`, `${u * 2} m`], `H = u² ÷ 2g = ${u * u} ÷ 20 = ${(u * u) / 20} m.`);
  }),
  g(2, () => {
    const m1 = pick([2, 3, 4]), u1 = pick([6, 8, 10]), m2 = pick([2, 4, 6]);
    const v = (m1 * u1) / (m1 + m2);
    if (!Number.isInteger(v)) return null;
    return make(
      `A ${m1} kg body moving at ${u1} m/s collides with a ${m2} kg body at rest and they stick together. Find their common velocity.`,
      `${v} m/s`,
      [`${u1} m/s`, `${num((m1 * u1) / m2)} m/s`, `${v + 1} m/s`],
      `Momentum is conserved: ${m1} × ${u1} = (${m1} + ${m2})v, so v = ${m1 * u1} ÷ ${m1 + m2} = ${v} m/s.`
    );
  }),
  g(2, () => {
    const [r1, r2] = pick([[6, 3], [12, 4], [10, 10], [20, 5], [6, 12], [30, 20]]);
    const Req = (r1 * r2) / (r1 + r2), V = pick([12, 24, 60]);
    return make(
      `Two resistors of ${r1} Ω and ${r2} Ω are connected in parallel across a ${V} V supply. Find the total current drawn from the supply.`,
      `${num(V / Req)} A`,
      [`${num(V / (r1 + r2))} A`, `${num(V / r1)} A`, `${num(V * Req)} A`],
      `1/R = 1/${r1} + 1/${r2}, so R = ${Req} Ω. I = ${V} ÷ ${Req} = ${num(V / Req)} A.`
    );
  }),
  g(2, () => {
    const l = pick([0.1, 0.4, 0.9, 1.6, 2.5]);
    const c = 2 * Math.sqrt(l / 10); // period = c × π seconds
    const pi = (k) => (Math.abs(k - 1) < 1e-9 ? "π s" : `${num(k)}π s`);
    return make(
      `Find the time period of a simple pendulum of length ${l} m. (g = 10 m/s²)`,
      pi(c),
      [pi(c / 2), pi(c * 2), pi(c + 1)],
      `T = 2π√(l/g) = 2π√(${l}/10) = 2π × ${num(c / 2)} = ${pi(c)}.`
    );
  }),
  g(2, () => {
    const [f, u, v] = pick([[10, -15, 30], [10, -30, 15], [20, -30, 60], [20, -60, 30], [12, -18, 36], [15, -30, 30]]);
    return make(
      `An object is placed ${-u} cm in front of a convex lens of focal length ${f} cm. Find the position of the image (distance from the lens).`,
      `${v} cm`,
      [`${f * 2} cm`, `${num(1 / (1 / f + 1 / -u))} cm`, `${v + 10} cm`],
      `Lens formula 1/v − 1/u = 1/f gives 1/v = 1/${f} − 1/${-u}, so v = ${v} cm on the other side.`
    );
  }),
  g(2, () => {
    const [c, V] = pick([[10, 100], [20, 50], [4, 100], [50, 20]]);
    const E = 0.5 * c * 1e-6 * V * V;
    return make(
      `A ${c} μF capacitor is charged to ${V} V. Find the energy stored in it.`,
      `${+E.toFixed(5)} J`,
      [`${+(c * 1e-6 * V * V).toFixed(5)} J`, `${+(0.5 * c * 1e-6 * V).toFixed(6)} J`, `${+(E * 10).toFixed(5)} J`],
      `U = ½CV² = ½ × ${c} × 10⁻⁶ × ${V}² = ${+E.toFixed(5)} J.`
    );
  }),
];

/* ───────────── CHEMISTRY (+2) ───────────── */
const SUBSTANCES = [["NaOH", 40], ["CO₂", 44], ["H₂SO₄", 98], ["CaCO₃", 100], ["H₂O", 18], ["Na₂CO₃", 106], ["KOH", 56]];
const chemistryPlus2 = [
  g(1, () => {
    const [f, M] = pick(SUBSTANCES), k = pick([0.5, 1.5, 2, 2.5, 3]);
    return make(
      `How many moles are present in ${M * k} g of ${f}? (Molar mass of ${f} = ${M} g/mol)`,
      `${k} mol`,
      [`${k * 2} mol`, `${num(k / 2)} mol`, `${k + 1} mol`],
      `Moles = mass ÷ molar mass = ${M * k} ÷ ${M} = ${k} mol.`
    );
  }),
  g(2, () => {
    const [f, M] = pick(SUBSTANCES.slice(0, 3).concat([["KOH", 56]])), V = pick([250, 500, 1000]);
    const mol = pick([0.5, 1, 2]);
    const molarity = mol / (V / 1000);
    return make(
      `${M * mol} g of ${f} (molar mass ${M} g/mol) is dissolved in water to make ${V} mL of solution. What is the molarity?`,
      `${num(molarity)} M`,
      [`${num(mol)} M`, `${num(molarity * 2)} M`, `${num(molarity / 2)} M`],
      `Moles = ${M * mol} ÷ ${M} = ${mol}. Molarity = ${mol} ÷ ${V / 1000} L = ${num(molarity)} M.`
    );
  }),
  g(1, () => {
    const k = rnd(1, 5);
    if (rnd(0, 1)) return make(`What is the pH of a 1 × 10⁻${sup(k)} M solution of the strong acid HCl?`, k, [14 - k, k + 1, 7 - k], `pH = −log[H⁺] = −log(10⁻${sup(k)}) = ${k}.`);
    return make(`What is the pH of a 1 × 10⁻${sup(k)} M solution of the strong base NaOH?`, 14 - k, [k, 14 + k, 7 + k], `pOH = ${k}, so pH = 14 − ${k} = ${14 - k}.`);
  }),
  g(2, () => {
    const mass = pick([11, 22, 66, 110]), n = mass / 44;
    return make(
      `What volume does ${mass} g of CO₂ occupy at STP? (Molar mass = 44 g/mol, molar volume = 22.4 L)`,
      `${num(n * 22.4)} L`,
      [`${num(n * 24)} L`, `${num(n * 11.2)} L`, `${num(n * 44.8)} L`],
      `Moles = ${mass} ÷ 44 = ${n}. Volume = ${n} × 22.4 = ${num(n * 22.4)} L.`
    );
  }),
  g(2, () => {
    const m = pick([2, 4, 6, 8, 10]);
    return make(
      `Hydrogen burns in oxygen: 2H₂ + O₂ → 2H₂O. How many grams of water are formed from ${m} g of hydrogen? (H = 1, O = 16)`,
      `${9 * m} g`,
      [`${8 * m} g`, `${18 * m} g`, `${4.5 * m} g`],
      `${m} g H₂ = ${m / 2} mol H₂, which gives ${m / 2} mol H₂O = ${(m / 2) * 18} g.`
    );
  }),
  g(2, () => {
    const M1 = pick([2, 4, 6]), V1 = pick([50, 100, 200]), V2 = V1 * pick([2, 4, 5]);
    return make(
      `${V1} mL of a ${M1} M solution is diluted with water to ${V2} mL. What is the new molarity?`,
      `${num((M1 * V1) / V2)} M`,
      [`${num(M1 * V2 / V1)} M`, `${num(M1 / 2)} M`, `${num((M1 * V1) / (V2 - V1))} M`],
      `M₁V₁ = M₂V₂, so M₂ = ${M1} × ${V1} ÷ ${V2} = ${num((M1 * V1) / V2)} M.`
    );
  }),
];

/* ───────────── ACCOUNTANCY (+2) ───────────── */
const accountancyPlus2 = [
  g(1, () => {
    const cost = pick([500000, 800000, 1200000]), scrap = pick([50000, 80000, 200000]), life = pick([5, 8, 10]);
    const dep = (cost - scrap) / life;
    if (!Number.isInteger(dep)) return null;
    return make(
      `A machine costing Rs ${cost.toLocaleString("en-IN")} has an estimated scrap value of Rs ${scrap.toLocaleString("en-IN")} and a useful life of ${life} years. Find the annual depreciation by the straight-line method.`,
      rs(dep),
      [rs(cost / life), rs((cost - scrap) / (life + 2)), rs(((cost - scrap) * 10) / 100)],
      `Depreciation = (Cost − Scrap) ÷ Life = (${cost} − ${scrap}) ÷ ${life} = ${dep}.`
    );
  }),
  g(2, () => {
    const open = pick([40000, 60000, 80000]), purchase = pick([300000, 400000, 500000]), close = pick([30000, 50000, 70000]), sales = pick([600000, 700000, 800000]);
    const cogs = open + purchase - close;
    const gp = sales - cogs;
    if (gp < 0) return null;
    return make(
      `Opening stock is Rs ${open.toLocaleString("en-IN")}, purchases Rs ${purchase.toLocaleString("en-IN")}, closing stock Rs ${close.toLocaleString("en-IN")} and sales Rs ${sales.toLocaleString("en-IN")}. Find the gross profit.`,
      rs(gp),
      [rs(sales - purchase), rs(sales - cogs - open), rs(sales - open - purchase - close)],
      `Cost of goods sold = ${open} + ${purchase} − ${close} = ${cogs}. Gross profit = ${sales} − ${cogs} = ${gp}.`
    );
  }),
  g(1, () => {
    const assets = pick([500000, 750000, 900000]), liab = pick([150000, 200000, 300000]);
    return make(
      `A business has assets of Rs ${assets.toLocaleString("en-IN")} and liabilities of Rs ${liab.toLocaleString("en-IN")}. What is the owner's capital?`,
      rs(assets - liab),
      [rs(assets + liab), rs(assets), rs(liab)],
      `Assets = Liabilities + Capital, so Capital = ${assets} − ${liab} = ${assets - liab}.`
    );
  }),
  g(2, () => {
    const [a, b] = pick([[3, 2], [2, 1], [3, 1], [4, 1], [5, 3]]), unit = pick([20000, 30000, 40000]);
    const profit = unit * (a + b);
    return make(
      `X and Y share profits in the ratio ${a} : ${b}. If the net profit is Rs ${profit.toLocaleString("en-IN")}, what is X's share?`,
      rs(unit * a),
      [rs(unit * b), rs(profit / 2), rs(unit * (a + 1))],
      `One part = ${profit} ÷ ${a + b} = ${unit}. X gets ${a} × ${unit} = ${unit * a}.`
    );
  }),
];

/* ───────────── ECONOMICS (+2) ───────────── */
const economicsPlus2 = [
  g(2, () => {
    const P0 = pick([10, 20, 50]), pc = pick([10, 20]), Q0 = pick([100, 200]), qc = pick([20, 30, 40]);
    const e = qc / pc;
    return make(
      `When the price of a good rises from Rs ${P0} to Rs ${(P0 * (100 + pc)) / 100}, its quantity demanded falls from ${Q0} to ${(Q0 * (100 - qc)) / 100} units. Find the price elasticity of demand (ignore the sign).`,
      num(e),
      [num(pc / qc), num(qc - pc), num(e + 1)],
      `% change in price = ${pc}%, % change in quantity = ${qc}%. Elasticity = ${qc} ÷ ${pc} = ${num(e)}.`
    );
  }),
  g(1, () => {
    const Cn = rnd(40, 70) * 100, I = rnd(10, 20) * 100, G = rnd(10, 20) * 100, X = rnd(8, 15) * 100, M = rnd(5, 12) * 100;
    const gdp = Cn + I + G + X - M;
    return make(
      `In an economy, consumption = Rs ${Cn} crore, investment = Rs ${I} crore, government spending = Rs ${G} crore, exports = Rs ${X} crore and imports = Rs ${M} crore. Find GDP by the expenditure method.`,
      `Rs ${gdp} crore`,
      [`Rs ${Cn + I + G + X + M} crore`, `Rs ${Cn + I + G} crore`, `Rs ${gdp - 2 * (X - M)} crore`],
      `GDP = C + I + G + (X − M) = ${Cn} + ${I} + ${G} + (${X} − ${M}) = ${gdp}.`
    );
  }),
  g(1, () => {
    const c0 = pick([100, 120, 150, 200]), pc = pick([4, 5, 8, 10]);
    const c1 = (c0 * (100 + pc)) / 100;
    return make(
      `The consumer price index rises from ${c0} to ${c1}. Find the rate of inflation.`,
      `${pc}%`,
      [`${c1 - c0}%`, `${pc * 2}%`, `${num((c1 - c0) / c1 * 100)}%`],
      `Inflation = (${c1} − ${c0}) ÷ ${c0} × 100 = ${pc}%.`
    );
  }),
];

export const GEN = {
  junior: { Mathematics: mathJunior, Science: scienceJunior },
  see: { Mathematics: mathSee, Science: scienceSee },
  plus2: { Mathematics: mathPlus2, Physics: physicsPlus2, Chemistry: chemistryPlus2, Accountancy: accountancyPlus2, Economics: economicsPlus2 },
};

/* Run a generator until it gives a valid question (some random picks are rejected) */
export function runGenerator(gen) {
  for (let t = 0; t < 30; t++) {
    const q = gen.fn();
    if (q) return { ...q, difficulty: gen.d };
  }
  return null;
}
