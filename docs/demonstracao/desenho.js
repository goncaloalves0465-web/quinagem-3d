// Desenha as malhas do programa em WebGL. Usado na janela (vista 3D) e no worker (imagens das fichas e das peças).
class Cena3D {
  constructor(tela, opc = {}) {
    this.tela = tela; const g = this.g = tela.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: !!opc.foto });
    if (!g) throw new Error('Este telemóvel não tem WebGL.');
    g.getExtension('OES_element_index_uint'); this.A = new Map(); this.c = { p: [0, -1000, 0], f: [0, 0, 0], u: [0, 0, 1], a: 30, par: false, e: 500, b: ['#e7ecef', '#fbfcfd'] };
    const P = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h)); g.attachShader(p, h) } g.linkProgram(p); return p };
    this.pm = P(`attribute vec3 p,n;attribute vec3 c;uniform mat4 m;uniform vec3 d,o;varying vec3 N,E,C;void main(){vec3 q=p+d;gl_Position=m*vec4(q,1.);N=n;E=o-q;C=c;}`,
      `precision highp float;varying vec3 N,E,C;uniform vec4 k;uniform vec3 l;uniform vec3 q;uniform bool vc;void main(){vec3 e=normalize(E),n=normalize(N);float t=abs(dot(n,e)),u=abs(dot(n,l));vec3 b=vc?C:k.rgb;float f=q.z>.5?q.x+(1.-q.x*.55)*(.72*t+.32*u):1.;vec3 r=b*min(f,1.12);r+=q.y*pow(t,40.)*.55;gl_FragColor=vec4(r,k.a);}`);
    this.pl = P(`attribute vec3 a,b;attribute vec2 s;uniform mat4 m;uniform vec3 d;uniform vec2 v;uniform float w;void main(){vec4 A=m*vec4(a+d,1.),B=m*vec4(b+d,1.);float e=.0001;if(A.w<e&&B.w<e){gl_Position=vec4(2.,2.,2.,1.);return;}if(A.w<e)A=mix(A,B,(e-A.w)/(B.w-A.w));if(B.w<e)B=mix(B,A,(e-B.w)/(A.w-B.w));vec2 x=A.xy/A.w*v,y=B.xy/B.w*v,t=y-x;float l=length(t);t=l>1e-4?t/l:vec2(1.,0.);vec4 q=s.x<.5?A:B;q.xy+=(vec2(-t.y,t.x)*s.y+t*(s.x-.5)*.6)*w/v*q.w;q.z-=.00035*q.w;gl_Position=q;}`,
      `precision mediump float;uniform vec4 k;void main(){gl_FragColor=k;}`);
    this.pf = P(`attribute vec2 p;varying float y;void main(){y=p.y*.5+.5;gl_Position=vec4(p,.9999,1.);}`, `precision mediump float;varying float y;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(a,b,y),1.);}`);
    this.qf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, this.qf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW)
  }
  cor(h) { return [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255) }
  tira(id) { const a = this.A.get(id); if (a) { for (const b of [a.bm, a.bl]) if (b) this.g.deleteBuffer(b); this.A.delete(id) } }
  estado(e) { const a = this.A.get(e.id); if (a) a.e = e }
  // geo: V pontos, T triângulos, C cores por triângulo, L linhas
  malha(e, geo, bufs) {
    const g = this.g; this.tira(e.id); const a = { e, nm: 0, nl: 0 }; this.A.set(e.id, a); if (geo.P) { a.P = geo.P; return }
    const F = i => i == null ? null : bufs[i], V = new Float32Array(F(geo.V)), T = F(geo.T) && new Uint32Array(F(geo.T)), C = F(geo.C) && new Uint8Array(F(geo.C)), L = F(geo.L) && new Uint32Array(F(geo.L));
    let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < V.length; i++) { const k = i % 3; if (V[i] < lo[k]) lo[k] = V[i]; if (V[i] > hi[k]) hi[k] = V[i] } a.lo = lo; a.hi = hi;
    if (T && T.length) {
      const n = T.length, r = new Float32Array(n * 7), u = new Uint8Array(r.buffer);
      for (let i = 0; i < n; i += 3) {
        const p = T[i] * 3, q = T[i + 1] * 3, s = T[i + 2] * 3, ax = V[q] - V[p], ay = V[q + 1] - V[p + 1], az = V[q + 2] - V[p + 2], bx = V[s] - V[p], by = V[s + 1] - V[p + 1], bz = V[s + 2] - V[p + 2];
        let x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; const h = Math.hypot(x, y, z) || 1; x /= h; y /= h; z /= h;
        for (let k = 0; k < 3; k++) { const j = (i + k) * 7, w = T[i + k] * 3; r[j] = V[w]; r[j + 1] = V[w + 1]; r[j + 2] = V[w + 2]; r[j + 3] = x; r[j + 4] = y; r[j + 5] = z; if (C) for (let c = 0; c < 3; c++) u[j * 4 + 24 + c] = C[i + c] }
      }
      a.bm = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, a.bm); g.bufferData(g.ARRAY_BUFFER, r, g.STATIC_DRAW); a.nm = n; a.vc = !!C
    }
    if (L && L.length) {
      const n = L.length / 2, r = new Float32Array(n * 48); let j = 0;
      for (let i = 0; i < n; i++) { const p = L[2 * i] * 3, q = L[2 * i + 1] * 3; for (const [t, s] of [[0, -.5], [1, -.5], [0, .5], [0, .5], [1, -.5], [1, .5]]) { r.set([V[p], V[p + 1], V[p + 2], V[q], V[q + 1], V[q + 2], t, s], j); j += 8 } }
      a.bl = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, a.bl); g.bufferData(g.ARRAY_BUFFER, r, g.STATIC_DRAW); a.nl = n * 6
    }
  }
  base() {
    const c = this.c, s = (a, b) => a.map((x, i) => x - b[i]), n = a => { const h = Math.hypot(...a) || 1; return a.map(x => x / h) }, x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const f = n(s(c.f, c.p)), r = n(x(f, c.u)), u = x(r, f); return { f, r, u }
  }
  matriz(w, h) {
    const { f, r, u } = this.base(), c = this.c, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; let zn = 1e9, zf = -1e9;
    for (const a of this.A.values()) if (a.lo && a.e.vis) for (let i = 0; i < 8; i++) { const z = dot([0, 1, 2].map(k => (i >> k & 1 ? a.hi[k] : a.lo[k]) + a.e.pos[k] - c.p[k]), f); zn = Math.min(zn, z); zf = Math.max(zf, z) }
    if (zn > zf) { zn = 1; zf = 1000 } const m = (zf - zn) * .02 + 1; zf += m; zn -= m; const as = w / h, k = Math.max(1, 1.15 / as); let S, P; this.k = k;
    if (c.par) { S = c.e * k; P = [1 / (S * as), 1 / S, -2 / (zf - zn), -(zf + zn) / (zf - zn), 0, 1] } else { zn = Math.max(zn, zf / 4000, .5); zf = Math.max(zf, zn + 1); const t = Math.tan(c.a * Math.PI / 360) * k; P = [1 / (t * as), 1 / t, -(zf + zn) / (zf - zn), -2 * zf * zn / (zf - zn), -1, 0] }
    // vista: x = r, y = u, z = -f
    const V = [r, u, f.map(x => -x)], t = V.map(q => -dot(q, c.p)), M = new Float32Array(16), L = [[P[0], 0, 0, 0], [0, P[1], 0, 0], [0, 0, P[2], P[3]], [0, 0, P[4], P[5]]];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) M[j * 4 + i] = L[i][0] * (j < 3 ? V[0][j] : t[0]) + L[i][1] * (j < 3 ? V[1][j] : t[1]) + L[i][2] * (j < 3 ? V[2][j] : t[2]) + L[i][3] * (j < 3 ? 0 : 1);
    return M
  }
  pinta(vazio) {
    const g = this.g, w = this.tela.width, h = this.tela.height; if (!w || !h) return; const M = this.M = this.matriz(w, h), at = (p, n, k, s, o, t = g.FLOAT, z = false) => { const l = g.getAttribLocation(p, n); if (l >= 0) { g.enableVertexAttribArray(l); g.vertexAttribPointer(l, k, t, z, s, o) } return l }, u = (p, n) => g.getUniformLocation(p, n);
    g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clearDepth(1); g.depthMask(true); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.disable(g.CULL_FACE);
    if (!vazio) { g.disable(g.DEPTH_TEST); g.disable(g.BLEND); g.useProgram(this.pf); g.bindBuffer(g.ARRAY_BUFFER, this.qf); at(this.pf, 'p', 2, 8, 0); g.uniform3fv(u(this.pf, 'a'), this.cor(this.c.b[0])); g.uniform3fv(u(this.pf, 'b'), this.cor(this.c.b[1])); g.drawArrays(g.TRIANGLE_STRIP, 0, 4) }
    g.enable(g.DEPTH_TEST); g.depthFunc(g.LEQUAL); const b = this.base(), lu = b.f.map((x, i) => -x * .55 + b.r[i] * .45 + b.u[i] * .7), hl = Math.hypot(...lu), par = this.c.par ? this.c.p.map((x, i) => x - b.f[i] * 1e5) : this.c.p;
    const V = [...this.A.values()].filter(a => a.e.vis && !a.P), um = a => {
      if (a.nm) {
        const p = this.pm; g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, a.bm); const L = [at(p, 'p', 3, 28, 0), at(p, 'n', 3, 28, 12), at(p, 'c', 3, 28, 24, g.UNSIGNED_BYTE, true)]; g.uniformMatrix4fv(u(p, 'm'), false, M); g.uniform3fv(u(p, 'd'), a.e.pos); g.uniform3fv(u(p, 'o'), par); g.uniform3fv(u(p, 'l'), lu.map(x => x / hl));
        g.uniform4f(u(p, 'k'), ...a.e.cor, a.e.op); g.uniform3f(u(p, 'q'), Math.min(.35, a.e.amb * .55), a.e.esp, a.e.luz ? 1 : 0); g.uniform1i(u(p, 'vc'), a.vc ? 1 : 0); g.drawArrays(g.TRIANGLES, 0, a.nm); L.forEach(l => l >= 0 && g.disableVertexAttribArray(l))
      }
      if (a.nl) { const p = this.pl; g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, a.bl); const L = [at(p, 'a', 3, 32, 0), at(p, 'b', 3, 32, 12), at(p, 's', 2, 32, 24)]; g.uniformMatrix4fv(u(p, 'm'), false, M); g.uniform3fv(u(p, 'd'), a.e.pos); g.uniform2f(u(p, 'v'), w / 2, h / 2); g.uniform1f(u(p, 'w'), Math.max(1, a.e.lw * (this.dpr || 1))); g.uniform4f(u(p, 'k'), ...a.e.cor, a.e.op); g.drawArrays(g.TRIANGLES, 0, a.nl); L.forEach(l => l >= 0 && g.disableVertexAttribArray(l)) }
    };
    g.disable(g.BLEND); V.filter(a => a.e.op >= 1).forEach(um); g.enable(g.BLEND); g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ONE, g.ONE_MINUS_SRC_ALPHA); g.depthMask(false); V.filter(a => a.e.op < 1).forEach(um); g.depthMask(true)
  }
  ponto(p, w, h) { const M = this.M, q = [0, 1, 3].map(i => M[i] * p[0] + M[4 + i] * p[1] + M[8 + i] * p[2] + M[12 + i]); return q[2] <= 0 ? null : [w / 2 * (1 + q[0] / q[2]), h / 2 * (1 - q[1] / q[2])] }
  // -- dedos e rato
  roda(dx, dy, w, h) {
    const c = this.c, { f, r, u } = this.base(), rot = (v, e, a) => { const s = Math.sin(a), k = Math.cos(a), d = v[0] * e[0] + v[1] * e[1] + v[2] * e[2], x = [e[1] * v[2] - e[2] * v[1], e[2] * v[0] - e[0] * v[2], e[0] * v[1] - e[1] * v[0]]; return v.map((q, i) => q * k + x[i] * s + e[i] * d * (1 - k)) };
    let d = c.p.map((x, i) => x - c.f[i]); d = rot(d, [0, 0, 1], -dx / w * 3.6); const R = rot(r, [0, 0, 1], -dx / w * 3.6), el = Math.asin(Math.max(-1, Math.min(1, d[2] / Math.hypot(...d)))), a = Math.max(-1.55 - el, Math.min(1.55 - el, dy / h * 3)); d = rot(d, R, -a); c.p = c.f.map((x, i) => x + d[i]); c.u = [0, 0, 1]
  }
  move(dx, dy, h) { const c = this.c, { r, u } = this.base(), D = Math.hypot(...c.p.map((x, i) => x - c.f[i])), e = (c.par ? 2 * c.e : 2 * D * Math.tan(c.a * Math.PI / 360)) * (this.k || 1) / h; for (const q of ['p', 'f']) c[q] = c[q].map((x, i) => x - r[i] * dx * e + u[i] * dy * e) }
  perto(k) { const c = this.c; if (c.par) c.e /= k; else c.p = c.p.map((x, i) => c.f[i] + (x - c.f[i]) / k) }
}
self.Cena3D = Cena3D;
