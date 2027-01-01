/* =========================================================
   Núcleo matemático de la herramienta de diversidad (sin interfaz).
   Lo usan diversidad.js, rarefaccion.js y rango.js. Las mismas fórmulas están en
   reproducible/R/diversidad.R y reproducible/python/diversidad.py: si cambias una, cambia las tres.

   Números de Hill ............ Hill (1973); Jost (2006)
   Rarefacción/extrapolación .. Chao et al. (2014), con el Shannon asintótico de Chao et al. (2013)
   Cobertura .................. Chao y Jost (2012)
   Alfa, beta y gamma ......... Jost (2007), con el mismo peso para cada sitio
   Modelos de rango-abundancia  los mismos ajustes de vegan::radfit (Poisson) y vegan::fisher.alpha
   ========================================================= */
window.Hill = (function () {
  const suma = v => v.reduce((a, b) => a + b, 0);

  // log-factorial en caché: LG[k] = ln(k!)
  const LG = [0, 0];
  function lfact(n) {
    for (let i = LG.length; i <= n; i++) LG[i] = LG[i - 1] + Math.log(i);
    return LG[n];
  }
  const lchoose = (n, k) => (k < 0 || k > n) ? -Infinity : lfact(n) - lfact(k) - lfact(n - k);

  /* Diversidad observada de un vector de abundancias */
  function numeros(abundancias) {
    const x = abundancias.filter(a => a > 0), N = suma(x);
    if (!N) return { N: 0, q0: 0, q1: NaN, q2: NaN, H: NaN, simpson: NaN };
    const p = x.map(a => a / N);
    const H = Math.abs(suma(p.map(v => v * Math.log(v)))), simpson = suma(p.map(v => v * v));
    return { N, q0: x.length, q1: Math.exp(H), q2: 1 / simpson, H, simpson };
  }

  /* Estadísticos de un sitio para rarefacción, extrapolación y cobertura */
  function estadisticos(ab) {
    const x = ab.filter(v => v > 0).map(Math.round).filter(v => v > 0), n = suma(x), S = x.length;
    const f1 = x.filter(v => v === 1).length, f2 = x.filter(v => v === 2).length;
    const f0 = n > 1 ? (n - 1) / n * (f2 > 0 ? f1 * f1 / (2 * f2) : f1 * (f1 - 1) / 2) : 0;   // Chao1
    const sumXX = suma(x.map(v => v * (v - 1)));
    const obs = numeros(x), D1obs = obs.q1, D2obs = obs.q2;
    // A: fracción que interviene en la cobertura y en el Shannon asintótico
    const A = f1 > 0 ? (f0 > 0 ? n * f0 / (n * f0 + f1) : 0) : 1;
    let H = 0, acc = 0; const arm = [];                       // arm[k] = Σ_{j=k}^{n−1} 1/j
    for (let k = n - 1; k >= 1; k--) { acc += 1 / k; arm[k] = acc; }
    x.forEach(v => { if (v <= n - 1) H += v / n * arm[v]; });
    if (f1 > 0 && A > 0) {
      let t = 0, pot = 1;
      for (let j = 1; j < 200000; j++) { pot *= A; const term = pot / (n - 1 + j); t += term; if (term < 1e-12) break; }
      H += f1 / n * t;
    }
    const e = { x, n, S, f1, f2, f0, A, sumXX, D1obs, D2obs, D1: Math.max(Math.exp(H), D1obs),
      D2: n > 1 && sumXX > 0 ? Math.max(n * (n - 1) / sumXX, D2obs) : D2obs, S0: S + f0 };
    e.cobertura = n > 1 ? cobertura(e, n) : 0;
    return e;
  }

  /* Diversidad de orden q esperada con m individuos (m entero) */
  function D(e, q, m) {
    const { x, n, S, f0, A, sumXX } = e;
    if (m <= 0) return 0;
    if (q === 2) return 1 / (1 / m + (1 - 1 / m) * (n > 1 ? sumXX / (n * (n - 1)) : 0));
    if (m <= n) {
      const lc = lchoose(n, m);
      if (q === 0) return suma(x.map(X => 1 - Math.exp(lchoose(n - X, m) - lc)));
      let h = 0;
      for (let k = 1; k <= m; k++) {
        let fk = 0;
        for (const X of x) if (k <= X && m - k <= n - X) fk += Math.exp(lchoose(X, k) + lchoose(n - X, m - k) - lc);
        if (fk) h -= (k / m) * Math.log(k / m) * fk;
      }
      return Math.exp(h);
    }
    const fac = f0 > 0 ? 1 - Math.pow(A, m - n) : 0;
    return q === 0 ? S + f0 * fac : e.D1obs + (e.D1 - e.D1obs) * fac;
  }

  /* Cobertura esperada con m individuos (Chao y Jost, 2012) */
  function cobertura(e, m) {
    const { x, n, f1, A } = e;
    if (m <= 0) return 0;
    if (m < n) {
      const lc = lchoose(n - 1, m);
      return 1 - suma(x.map(X => X / n * Math.exp(lchoose(n - X, m) - lc)));
    }
    return 1 - f1 / n * Math.pow(A, m - n + 1);
  }

  /* Entre dos tamaños enteros se interpola en línea recta */
  const enM = (f, m) => { const a = Math.floor(m), r = m - a; return r < 1e-9 ? f(a) : (1 - r) * f(a) + r * f(a + 1); };

  /* Número de individuos con el que se alcanza la cobertura C (puede no ser entero) */
  function mParaCobertura(e, C) {
    const { n, f1, A } = e;
    if (C >= e.cobertura) {
      if (!f1 || A <= 0 || A >= 1) return n;
      return n + Math.max(0, (Math.log(n / f1) + Math.log(1 - C)) / Math.log(A) - 1);
    }
    let a = 0, b = n;
    while (b - a > 1) { const c = (a + b) >> 1; if (cobertura(e, c) < C) a = c; else b = c; }
    const ca = cobertura(e, a), cb = cobertura(e, b);
    return a + (cb > ca ? (C - ca) / (cb - ca) : 0);
  }
  const Dcob = (e, q, C) => enM(m => D(e, q, m), mParaCobertura(e, C));

  /* Puntos de comparación entre sitios: mismo esfuerzo (m) y misma cobertura (C) */
  const comparacion = E => ({
    m: Math.min(Math.max(...E.map(e => e.n)), 2 * Math.min(...E.map(e => e.n))),
    C: Math.min(...E.map(e => cobertura(e, 2 * e.n)))
  });

  /* Partición multiplicativa: gamma = alfa × beta. columnas: abundancias por sitio, mismas especies y orden.
     Cada sitio pesa igual (se trabaja con abundancias relativas). beta va de 1 a N. */
  function particion(columnas) {
    const cols = columnas.filter(c => suma(c) > 0), N = cols.length;
    if (N < 2) return null;
    const P = cols.map(c => { const t = suma(c); return c.map(v => v / t); });
    const media = P[0].map((_, i) => suma(P.map(p => p[i])) / N);
    const H = p => -suma(p.map(v => v > 0 ? v * Math.log(v) : 0)), S2 = p => suma(p.map(v => v * v)), S = p => p.filter(v => v > 0).length;
    const alfa = [suma(P.map(S)) / N, Math.exp(suma(P.map(H)) / N), 1 / (suma(P.map(S2)) / N)];
    const gamma = [S(media), Math.exp(H(media)), 1 / S2(media)];
    return [0, 1, 2].map(q => ({ q, N, alfa: alfa[q], gamma: gamma[q], beta: gamma[q] / alfa[q], recambio: (gamma[q] / alfa[q] - 1) / (N - 1) }));
  }

  // ---------- Rango-abundancia ----------
  const lgamma = z => {           // Lanczos
    const g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < .5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
    z -= 1; let a = 0.99999999999980993; g.forEach((c, i) => a += c / (z + i + 1));
    const t = z + 7.5; return .5 * Math.log(2 * Math.PI) + (z + .5) * Math.log(t) - t + Math.log(a);
  };
  function qnorm(p) {             // Acklam + un paso de Halley
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239],
      b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572],
      c = [-.007784894002430293, -.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783],
      d = [.007784695709041462, .3224671290700398, 2.445134137142996, 3.754408661907416];
    const cola = r => (((((c[0] * r + c[1]) * r + c[2]) * r + c[3]) * r + c[4]) * r + c[5]) / ((((d[0] * r + d[1]) * r + d[2]) * r + d[3]) * r + 1);
    if (p < .02425) return cola(Math.sqrt(-2 * Math.log(p)));
    if (p > 1 - .02425) return -cola(Math.sqrt(-2 * Math.log(1 - p)));
    const q = p - .5, r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  const logLik = (x, mu) => suma(x.map((v, i) => v * Math.log(mu[i]) - mu[i] - lgamma(v + 1)));

  /* Alfa de Fisher: S = α ln(1 + N/α) */
  function fisher(S, N) {
    if (S < 2 || N <= S) return NaN;
    let a = 1e-6, b = 1e6;
    for (let i = 0; i < 200; i++) { const c = Math.sqrt(a * b); if (c * Math.log(1 + N / c) < S) a = c; else b = c; }
    return Math.sqrt(a * b);
  }

  /* Ajusta tres modelos a las abundancias ordenadas, por máxima verosimilitud de Poisson */
  function modelosRango(ab) {
    const x = ab.filter(v => v > 0).sort((a, b) => b - a), S = x.length, J = suma(x);
    if (S < 3) return [];
    const aic = (mu, k) => -2 * logLik(x, mu) + 2 * k, res = [];
    // Barra fraccionada (vara quebrada): sin parámetros
    let acc = 0; const bs = []; for (let r = S; r >= 1; r--) { acc += 1 / r; bs[r - 1] = J / S * acc; }
    res.push({ id: "barra", nombre: "Barra fraccionada", mu: bs, aic: aic(bs, 0), par: "sin parámetros" });
    // Serie geométrica (preferencia de nicho): a_r = J α (1 − α)^(r − 1)
    const geo = al => x.map((_, i) => J * al * Math.pow(1 - al, i));
    const gr = (Math.sqrt(5) - 1) / 2; let a = 1e-6, b = 1 - 1e-6;
    for (let i = 0; i < 120; i++) { const c = b - gr * (b - a), d = a + gr * (b - a); if (logLik(x, geo(c)) > logLik(x, geo(d))) b = d; else a = c; }
    const al = (a + b) / 2;
    res.push({ id: "geometrica", nombre: "Serie geométrica", mu: geo(al), aic: aic(geo(al), 1), par: "α = ", v: [al] });
    // Lognormal: ln(a_r) = μ + σ z_r ; regresión de Poisson por mínimos cuadrados iterados
    const aj = S <= 10 ? 3 / 8 : 1 / 2, z = x.map((_, i) => -qnorm((i + 1 - aj) / (S + 1 - 2 * aj)));
    let eta = x.map(v => Math.log(v + .1)), m0 = 0, s0 = 0;
    for (let it = 0; it < 100; it++) {
      const mu = eta.map(Math.exp), y = x.map((v, i) => eta[i] + (v - mu[i]) / mu[i]);
      const W = suma(mu), zx = suma(mu.map((w, i) => w * z[i])) / W, yx = suma(mu.map((w, i) => w * y[i])) / W;
      const s = suma(mu.map((w, i) => w * (z[i] - zx) * (y[i] - yx))) / suma(mu.map((w, i) => w * (z[i] - zx) ** 2)), m = yx - s * zx;
      const d = Math.abs(s - s0) + Math.abs(m - m0); m0 = m; s0 = s; eta = z.map(v => m + s * v); if (d < 1e-12) break;
    }
    const ln = eta.map(Math.exp);
    res.push({ id: "lognormal", nombre: "Lognormal", mu: ln, aic: aic(ln, 2), par: "μ, σ = ", v: [m0, s0] });
    return res;
  }

  return { suma, numeros, estadisticos, D, cobertura, enM, mParaCobertura, Dcob, comparacion, particion, fisher, modelosRango };
})();
