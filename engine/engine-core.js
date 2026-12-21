(function () {
  "use strict";
  /*! pako 2.1.0 https://github.com/nodeca/pako @license (MIT AND Zlib) */ function me(
    t,
  ) {
    let n = t.length;
    for (; --n >= 0; ) t[n] = 0;
  }
  const Jo = 0,
    pa = 1,
    Vo = 2,
    qo = 3,
    Qo = 258,
    Mn = 29,
    ze = 256,
    Le = ze + 1 + Mn,
    be = 30,
    En = 19,
    ga = 2 * Le + 1,
    ne = 15,
    An = 16,
    ti = 7,
    In = 256,
    _a = 16,
    ma = 17,
    ba = 18,
    Tn = new Uint8Array([
      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
      5, 5, 5, 0,
    ]),
    an = new Uint8Array([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
      11, 11, 12, 12, 13, 13,
    ]),
    ei = new Uint8Array([
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7,
    ]),
    wa = new Uint8Array([
      16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
    ]),
    ni = 512,
    Gt = new Array((Le + 2) * 2);
  me(Gt);
  const Re = new Array(be * 2);
  me(Re);
  const $e = new Array(ni);
  me($e);
  const Ce = new Array(Qo - qo + 1);
  me(Ce);
  const zn = new Array(Mn);
  me(zn);
  const on = new Array(be);
  me(on);
  function Ln(t, n, e, a, i) {
    ((this.static_tree = t),
      (this.extra_bits = n),
      (this.extra_base = e),
      (this.elems = a),
      (this.max_length = i),
      (this.has_stree = t && t.length));
  }
  let ya, ka, xa;
  function Rn(t, n) {
    ((this.dyn_tree = t), (this.max_code = 0), (this.stat_desc = n));
  }
  const va = (t) => (t < 256 ? $e[t] : $e[256 + (t >>> 7)]),
    Ne = (t, n) => {
      ((t.pending_buf[t.pending++] = n & 255),
        (t.pending_buf[t.pending++] = (n >>> 8) & 255));
    },
    Et = (t, n, e) => {
      t.bi_valid > An - e
        ? ((t.bi_buf |= (n << t.bi_valid) & 65535),
          Ne(t, t.bi_buf),
          (t.bi_buf = n >> (An - t.bi_valid)),
          (t.bi_valid += e - An))
        : ((t.bi_buf |= (n << t.bi_valid) & 65535), (t.bi_valid += e));
    },
    Ct = (t, n, e) => {
      Et(t, e[n * 2], e[n * 2 + 1]);
    },
    Sa = (t, n) => {
      let e = 0;
      do ((e |= t & 1), (t >>>= 1), (e <<= 1));
      while (--n > 0);
      return e >>> 1;
    },
    ai = (t) => {
      t.bi_valid === 16
        ? (Ne(t, t.bi_buf), (t.bi_buf = 0), (t.bi_valid = 0))
        : t.bi_valid >= 8 &&
          ((t.pending_buf[t.pending++] = t.bi_buf & 255),
          (t.bi_buf >>= 8),
          (t.bi_valid -= 8));
    },
    oi = (t, n) => {
      const e = n.dyn_tree,
        a = n.max_code,
        i = n.stat_desc.static_tree,
        o = n.stat_desc.has_stree,
        l = n.stat_desc.extra_bits,
        s = n.stat_desc.extra_base,
        _ = n.stat_desc.max_length;
      let r,
        c,
        k,
        u,
        p,
        f,
        h = 0;
      for (u = 0; u <= ne; u++) t.bl_count[u] = 0;
      for (e[t.heap[t.heap_max] * 2 + 1] = 0, r = t.heap_max + 1; r < ga; r++)
        ((c = t.heap[r]),
          (u = e[e[c * 2 + 1] * 2 + 1] + 1),
          u > _ && ((u = _), h++),
          (e[c * 2 + 1] = u),
          !(c > a) &&
            (t.bl_count[u]++,
            (p = 0),
            c >= s && (p = l[c - s]),
            (f = e[c * 2]),
            (t.opt_len += f * (u + p)),
            o && (t.static_len += f * (i[c * 2 + 1] + p))));
      if (h !== 0) {
        do {
          for (u = _ - 1; t.bl_count[u] === 0; ) u--;
          (t.bl_count[u]--,
            (t.bl_count[u + 1] += 2),
            t.bl_count[_]--,
            (h -= 2));
        } while (h > 0);
        for (u = _; u !== 0; u--)
          for (c = t.bl_count[u]; c !== 0; )
            ((k = t.heap[--r]),
              !(k > a) &&
                (e[k * 2 + 1] !== u &&
                  ((t.opt_len += (u - e[k * 2 + 1]) * e[k * 2]),
                  (e[k * 2 + 1] = u)),
                c--));
      }
    },
    Ma = (t, n, e) => {
      const a = new Array(ne + 1);
      let i = 0,
        o,
        l;
      for (o = 1; o <= ne; o++) ((i = (i + e[o - 1]) << 1), (a[o] = i));
      for (l = 0; l <= n; l++) {
        let s = t[l * 2 + 1];
        s !== 0 && (t[l * 2] = Sa(a[s]++, s));
      }
    },
    ii = () => {
      let t, n, e, a, i;
      const o = new Array(ne + 1);
      for (e = 0, a = 0; a < Mn - 1; a++)
        for (zn[a] = e, t = 0; t < 1 << Tn[a]; t++) Ce[e++] = a;
      for (Ce[e - 1] = a, i = 0, a = 0; a < 16; a++)
        for (on[a] = i, t = 0; t < 1 << an[a]; t++) $e[i++] = a;
      for (i >>= 7; a < be; a++)
        for (on[a] = i << 7, t = 0; t < 1 << (an[a] - 7); t++)
          $e[256 + i++] = a;
      for (n = 0; n <= ne; n++) o[n] = 0;
      for (t = 0; t <= 143; ) ((Gt[t * 2 + 1] = 8), t++, o[8]++);
      for (; t <= 255; ) ((Gt[t * 2 + 1] = 9), t++, o[9]++);
      for (; t <= 279; ) ((Gt[t * 2 + 1] = 7), t++, o[7]++);
      for (; t <= 287; ) ((Gt[t * 2 + 1] = 8), t++, o[8]++);
      for (Ma(Gt, Le + 1, o), t = 0; t < be; t++)
        ((Re[t * 2 + 1] = 5), (Re[t * 2] = Sa(t, 5)));
      ((ya = new Ln(Gt, Tn, ze + 1, Le, ne)),
        (ka = new Ln(Re, an, 0, be, ne)),
        (xa = new Ln(new Array(0), ei, 0, En, ti)));
    },
    Ea = (t) => {
      let n;
      for (n = 0; n < Le; n++) t.dyn_ltree[n * 2] = 0;
      for (n = 0; n < be; n++) t.dyn_dtree[n * 2] = 0;
      for (n = 0; n < En; n++) t.bl_tree[n * 2] = 0;
      ((t.dyn_ltree[In * 2] = 1),
        (t.opt_len = t.static_len = 0),
        (t.sym_next = t.matches = 0));
    },
    Aa = (t) => {
      (t.bi_valid > 8
        ? Ne(t, t.bi_buf)
        : t.bi_valid > 0 && (t.pending_buf[t.pending++] = t.bi_buf),
        (t.bi_buf = 0),
        (t.bi_valid = 0));
    },
    Ia = (t, n, e, a) => {
      const i = n * 2,
        o = e * 2;
      return t[i] < t[o] || (t[i] === t[o] && a[n] <= a[e]);
    },
    $n = (t, n, e) => {
      const a = t.heap[e];
      let i = e << 1;
      for (
        ;
        i <= t.heap_len &&
        (i < t.heap_len && Ia(n, t.heap[i + 1], t.heap[i], t.depth) && i++,
        !Ia(n, a, t.heap[i], t.depth));
      )
        ((t.heap[e] = t.heap[i]), (e = i), (i <<= 1));
      t.heap[e] = a;
    },
    Ta = (t, n, e) => {
      let a,
        i,
        o = 0,
        l,
        s;
      if (t.sym_next !== 0)
        do
          ((a = t.pending_buf[t.sym_buf + o++] & 255),
            (a += (t.pending_buf[t.sym_buf + o++] & 255) << 8),
            (i = t.pending_buf[t.sym_buf + o++]),
            a === 0
              ? Ct(t, i, n)
              : ((l = Ce[i]),
                Ct(t, l + ze + 1, n),
                (s = Tn[l]),
                s !== 0 && ((i -= zn[l]), Et(t, i, s)),
                a--,
                (l = va(a)),
                Ct(t, l, e),
                (s = an[l]),
                s !== 0 && ((a -= on[l]), Et(t, a, s))));
        while (o < t.sym_next);
      Ct(t, In, n);
    },
    Cn = (t, n) => {
      const e = n.dyn_tree,
        a = n.stat_desc.static_tree,
        i = n.stat_desc.has_stree,
        o = n.stat_desc.elems;
      let l,
        s,
        _ = -1,
        r;
      for (t.heap_len = 0, t.heap_max = ga, l = 0; l < o; l++)
        e[l * 2] !== 0
          ? ((t.heap[++t.heap_len] = _ = l), (t.depth[l] = 0))
          : (e[l * 2 + 1] = 0);
      for (; t.heap_len < 2; )
        ((r = t.heap[++t.heap_len] = _ < 2 ? ++_ : 0),
          (e[r * 2] = 1),
          (t.depth[r] = 0),
          t.opt_len--,
          i && (t.static_len -= a[r * 2 + 1]));
      for (n.max_code = _, l = t.heap_len >> 1; l >= 1; l--) $n(t, e, l);
      r = o;
      do
        ((l = t.heap[1]),
          (t.heap[1] = t.heap[t.heap_len--]),
          $n(t, e, 1),
          (s = t.heap[1]),
          (t.heap[--t.heap_max] = l),
          (t.heap[--t.heap_max] = s),
          (e[r * 2] = e[l * 2] + e[s * 2]),
          (t.depth[r] =
            (t.depth[l] >= t.depth[s] ? t.depth[l] : t.depth[s]) + 1),
          (e[l * 2 + 1] = e[s * 2 + 1] = r),
          (t.heap[1] = r++),
          $n(t, e, 1));
      while (t.heap_len >= 2);
      ((t.heap[--t.heap_max] = t.heap[1]), oi(t, n), Ma(e, _, t.bl_count));
    },
    za = (t, n, e) => {
      let a,
        i = -1,
        o,
        l = n[1],
        s = 0,
        _ = 7,
        r = 4;
      for (
        l === 0 && ((_ = 138), (r = 3)), n[(e + 1) * 2 + 1] = 65535, a = 0;
        a <= e;
        a++
      )
        ((o = l),
          (l = n[(a + 1) * 2 + 1]),
          !(++s < _ && o === l) &&
            (s < r
              ? (t.bl_tree[o * 2] += s)
              : o !== 0
                ? (o !== i && t.bl_tree[o * 2]++, t.bl_tree[_a * 2]++)
                : s <= 10
                  ? t.bl_tree[ma * 2]++
                  : t.bl_tree[ba * 2]++,
            (s = 0),
            (i = o),
            l === 0
              ? ((_ = 138), (r = 3))
              : o === l
                ? ((_ = 6), (r = 3))
                : ((_ = 7), (r = 4))));
    },
    La = (t, n, e) => {
      let a,
        i = -1,
        o,
        l = n[1],
        s = 0,
        _ = 7,
        r = 4;
      for (l === 0 && ((_ = 138), (r = 3)), a = 0; a <= e; a++)
        if (((o = l), (l = n[(a + 1) * 2 + 1]), !(++s < _ && o === l))) {
          if (s < r)
            do Ct(t, o, t.bl_tree);
            while (--s !== 0);
          else
            o !== 0
              ? (o !== i && (Ct(t, o, t.bl_tree), s--),
                Ct(t, _a, t.bl_tree),
                Et(t, s - 3, 2))
              : s <= 10
                ? (Ct(t, ma, t.bl_tree), Et(t, s - 3, 3))
                : (Ct(t, ba, t.bl_tree), Et(t, s - 11, 7));
          ((s = 0),
            (i = o),
            l === 0
              ? ((_ = 138), (r = 3))
              : o === l
                ? ((_ = 6), (r = 3))
                : ((_ = 7), (r = 4)));
        }
    },
    ri = (t) => {
      let n;
      for (
        za(t, t.dyn_ltree, t.l_desc.max_code),
          za(t, t.dyn_dtree, t.d_desc.max_code),
          Cn(t, t.bl_desc),
          n = En - 1;
        n >= 3 && t.bl_tree[wa[n] * 2 + 1] === 0;
        n--
      );
      return ((t.opt_len += 3 * (n + 1) + 5 + 5 + 4), n);
    },
    si = (t, n, e, a) => {
      let i;
      for (
        Et(t, n - 257, 5), Et(t, e - 1, 5), Et(t, a - 4, 4), i = 0;
        i < a;
        i++
      )
        Et(t, t.bl_tree[wa[i] * 2 + 1], 3);
      (La(t, t.dyn_ltree, n - 1), La(t, t.dyn_dtree, e - 1));
    },
    li = (t) => {
      let n = 4093624447,
        e;
      for (e = 0; e <= 31; e++, n >>>= 1)
        if (n & 1 && t.dyn_ltree[e * 2] !== 0) return 0;
      if (
        t.dyn_ltree[18] !== 0 ||
        t.dyn_ltree[20] !== 0 ||
        t.dyn_ltree[26] !== 0
      )
        return 1;
      for (e = 32; e < ze; e++) if (t.dyn_ltree[e * 2] !== 0) return 1;
      return 0;
    };
  let Ra = !1;
  const ci = (t) => {
      (Ra || (ii(), (Ra = !0)),
        (t.l_desc = new Rn(t.dyn_ltree, ya)),
        (t.d_desc = new Rn(t.dyn_dtree, ka)),
        (t.bl_desc = new Rn(t.bl_tree, xa)),
        (t.bi_buf = 0),
        (t.bi_valid = 0),
        Ea(t));
    },
    $a = (t, n, e, a) => {
      (Et(t, (Jo << 1) + (a ? 1 : 0), 3),
        Aa(t),
        Ne(t, e),
        Ne(t, ~e),
        e && t.pending_buf.set(t.window.subarray(n, n + e), t.pending),
        (t.pending += e));
    },
    fi = (t) => {
      (Et(t, pa << 1, 3), Ct(t, In, Gt), ai(t));
    },
    di = (t, n, e, a) => {
      let i,
        o,
        l = 0;
      (t.level > 0
        ? (t.strm.data_type === 2 && (t.strm.data_type = li(t)),
          Cn(t, t.l_desc),
          Cn(t, t.d_desc),
          (l = ri(t)),
          (i = (t.opt_len + 3 + 7) >>> 3),
          (o = (t.static_len + 3 + 7) >>> 3),
          o <= i && (i = o))
        : (i = o = e + 5),
        e + 4 <= i && n !== -1
          ? $a(t, n, e, a)
          : t.strategy === 4 || o === i
            ? (Et(t, (pa << 1) + (a ? 1 : 0), 3), Ta(t, Gt, Re))
            : (Et(t, (Vo << 1) + (a ? 1 : 0), 3),
              si(t, t.l_desc.max_code + 1, t.d_desc.max_code + 1, l + 1),
              Ta(t, t.dyn_ltree, t.dyn_dtree)),
        Ea(t),
        a && Aa(t));
    },
    hi = (t, n, e) => (
      (t.pending_buf[t.sym_buf + t.sym_next++] = n),
      (t.pending_buf[t.sym_buf + t.sym_next++] = n >> 8),
      (t.pending_buf[t.sym_buf + t.sym_next++] = e),
      n === 0
        ? t.dyn_ltree[e * 2]++
        : (t.matches++,
          n--,
          t.dyn_ltree[(Ce[e] + ze + 1) * 2]++,
          t.dyn_dtree[va(n) * 2]++),
      t.sym_next === t.sym_end
    );
  var ui = ci,
    pi = $a,
    gi = di,
    _i = hi,
    mi = fi,
    bi = {
      _tr_init: ui,
      _tr_stored_block: pi,
      _tr_flush_block: gi,
      _tr_tally: _i,
      _tr_align: mi,
    },
    Oe = (t, n, e, a) => {
      let i = (t & 65535) | 0,
        o = ((t >>> 16) & 65535) | 0,
        l = 0;
      for (; e !== 0; ) {
        ((l = e > 2e3 ? 2e3 : e), (e -= l));
        do ((i = (i + n[a++]) | 0), (o = (o + i) | 0));
        while (--l);
        ((i %= 65521), (o %= 65521));
      }
      return i | (o << 16) | 0;
    };
  const wi = () => {
      let t,
        n = [];
      for (var e = 0; e < 256; e++) {
        t = e;
        for (var a = 0; a < 8; a++)
          t = t & 1 ? 3988292384 ^ (t >>> 1) : t >>> 1;
        n[e] = t;
      }
      return n;
    },
    yi = new Uint32Array(wi());
  var kt = (t, n, e, a) => {
      const i = yi,
        o = a + e;
      t ^= -1;
      for (let l = a; l < o; l++) t = (t >>> 8) ^ i[(t ^ n[l]) & 255];
      return t ^ -1;
    },
    ae = {
      2: "need dictionary",
      1: "stream end",
      0: "",
      "-1": "file error",
      "-2": "stream error",
      "-3": "data error",
      "-4": "insufficient memory",
      "-5": "buffer error",
      "-6": "incompatible version",
    },
    De = {
      Z_NO_FLUSH: 0,
      Z_PARTIAL_FLUSH: 1,
      Z_SYNC_FLUSH: 2,
      Z_FULL_FLUSH: 3,
      Z_FINISH: 4,
      Z_BLOCK: 5,
      Z_TREES: 6,
      Z_OK: 0,
      Z_STREAM_END: 1,
      Z_NEED_DICT: 2,
      Z_ERRNO: -1,
      Z_STREAM_ERROR: -2,
      Z_DATA_ERROR: -3,
      Z_MEM_ERROR: -4,
      Z_BUF_ERROR: -5,
      Z_NO_COMPRESSION: 0,
      Z_BEST_SPEED: 1,
      Z_BEST_COMPRESSION: 9,
      Z_DEFAULT_COMPRESSION: -1,
      Z_FILTERED: 1,
      Z_HUFFMAN_ONLY: 2,
      Z_RLE: 3,
      Z_FIXED: 4,
      Z_DEFAULT_STRATEGY: 0,
      Z_BINARY: 0,
      Z_TEXT: 1,
      Z_UNKNOWN: 2,
      Z_DEFLATED: 8,
    };
  const {
      _tr_init: ki,
      _tr_stored_block: Nn,
      _tr_flush_block: xi,
      _tr_tally: Yt,
      _tr_align: vi,
    } = bi,
    {
      Z_NO_FLUSH: Wt,
      Z_PARTIAL_FLUSH: Si,
      Z_FULL_FLUSH: Mi,
      Z_FINISH: Lt,
      Z_BLOCK: Ca,
      Z_OK: vt,
      Z_STREAM_END: Na,
      Z_STREAM_ERROR: Nt,
      Z_DATA_ERROR: Ei,
      Z_BUF_ERROR: On,
      Z_DEFAULT_COMPRESSION: Ai,
      Z_FILTERED: Ii,
      Z_HUFFMAN_ONLY: rn,
      Z_RLE: Ti,
      Z_FIXED: zi,
      Z_DEFAULT_STRATEGY: Li,
      Z_UNKNOWN: Ri,
      Z_DEFLATED: sn,
    } = De,
    $i = 9,
    Ci = 15,
    Ni = 8,
    Dn = 256 + 1 + 29,
    Oi = 30,
    Di = 19,
    Ui = 2 * Dn + 1,
    Zi = 15,
    st = 3,
    Jt = 258,
    Ot = Jt + st + 1,
    Fi = 32,
    we = 42,
    Un = 57,
    Zn = 69,
    Fn = 73,
    Gn = 91,
    Pn = 103,
    oe = 113,
    Ue = 666,
    Mt = 1,
    ye = 2,
    ie = 3,
    ke = 4,
    Gi = 3,
    re = (t, n) => ((t.msg = ae[n]), n),
    Oa = (t) => t * 2 - (t > 4 ? 9 : 0),
    Vt = (t) => {
      let n = t.length;
      for (; --n >= 0; ) t[n] = 0;
    },
    Pi = (t) => {
      let n,
        e,
        a,
        i = t.w_size;
      ((n = t.hash_size), (a = n));
      do ((e = t.head[--a]), (t.head[a] = e >= i ? e - i : 0));
      while (--n);
      ((n = i), (a = n));
      do ((e = t.prev[--a]), (t.prev[a] = e >= i ? e - i : 0));
      while (--n);
    };
  let qt = (t, n, e) => ((n << t.hash_shift) ^ e) & t.hash_mask;
  const At = (t) => {
      const n = t.state;
      let e = n.pending;
      (e > t.avail_out && (e = t.avail_out),
        e !== 0 &&
          (t.output.set(
            n.pending_buf.subarray(n.pending_out, n.pending_out + e),
            t.next_out,
          ),
          (t.next_out += e),
          (n.pending_out += e),
          (t.total_out += e),
          (t.avail_out -= e),
          (n.pending -= e),
          n.pending === 0 && (n.pending_out = 0)));
    },
    It = (t, n) => {
      (xi(
        t,
        t.block_start >= 0 ? t.block_start : -1,
        t.strstart - t.block_start,
        n,
      ),
        (t.block_start = t.strstart),
        At(t.strm));
    },
    ct = (t, n) => {
      t.pending_buf[t.pending++] = n;
    },
    Ze = (t, n) => {
      ((t.pending_buf[t.pending++] = (n >>> 8) & 255),
        (t.pending_buf[t.pending++] = n & 255));
    },
    Bn = (t, n, e, a) => {
      let i = t.avail_in;
      return (
        i > a && (i = a),
        i === 0
          ? 0
          : ((t.avail_in -= i),
            n.set(t.input.subarray(t.next_in, t.next_in + i), e),
            t.state.wrap === 1
              ? (t.adler = Oe(t.adler, n, i, e))
              : t.state.wrap === 2 && (t.adler = kt(t.adler, n, i, e)),
            (t.next_in += i),
            (t.total_in += i),
            i)
      );
    },
    Da = (t, n) => {
      let e = t.max_chain_length,
        a = t.strstart,
        i,
        o,
        l = t.prev_length,
        s = t.nice_match;
      const _ = t.strstart > t.w_size - Ot ? t.strstart - (t.w_size - Ot) : 0,
        r = t.window,
        c = t.w_mask,
        k = t.prev,
        u = t.strstart + Jt;
      let p = r[a + l - 1],
        f = r[a + l];
      (t.prev_length >= t.good_match && (e >>= 2),
        s > t.lookahead && (s = t.lookahead));
      do
        if (
          ((i = n),
          !(
            r[i + l] !== f ||
            r[i + l - 1] !== p ||
            r[i] !== r[a] ||
            r[++i] !== r[a + 1]
          ))
        ) {
          ((a += 2), i++);
          do;
          while (
            r[++a] === r[++i] &&
            r[++a] === r[++i] &&
            r[++a] === r[++i] &&
            r[++a] === r[++i] &&
            r[++a] === r[++i] &&
            r[++a] === r[++i] &&
            r[++a] === r[++i] &&
            r[++a] === r[++i] &&
            a < u
          );
          if (((o = Jt - (u - a)), (a = u - Jt), o > l)) {
            if (((t.match_start = n), (l = o), o >= s)) break;
            ((p = r[a + l - 1]), (f = r[a + l]));
          }
        }
      while ((n = k[n & c]) > _ && --e !== 0);
      return l <= t.lookahead ? l : t.lookahead;
    },
    xe = (t) => {
      const n = t.w_size;
      let e, a, i;
      do {
        if (
          ((a = t.window_size - t.lookahead - t.strstart),
          t.strstart >= n + (n - Ot) &&
            (t.window.set(t.window.subarray(n, n + n - a), 0),
            (t.match_start -= n),
            (t.strstart -= n),
            (t.block_start -= n),
            t.insert > t.strstart && (t.insert = t.strstart),
            Pi(t),
            (a += n)),
          t.strm.avail_in === 0)
        )
          break;
        if (
          ((e = Bn(t.strm, t.window, t.strstart + t.lookahead, a)),
          (t.lookahead += e),
          t.lookahead + t.insert >= st)
        )
          for (
            i = t.strstart - t.insert,
              t.ins_h = t.window[i],
              t.ins_h = qt(t, t.ins_h, t.window[i + 1]);
            t.insert &&
            ((t.ins_h = qt(t, t.ins_h, t.window[i + st - 1])),
            (t.prev[i & t.w_mask] = t.head[t.ins_h]),
            (t.head[t.ins_h] = i),
            i++,
            t.insert--,
            !(t.lookahead + t.insert < st));
          );
      } while (t.lookahead < Ot && t.strm.avail_in !== 0);
    },
    Ua = (t, n) => {
      let e =
          t.pending_buf_size - 5 > t.w_size ? t.w_size : t.pending_buf_size - 5,
        a,
        i,
        o,
        l = 0,
        s = t.strm.avail_in;
      do {
        if (
          ((a = 65535),
          (o = (t.bi_valid + 42) >> 3),
          t.strm.avail_out < o ||
            ((o = t.strm.avail_out - o),
            (i = t.strstart - t.block_start),
            a > i + t.strm.avail_in && (a = i + t.strm.avail_in),
            a > o && (a = o),
            a < e &&
              ((a === 0 && n !== Lt) || n === Wt || a !== i + t.strm.avail_in)))
        )
          break;
        ((l = n === Lt && a === i + t.strm.avail_in ? 1 : 0),
          Nn(t, 0, 0, l),
          (t.pending_buf[t.pending - 4] = a),
          (t.pending_buf[t.pending - 3] = a >> 8),
          (t.pending_buf[t.pending - 2] = ~a),
          (t.pending_buf[t.pending - 1] = ~a >> 8),
          At(t.strm),
          i &&
            (i > a && (i = a),
            t.strm.output.set(
              t.window.subarray(t.block_start, t.block_start + i),
              t.strm.next_out,
            ),
            (t.strm.next_out += i),
            (t.strm.avail_out -= i),
            (t.strm.total_out += i),
            (t.block_start += i),
            (a -= i)),
          a &&
            (Bn(t.strm, t.strm.output, t.strm.next_out, a),
            (t.strm.next_out += a),
            (t.strm.avail_out -= a),
            (t.strm.total_out += a)));
      } while (l === 0);
      return (
        (s -= t.strm.avail_in),
        s &&
          (s >= t.w_size
            ? ((t.matches = 2),
              t.window.set(
                t.strm.input.subarray(
                  t.strm.next_in - t.w_size,
                  t.strm.next_in,
                ),
                0,
              ),
              (t.strstart = t.w_size),
              (t.insert = t.strstart))
            : (t.window_size - t.strstart <= s &&
                ((t.strstart -= t.w_size),
                t.window.set(
                  t.window.subarray(t.w_size, t.w_size + t.strstart),
                  0,
                ),
                t.matches < 2 && t.matches++,
                t.insert > t.strstart && (t.insert = t.strstart)),
              t.window.set(
                t.strm.input.subarray(t.strm.next_in - s, t.strm.next_in),
                t.strstart,
              ),
              (t.strstart += s),
              (t.insert += s > t.w_size - t.insert ? t.w_size - t.insert : s)),
          (t.block_start = t.strstart)),
        t.high_water < t.strstart && (t.high_water = t.strstart),
        l
          ? ke
          : n !== Wt &&
              n !== Lt &&
              t.strm.avail_in === 0 &&
              t.strstart === t.block_start
            ? ye
            : ((o = t.window_size - t.strstart),
              t.strm.avail_in > o &&
                t.block_start >= t.w_size &&
                ((t.block_start -= t.w_size),
                (t.strstart -= t.w_size),
                t.window.set(
                  t.window.subarray(t.w_size, t.w_size + t.strstart),
                  0,
                ),
                t.matches < 2 && t.matches++,
                (o += t.w_size),
                t.insert > t.strstart && (t.insert = t.strstart)),
              o > t.strm.avail_in && (o = t.strm.avail_in),
              o &&
                (Bn(t.strm, t.window, t.strstart, o),
                (t.strstart += o),
                (t.insert +=
                  o > t.w_size - t.insert ? t.w_size - t.insert : o)),
              t.high_water < t.strstart && (t.high_water = t.strstart),
              (o = (t.bi_valid + 42) >> 3),
              (o =
                t.pending_buf_size - o > 65535
                  ? 65535
                  : t.pending_buf_size - o),
              (e = o > t.w_size ? t.w_size : o),
              (i = t.strstart - t.block_start),
              (i >= e ||
                ((i || n === Lt) &&
                  n !== Wt &&
                  t.strm.avail_in === 0 &&
                  i <= o)) &&
                ((a = i > o ? o : i),
                (l = n === Lt && t.strm.avail_in === 0 && a === i ? 1 : 0),
                Nn(t, t.block_start, a, l),
                (t.block_start += a),
                At(t.strm)),
              l ? ie : Mt)
      );
    },
    Hn = (t, n) => {
      let e, a;
      for (;;) {
        if (t.lookahead < Ot) {
          if ((xe(t), t.lookahead < Ot && n === Wt)) return Mt;
          if (t.lookahead === 0) break;
        }
        if (
          ((e = 0),
          t.lookahead >= st &&
            ((t.ins_h = qt(t, t.ins_h, t.window[t.strstart + st - 1])),
            (e = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h]),
            (t.head[t.ins_h] = t.strstart)),
          e !== 0 &&
            t.strstart - e <= t.w_size - Ot &&
            (t.match_length = Da(t, e)),
          t.match_length >= st)
        )
          if (
            ((a = Yt(t, t.strstart - t.match_start, t.match_length - st)),
            (t.lookahead -= t.match_length),
            t.match_length <= t.max_lazy_match && t.lookahead >= st)
          ) {
            t.match_length--;
            do
              (t.strstart++,
                (t.ins_h = qt(t, t.ins_h, t.window[t.strstart + st - 1])),
                (e = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h]),
                (t.head[t.ins_h] = t.strstart));
            while (--t.match_length !== 0);
            t.strstart++;
          } else
            ((t.strstart += t.match_length),
              (t.match_length = 0),
              (t.ins_h = t.window[t.strstart]),
              (t.ins_h = qt(t, t.ins_h, t.window[t.strstart + 1])));
        else
          ((a = Yt(t, 0, t.window[t.strstart])), t.lookahead--, t.strstart++);
        if (a && (It(t, !1), t.strm.avail_out === 0)) return Mt;
      }
      return (
        (t.insert = t.strstart < st - 1 ? t.strstart : st - 1),
        n === Lt
          ? (It(t, !0), t.strm.avail_out === 0 ? ie : ke)
          : t.sym_next && (It(t, !1), t.strm.avail_out === 0)
            ? Mt
            : ye
      );
    },
    ve = (t, n) => {
      let e, a, i;
      for (;;) {
        if (t.lookahead < Ot) {
          if ((xe(t), t.lookahead < Ot && n === Wt)) return Mt;
          if (t.lookahead === 0) break;
        }
        if (
          ((e = 0),
          t.lookahead >= st &&
            ((t.ins_h = qt(t, t.ins_h, t.window[t.strstart + st - 1])),
            (e = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h]),
            (t.head[t.ins_h] = t.strstart)),
          (t.prev_length = t.match_length),
          (t.prev_match = t.match_start),
          (t.match_length = st - 1),
          e !== 0 &&
            t.prev_length < t.max_lazy_match &&
            t.strstart - e <= t.w_size - Ot &&
            ((t.match_length = Da(t, e)),
            t.match_length <= 5 &&
              (t.strategy === Ii ||
                (t.match_length === st && t.strstart - t.match_start > 4096)) &&
              (t.match_length = st - 1)),
          t.prev_length >= st && t.match_length <= t.prev_length)
        ) {
          ((i = t.strstart + t.lookahead - st),
            (a = Yt(t, t.strstart - 1 - t.prev_match, t.prev_length - st)),
            (t.lookahead -= t.prev_length - 1),
            (t.prev_length -= 2));
          do
            ++t.strstart <= i &&
              ((t.ins_h = qt(t, t.ins_h, t.window[t.strstart + st - 1])),
              (e = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h]),
              (t.head[t.ins_h] = t.strstart));
          while (--t.prev_length !== 0);
          if (
            ((t.match_available = 0),
            (t.match_length = st - 1),
            t.strstart++,
            a && (It(t, !1), t.strm.avail_out === 0))
          )
            return Mt;
        } else if (t.match_available) {
          if (
            ((a = Yt(t, 0, t.window[t.strstart - 1])),
            a && It(t, !1),
            t.strstart++,
            t.lookahead--,
            t.strm.avail_out === 0)
          )
            return Mt;
        } else ((t.match_available = 1), t.strstart++, t.lookahead--);
      }
      return (
        t.match_available &&
          ((a = Yt(t, 0, t.window[t.strstart - 1])), (t.match_available = 0)),
        (t.insert = t.strstart < st - 1 ? t.strstart : st - 1),
        n === Lt
          ? (It(t, !0), t.strm.avail_out === 0 ? ie : ke)
          : t.sym_next && (It(t, !1), t.strm.avail_out === 0)
            ? Mt
            : ye
      );
    },
    Bi = (t, n) => {
      let e, a, i, o;
      const l = t.window;
      for (;;) {
        if (t.lookahead <= Jt) {
          if ((xe(t), t.lookahead <= Jt && n === Wt)) return Mt;
          if (t.lookahead === 0) break;
        }
        if (
          ((t.match_length = 0),
          t.lookahead >= st &&
            t.strstart > 0 &&
            ((i = t.strstart - 1),
            (a = l[i]),
            a === l[++i] && a === l[++i] && a === l[++i]))
        ) {
          o = t.strstart + Jt;
          do;
          while (
            a === l[++i] &&
            a === l[++i] &&
            a === l[++i] &&
            a === l[++i] &&
            a === l[++i] &&
            a === l[++i] &&
            a === l[++i] &&
            a === l[++i] &&
            i < o
          );
          ((t.match_length = Jt - (o - i)),
            t.match_length > t.lookahead && (t.match_length = t.lookahead));
        }
        if (
          (t.match_length >= st
            ? ((e = Yt(t, 1, t.match_length - st)),
              (t.lookahead -= t.match_length),
              (t.strstart += t.match_length),
              (t.match_length = 0))
            : ((e = Yt(t, 0, t.window[t.strstart])),
              t.lookahead--,
              t.strstart++),
          e && (It(t, !1), t.strm.avail_out === 0))
        )
          return Mt;
      }
      return (
        (t.insert = 0),
        n === Lt
          ? (It(t, !0), t.strm.avail_out === 0 ? ie : ke)
          : t.sym_next && (It(t, !1), t.strm.avail_out === 0)
            ? Mt
            : ye
      );
    },
    Hi = (t, n) => {
      let e;
      for (;;) {
        if (t.lookahead === 0 && (xe(t), t.lookahead === 0)) {
          if (n === Wt) return Mt;
          break;
        }
        if (
          ((t.match_length = 0),
          (e = Yt(t, 0, t.window[t.strstart])),
          t.lookahead--,
          t.strstart++,
          e && (It(t, !1), t.strm.avail_out === 0))
        )
          return Mt;
      }
      return (
        (t.insert = 0),
        n === Lt
          ? (It(t, !0), t.strm.avail_out === 0 ? ie : ke)
          : t.sym_next && (It(t, !1), t.strm.avail_out === 0)
            ? Mt
            : ye
      );
    };
  function Dt(t, n, e, a, i) {
    ((this.good_length = t),
      (this.max_lazy = n),
      (this.nice_length = e),
      (this.max_chain = a),
      (this.func = i));
  }
  const Fe = [
      new Dt(0, 0, 0, 0, Ua),
      new Dt(4, 4, 8, 4, Hn),
      new Dt(4, 5, 16, 8, Hn),
      new Dt(4, 6, 32, 32, Hn),
      new Dt(4, 4, 16, 16, ve),
      new Dt(8, 16, 32, 32, ve),
      new Dt(8, 16, 128, 128, ve),
      new Dt(8, 32, 128, 256, ve),
      new Dt(32, 128, 258, 1024, ve),
      new Dt(32, 258, 258, 4096, ve),
    ],
    ji = (t) => {
      ((t.window_size = 2 * t.w_size),
        Vt(t.head),
        (t.max_lazy_match = Fe[t.level].max_lazy),
        (t.good_match = Fe[t.level].good_length),
        (t.nice_match = Fe[t.level].nice_length),
        (t.max_chain_length = Fe[t.level].max_chain),
        (t.strstart = 0),
        (t.block_start = 0),
        (t.lookahead = 0),
        (t.insert = 0),
        (t.match_length = t.prev_length = st - 1),
        (t.match_available = 0),
        (t.ins_h = 0));
    };
  function Ki() {
    ((this.strm = null),
      (this.status = 0),
      (this.pending_buf = null),
      (this.pending_buf_size = 0),
      (this.pending_out = 0),
      (this.pending = 0),
      (this.wrap = 0),
      (this.gzhead = null),
      (this.gzindex = 0),
      (this.method = sn),
      (this.last_flush = -1),
      (this.w_size = 0),
      (this.w_bits = 0),
      (this.w_mask = 0),
      (this.window = null),
      (this.window_size = 0),
      (this.prev = null),
      (this.head = null),
      (this.ins_h = 0),
      (this.hash_size = 0),
      (this.hash_bits = 0),
      (this.hash_mask = 0),
      (this.hash_shift = 0),
      (this.block_start = 0),
      (this.match_length = 0),
      (this.prev_match = 0),
      (this.match_available = 0),
      (this.strstart = 0),
      (this.match_start = 0),
      (this.lookahead = 0),
      (this.prev_length = 0),
      (this.max_chain_length = 0),
      (this.max_lazy_match = 0),
      (this.level = 0),
      (this.strategy = 0),
      (this.good_match = 0),
      (this.nice_match = 0),
      (this.dyn_ltree = new Uint16Array(Ui * 2)),
      (this.dyn_dtree = new Uint16Array((2 * Oi + 1) * 2)),
      (this.bl_tree = new Uint16Array((2 * Di + 1) * 2)),
      Vt(this.dyn_ltree),
      Vt(this.dyn_dtree),
      Vt(this.bl_tree),
      (this.l_desc = null),
      (this.d_desc = null),
      (this.bl_desc = null),
      (this.bl_count = new Uint16Array(Zi + 1)),
      (this.heap = new Uint16Array(2 * Dn + 1)),
      Vt(this.heap),
      (this.heap_len = 0),
      (this.heap_max = 0),
      (this.depth = new Uint16Array(2 * Dn + 1)),
      Vt(this.depth),
      (this.sym_buf = 0),
      (this.lit_bufsize = 0),
      (this.sym_next = 0),
      (this.sym_end = 0),
      (this.opt_len = 0),
      (this.static_len = 0),
      (this.matches = 0),
      (this.insert = 0),
      (this.bi_buf = 0),
      (this.bi_valid = 0));
  }
  const Ge = (t) => {
      if (!t) return 1;
      const n = t.state;
      return !n ||
        n.strm !== t ||
        (n.status !== we &&
          n.status !== Un &&
          n.status !== Zn &&
          n.status !== Fn &&
          n.status !== Gn &&
          n.status !== Pn &&
          n.status !== oe &&
          n.status !== Ue)
        ? 1
        : 0;
    },
    Za = (t) => {
      if (Ge(t)) return re(t, Nt);
      ((t.total_in = t.total_out = 0), (t.data_type = Ri));
      const n = t.state;
      return (
        (n.pending = 0),
        (n.pending_out = 0),
        n.wrap < 0 && (n.wrap = -n.wrap),
        (n.status = n.wrap === 2 ? Un : n.wrap ? we : oe),
        (t.adler = n.wrap === 2 ? 0 : 1),
        (n.last_flush = -2),
        ki(n),
        vt
      );
    },
    Fa = (t) => {
      const n = Za(t);
      return (n === vt && ji(t.state), n);
    },
    Xi = (t, n) =>
      Ge(t) || t.state.wrap !== 2 ? Nt : ((t.state.gzhead = n), vt),
    Ga = (t, n, e, a, i, o) => {
      if (!t) return Nt;
      let l = 1;
      if (
        (n === Ai && (n = 6),
        a < 0 ? ((l = 0), (a = -a)) : a > 15 && ((l = 2), (a -= 16)),
        i < 1 ||
          i > $i ||
          e !== sn ||
          a < 8 ||
          a > 15 ||
          n < 0 ||
          n > 9 ||
          o < 0 ||
          o > zi ||
          (a === 8 && l !== 1))
      )
        return re(t, Nt);
      a === 8 && (a = 9);
      const s = new Ki();
      return (
        (t.state = s),
        (s.strm = t),
        (s.status = we),
        (s.wrap = l),
        (s.gzhead = null),
        (s.w_bits = a),
        (s.w_size = 1 << s.w_bits),
        (s.w_mask = s.w_size - 1),
        (s.hash_bits = i + 7),
        (s.hash_size = 1 << s.hash_bits),
        (s.hash_mask = s.hash_size - 1),
        (s.hash_shift = ~~((s.hash_bits + st - 1) / st)),
        (s.window = new Uint8Array(s.w_size * 2)),
        (s.head = new Uint16Array(s.hash_size)),
        (s.prev = new Uint16Array(s.w_size)),
        (s.lit_bufsize = 1 << (i + 6)),
        (s.pending_buf_size = s.lit_bufsize * 4),
        (s.pending_buf = new Uint8Array(s.pending_buf_size)),
        (s.sym_buf = s.lit_bufsize),
        (s.sym_end = (s.lit_bufsize - 1) * 3),
        (s.level = n),
        (s.strategy = o),
        (s.method = e),
        Fa(t)
      );
    },
    Yi = (t, n) => Ga(t, n, sn, Ci, Ni, Li),
    Wi = (t, n) => {
      if (Ge(t) || n > Ca || n < 0) return t ? re(t, Nt) : Nt;
      const e = t.state;
      if (
        !t.output ||
        (t.avail_in !== 0 && !t.input) ||
        (e.status === Ue && n !== Lt)
      )
        return re(t, t.avail_out === 0 ? On : Nt);
      const a = e.last_flush;
      if (((e.last_flush = n), e.pending !== 0)) {
        if ((At(t), t.avail_out === 0)) return ((e.last_flush = -1), vt);
      } else if (t.avail_in === 0 && Oa(n) <= Oa(a) && n !== Lt)
        return re(t, On);
      if (e.status === Ue && t.avail_in !== 0) return re(t, On);
      if (
        (e.status === we && e.wrap === 0 && (e.status = oe), e.status === we)
      ) {
        let i = (sn + ((e.w_bits - 8) << 4)) << 8,
          o = -1;
        if (
          (e.strategy >= rn || e.level < 2
            ? (o = 0)
            : e.level < 6
              ? (o = 1)
              : e.level === 6
                ? (o = 2)
                : (o = 3),
          (i |= o << 6),
          e.strstart !== 0 && (i |= Fi),
          (i += 31 - (i % 31)),
          Ze(e, i),
          e.strstart !== 0 && (Ze(e, t.adler >>> 16), Ze(e, t.adler & 65535)),
          (t.adler = 1),
          (e.status = oe),
          At(t),
          e.pending !== 0)
        )
          return ((e.last_flush = -1), vt);
      }
      if (e.status === Un) {
        if (((t.adler = 0), ct(e, 31), ct(e, 139), ct(e, 8), e.gzhead))
          (ct(
            e,
            (e.gzhead.text ? 1 : 0) +
              (e.gzhead.hcrc ? 2 : 0) +
              (e.gzhead.extra ? 4 : 0) +
              (e.gzhead.name ? 8 : 0) +
              (e.gzhead.comment ? 16 : 0),
          ),
            ct(e, e.gzhead.time & 255),
            ct(e, (e.gzhead.time >> 8) & 255),
            ct(e, (e.gzhead.time >> 16) & 255),
            ct(e, (e.gzhead.time >> 24) & 255),
            ct(e, e.level === 9 ? 2 : e.strategy >= rn || e.level < 2 ? 4 : 0),
            ct(e, e.gzhead.os & 255),
            e.gzhead.extra &&
              e.gzhead.extra.length &&
              (ct(e, e.gzhead.extra.length & 255),
              ct(e, (e.gzhead.extra.length >> 8) & 255)),
            e.gzhead.hcrc &&
              (t.adler = kt(t.adler, e.pending_buf, e.pending, 0)),
            (e.gzindex = 0),
            (e.status = Zn));
        else if (
          (ct(e, 0),
          ct(e, 0),
          ct(e, 0),
          ct(e, 0),
          ct(e, 0),
          ct(e, e.level === 9 ? 2 : e.strategy >= rn || e.level < 2 ? 4 : 0),
          ct(e, Gi),
          (e.status = oe),
          At(t),
          e.pending !== 0)
        )
          return ((e.last_flush = -1), vt);
      }
      if (e.status === Zn) {
        if (e.gzhead.extra) {
          let i = e.pending,
            o = (e.gzhead.extra.length & 65535) - e.gzindex;
          for (; e.pending + o > e.pending_buf_size; ) {
            let s = e.pending_buf_size - e.pending;
            if (
              (e.pending_buf.set(
                e.gzhead.extra.subarray(e.gzindex, e.gzindex + s),
                e.pending,
              ),
              (e.pending = e.pending_buf_size),
              e.gzhead.hcrc &&
                e.pending > i &&
                (t.adler = kt(t.adler, e.pending_buf, e.pending - i, i)),
              (e.gzindex += s),
              At(t),
              e.pending !== 0)
            )
              return ((e.last_flush = -1), vt);
            ((i = 0), (o -= s));
          }
          let l = new Uint8Array(e.gzhead.extra);
          (e.pending_buf.set(l.subarray(e.gzindex, e.gzindex + o), e.pending),
            (e.pending += o),
            e.gzhead.hcrc &&
              e.pending > i &&
              (t.adler = kt(t.adler, e.pending_buf, e.pending - i, i)),
            (e.gzindex = 0));
        }
        e.status = Fn;
      }
      if (e.status === Fn) {
        if (e.gzhead.name) {
          let i = e.pending,
            o;
          do {
            if (e.pending === e.pending_buf_size) {
              if (
                (e.gzhead.hcrc &&
                  e.pending > i &&
                  (t.adler = kt(t.adler, e.pending_buf, e.pending - i, i)),
                At(t),
                e.pending !== 0)
              )
                return ((e.last_flush = -1), vt);
              i = 0;
            }
            (e.gzindex < e.gzhead.name.length
              ? (o = e.gzhead.name.charCodeAt(e.gzindex++) & 255)
              : (o = 0),
              ct(e, o));
          } while (o !== 0);
          (e.gzhead.hcrc &&
            e.pending > i &&
            (t.adler = kt(t.adler, e.pending_buf, e.pending - i, i)),
            (e.gzindex = 0));
        }
        e.status = Gn;
      }
      if (e.status === Gn) {
        if (e.gzhead.comment) {
          let i = e.pending,
            o;
          do {
            if (e.pending === e.pending_buf_size) {
              if (
                (e.gzhead.hcrc &&
                  e.pending > i &&
                  (t.adler = kt(t.adler, e.pending_buf, e.pending - i, i)),
                At(t),
                e.pending !== 0)
              )
                return ((e.last_flush = -1), vt);
              i = 0;
            }
            (e.gzindex < e.gzhead.comment.length
              ? (o = e.gzhead.comment.charCodeAt(e.gzindex++) & 255)
              : (o = 0),
              ct(e, o));
          } while (o !== 0);
          e.gzhead.hcrc &&
            e.pending > i &&
            (t.adler = kt(t.adler, e.pending_buf, e.pending - i, i));
        }
        e.status = Pn;
      }
      if (e.status === Pn) {
        if (e.gzhead.hcrc) {
          if (e.pending + 2 > e.pending_buf_size && (At(t), e.pending !== 0))
            return ((e.last_flush = -1), vt);
          (ct(e, t.adler & 255), ct(e, (t.adler >> 8) & 255), (t.adler = 0));
        }
        if (((e.status = oe), At(t), e.pending !== 0))
          return ((e.last_flush = -1), vt);
      }
      if (
        t.avail_in !== 0 ||
        e.lookahead !== 0 ||
        (n !== Wt && e.status !== Ue)
      ) {
        let i =
          e.level === 0
            ? Ua(e, n)
            : e.strategy === rn
              ? Hi(e, n)
              : e.strategy === Ti
                ? Bi(e, n)
                : Fe[e.level].func(e, n);
        if (((i === ie || i === ke) && (e.status = Ue), i === Mt || i === ie))
          return (t.avail_out === 0 && (e.last_flush = -1), vt);
        if (
          i === ye &&
          (n === Si
            ? vi(e)
            : n !== Ca &&
              (Nn(e, 0, 0, !1),
              n === Mi &&
                (Vt(e.head),
                e.lookahead === 0 &&
                  ((e.strstart = 0), (e.block_start = 0), (e.insert = 0)))),
          At(t),
          t.avail_out === 0)
        )
          return ((e.last_flush = -1), vt);
      }
      return n !== Lt
        ? vt
        : e.wrap <= 0
          ? Na
          : (e.wrap === 2
              ? (ct(e, t.adler & 255),
                ct(e, (t.adler >> 8) & 255),
                ct(e, (t.adler >> 16) & 255),
                ct(e, (t.adler >> 24) & 255),
                ct(e, t.total_in & 255),
                ct(e, (t.total_in >> 8) & 255),
                ct(e, (t.total_in >> 16) & 255),
                ct(e, (t.total_in >> 24) & 255))
              : (Ze(e, t.adler >>> 16), Ze(e, t.adler & 65535)),
            At(t),
            e.wrap > 0 && (e.wrap = -e.wrap),
            e.pending !== 0 ? vt : Na);
    },
    Ji = (t) => {
      if (Ge(t)) return Nt;
      const n = t.state.status;
      return ((t.state = null), n === oe ? re(t, Ei) : vt);
    },
    Vi = (t, n) => {
      let e = n.length;
      if (Ge(t)) return Nt;
      const a = t.state,
        i = a.wrap;
      if (i === 2 || (i === 1 && a.status !== we) || a.lookahead) return Nt;
      if (
        (i === 1 && (t.adler = Oe(t.adler, n, e, 0)),
        (a.wrap = 0),
        e >= a.w_size)
      ) {
        i === 0 &&
          (Vt(a.head), (a.strstart = 0), (a.block_start = 0), (a.insert = 0));
        let _ = new Uint8Array(a.w_size);
        (_.set(n.subarray(e - a.w_size, e), 0), (n = _), (e = a.w_size));
      }
      const o = t.avail_in,
        l = t.next_in,
        s = t.input;
      for (
        t.avail_in = e, t.next_in = 0, t.input = n, xe(a);
        a.lookahead >= st;
      ) {
        let _ = a.strstart,
          r = a.lookahead - (st - 1);
        do
          ((a.ins_h = qt(a, a.ins_h, a.window[_ + st - 1])),
            (a.prev[_ & a.w_mask] = a.head[a.ins_h]),
            (a.head[a.ins_h] = _),
            _++);
        while (--r);
        ((a.strstart = _), (a.lookahead = st - 1), xe(a));
      }
      return (
        (a.strstart += a.lookahead),
        (a.block_start = a.strstart),
        (a.insert = a.lookahead),
        (a.lookahead = 0),
        (a.match_length = a.prev_length = st - 1),
        (a.match_available = 0),
        (t.next_in = l),
        (t.input = s),
        (t.avail_in = o),
        (a.wrap = i),
        vt
      );
    };
  var qi = Yi,
    Qi = Ga,
    tr = Fa,
    er = Za,
    nr = Xi,
    ar = Wi,
    or = Ji,
    ir = Vi,
    rr = "pako deflate (from Nodeca project)",
    Pe = {
      deflateInit: qi,
      deflateInit2: Qi,
      deflateReset: tr,
      deflateResetKeep: er,
      deflateSetHeader: nr,
      deflate: ar,
      deflateEnd: or,
      deflateSetDictionary: ir,
      deflateInfo: rr,
    };
  const sr = (t, n) => Object.prototype.hasOwnProperty.call(t, n);
  var lr = function (t) {
      const n = Array.prototype.slice.call(arguments, 1);
      for (; n.length; ) {
        const e = n.shift();
        if (e) {
          if (typeof e != "object")
            throw new TypeError(e + "must be non-object");
          for (const a in e) sr(e, a) && (t[a] = e[a]);
        }
      }
      return t;
    },
    cr = (t) => {
      let n = 0;
      for (let a = 0, i = t.length; a < i; a++) n += t[a].length;
      const e = new Uint8Array(n);
      for (let a = 0, i = 0, o = t.length; a < o; a++) {
        let l = t[a];
        (e.set(l, i), (i += l.length));
      }
      return e;
    },
    ln = { assign: lr, flattenChunks: cr };
  let Pa = !0;
  try {
    String.fromCharCode.apply(null, new Uint8Array(1));
  } catch {
    Pa = !1;
  }
  const Be = new Uint8Array(256);
  for (let t = 0; t < 256; t++)
    Be[t] =
      t >= 252
        ? 6
        : t >= 248
          ? 5
          : t >= 240
            ? 4
            : t >= 224
              ? 3
              : t >= 192
                ? 2
                : 1;
  Be[254] = Be[254] = 1;
  var fr = (t) => {
    if (typeof TextEncoder == "function" && TextEncoder.prototype.encode)
      return new TextEncoder().encode(t);
    let n,
      e,
      a,
      i,
      o,
      l = t.length,
      s = 0;
    for (i = 0; i < l; i++)
      ((e = t.charCodeAt(i)),
        (e & 64512) === 55296 &&
          i + 1 < l &&
          ((a = t.charCodeAt(i + 1)),
          (a & 64512) === 56320 &&
            ((e = 65536 + ((e - 55296) << 10) + (a - 56320)), i++)),
        (s += e < 128 ? 1 : e < 2048 ? 2 : e < 65536 ? 3 : 4));
    for (n = new Uint8Array(s), o = 0, i = 0; o < s; i++)
      ((e = t.charCodeAt(i)),
        (e & 64512) === 55296 &&
          i + 1 < l &&
          ((a = t.charCodeAt(i + 1)),
          (a & 64512) === 56320 &&
            ((e = 65536 + ((e - 55296) << 10) + (a - 56320)), i++)),
        e < 128
          ? (n[o++] = e)
          : e < 2048
            ? ((n[o++] = 192 | (e >>> 6)), (n[o++] = 128 | (e & 63)))
            : e < 65536
              ? ((n[o++] = 224 | (e >>> 12)),
                (n[o++] = 128 | ((e >>> 6) & 63)),
                (n[o++] = 128 | (e & 63)))
              : ((n[o++] = 240 | (e >>> 18)),
                (n[o++] = 128 | ((e >>> 12) & 63)),
                (n[o++] = 128 | ((e >>> 6) & 63)),
                (n[o++] = 128 | (e & 63))));
    return n;
  };
  const dr = (t, n) => {
    if (n < 65534 && t.subarray && Pa)
      return String.fromCharCode.apply(
        null,
        t.length === n ? t : t.subarray(0, n),
      );
    let e = "";
    for (let a = 0; a < n; a++) e += String.fromCharCode(t[a]);
    return e;
  };
  var hr = (t, n) => {
      const e = n || t.length;
      if (typeof TextDecoder == "function" && TextDecoder.prototype.decode)
        return new TextDecoder().decode(t.subarray(0, n));
      let a, i;
      const o = new Array(e * 2);
      for (i = 0, a = 0; a < e; ) {
        let l = t[a++];
        if (l < 128) {
          o[i++] = l;
          continue;
        }
        let s = Be[l];
        if (s > 4) {
          ((o[i++] = 65533), (a += s - 1));
          continue;
        }
        for (l &= s === 2 ? 31 : s === 3 ? 15 : 7; s > 1 && a < e; )
          ((l = (l << 6) | (t[a++] & 63)), s--);
        if (s > 1) {
          o[i++] = 65533;
          continue;
        }
        l < 65536
          ? (o[i++] = l)
          : ((l -= 65536),
            (o[i++] = 55296 | ((l >> 10) & 1023)),
            (o[i++] = 56320 | (l & 1023)));
      }
      return dr(o, i);
    },
    ur = (t, n) => {
      ((n = n || t.length), n > t.length && (n = t.length));
      let e = n - 1;
      for (; e >= 0 && (t[e] & 192) === 128; ) e--;
      return e < 0 || e === 0 ? n : e + Be[t[e]] > n ? e : n;
    },
    He = { string2buf: fr, buf2string: hr, utf8border: ur };
  function pr() {
    ((this.input = null),
      (this.next_in = 0),
      (this.avail_in = 0),
      (this.total_in = 0),
      (this.output = null),
      (this.next_out = 0),
      (this.avail_out = 0),
      (this.total_out = 0),
      (this.msg = ""),
      (this.state = null),
      (this.data_type = 2),
      (this.adler = 0));
  }
  var Ba = pr;
  const Ha = Object.prototype.toString,
    {
      Z_NO_FLUSH: gr,
      Z_SYNC_FLUSH: _r,
      Z_FULL_FLUSH: mr,
      Z_FINISH: br,
      Z_OK: cn,
      Z_STREAM_END: wr,
      Z_DEFAULT_COMPRESSION: yr,
      Z_DEFAULT_STRATEGY: kr,
      Z_DEFLATED: xr,
    } = De;
  function je(t) {
    this.options = ln.assign(
      {
        level: yr,
        method: xr,
        chunkSize: 16384,
        windowBits: 15,
        memLevel: 8,
        strategy: kr,
      },
      t || {},
    );
    let n = this.options;
    (n.raw && n.windowBits > 0
      ? (n.windowBits = -n.windowBits)
      : n.gzip && n.windowBits > 0 && n.windowBits < 16 && (n.windowBits += 16),
      (this.err = 0),
      (this.msg = ""),
      (this.ended = !1),
      (this.chunks = []),
      (this.strm = new Ba()),
      (this.strm.avail_out = 0));
    let e = Pe.deflateInit2(
      this.strm,
      n.level,
      n.method,
      n.windowBits,
      n.memLevel,
      n.strategy,
    );
    if (e !== cn) throw new Error(ae[e]);
    if ((n.header && Pe.deflateSetHeader(this.strm, n.header), n.dictionary)) {
      let a;
      if (
        (typeof n.dictionary == "string"
          ? (a = He.string2buf(n.dictionary))
          : Ha.call(n.dictionary) === "[object ArrayBuffer]"
            ? (a = new Uint8Array(n.dictionary))
            : (a = n.dictionary),
        (e = Pe.deflateSetDictionary(this.strm, a)),
        e !== cn)
      )
        throw new Error(ae[e]);
      this._dict_set = !0;
    }
  }
  ((je.prototype.push = function (t, n) {
    const e = this.strm,
      a = this.options.chunkSize;
    let i, o;
    if (this.ended) return !1;
    for (
      n === ~~n ? (o = n) : (o = n === !0 ? br : gr),
        typeof t == "string"
          ? (e.input = He.string2buf(t))
          : Ha.call(t) === "[object ArrayBuffer]"
            ? (e.input = new Uint8Array(t))
            : (e.input = t),
        e.next_in = 0,
        e.avail_in = e.input.length;
      ;
    ) {
      if (
        (e.avail_out === 0 &&
          ((e.output = new Uint8Array(a)), (e.next_out = 0), (e.avail_out = a)),
        (o === _r || o === mr) && e.avail_out <= 6)
      ) {
        (this.onData(e.output.subarray(0, e.next_out)), (e.avail_out = 0));
        continue;
      }
      if (((i = Pe.deflate(e, o)), i === wr))
        return (
          e.next_out > 0 && this.onData(e.output.subarray(0, e.next_out)),
          (i = Pe.deflateEnd(this.strm)),
          this.onEnd(i),
          (this.ended = !0),
          i === cn
        );
      if (e.avail_out === 0) {
        this.onData(e.output);
        continue;
      }
      if (o > 0 && e.next_out > 0) {
        (this.onData(e.output.subarray(0, e.next_out)), (e.avail_out = 0));
        continue;
      }
      if (e.avail_in === 0) break;
    }
    return !0;
  }),
    (je.prototype.onData = function (t) {
      this.chunks.push(t);
    }),
    (je.prototype.onEnd = function (t) {
      (t === cn && (this.result = ln.flattenChunks(this.chunks)),
        (this.chunks = []),
        (this.err = t),
        (this.msg = this.strm.msg));
    }));
  function jn(t, n) {
    const e = new je(n);
    if ((e.push(t, !0), e.err)) throw e.msg || ae[e.err];
    return e.result;
  }
  function vr(t, n) {
    return ((n = n || {}), (n.raw = !0), jn(t, n));
  }
  function Sr(t, n) {
    return ((n = n || {}), (n.gzip = !0), jn(t, n));
  }
  var Mr = je,
    Er = jn,
    Ar = vr,
    Ir = Sr,
    Tr = { Deflate: Mr, deflate: Er, deflateRaw: Ar, gzip: Ir };
  const fn = 16209,
    zr = 16191;
  var Lr = function (n, e) {
    let a, i, o, l, s, _, r, c, k, u, p, f, h, w, m, x, T, M, D, tt, F, K, H, X;
    const q = n.state;
    ((a = n.next_in),
      (H = n.input),
      (i = a + (n.avail_in - 5)),
      (o = n.next_out),
      (X = n.output),
      (l = o - (e - n.avail_out)),
      (s = o + (n.avail_out - 257)),
      (_ = q.dmax),
      (r = q.wsize),
      (c = q.whave),
      (k = q.wnext),
      (u = q.window),
      (p = q.hold),
      (f = q.bits),
      (h = q.lencode),
      (w = q.distcode),
      (m = (1 << q.lenbits) - 1),
      (x = (1 << q.distbits) - 1));
    t: do {
      (f < 15 && ((p += H[a++] << f), (f += 8), (p += H[a++] << f), (f += 8)),
        (T = h[p & m]));
      e: for (;;) {
        if (
          ((M = T >>> 24),
          (p >>>= M),
          (f -= M),
          (M = (T >>> 16) & 255),
          M === 0)
        )
          X[o++] = T & 65535;
        else if (M & 16) {
          ((D = T & 65535),
            (M &= 15),
            M &&
              (f < M && ((p += H[a++] << f), (f += 8)),
              (D += p & ((1 << M) - 1)),
              (p >>>= M),
              (f -= M)),
            f < 15 &&
              ((p += H[a++] << f), (f += 8), (p += H[a++] << f), (f += 8)),
            (T = w[p & x]));
          n: for (;;) {
            if (
              ((M = T >>> 24),
              (p >>>= M),
              (f -= M),
              (M = (T >>> 16) & 255),
              M & 16)
            ) {
              if (
                ((tt = T & 65535),
                (M &= 15),
                f < M &&
                  ((p += H[a++] << f),
                  (f += 8),
                  f < M && ((p += H[a++] << f), (f += 8))),
                (tt += p & ((1 << M) - 1)),
                tt > _)
              ) {
                ((n.msg = "invalid distance too far back"), (q.mode = fn));
                break t;
              }
              if (((p >>>= M), (f -= M), (M = o - l), tt > M)) {
                if (((M = tt - M), M > c && q.sane)) {
                  ((n.msg = "invalid distance too far back"), (q.mode = fn));
                  break t;
                }
                if (((F = 0), (K = u), k === 0)) {
                  if (((F += r - M), M < D)) {
                    D -= M;
                    do X[o++] = u[F++];
                    while (--M);
                    ((F = o - tt), (K = X));
                  }
                } else if (k < M) {
                  if (((F += r + k - M), (M -= k), M < D)) {
                    D -= M;
                    do X[o++] = u[F++];
                    while (--M);
                    if (((F = 0), k < D)) {
                      ((M = k), (D -= M));
                      do X[o++] = u[F++];
                      while (--M);
                      ((F = o - tt), (K = X));
                    }
                  }
                } else if (((F += k - M), M < D)) {
                  D -= M;
                  do X[o++] = u[F++];
                  while (--M);
                  ((F = o - tt), (K = X));
                }
                for (; D > 2; )
                  ((X[o++] = K[F++]),
                    (X[o++] = K[F++]),
                    (X[o++] = K[F++]),
                    (D -= 3));
                D && ((X[o++] = K[F++]), D > 1 && (X[o++] = K[F++]));
              } else {
                F = o - tt;
                do
                  ((X[o++] = X[F++]),
                    (X[o++] = X[F++]),
                    (X[o++] = X[F++]),
                    (D -= 3));
                while (D > 2);
                D && ((X[o++] = X[F++]), D > 1 && (X[o++] = X[F++]));
              }
            } else if ((M & 64) === 0) {
              T = w[(T & 65535) + (p & ((1 << M) - 1))];
              continue n;
            } else {
              ((n.msg = "invalid distance code"), (q.mode = fn));
              break t;
            }
            break;
          }
        } else if ((M & 64) === 0) {
          T = h[(T & 65535) + (p & ((1 << M) - 1))];
          continue e;
        } else if (M & 32) {
          q.mode = zr;
          break t;
        } else {
          ((n.msg = "invalid literal/length code"), (q.mode = fn));
          break t;
        }
        break;
      }
    } while (a < i && o < s);
    ((D = f >> 3),
      (a -= D),
      (f -= D << 3),
      (p &= (1 << f) - 1),
      (n.next_in = a),
      (n.next_out = o),
      (n.avail_in = a < i ? 5 + (i - a) : 5 - (a - i)),
      (n.avail_out = o < s ? 257 + (s - o) : 257 - (o - s)),
      (q.hold = p),
      (q.bits = f));
  };
  const Se = 15,
    ja = 852,
    Ka = 592,
    Xa = 0,
    Kn = 1,
    Ya = 2,
    Rr = new Uint16Array([
      3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59,
      67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0,
    ]),
    $r = new Uint8Array([
      16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19,
      19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78,
    ]),
    Cr = new Uint16Array([
      1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513,
      769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0,
    ]),
    Nr = new Uint8Array([
      16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23,
      24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64,
    ]);
  var Ke = (t, n, e, a, i, o, l, s) => {
    const _ = s.bits;
    let r = 0,
      c = 0,
      k = 0,
      u = 0,
      p = 0,
      f = 0,
      h = 0,
      w = 0,
      m = 0,
      x = 0,
      T,
      M,
      D,
      tt,
      F,
      K = null,
      H;
    const X = new Uint16Array(Se + 1),
      q = new Uint16Array(Se + 1);
    let ft = null,
      xt,
      lt,
      ut;
    for (r = 0; r <= Se; r++) X[r] = 0;
    for (c = 0; c < a; c++) X[n[e + c]]++;
    for (p = _, u = Se; u >= 1 && X[u] === 0; u--);
    if ((p > u && (p = u), u === 0))
      return (
        (i[o++] = (1 << 24) | (64 << 16) | 0),
        (i[o++] = (1 << 24) | (64 << 16) | 0),
        (s.bits = 1),
        0
      );
    for (k = 1; k < u && X[k] === 0; k++);
    for (p < k && (p = k), w = 1, r = 1; r <= Se; r++)
      if (((w <<= 1), (w -= X[r]), w < 0)) return -1;
    if (w > 0 && (t === Xa || u !== 1)) return -1;
    for (q[1] = 0, r = 1; r < Se; r++) q[r + 1] = q[r] + X[r];
    for (c = 0; c < a; c++) n[e + c] !== 0 && (l[q[n[e + c]]++] = c);
    if (
      (t === Xa
        ? ((K = ft = l), (H = 20))
        : t === Kn
          ? ((K = Rr), (ft = $r), (H = 257))
          : ((K = Cr), (ft = Nr), (H = 0)),
      (x = 0),
      (c = 0),
      (r = k),
      (F = o),
      (f = p),
      (h = 0),
      (D = -1),
      (m = 1 << p),
      (tt = m - 1),
      (t === Kn && m > ja) || (t === Ya && m > Ka))
    )
      return 1;
    for (;;) {
      ((xt = r - h),
        l[c] + 1 < H
          ? ((lt = 0), (ut = l[c]))
          : l[c] >= H
            ? ((lt = ft[l[c] - H]), (ut = K[l[c] - H]))
            : ((lt = 96), (ut = 0)),
        (T = 1 << (r - h)),
        (M = 1 << f),
        (k = M));
      do ((M -= T), (i[F + (x >> h) + M] = (xt << 24) | (lt << 16) | ut | 0));
      while (M !== 0);
      for (T = 1 << (r - 1); x & T; ) T >>= 1;
      if ((T !== 0 ? ((x &= T - 1), (x += T)) : (x = 0), c++, --X[r] === 0)) {
        if (r === u) break;
        r = n[e + l[c]];
      }
      if (r > p && (x & tt) !== D) {
        for (
          h === 0 && (h = p), F += k, f = r - h, w = 1 << f;
          f + h < u && ((w -= X[f + h]), !(w <= 0));
        )
          (f++, (w <<= 1));
        if (((m += 1 << f), (t === Kn && m > ja) || (t === Ya && m > Ka)))
          return 1;
        ((D = x & tt), (i[D] = (p << 24) | (f << 16) | (F - o) | 0));
      }
    }
    return (
      x !== 0 && (i[F + x] = ((r - h) << 24) | (64 << 16) | 0),
      (s.bits = p),
      0
    );
  };
  const Or = 0,
    Wa = 1,
    Ja = 2,
    {
      Z_FINISH: Va,
      Z_BLOCK: Dr,
      Z_TREES: dn,
      Z_OK: se,
      Z_STREAM_END: Ur,
      Z_NEED_DICT: Zr,
      Z_STREAM_ERROR: Rt,
      Z_DATA_ERROR: qa,
      Z_MEM_ERROR: Qa,
      Z_BUF_ERROR: Fr,
      Z_DEFLATED: to,
    } = De,
    hn = 16180,
    eo = 16181,
    no = 16182,
    ao = 16183,
    oo = 16184,
    io = 16185,
    ro = 16186,
    so = 16187,
    lo = 16188,
    co = 16189,
    un = 16190,
    Pt = 16191,
    Xn = 16192,
    fo = 16193,
    Yn = 16194,
    ho = 16195,
    uo = 16196,
    po = 16197,
    go = 16198,
    pn = 16199,
    gn = 16200,
    _o = 16201,
    mo = 16202,
    bo = 16203,
    wo = 16204,
    yo = 16205,
    Wn = 16206,
    ko = 16207,
    xo = 16208,
    gt = 16209,
    vo = 16210,
    So = 16211,
    Gr = 852,
    Pr = 592,
    Br = 15,
    Mo = (t) =>
      ((t >>> 24) & 255) +
      ((t >>> 8) & 65280) +
      ((t & 65280) << 8) +
      ((t & 255) << 24);
  function Hr() {
    ((this.strm = null),
      (this.mode = 0),
      (this.last = !1),
      (this.wrap = 0),
      (this.havedict = !1),
      (this.flags = 0),
      (this.dmax = 0),
      (this.check = 0),
      (this.total = 0),
      (this.head = null),
      (this.wbits = 0),
      (this.wsize = 0),
      (this.whave = 0),
      (this.wnext = 0),
      (this.window = null),
      (this.hold = 0),
      (this.bits = 0),
      (this.length = 0),
      (this.offset = 0),
      (this.extra = 0),
      (this.lencode = null),
      (this.distcode = null),
      (this.lenbits = 0),
      (this.distbits = 0),
      (this.ncode = 0),
      (this.nlen = 0),
      (this.ndist = 0),
      (this.have = 0),
      (this.next = null),
      (this.lens = new Uint16Array(320)),
      (this.work = new Uint16Array(288)),
      (this.lendyn = null),
      (this.distdyn = null),
      (this.sane = 0),
      (this.back = 0),
      (this.was = 0));
  }
  const le = (t) => {
      if (!t) return 1;
      const n = t.state;
      return !n || n.strm !== t || n.mode < hn || n.mode > So ? 1 : 0;
    },
    Eo = (t) => {
      if (le(t)) return Rt;
      const n = t.state;
      return (
        (t.total_in = t.total_out = n.total = 0),
        (t.msg = ""),
        n.wrap && (t.adler = n.wrap & 1),
        (n.mode = hn),
        (n.last = 0),
        (n.havedict = 0),
        (n.flags = -1),
        (n.dmax = 32768),
        (n.head = null),
        (n.hold = 0),
        (n.bits = 0),
        (n.lencode = n.lendyn = new Int32Array(Gr)),
        (n.distcode = n.distdyn = new Int32Array(Pr)),
        (n.sane = 1),
        (n.back = -1),
        se
      );
    },
    Ao = (t) => {
      if (le(t)) return Rt;
      const n = t.state;
      return ((n.wsize = 0), (n.whave = 0), (n.wnext = 0), Eo(t));
    },
    Io = (t, n) => {
      let e;
      if (le(t)) return Rt;
      const a = t.state;
      return (
        n < 0 ? ((e = 0), (n = -n)) : ((e = (n >> 4) + 5), n < 48 && (n &= 15)),
        n && (n < 8 || n > 15)
          ? Rt
          : (a.window !== null && a.wbits !== n && (a.window = null),
            (a.wrap = e),
            (a.wbits = n),
            Ao(t))
      );
    },
    To = (t, n) => {
      if (!t) return Rt;
      const e = new Hr();
      ((t.state = e), (e.strm = t), (e.window = null), (e.mode = hn));
      const a = Io(t, n);
      return (a !== se && (t.state = null), a);
    },
    jr = (t) => To(t, Br);
  let zo = !0,
    Jn,
    Vn;
  const Kr = (t) => {
      if (zo) {
        ((Jn = new Int32Array(512)), (Vn = new Int32Array(32)));
        let n = 0;
        for (; n < 144; ) t.lens[n++] = 8;
        for (; n < 256; ) t.lens[n++] = 9;
        for (; n < 280; ) t.lens[n++] = 7;
        for (; n < 288; ) t.lens[n++] = 8;
        for (
          Ke(Wa, t.lens, 0, 288, Jn, 0, t.work, { bits: 9 }), n = 0;
          n < 32;
        )
          t.lens[n++] = 5;
        (Ke(Ja, t.lens, 0, 32, Vn, 0, t.work, { bits: 5 }), (zo = !1));
      }
      ((t.lencode = Jn), (t.lenbits = 9), (t.distcode = Vn), (t.distbits = 5));
    },
    Lo = (t, n, e, a) => {
      let i;
      const o = t.state;
      return (
        o.window === null &&
          ((o.wsize = 1 << o.wbits),
          (o.wnext = 0),
          (o.whave = 0),
          (o.window = new Uint8Array(o.wsize))),
        a >= o.wsize
          ? (o.window.set(n.subarray(e - o.wsize, e), 0),
            (o.wnext = 0),
            (o.whave = o.wsize))
          : ((i = o.wsize - o.wnext),
            i > a && (i = a),
            o.window.set(n.subarray(e - a, e - a + i), o.wnext),
            (a -= i),
            a
              ? (o.window.set(n.subarray(e - a, e), 0),
                (o.wnext = a),
                (o.whave = o.wsize))
              : ((o.wnext += i),
                o.wnext === o.wsize && (o.wnext = 0),
                o.whave < o.wsize && (o.whave += i))),
        0
      );
    },
    Xr = (t, n) => {
      let e,
        a,
        i,
        o,
        l,
        s,
        _,
        r,
        c,
        k,
        u,
        p,
        f,
        h,
        w = 0,
        m,
        x,
        T,
        M,
        D,
        tt,
        F,
        K;
      const H = new Uint8Array(4);
      let X, q;
      const ft = new Uint8Array([
        16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
      ]);
      if (le(t) || !t.output || (!t.input && t.avail_in !== 0)) return Rt;
      ((e = t.state),
        e.mode === Pt && (e.mode = Xn),
        (l = t.next_out),
        (i = t.output),
        (_ = t.avail_out),
        (o = t.next_in),
        (a = t.input),
        (s = t.avail_in),
        (r = e.hold),
        (c = e.bits),
        (k = s),
        (u = _),
        (K = se));
      t: for (;;)
        switch (e.mode) {
          case hn:
            if (e.wrap === 0) {
              e.mode = Xn;
              break;
            }
            for (; c < 16; ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            if (e.wrap & 2 && r === 35615) {
              (e.wbits === 0 && (e.wbits = 15),
                (e.check = 0),
                (H[0] = r & 255),
                (H[1] = (r >>> 8) & 255),
                (e.check = kt(e.check, H, 2, 0)),
                (r = 0),
                (c = 0),
                (e.mode = eo));
              break;
            }
            if (
              (e.head && (e.head.done = !1),
              !(e.wrap & 1) || (((r & 255) << 8) + (r >> 8)) % 31)
            ) {
              ((t.msg = "incorrect header check"), (e.mode = gt));
              break;
            }
            if ((r & 15) !== to) {
              ((t.msg = "unknown compression method"), (e.mode = gt));
              break;
            }
            if (
              ((r >>>= 4),
              (c -= 4),
              (F = (r & 15) + 8),
              e.wbits === 0 && (e.wbits = F),
              F > 15 || F > e.wbits)
            ) {
              ((t.msg = "invalid window size"), (e.mode = gt));
              break;
            }
            ((e.dmax = 1 << e.wbits),
              (e.flags = 0),
              (t.adler = e.check = 1),
              (e.mode = r & 512 ? co : Pt),
              (r = 0),
              (c = 0));
            break;
          case eo:
            for (; c < 16; ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            if (((e.flags = r), (e.flags & 255) !== to)) {
              ((t.msg = "unknown compression method"), (e.mode = gt));
              break;
            }
            if (e.flags & 57344) {
              ((t.msg = "unknown header flags set"), (e.mode = gt));
              break;
            }
            (e.head && (e.head.text = (r >> 8) & 1),
              e.flags & 512 &&
                e.wrap & 4 &&
                ((H[0] = r & 255),
                (H[1] = (r >>> 8) & 255),
                (e.check = kt(e.check, H, 2, 0))),
              (r = 0),
              (c = 0),
              (e.mode = no));
          case no:
            for (; c < 32; ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            (e.head && (e.head.time = r),
              e.flags & 512 &&
                e.wrap & 4 &&
                ((H[0] = r & 255),
                (H[1] = (r >>> 8) & 255),
                (H[2] = (r >>> 16) & 255),
                (H[3] = (r >>> 24) & 255),
                (e.check = kt(e.check, H, 4, 0))),
              (r = 0),
              (c = 0),
              (e.mode = ao));
          case ao:
            for (; c < 16; ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            (e.head && ((e.head.xflags = r & 255), (e.head.os = r >> 8)),
              e.flags & 512 &&
                e.wrap & 4 &&
                ((H[0] = r & 255),
                (H[1] = (r >>> 8) & 255),
                (e.check = kt(e.check, H, 2, 0))),
              (r = 0),
              (c = 0),
              (e.mode = oo));
          case oo:
            if (e.flags & 1024) {
              for (; c < 16; ) {
                if (s === 0) break t;
                (s--, (r += a[o++] << c), (c += 8));
              }
              ((e.length = r),
                e.head && (e.head.extra_len = r),
                e.flags & 512 &&
                  e.wrap & 4 &&
                  ((H[0] = r & 255),
                  (H[1] = (r >>> 8) & 255),
                  (e.check = kt(e.check, H, 2, 0))),
                (r = 0),
                (c = 0));
            } else e.head && (e.head.extra = null);
            e.mode = io;
          case io:
            if (
              e.flags & 1024 &&
              ((p = e.length),
              p > s && (p = s),
              p &&
                (e.head &&
                  ((F = e.head.extra_len - e.length),
                  e.head.extra ||
                    (e.head.extra = new Uint8Array(e.head.extra_len)),
                  e.head.extra.set(a.subarray(o, o + p), F)),
                e.flags & 512 && e.wrap & 4 && (e.check = kt(e.check, a, p, o)),
                (s -= p),
                (o += p),
                (e.length -= p)),
              e.length)
            )
              break t;
            ((e.length = 0), (e.mode = ro));
          case ro:
            if (e.flags & 2048) {
              if (s === 0) break t;
              p = 0;
              do
                ((F = a[o + p++]),
                  e.head &&
                    F &&
                    e.length < 65536 &&
                    (e.head.name += String.fromCharCode(F)));
              while (F && p < s);
              if (
                (e.flags & 512 &&
                  e.wrap & 4 &&
                  (e.check = kt(e.check, a, p, o)),
                (s -= p),
                (o += p),
                F)
              )
                break t;
            } else e.head && (e.head.name = null);
            ((e.length = 0), (e.mode = so));
          case so:
            if (e.flags & 4096) {
              if (s === 0) break t;
              p = 0;
              do
                ((F = a[o + p++]),
                  e.head &&
                    F &&
                    e.length < 65536 &&
                    (e.head.comment += String.fromCharCode(F)));
              while (F && p < s);
              if (
                (e.flags & 512 &&
                  e.wrap & 4 &&
                  (e.check = kt(e.check, a, p, o)),
                (s -= p),
                (o += p),
                F)
              )
                break t;
            } else e.head && (e.head.comment = null);
            e.mode = lo;
          case lo:
            if (e.flags & 512) {
              for (; c < 16; ) {
                if (s === 0) break t;
                (s--, (r += a[o++] << c), (c += 8));
              }
              if (e.wrap & 4 && r !== (e.check & 65535)) {
                ((t.msg = "header crc mismatch"), (e.mode = gt));
                break;
              }
              ((r = 0), (c = 0));
            }
            (e.head && ((e.head.hcrc = (e.flags >> 9) & 1), (e.head.done = !0)),
              (t.adler = e.check = 0),
              (e.mode = Pt));
            break;
          case co:
            for (; c < 32; ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            ((t.adler = e.check = Mo(r)), (r = 0), (c = 0), (e.mode = un));
          case un:
            if (e.havedict === 0)
              return (
                (t.next_out = l),
                (t.avail_out = _),
                (t.next_in = o),
                (t.avail_in = s),
                (e.hold = r),
                (e.bits = c),
                Zr
              );
            ((t.adler = e.check = 1), (e.mode = Pt));
          case Pt:
            if (n === Dr || n === dn) break t;
          case Xn:
            if (e.last) {
              ((r >>>= c & 7), (c -= c & 7), (e.mode = Wn));
              break;
            }
            for (; c < 3; ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            switch (((e.last = r & 1), (r >>>= 1), (c -= 1), r & 3)) {
              case 0:
                e.mode = fo;
                break;
              case 1:
                if ((Kr(e), (e.mode = pn), n === dn)) {
                  ((r >>>= 2), (c -= 2));
                  break t;
                }
                break;
              case 2:
                e.mode = uo;
                break;
              case 3:
                ((t.msg = "invalid block type"), (e.mode = gt));
            }
            ((r >>>= 2), (c -= 2));
            break;
          case fo:
            for (r >>>= c & 7, c -= c & 7; c < 32; ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            if ((r & 65535) !== ((r >>> 16) ^ 65535)) {
              ((t.msg = "invalid stored block lengths"), (e.mode = gt));
              break;
            }
            if (
              ((e.length = r & 65535),
              (r = 0),
              (c = 0),
              (e.mode = Yn),
              n === dn)
            )
              break t;
          case Yn:
            e.mode = ho;
          case ho:
            if (((p = e.length), p)) {
              if ((p > s && (p = s), p > _ && (p = _), p === 0)) break t;
              (i.set(a.subarray(o, o + p), l),
                (s -= p),
                (o += p),
                (_ -= p),
                (l += p),
                (e.length -= p));
              break;
            }
            e.mode = Pt;
            break;
          case uo:
            for (; c < 14; ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            if (
              ((e.nlen = (r & 31) + 257),
              (r >>>= 5),
              (c -= 5),
              (e.ndist = (r & 31) + 1),
              (r >>>= 5),
              (c -= 5),
              (e.ncode = (r & 15) + 4),
              (r >>>= 4),
              (c -= 4),
              e.nlen > 286 || e.ndist > 30)
            ) {
              ((t.msg = "too many length or distance symbols"), (e.mode = gt));
              break;
            }
            ((e.have = 0), (e.mode = po));
          case po:
            for (; e.have < e.ncode; ) {
              for (; c < 3; ) {
                if (s === 0) break t;
                (s--, (r += a[o++] << c), (c += 8));
              }
              ((e.lens[ft[e.have++]] = r & 7), (r >>>= 3), (c -= 3));
            }
            for (; e.have < 19; ) e.lens[ft[e.have++]] = 0;
            if (
              ((e.lencode = e.lendyn),
              (e.lenbits = 7),
              (X = { bits: e.lenbits }),
              (K = Ke(Or, e.lens, 0, 19, e.lencode, 0, e.work, X)),
              (e.lenbits = X.bits),
              K)
            ) {
              ((t.msg = "invalid code lengths set"), (e.mode = gt));
              break;
            }
            ((e.have = 0), (e.mode = go));
          case go:
            for (; e.have < e.nlen + e.ndist; ) {
              for (
                ;
                (w = e.lencode[r & ((1 << e.lenbits) - 1)]),
                  (m = w >>> 24),
                  (x = (w >>> 16) & 255),
                  (T = w & 65535),
                  !(m <= c);
              ) {
                if (s === 0) break t;
                (s--, (r += a[o++] << c), (c += 8));
              }
              if (T < 16) ((r >>>= m), (c -= m), (e.lens[e.have++] = T));
              else {
                if (T === 16) {
                  for (q = m + 2; c < q; ) {
                    if (s === 0) break t;
                    (s--, (r += a[o++] << c), (c += 8));
                  }
                  if (((r >>>= m), (c -= m), e.have === 0)) {
                    ((t.msg = "invalid bit length repeat"), (e.mode = gt));
                    break;
                  }
                  ((F = e.lens[e.have - 1]),
                    (p = 3 + (r & 3)),
                    (r >>>= 2),
                    (c -= 2));
                } else if (T === 17) {
                  for (q = m + 3; c < q; ) {
                    if (s === 0) break t;
                    (s--, (r += a[o++] << c), (c += 8));
                  }
                  ((r >>>= m),
                    (c -= m),
                    (F = 0),
                    (p = 3 + (r & 7)),
                    (r >>>= 3),
                    (c -= 3));
                } else {
                  for (q = m + 7; c < q; ) {
                    if (s === 0) break t;
                    (s--, (r += a[o++] << c), (c += 8));
                  }
                  ((r >>>= m),
                    (c -= m),
                    (F = 0),
                    (p = 11 + (r & 127)),
                    (r >>>= 7),
                    (c -= 7));
                }
                if (e.have + p > e.nlen + e.ndist) {
                  ((t.msg = "invalid bit length repeat"), (e.mode = gt));
                  break;
                }
                for (; p--; ) e.lens[e.have++] = F;
              }
            }
            if (e.mode === gt) break;
            if (e.lens[256] === 0) {
              ((t.msg = "invalid code -- missing end-of-block"), (e.mode = gt));
              break;
            }
            if (
              ((e.lenbits = 9),
              (X = { bits: e.lenbits }),
              (K = Ke(Wa, e.lens, 0, e.nlen, e.lencode, 0, e.work, X)),
              (e.lenbits = X.bits),
              K)
            ) {
              ((t.msg = "invalid literal/lengths set"), (e.mode = gt));
              break;
            }
            if (
              ((e.distbits = 6),
              (e.distcode = e.distdyn),
              (X = { bits: e.distbits }),
              (K = Ke(Ja, e.lens, e.nlen, e.ndist, e.distcode, 0, e.work, X)),
              (e.distbits = X.bits),
              K)
            ) {
              ((t.msg = "invalid distances set"), (e.mode = gt));
              break;
            }
            if (((e.mode = pn), n === dn)) break t;
          case pn:
            e.mode = gn;
          case gn:
            if (s >= 6 && _ >= 258) {
              ((t.next_out = l),
                (t.avail_out = _),
                (t.next_in = o),
                (t.avail_in = s),
                (e.hold = r),
                (e.bits = c),
                Lr(t, u),
                (l = t.next_out),
                (i = t.output),
                (_ = t.avail_out),
                (o = t.next_in),
                (a = t.input),
                (s = t.avail_in),
                (r = e.hold),
                (c = e.bits),
                e.mode === Pt && (e.back = -1));
              break;
            }
            for (
              e.back = 0;
              (w = e.lencode[r & ((1 << e.lenbits) - 1)]),
                (m = w >>> 24),
                (x = (w >>> 16) & 255),
                (T = w & 65535),
                !(m <= c);
            ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            if (x && (x & 240) === 0) {
              for (
                M = m, D = x, tt = T;
                (w = e.lencode[tt + ((r & ((1 << (M + D)) - 1)) >> M)]),
                  (m = w >>> 24),
                  (x = (w >>> 16) & 255),
                  (T = w & 65535),
                  !(M + m <= c);
              ) {
                if (s === 0) break t;
                (s--, (r += a[o++] << c), (c += 8));
              }
              ((r >>>= M), (c -= M), (e.back += M));
            }
            if (
              ((r >>>= m), (c -= m), (e.back += m), (e.length = T), x === 0)
            ) {
              e.mode = yo;
              break;
            }
            if (x & 32) {
              ((e.back = -1), (e.mode = Pt));
              break;
            }
            if (x & 64) {
              ((t.msg = "invalid literal/length code"), (e.mode = gt));
              break;
            }
            ((e.extra = x & 15), (e.mode = _o));
          case _o:
            if (e.extra) {
              for (q = e.extra; c < q; ) {
                if (s === 0) break t;
                (s--, (r += a[o++] << c), (c += 8));
              }
              ((e.length += r & ((1 << e.extra) - 1)),
                (r >>>= e.extra),
                (c -= e.extra),
                (e.back += e.extra));
            }
            ((e.was = e.length), (e.mode = mo));
          case mo:
            for (
              ;
              (w = e.distcode[r & ((1 << e.distbits) - 1)]),
                (m = w >>> 24),
                (x = (w >>> 16) & 255),
                (T = w & 65535),
                !(m <= c);
            ) {
              if (s === 0) break t;
              (s--, (r += a[o++] << c), (c += 8));
            }
            if ((x & 240) === 0) {
              for (
                M = m, D = x, tt = T;
                (w = e.distcode[tt + ((r & ((1 << (M + D)) - 1)) >> M)]),
                  (m = w >>> 24),
                  (x = (w >>> 16) & 255),
                  (T = w & 65535),
                  !(M + m <= c);
              ) {
                if (s === 0) break t;
                (s--, (r += a[o++] << c), (c += 8));
              }
              ((r >>>= M), (c -= M), (e.back += M));
            }
            if (((r >>>= m), (c -= m), (e.back += m), x & 64)) {
              ((t.msg = "invalid distance code"), (e.mode = gt));
              break;
            }
            ((e.offset = T), (e.extra = x & 15), (e.mode = bo));
          case bo:
            if (e.extra) {
              for (q = e.extra; c < q; ) {
                if (s === 0) break t;
                (s--, (r += a[o++] << c), (c += 8));
              }
              ((e.offset += r & ((1 << e.extra) - 1)),
                (r >>>= e.extra),
                (c -= e.extra),
                (e.back += e.extra));
            }
            if (e.offset > e.dmax) {
              ((t.msg = "invalid distance too far back"), (e.mode = gt));
              break;
            }
            e.mode = wo;
          case wo:
            if (_ === 0) break t;
            if (((p = u - _), e.offset > p)) {
              if (((p = e.offset - p), p > e.whave && e.sane)) {
                ((t.msg = "invalid distance too far back"), (e.mode = gt));
                break;
              }
              (p > e.wnext
                ? ((p -= e.wnext), (f = e.wsize - p))
                : (f = e.wnext - p),
                p > e.length && (p = e.length),
                (h = e.window));
            } else ((h = i), (f = l - e.offset), (p = e.length));
            (p > _ && (p = _), (_ -= p), (e.length -= p));
            do i[l++] = h[f++];
            while (--p);
            e.length === 0 && (e.mode = gn);
            break;
          case yo:
            if (_ === 0) break t;
            ((i[l++] = e.length), _--, (e.mode = gn));
            break;
          case Wn:
            if (e.wrap) {
              for (; c < 32; ) {
                if (s === 0) break t;
                (s--, (r |= a[o++] << c), (c += 8));
              }
              if (
                ((u -= _),
                (t.total_out += u),
                (e.total += u),
                e.wrap & 4 &&
                  u &&
                  (t.adler = e.check =
                    e.flags
                      ? kt(e.check, i, u, l - u)
                      : Oe(e.check, i, u, l - u)),
                (u = _),
                e.wrap & 4 && (e.flags ? r : Mo(r)) !== e.check)
              ) {
                ((t.msg = "incorrect data check"), (e.mode = gt));
                break;
              }
              ((r = 0), (c = 0));
            }
            e.mode = ko;
          case ko:
            if (e.wrap && e.flags) {
              for (; c < 32; ) {
                if (s === 0) break t;
                (s--, (r += a[o++] << c), (c += 8));
              }
              if (e.wrap & 4 && r !== (e.total & 4294967295)) {
                ((t.msg = "incorrect length check"), (e.mode = gt));
                break;
              }
              ((r = 0), (c = 0));
            }
            e.mode = xo;
          case xo:
            K = Ur;
            break t;
          case gt:
            K = qa;
            break t;
          case vo:
            return Qa;
          case So:
          default:
            return Rt;
        }
      return (
        (t.next_out = l),
        (t.avail_out = _),
        (t.next_in = o),
        (t.avail_in = s),
        (e.hold = r),
        (e.bits = c),
        (e.wsize ||
          (u !== t.avail_out && e.mode < gt && (e.mode < Wn || n !== Va))) &&
          Lo(t, t.output, t.next_out, u - t.avail_out),
        (k -= t.avail_in),
        (u -= t.avail_out),
        (t.total_in += k),
        (t.total_out += u),
        (e.total += u),
        e.wrap & 4 &&
          u &&
          (t.adler = e.check =
            e.flags
              ? kt(e.check, i, u, t.next_out - u)
              : Oe(e.check, i, u, t.next_out - u)),
        (t.data_type =
          e.bits +
          (e.last ? 64 : 0) +
          (e.mode === Pt ? 128 : 0) +
          (e.mode === pn || e.mode === Yn ? 256 : 0)),
        ((k === 0 && u === 0) || n === Va) && K === se && (K = Fr),
        K
      );
    },
    Yr = (t) => {
      if (le(t)) return Rt;
      let n = t.state;
      return (n.window && (n.window = null), (t.state = null), se);
    },
    Wr = (t, n) => {
      if (le(t)) return Rt;
      const e = t.state;
      return (e.wrap & 2) === 0 ? Rt : ((e.head = n), (n.done = !1), se);
    },
    Jr = (t, n) => {
      const e = n.length;
      let a, i, o;
      return le(t) || ((a = t.state), a.wrap !== 0 && a.mode !== un)
        ? Rt
        : a.mode === un && ((i = 1), (i = Oe(i, n, e, 0)), i !== a.check)
          ? qa
          : ((o = Lo(t, n, e, e)),
            o ? ((a.mode = vo), Qa) : ((a.havedict = 1), se));
    };
  var Vr = Ao,
    qr = Io,
    Qr = Eo,
    ts = jr,
    es = To,
    ns = Xr,
    as = Yr,
    os = Wr,
    is = Jr,
    rs = "pako inflate (from Nodeca project)",
    Bt = {
      inflateReset: Vr,
      inflateReset2: qr,
      inflateResetKeep: Qr,
      inflateInit: ts,
      inflateInit2: es,
      inflate: ns,
      inflateEnd: as,
      inflateGetHeader: os,
      inflateSetDictionary: is,
      inflateInfo: rs,
    };
  function ss() {
    ((this.text = 0),
      (this.time = 0),
      (this.xflags = 0),
      (this.os = 0),
      (this.extra = null),
      (this.extra_len = 0),
      (this.name = ""),
      (this.comment = ""),
      (this.hcrc = 0),
      (this.done = !1));
  }
  var ls = ss;
  const Ro = Object.prototype.toString,
    {
      Z_NO_FLUSH: cs,
      Z_FINISH: fs,
      Z_OK: Xe,
      Z_STREAM_END: qn,
      Z_NEED_DICT: Qn,
      Z_STREAM_ERROR: ds,
      Z_DATA_ERROR: $o,
      Z_MEM_ERROR: hs,
    } = De;
  function Ye(t) {
    this.options = ln.assign(
      { chunkSize: 1024 * 64, windowBits: 15, to: "" },
      t || {},
    );
    const n = this.options;
    (n.raw &&
      n.windowBits >= 0 &&
      n.windowBits < 16 &&
      ((n.windowBits = -n.windowBits),
      n.windowBits === 0 && (n.windowBits = -15)),
      n.windowBits >= 0 &&
        n.windowBits < 16 &&
        !(t && t.windowBits) &&
        (n.windowBits += 32),
      n.windowBits > 15 &&
        n.windowBits < 48 &&
        (n.windowBits & 15) === 0 &&
        (n.windowBits |= 15),
      (this.err = 0),
      (this.msg = ""),
      (this.ended = !1),
      (this.chunks = []),
      (this.strm = new Ba()),
      (this.strm.avail_out = 0));
    let e = Bt.inflateInit2(this.strm, n.windowBits);
    if (e !== Xe) throw new Error(ae[e]);
    if (
      ((this.header = new ls()),
      Bt.inflateGetHeader(this.strm, this.header),
      n.dictionary &&
        (typeof n.dictionary == "string"
          ? (n.dictionary = He.string2buf(n.dictionary))
          : Ro.call(n.dictionary) === "[object ArrayBuffer]" &&
            (n.dictionary = new Uint8Array(n.dictionary)),
        n.raw &&
          ((e = Bt.inflateSetDictionary(this.strm, n.dictionary)), e !== Xe)))
    )
      throw new Error(ae[e]);
  }
  ((Ye.prototype.push = function (t, n) {
    const e = this.strm,
      a = this.options.chunkSize,
      i = this.options.dictionary;
    let o, l, s;
    if (this.ended) return !1;
    for (
      n === ~~n ? (l = n) : (l = n === !0 ? fs : cs),
        Ro.call(t) === "[object ArrayBuffer]"
          ? (e.input = new Uint8Array(t))
          : (e.input = t),
        e.next_in = 0,
        e.avail_in = e.input.length;
      ;
    ) {
      for (
        e.avail_out === 0 &&
          ((e.output = new Uint8Array(a)), (e.next_out = 0), (e.avail_out = a)),
          o = Bt.inflate(e, l),
          o === Qn &&
            i &&
            ((o = Bt.inflateSetDictionary(e, i)),
            o === Xe ? (o = Bt.inflate(e, l)) : o === $o && (o = Qn));
        e.avail_in > 0 && o === qn && e.state.wrap > 0 && t[e.next_in] !== 0;
      )
        (Bt.inflateReset(e), (o = Bt.inflate(e, l)));
      switch (o) {
        case ds:
        case $o:
        case Qn:
        case hs:
          return (this.onEnd(o), (this.ended = !0), !1);
      }
      if (((s = e.avail_out), e.next_out && (e.avail_out === 0 || o === qn)))
        if (this.options.to === "string") {
          let _ = He.utf8border(e.output, e.next_out),
            r = e.next_out - _,
            c = He.buf2string(e.output, _);
          ((e.next_out = r),
            (e.avail_out = a - r),
            r && e.output.set(e.output.subarray(_, _ + r), 0),
            this.onData(c));
        } else
          this.onData(
            e.output.length === e.next_out
              ? e.output
              : e.output.subarray(0, e.next_out),
          );
      if (!(o === Xe && s === 0)) {
        if (o === qn)
          return (
            (o = Bt.inflateEnd(this.strm)),
            this.onEnd(o),
            (this.ended = !0),
            !0
          );
        if (e.avail_in === 0) break;
      }
    }
    return !0;
  }),
    (Ye.prototype.onData = function (t) {
      this.chunks.push(t);
    }),
    (Ye.prototype.onEnd = function (t) {
      (t === Xe &&
        (this.options.to === "string"
          ? (this.result = this.chunks.join(""))
          : (this.result = ln.flattenChunks(this.chunks))),
        (this.chunks = []),
        (this.err = t),
        (this.msg = this.strm.msg));
    }));
  function ta(t, n) {
    const e = new Ye(n);
    if ((e.push(t), e.err)) throw e.msg || ae[e.err];
    return e.result;
  }
  function us(t, n) {
    return ((n = n || {}), (n.raw = !0), ta(t, n));
  }
  var ps = Ye,
    gs = ta,
    _s = us,
    ms = ta,
    bs = { Inflate: ps, inflate: gs, inflateRaw: _s, ungzip: ms };
  const { Deflate: ws, deflate: ys, deflateRaw: ks, gzip: xs } = Tr,
    { Inflate: vs, inflate: Ss, inflateRaw: Ms, ungzip: Es } = bs;
  var As = ws,
    Is = ys,
    Ts = ks,
    zs = xs,
    Ls = vs,
    Rs = Ss,
    $s = Ms,
    Cs = Es,
    Ns = De,
    Co = {
      Deflate: As,
      deflate: Is,
      deflateRaw: Ts,
      gzip: zs,
      Inflate: Ls,
      inflate: Rs,
      inflateRaw: $s,
      ungzip: Cs,
      constants: Ns,
    };
  const We = 4096,
    ea = "METR";
  function Os(t) {
    let n = 4294967295;
    for (let e = 0; e < t.length; e++) {
      n ^= t[e];
      for (let a = 0; a < 8; a++) n = n & 1 ? (n >>> 1) ^ 3988292384 : n >>> 1;
    }
    return (n ^ 4294967295) >>> 0;
  }
  function Je(t, n, e) {
    const a = [];
    for (let i = 0; i < e; i++) {
      const o = t.getUint8(n + i);
      if (o === 0) break;
      a.push(o);
    }
    return new TextDecoder().decode(new Uint8Array(a)).trim();
  }
  function _n(t, n, e, a) {
    const o = new TextEncoder().encode(e),
      l = Math.min(o.length, a - 1);
    for (let s = 0; s < l; s++) t[n + s] = o[s];
    t[n + l] = 0;
  }
  function Ds(t) {
    const n = new DataView(t),
      e = Je(n, 0, 4),
      a = n.getUint32(8, !0),
      i = n.getUint32(12, !0),
      o = n.getUint32(16, !0),
      l = n.getUint32(20, !0),
      s = n.getUint32(24, !0),
      _ = n.getUint32(28, !0),
      r = n.getUint32(32, !0),
      c = n.getInt32(36, !0),
      k = r + c * 4294967296,
      u = Je(n, 40, 256),
      p = Je(n, 296, 32),
      f = Je(n, 328, 64),
      h = Je(n, 392, 512);
    let w = { stations: 0, routes: 0, trains: 0, money: 0, elapsedSeconds: 0 };
    try {
      w = { elapsedSeconds: 0, ...JSON.parse(h) };
    } catch {
      console.warn("Failed to parse stats from header");
    }
    return {
      magic: e,
      autosaveIndexOffset: a,
      autosaveIndexSize: i,
      thumbnailOffset: o,
      thumbnailSize: l,
      gameDataOffset: s,
      gameDataSize: _,
      timestamp: k,
      name: u,
      cityCode: p,
      gameSessionId: f,
      stats: w,
    };
  }
  function Us(t) {
    const n = Array.isArray(t?.stations) ? t.stations.length : 0,
      e = Array.isArray(t?.routes) ? t.routes.length : 0,
      a = Array.isArray(t?.trains) ? t.trains.length : 0,
      i = typeof t?.money == "number" ? t.money : 0,
      o = typeof t?.elapsedSeconds == "number" ? t.elapsedSeconds : 0;
    return { stations: n, routes: e, trains: a, money: i, elapsedSeconds: o };
  }
  function Zs(t) {
    const n = new Uint8Array(t),
      e = new TextDecoder().decode(n.slice(0, 4));
    if (e !== ea)
      throw new Error(`Invalid .metro file: magic bytes "${e}" != "${ea}"`);
    const a = Ds(t.slice(0, We));
    let i = [];
    if (a.autosaveIndexSize > 0) {
      const u = n.slice(
        a.autosaveIndexOffset,
        a.autosaveIndexOffset + a.autosaveIndexSize,
      );
      try {
        i = JSON.parse(new TextDecoder().decode(u));
      } catch {
        console.warn("Failed to parse autosave index");
      }
    }
    let o = new Uint8Array(0);
    a.thumbnailSize > 0 &&
      (o = n.slice(a.thumbnailOffset, a.thumbnailOffset + a.thumbnailSize));
    const l = n.slice(a.gameDataOffset, a.gameDataOffset + a.gameDataSize),
      s = Co.inflate(l),
      _ = JSON.parse(new TextDecoder().decode(s)),
      r = !!_.mainSave,
      c = r ? _.mainSave : _,
      k = c.data || c;
    return {
      name: a.name,
      cityCode: a.cityCode,
      timestamp: a.timestamp,
      gameSessionId: a.gameSessionId,
      stats: a.stats,
      data: k,
      _bundle: _,
      _isBundle: r,
      _headerBuffer: n.slice(0, We),
      _autosaveIndex: i,
      _thumbnail: o,
    };
  }
  self.__ltLegacyWriteSave = (t) => Fs(t);
  function Fs(t) {
    const n = Us(t.data);
    let e;
    if (t._bundle && t._isBundle && t._bundle.mainSave) {
      ((e = t._bundle),
        (e.mainSave.data = t.data),
        e.mainSave.metadata && typeof e.mainSave.metadata == "object"
          ? Object.assign(e.mainSave.metadata, n)
          : (e.mainSave.stats = n));
      const M = t.data?.timeConfig;
      (M &&
        typeof M == "object" &&
        typeof t.data.elapsedSeconds == "number" &&
        (M.elapsedSeconds = t.data.elapsedSeconds),
        (e.mainSave.name = t.name),
        (e.mainSave.timestamp = t.timestamp),
        (e.mainSave.cityCode = t.cityCode),
        t.gameSessionId && (e.mainSave.gameSessionId = t.gameSessionId));
    } else
      t._bundle
        ? ((e = t._bundle), e.data ? (e.data = t.data) : (e = t.data))
        : (e = {
            mainSave: {
              id: t.gameSessionId,
              name: t.name,
              timestamp: t.timestamp,
              cityCode: t.cityCode,
              gameSessionId: t.gameSessionId,
              stats: n,
              data: t.data,
            },
            autosaves: [],
          });
    const a = JSON.stringify(e),
      i = Co.gzip(new TextEncoder().encode(a)),
      o = t._autosaveIndex || [],
      l = new TextEncoder().encode(JSON.stringify(o)),
      s =
        t._thumbnail && t._thumbnail.length > 0
          ? t._thumbnail
          : new Uint8Array(0),
      _ = We,
      r = l.length,
      c = _ + r,
      k = s.length,
      u = c + k,
      p = i.length,
      f = t._headerBuffer
        ? new Uint8Array(t._headerBuffer)
        : new Uint8Array(We),
      h = !t._headerBuffer,
      w = new DataView(f.buffer, f.byteOffset, f.byteLength);
    (f.set(new TextEncoder().encode(ea), 0),
      w.setUint32(8, _, !0),
      w.setUint32(12, r, !0),
      w.setUint32(16, c, !0),
      w.setUint32(20, k, !0),
      w.setUint32(24, u, !0),
      w.setUint32(28, p, !0));
    const m = t.timestamp;
    (w.setUint32(32, m & 4294967295, !0),
      w.setInt32(36, Math.floor(m / 4294967296), !0),
      _n(f, 40, t.name, 256),
      _n(f, 296, t.cityCode, 32),
      _n(f, 328, t.gameSessionId, 64),
      _n(f, 392, JSON.stringify(n), 512),
      w.setUint32(904, o.length, !0),
      h && w.setUint32(908, 10, !0),
      w.setUint32(912, Os(i), !0));
    const x = We + r + k + p,
      T = new Uint8Array(x);
    return (
      T.set(f, 0),
      T.set(l, _),
      k > 0 && T.set(s, c),
      T.set(i, u),
      T.buffer
    );
  }
  const na = 63710088e-1,
    ce = Math.PI / 180;
  function Gs(t, n) {
    const e = (n[1] - t[1]) * ce,
      a = (n[0] - t[0]) * ce,
      i =
        Math.sin(e / 2) ** 2 +
        Math.cos(t[1] * ce) * Math.cos(n[1] * ce) * Math.sin(a / 2) ** 2;
    return 2 * na * Math.asin(Math.min(1, Math.sqrt(i)));
  }
  function aa(t) {
    let n = 0;
    for (let e = 1; e < t.length; e++) n += Gs(t[e - 1], t[e]);
    return n;
  }
  const Qt = (t) => t[0].toFixed(6) + "," + t[1].toFixed(6),
    mn = (t, n) => Qt(t) === Qt(n);
  function No(t, n) {
    if (t.length < 3 || !(n > 0)) return { coords: t, maxShift: 0 };
    const e = t[0][1] * ce,
      a = na * ce * Math.cos(e),
      i = na * ce,
      o = t.map((p) => [p[0] * a, p[1] * i]),
      l = (p, f, h) => {
        const w = h[0] - f[0],
          m = h[1] - f[1],
          x = w * w + m * m;
        let T = x > 0 ? ((p[0] - f[0]) * w + (p[1] - f[1]) * m) / x : 0;
        return (
          (T = Math.max(0, Math.min(1, T))),
          Math.hypot(p[0] - (f[0] + T * w), p[1] - (f[1] + T * m))
        );
      },
      s = new Uint8Array(o.length);
    s[0] = s[o.length - 1] = 1;
    const _ = [[0, o.length - 1]];
    for (; _.length; ) {
      const [p, f] = _.pop();
      let h = -1,
        w = -1;
      for (let m = p + 1; m < f; m++) {
        const x = l(o[m], o[p], o[f]);
        x > h && ((h = x), (w = m));
      }
      w >= 0 && h > n && ((s[w] = 1), _.push([p, w], [w, f]));
    }
    const r = [];
    for (let p = 0; p < o.length; p++) s[p] && r.push(t[p]);
    let c = 0,
      k = 0;
    const u = [];
    for (let p = 0; p < o.length; p++) s[p] && u.push(p);
    for (let p = 0; p < o.length; p++) {
      for (; k < u.length - 1 && u[k + 1] < p; ) k++;
      s[p] || (c = Math.max(c, l(o[p], o[u[k]], o[u[k + 1]])));
    }
    return { coords: r, maxShift: c };
  }
  function Ps(t) {
    return {
      ok: !1,
      tracksBefore: t.tracks?.length ?? 0,
      tracksAfter: t.tracks?.length ?? 0,
      groupsBefore: t.trackGroups?.length ?? 0,
      groupsAfter: t.trackGroups?.length ?? 0,
      pointsBefore: 0,
      pointsAfter: 0,
      tracksSimplified: 0,
      groupsCombined: 0,
      chains: 0,
      maxPointShift: 0,
      skipped: {},
      messages: [],
    };
  }
  function Bs(t, n = {}) {
    const e = n.tolerance ?? 0.5,
      a = n.simplifyPoints ?? !0,
      i = n.combinePieces ?? !0,
      o = n.maxLength ?? 995,
      l = t.data,
      s = Ps(l);
    if (!Array.isArray(l.tracks) || !Array.isArray(l.trackGroups))
      return ((s.error = "This save has no track data."), s);
    if (l.trackEditSession)
      return (
        (s.error =
          'This save is in the middle of a track edit (the "Track edit mode" popup). Resume service, undo the changes or clear the popup first.'),
        s
      );
    const _ = (v) => {
        s.skipped[v] = (s.skipped[v] ?? 0) + 1;
      },
      r = l.tracks,
      c = l.trackGroups,
      k = new Map(r.map((v) => [v.id, v])),
      u = new Map();
    for (const v of c) for (const U of v.trackIds ?? []) u.set(U, v);
    s.pointsBefore = r.reduce((v, U) => v + (U.coords?.length ?? 0), 0);
    const p = n.only,
      f = (v) =>
        !!v &&
        (!p || p.has(v.id)) &&
        v.type == null &&
        !String(v.id).includes("@@") &&
        v.buildType === "constructed" &&
        Array.isArray(v.coords) &&
        v.coords.length >= 2,
      h = (v) =>
        v.type == null &&
        Array.isArray(v.trackIds) &&
        v.trackIds.length > 0 &&
        Array.isArray(v.centerLine) &&
        v.centerLine.length >= 2 &&
        Array.isArray(v.lanes) &&
        v.lanes.length === v.trackIds.length &&
        v.trackIds.every((U) => f(k.get(U))),
      w = new Set();
    for (const v of l.stations ?? [])
      for (const U of v.trackIds ?? []) w.add(String(U).split("@@")[0]);
    for (const v of l.stNodes ?? [])
      for (const U of v.trackIds ?? []) w.add(String(U).split("@@")[0]);
    const m = new Map();
    if (a) {
      for (const v of r) {
        if (!f(v) || w.has(v.id)) continue;
        const U = v.coords.length,
          { coords: Y, maxShift: et } = No(v.coords, e);
        if (Y.length === U) continue;
        const J = Number(v.length) || aa(v.coords),
          S = aa(Y);
        ((v.coords = Y),
          (v.length = S),
          (s.maxPointShift = Math.max(s.maxPointShift, et)),
          s.tracksSimplified++,
          m.set(v.id, {
            id: v.id,
            offset: 0,
            scale: J > 0 ? S / J : 1,
            len: S,
          }));
      }
      for (const v of c) {
        if (!h(v)) continue;
        const { coords: U } = No(v.centerLine, e);
        v.centerLine = U;
      }
    }
    const x = (v, U) => {
        const Y = v.trackIds.map((et, J) => ({ trackId: et, dir: v.lanes[J] }));
        return U
          ? {
              g: v,
              reversed: U,
              cl: [...v.centerLine].reverse(),
              lanes: Y.reverse().map((et) => ({
                trackId: et.trackId,
                dir:
                  et.dir === "forward"
                    ? "backward"
                    : et.dir === "backward"
                      ? "forward"
                      : et.dir,
              })),
            }
          : { g: v, reversed: U, cl: v.centerLine, lanes: Y };
      },
      T = [];
    if (i) {
      const v = new Map();
      for (const z of r)
        if (!(!Array.isArray(z.coords) || z.coords.length < 2))
          for (const C of [z.coords[0], z.coords[z.coords.length - 1]])
            v.set(Qt(C), (v.get(Qt(C)) ?? 0) + 1);
      const U = new Map(),
        Y = c.filter((z) => h(z) && !z.trackIds.some((C) => w.has(C)));
      for (const z of c)
        if (!(!Array.isArray(z.centerLine) || z.centerLine.length < 2))
          for (const C of [!0, !1]) {
            const L = Qt(
                C ? z.centerLine[0] : z.centerLine[z.centerLine.length - 1],
              ),
              A = U.get(L) ?? [];
            (A.push({ g: z, atStart: C }), U.set(L, A));
          }
      const et = new Map();
      for (const z of l.signals ?? [])
        for (const C of z.signalTracks ?? [])
          if (C.areaCovered === "all") {
            const L = et.get(C.trackId) ?? new Set();
            (L.add(z.id), et.set(C.trackId, L));
          }
      const J = (z, C) => {
          const L = z ?? new Set(),
            A = C ?? new Set();
          if (L.size !== A.size) return !1;
          for (const Z of L) if (!A.has(Z)) return !1;
          return !0;
        },
        S = (z) =>
          (Number(z.endElevation) - Number(z.startElevation)) /
          Math.max(Number(z.length) || 1, 1e-9),
        O = (z) =>
          [
            z.trackType,
            z.cantEnabled,
            z.reversable,
            z.interactable,
            z.displayType,
          ]
            .map(String)
            .join("|"),
        g = (z, C) => {
          if (z.g.trackType !== C.g.trackType) return "different track type";
          if (
            z.g.trackLanesType !== C.g.trackLanesType ||
            z.lanes.length !== C.lanes.length
          )
            return "different lane layout";
          for (let L = 0; L < z.lanes.length; L++) {
            const A = k.get(z.lanes[L].trackId),
              Z = k.get(C.lanes[L].trackId);
            if (z.lanes[L].dir !== C.lanes[L].dir)
              return "different lane layout";
            if (O(A) !== O(Z)) return "different track settings";
            if (!A.curveGeometry || !Z.curveGeometry) return "no curve data";
            const V = A.coords[A.coords.length - 1],
              nt = A.coords[0],
              mt = Z.coords[0],
              Tt = Z.coords[Z.coords.length - 1];
            let zt = V,
              G = 0,
              j = 0;
            if (mn(V, mt))
              ((zt = V), (G = A.endElevation), (j = Z.startElevation));
            else if (mn(Tt, nt))
              ((zt = nt), (G = A.startElevation), (j = Z.endElevation));
            else return "lanes do not line up";
            if ((v.get(Qt(zt)) ?? 0) !== 2)
              return "junction or other track at the join";
            if (Math.abs(Number(G) - Number(j)) > 0.001)
              return "height step at the join";
            if (Math.abs(S(A) - S(Z)) > 1e-4)
              return "slope changes at the join";
            if (!J(et.get(A.id), et.get(Z.id))) return "signal block boundary";
          }
          return null;
        },
        y = new Set(),
        I = new Set(Y),
        R = (z) => {
          const C = z.cl[z.cl.length - 1],
            L = U.get(Qt(C)) ?? [];
          if (L.length !== 2)
            return (
              L.length > 2 && _("junction or other track at the join"),
              null
            );
          const A = L.find((nt) => nt.g !== z.g);
          if (!A || !I.has(A.g) || y.has(A.g)) return null;
          const Z = x(A.g, !A.atStart),
            V = g(z, Z);
          return V ? (_(V), null) : Z;
        },
        $ = (z) => {
          const C = x(z, !0),
            L = C.cl[C.cl.length - 1],
            A = U.get(Qt(L)) ?? [];
          if (A.length !== 2) return !1;
          const Z = A.find((V) => V.g !== z);
          return !Z || !I.has(Z.g) ? !1 : g(C, x(Z.g, !Z.atStart)) === null;
        },
        N = (z, C) => Number(k.get(z.lanes[C].trackId).length) || 0,
        W = (z) => {
          const C = [z];
          y.add(z.g);
          const L = z.lanes.map((A, Z) => N(z, Z));
          for (;;) {
            const A = R(C[C.length - 1]);
            if (!A) break;
            const Z = A.lanes.map((V, nt) => N(A, nt));
            if (L.some((V, nt) => V + Z[nt] > o)) {
              (_("combined length over the limit"),
                C.length > 1 && T.push([...C]),
                (C.length = 0),
                C.push(A),
                y.add(A.g),
                L.splice(0, L.length, ...Z));
              continue;
            }
            (C.push(A), y.add(A.g), L.forEach((V, nt) => (L[nt] += Z[nt])));
          }
          C.length > 1 && T.push(C);
        };
      for (const z of Y) !y.has(z) && !$(z) && W(x(z, !1));
      for (const z of Y) y.has(z) || W(x(z, !1));
    }
    const M = new Set(),
      D = new Set(),
      tt = (v, U) => {
        const Y = v.map((g) => {
          const y = g.t.curveGeometry;
          return (
            y &&
            (Array.isArray(y.profile)
              ? y
              : {
                  ...y,
                  profile: [
                    { position: 0, curvature: y.startCurvature ?? 0 },
                    { position: 1, curvature: y.endCurvature ?? 0 },
                  ],
                })
          );
        });
        if (Y.some((g) => !g)) return;
        const et = Y.map((g) => Number(g.length) || 0),
          J = et.reduce((g, y) => g + y, 0) || U,
          S = [];
        let O = 0;
        return (
          v.forEach((g, y) => {
            for (const I of Y[y].profile) {
              const R = (O + Number(I.position) * et[y]) / J;
              (S.length && Math.abs(S[S.length - 1].position - R) < 1e-9) ||
                S.push({ position: R, curvature: I.curvature });
            }
            O += et[y];
          }),
          {
            ...Y[0],
            startCurvature: Y[0].startCurvature,
            endCurvature: Y[Y.length - 1].endCurvature,
            length: J,
            profile: S,
          }
        );
      };
    for (const v of T) {
      const U = v[0],
        Y = U.g,
        et = U.lanes.length,
        J = [];
      for (let y = 0; y < et; y++) {
        const I = v.map((Z) => k.get(Z.lanes[y].trackId)),
          $ = mn(I[0].coords[I[0].coords.length - 1], I[1].coords[0])
            ? I
            : [...I].reverse(),
          N = $[0],
          W = [...$[0].coords];
        for (const Z of $.slice(1)) W.push(...Z.coords.slice(1));
        let z = 0;
        for (const Z of $) {
          const V = m.get(Z.id),
            nt = Number(Z.length) || 0;
          (m.set(Z.id, { id: N.id, offset: z, scale: V?.scale ?? 1, len: nt }),
            (z += nt),
            Z !== N && M.add(Z.id));
        }
        const C = tt(
          $.map((Z) => ({ t: Z, flip: !1 })),
          z,
        );
        ((N.coords = W),
          (N.length = aa(W)),
          (N.endElevation = $[$.length - 1].endElevation),
          C && (N.curveGeometry = C));
        const L = $.find((Z) => Z.curveType && Z.curveType !== "straight");
        L && (N.curveType = L.curveType);
        const A = z > 0 ? N.length / z : 1;
        for (const Z of $) {
          const V = m.get(Z.id);
          ((V.offset *= A), (V.len *= A), (V.scale *= A));
        }
        J.push(N.id);
      }
      const S = [...U.cl];
      for (const y of v.slice(1)) S.push(...y.cl.slice(1));
      const O = [];
      for (const y of v) {
        const I = Array.isArray(y.g.nodes) ? [...y.g.nodes] : [],
          R = y.reversed
            ? I.reverse().map(($) => ({
                ...$,
                bearing:
                  typeof $.bearing == "number"
                    ? (($.bearing + 360) % 360) - 180
                    : $.bearing,
              }))
            : I;
        for (const $ of R)
          (O.length &&
            Array.isArray($.coords) &&
            Array.isArray(O[O.length - 1].coords) &&
            mn($.coords, O[O.length - 1].coords)) ||
            O.push($);
      }
      const g = {
        ...Y,
        trackIds: J,
        lanes: U.lanes.map((y) => y.dir),
        centerLine: (U.reversed, S),
        ...(Array.isArray(Y.nodes) ? { nodes: O } : {}),
      };
      (U.reversed &&
        ((g.centerLine = [...S].reverse()),
        (g.trackIds = [...J].reverse()),
        (g.lanes = U.lanes
          .map((y) => y.dir)
          .reverse()
          .map((y) =>
            y === "forward" ? "backward" : y === "backward" ? "forward" : y,
          )),
        Array.isArray(Y.nodes) && (g.nodes = [...O].reverse())),
        Object.assign(Y, g));
      for (const y of v.slice(1)) D.add(y.g);
      ((s.groupsCombined += v.length - 1), s.chains++);
    }
    (M.size && (l.tracks = r.filter((v) => !M.has(v.id))),
      D.size && (l.trackGroups = c.filter((v) => !D.has(v))));
    const F = (v, U) =>
        v === "all"
          ? { start: U.offset, end: U.offset + U.len }
          : {
              start: U.offset + Number(v.start) * U.scale,
              end: U.offset + Number(v.end) * U.scale,
            },
      K = new Map(l.tracks.map((v) => [v.id, Number(v.length) || 0])),
      H = (v, U) => {
        const Y = K.get(U) ?? 0;
        return v.start <= 0.01 && v.end >= Y - 0.01
          ? "all"
          : { start: Math.max(0, v.start), end: Math.min(Y, v.end) };
      },
      X = (v, U, Y) => {
        const et = new Map();
        for (const S of v) {
          const O = et.get(S.id) ?? { r: [], extra: S.extra };
          (O.r.push(S.r), et.set(S.id, O));
        }
        const J = [];
        for (const [S, O] of et) {
          O.r.sort((y, I) => y.start - I.start);
          const g = [];
          for (const y of O.r) {
            const I = g[g.length - 1];
            I && y.start <= I.end + 0.01
              ? (I.end = Math.max(I.end, y.end))
              : g.push({ ...y });
          }
          for (const y of g)
            J.push({ ...O.extra, [Y]: S, areaCovered: H(y, U) });
        }
        return J;
      },
      q = (v) => {
        if (!Array.isArray(v)) return v;
        const U = [];
        let Y = 0;
        for (; Y < v.length; ) {
          const et = v[Y],
            [J, S] = String(et.trackId).split("@@"),
            O = m.get(J);
          if (!O || S) {
            (U.push(et), Y++);
            continue;
          }
          const g = [];
          for (; Y < v.length; ) {
            const R = v[Y],
              $ = String(R.trackId),
              N = m.get($);
            if (
              !N ||
              N.id !== O.id ||
              $.includes("@@") ||
              !!R.reversed != !!et.reversed
            )
              break;
            (g.push({ e: R, pl: N }), Y++);
          }
          const y = K.get(O.id) ?? 0,
            I = [];
          for (const { e: R, pl: $ } of g)
            for (const N of R.signals ?? []) {
              const { signalId: W, areaCovered: z, ...C } = N;
              I.push({ id: W, r: F(z, $), extra: C });
            }
          U.push({
            ...et,
            trackId: O.id,
            length: y,
            signals: X(I, O.id, "signalId"),
          });
        }
        return U;
      };
    let ft = 0,
      xt = 0;
    const lt = (v) => {
      if (Array.isArray(v))
        for (const U of v) {
          ft++;
          const Y = K.get(String(U.trackId).split("@@")[0]);
          Y !== void 0 &&
            !String(U.trackId).includes("@@") &&
            Math.abs(Number(U.length) - Y) > 0.05 &&
            xt++;
        }
    };
    for (const v of l.routes ?? []) {
      for (const U of v.stCombos ?? []) U.path = q(U.path);
      for (const U of v.terminusPlatformAlternates ?? [])
        for (const Y of U.platforms ?? [])
          (Y.arrival && (Y.arrival.path = q(Y.arrival.path)),
            Y.departure && (Y.departure.path = q(Y.departure.path)));
      for (const U of v.waypoints ?? []) {
        const [Y, et] = String(U.trackId ?? "").split("@@"),
          J = m.get(Y);
        J && !et && (U.trackId = J.id);
      }
      for (const U of v.stCombos ?? []) lt(U.path);
    }
    for (const v of l.signals ?? []) {
      if (!Array.isArray(v.signalTracks)) continue;
      const U = [],
        Y = new Map();
      for (const et of v.signalTracks) {
        const [J, S] = String(et.trackId).split("@@"),
          O = m.get(J);
        if (!O || S) {
          U.push(et);
          continue;
        }
        const { trackId: g, areaCovered: y, ...I } = et,
          R = Y.get(O.id) ?? [];
        (R.push({ id: O.id, r: F(y, O), extra: I }), Y.set(O.id, R));
      }
      for (const [et, J] of Y) U.push(...X(J, et, "trackId"));
      v.signalTracks = U;
    }
    const ut = (v) => {
      if (!v || !Array.isArray(v.tracks)) return;
      const U = [];
      for (const Y of v.tracks) {
        const [et, J] = String(Y.trackId).split("@@"),
          S = m.get(et);
        if (!S || J) {
          U.push(Y);
          continue;
        }
        const O = S.offset + Number(Y.headProgress) * S.scale,
          g = S.offset + Number(Y.tailProgress) * S.scale,
          y = U[U.length - 1];
        y && y.trackId === S.id
          ? ((y.headProgress = Math.max(y.headProgress, O)),
            (y.tailProgress = Math.min(y.tailProgress, g)),
            (y.triggeredSignalIds = [
              ...new Set([
                ...(y.triggeredSignalIds ?? []),
                ...(Y.triggeredSignalIds ?? []),
              ]),
            ]))
          : U.push({ ...Y, trackId: S.id, headProgress: O, tailProgress: g });
      }
      v.tracks = U;
    };
    for (const v of l.trains ?? []) {
      for (const U of Object.values(v.windows ?? {})) ut(U);
      if (v.stComboOverrides && typeof v.stComboOverrides == "object")
        for (const U of Object.values(v.stComboOverrides))
          U && Array.isArray(U.path) && (U.path = q(U.path));
    }
    return (
      (s.tracksAfter = l.tracks.length),
      (s.groupsAfter = l.trackGroups.length),
      (s.pointsAfter = l.tracks.reduce(
        (v, U) => v + (U.coords?.length ?? 0),
        0,
      )),
      xt &&
        s.messages.push(
          `${xt} of ${ft} route path steps don't match their track's length.`,
        ),
      (s.ok = !0),
      s
    );
  }
  const fe = {
    "heavy-metro": {
      label: "Heavy metro",
      spacing: 1.435 + 3.81,
      minTurnRadius: 29,
      maxSlope: 5.5,
    },
    "light-rail": {
      label: "Light rail",
      spacing: 1.435 + 3.22,
      minTurnRadius: 25,
      maxSlope: 7,
    },
    "commuter-rail": {
      label: "Commuter rail (electrified)",
      spacing: 1.435 + 4.27,
      minTurnRadius: 88,
      maxSlope: 3.5,
    },
    "commuter-rail-diesel": {
      label: "Commuter rail (not electrified)",
      spacing: 1.435 + 4.27,
      minTurnRadius: 88,
      maxSlope: 3.5,
    },
  };
  function Hs(t, n, e, a, i) {
    const l =
      t.elements.find((r) => r.type === "relation" && r.id === n)?.tags
        ?.route ?? "";
    if (l === "subway")
      return { id: "heavy-metro", reason: "route is a metro (route=subway)" };
    if (["light_rail", "tram", "monorail"].includes(l))
      return { id: "light-rail", reason: `route=${l}` };
    let s = 0,
      _ = 0;
    for (let r = 1; r < e.pts.length; r++) {
      const c = e.cum[r - 1],
        k = e.cum[r];
      if (k <= a || c >= i) continue;
      const u = e.tags[r]?.electrified;
      u && (u === "no" ? (_ += k - c) : (s += k - c));
    }
    return !s && !_
      ? {
          id: "commuter-rail",
          reason: `route=${l || "train"}, no electrification tags (assumed electrified)`,
        }
      : _ > s
        ? {
            id: "commuter-rail-diesel",
            reason: `route=${l || "train"}, OSM marks it not electrified`,
          }
        : {
            id: "commuter-rail",
            reason: `route=${l || "train"}, OSM marks it electrified`,
          };
  }
  function oa(t, n) {
    return {
      lng0: t,
      lat0: n,
      kx: Math.cos((n * Math.PI) / 180) * 111320,
      ky: 110574,
    };
  }
  const yt = (t, n) => [(n[0] - t.lng0) * t.kx, (n[1] - t.lat0) * t.ky],
    bn = (t, n) => [n[0] / t.kx + t.lng0, n[1] / t.ky + t.lat0],
    wn = (t) => Math.round(t * 1e6) / 1e6,
    Ut = (t, n) => {
      const e = bn(t, n);
      return [wn(e[0]), wn(e[1])];
    },
    _t = (t, n) => Math.hypot(t[0] - n[0], t[1] - n[1]),
    St = () => {
      const t = new Uint8Array(16),
        n = globalThis.crypto;
      if (n?.getRandomValues) n.getRandomValues(t);
      else for (let a = 0; a < 16; a++) t[a] = Math.floor(Math.random() * 256);
      ((t[6] = (t[6] & 15) | 64), (t[8] = (t[8] & 63) | 128));
      const e = [...t].map((a) => a.toString(16).padStart(2, "0")).join("");
      return `${e.slice(0, 8)}-${e.slice(8, 12)}-${e.slice(12, 16)}-${e.slice(16, 20)}-${e.slice(20)}`;
    };
  function js(t) {
    return t
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[‐‑–—-]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .map((e) => e[0].toUpperCase() + e.slice(1))
      .join(" ");
  }
  function Ks(t) {
    return (
      t?.["name:en"] ||
      t?.["name:ja-Latn"] ||
      t?.["name:ja_rm"] ||
      t?.name ||
      ""
    );
  }
  function Xs(t) {
    const n = t?.elements;
    if (!Array.isArray(n))
      throw new Error('This file is not Overpass JSON (no "elements" list).');
    const e = new Map(),
      a = new Map();
    for (const o of n)
      (o.type === "way" && e.set(o.id, o), o.type === "node" && a.set(o.id, o));
    const i = n
      .filter(
        (o) =>
          o.type === "relation" &&
          [
            "train",
            "subway",
            "light_rail",
            "tram",
            "monorail",
            "railway",
          ].includes(o.tags?.route),
      )
      .map((o) => ({
        id: o.id,
        name: o.tags["name:en"] || o.tags.name || `Relation ${o.id}`,
        ref: o.tags.ref || "",
        from: o.tags.from || "",
        to: o.tags.to || "",
        stopCount: o.members.filter((l) => l.role?.startsWith("stop")).length,
        wayCount: o.members.filter(
          (l) => l.type === "way" && (l.role === "" || l.role === "main"),
        ).length,
      }));
    return { elements: n, ways: e, nodes: a, routes: i };
  }
  function ia(t) {
    return typeof t.ref == "number"
      ? t.ref
      : parseInt(String(t.ref).replace(/\D/g, ""), 10);
  }
  const Oo = new Set([
    "rail",
    "subway",
    "light_rail",
    "narrow_gauge",
    "monorail",
    "tram",
    "funicular",
  ]);
  class Ys {
    a = [];
    push(n) {
      const e = this.a;
      e.push(n);
      let a = e.length - 1;
      for (; a > 0; ) {
        const i = (a - 1) >> 1;
        if (e[i][0] <= e[a][0]) break;
        (([e[i], e[a]] = [e[a], e[i]]), (a = i));
      }
    }
    pop() {
      const n = this.a,
        e = n[0],
        a = n.pop();
      if (n.length) {
        n[0] = a;
        let i = 0;
        for (;;) {
          const o = 2 * i + 1,
            l = o + 1;
          let s = i;
          if (
            (o < n.length && n[o][0] < n[s][0] && (s = o),
            l < n.length && n[l][0] < n[s][0] && (s = l),
            s === i)
          )
            break;
          (([n[s], n[i]] = [n[i], n[s]]), (i = s));
        }
      }
      return e;
    }
    get size() {
      return this.a.length;
    }
  }
  class Ve {
    constructor(n) {
      this.cell = n;
    }
    cells = new Map();
    add(n, e, a, i, o) {
      const l = this.cell;
      for (let s = Math.floor(e / l); s <= Math.floor(i / l); s++)
        for (let _ = Math.floor(a / l); _ <= Math.floor(o / l); _++) {
          const r = `${s},${_}`,
            c = this.cells.get(r);
          c ? c.push(n) : this.cells.set(r, [n]);
        }
    }
    near(n, e, a) {
      const i = this.cell,
        o = new Set();
      for (let l = Math.floor((n - a) / i); l <= Math.floor((n + a) / i); l++)
        for (let s = Math.floor((e - a) / i); s <= Math.floor((e + a) / i); s++)
          for (const _ of this.cells.get(`${l},${s}`) ?? []) o.add(_);
      return [...o];
    }
  }
  const Do = new WeakMap(),
    Uo = (t, n) => {
      const e = Math.cos((((t[1] + n[1]) / 2) * Math.PI) / 180) * 111320;
      return Math.hypot((t[0] - n[0]) * e, (t[1] - n[1]) * 110574);
    },
    yn = (t) => {
      let n = 1 / 0,
        e = 1 / 0,
        a = -1 / 0,
        i = -1 / 0;
      for (const o of t)
        (o[0] < n && (n = o[0]),
          o[1] < e && (e = o[1]),
          o[0] > a && (a = o[0]),
          o[1] > i && (i = o[1]));
      return [n, e, a, i];
    };
  function qe(t) {
    const n = Do.get(t);
    if (n) return n;
    const e = new Ve(0.005),
      a = new Ve(0.005),
      i = new Ve(0.01),
      o = new Map(),
      l = {
        lng: [],
        lat: [],
        vid: new Map(),
        adj: [],
        wayVerts: new Map(),
        wayTags: new Map(),
      },
      s = (c) => {
        const k = `${Math.round(c[0] * 1e7)},${Math.round(c[1] * 1e7)}`;
        let u = l.vid.get(k);
        return (
          u === void 0 &&
            ((u = l.lng.length),
            l.vid.set(k, u),
            l.lng.push(c[0]),
            l.lat.push(c[1]),
            l.adj.push([])),
          u
        );
      },
      _ = (c, k, u) => {
        if (l.wayVerts.has(c) || k.length < 2) return;
        const p = [];
        let f = -1;
        for (const h of k) {
          const w = s(h);
          if (w !== f) {
            if (f >= 0) {
              const m = Uo([l.lng[f], l.lat[f]], h);
              (l.adj[f].push({ to: w, len: m, way: c }),
                l.adj[w].push({ to: f, len: m, way: c }));
            }
            (p.push(w), (f = w));
          }
        }
        (l.wayVerts.set(c, p), l.wayTags.set(c, u ?? {}));
      };
    for (const c of t.elements) {
      if (c.type === "relation") {
        o.set(c.id, c);
        continue;
      }
      if (c.type === "node") {
        ["station", "halt"].includes(c.tags?.railway) &&
          i.add(c, c.lon, c.lat, c.lon, c.lat);
        continue;
      }
      if (c.type !== "way" || !c.geometry) continue;
      const k = c.tags ?? {},
        u = c.geometry.map((m) => [m.lon, m.lat]),
        [p, f, h, w] = yn(u);
      ((k.railway === "platform" ||
        k.public_transport === "platform" ||
        k.railway === "platform_edge") &&
        e.add({ e: c, ll: u }, p, f, h, w),
        Oo.has(k.railway) &&
          (a.add({ e: c, ll: u }, p, f, h, w), _(c.id, u, k)));
    }
    for (const c of o.values())
      for (const k of c.members ?? [])
        k.type === "way" &&
          Array.isArray(k.geometry) &&
          _(
            ia(k),
            k.geometry.map((u) => [u.lon, u.lat]),
            t.ways.get(ia(k))?.tags ?? {},
          );
    const r = { platforms: e, rails: a, stations: i, relations: o, net: l };
    return (Do.set(t, r), r);
  }
  function ra(t, n, e) {
    const a = qe(t),
      i = a.net,
      o = a.relations.get(n);
    if (!o) throw new Error("Route not found in the data.");
    const l = new Set(
        o.members
          .filter(
            (S) =>
              S.type === "way" &&
              ["", "main", "forward", "backward"].includes(S.role ?? ""),
          )
          .map(ia),
      ),
      s = new Set();
    for (const S of l) for (const O of i.wayVerts.get(S) ?? []) s.add(O);
    if (!s.size)
      throw new Error(
        `None of the route's track has geometry. Export with "out geom;".`,
      );
    let _ = 0,
      r = 0;
    for (const S of s) ((_ += i.lng[S]), (r += i.lat[S]));
    const c = e ?? oa(_ / s.size, r / s.size),
      k = new Map(),
      u = (S) => {
        let O = k.get(S);
        return (O || ((O = yt(c, [i.lng[S], i.lat[S]])), k.set(S, O)), O);
      },
      p = (S) => l.has(S),
      f = new Map(),
      h = (S, O, g) => {
        for (const [y, I] of [
          [S, O],
          [O, S],
        ])
          (f.get(y) ?? f.set(y, []).get(y)).push({ to: I, len: g, way: -1 });
      },
      w = new Map(),
      m = 400;
    for (const S of s) {
      const O = u(S),
        g = `${Math.floor(O[0] / m)},${Math.floor(O[1] / m)}`;
      (w.get(g) ?? w.set(g, []).get(g)).push(S);
    }
    const x = [...s].filter(
      (S) => i.adj[S].filter((O) => p(O.way)).length === 1,
    );
    for (const S of x) {
      const O = new Set([S]);
      let g = [S];
      for (let W = 0; W < 60 && g.length; W++) {
        const z = [];
        for (const C of g)
          for (const L of i.adj[C])
            p(L.way) && !O.has(L.to) && (O.add(L.to), z.push(L.to));
        g = z;
      }
      const y = u(S),
        I = Math.floor(y[0] / m),
        R = Math.floor(y[1] / m);
      let $ = -1,
        N = 2e3;
      for (let W = I - 5; W <= I + 5; W++)
        for (let z = R - 5; z <= R + 5; z++)
          for (const C of w.get(`${W},${z}`) ?? []) {
            if (O.has(C)) continue;
            const L = _t(y, u(C));
            L < N && ((N = L), ($ = C));
          }
      $ >= 0 && h(S, $, N);
    }
    const T = (S) => {
        const O = yt(c, S),
          g = Math.floor(O[0] / m),
          y = Math.floor(O[1] / m);
        let I = -1,
          R = 250;
        for (let $ = g - 1; $ <= g + 1; $++)
          for (let N = y - 1; N <= y + 1; N++)
            for (const W of w.get(`${$},${N}`) ?? []) {
              const z = _t(O, u(W));
              z < R && ((R = z), (I = W));
            }
        return I;
      },
      M = [];
    for (const S of o.members) {
      if (S.type !== "node" || !S.role?.startsWith("stop")) continue;
      const O = t.nodes.get(S.ref),
        g = O ? [O.lon, O.lat] : S.lon !== void 0 ? [S.lon, S.lat] : null;
      if (g) {
        const y = T(g);
        y >= 0 && M.push(y);
      }
    }
    let D = M.filter((S, O) => O === 0 || S !== M[O - 1]);
    if (D.length < 2) {
      const S = x.length >= 2 ? x : [...s];
      let O = -1,
        g = S[0],
        y = S[S.length - 1];
      if (S.length <= 400)
        for (const I of S)
          for (const R of S) {
            const $ = _t(u(I), u(R));
            $ > O && ((O = $), (g = I), (y = R));
          }
      else {
        for (const I of S) {
          const R = _t(u(I), u(S[0]));
          R > O && ((O = R), (g = I));
        }
        O = -1;
        for (const I of S) {
          const R = _t(u(I), u(g));
          R > O && ((O = R), (y = I));
        }
      }
      D = [g, y];
    }
    const tt = (S) => S.len * (S.way === -1 ? 20 : p(S.way) ? 1 : 4),
      F = (S) => {
        const O = f.get(S);
        return O ? [...i.adj[S], ...O] : i.adj[S];
      },
      K = (S, O, g, y) => {
        const I = u(S),
          R = u(O),
          $ = u(g),
          N = R[0] - I[0],
          W = R[1] - I[1],
          z = $[0] - R[0],
          C = $[1] - R[1],
          L =
            (N * z + W * C) /
            ((Math.hypot(N, W) || 1) * (Math.hypot(z, C) || 1));
        return L >= 0.5 ? 0 : L < -0.5 ? 5e3 : 3e3;
      },
      H = (S, O, g, y) => {
        const I = u(O),
          R = new Map(),
          $ = new Ys(),
          N = [],
          W = (C) => _t(u(C), I) * 0.95;
        for (const C of F(S)) {
          const L = g >= 0 ? K(g, S, C.to) : 0;
          if (!isFinite(L)) continue;
          const A = tt(C) + L,
            Z = `${S}>${C.to}`;
          A >= (R.get(Z) ?? 1 / 0) ||
            (R.set(Z, A),
            N.push({ v: C.to, p: S, e: C, g: A, prev: -1 }),
            $.push([A + W(C.to), N.length - 1]));
        }
        let z = 0;
        for (; $.size; ) {
          const [, C] = $.pop(),
            L = N[C];
          if (!(L.g > (R.get(`${L.p}>${L.v}`) ?? 1 / 0))) {
            if (++z > 2e6) return null;
            if (L.v === O) {
              const A = [],
                Z = [];
              for (let V = C; V >= 0; V = N[V].prev)
                (A.push(N[V].v), Z.push(N[V].e));
              return (A.push(S), { path: A.reverse(), edges: Z.reverse() });
            }
            for (const A of F(L.v)) {
              if (A.to === L.p) continue;
              const Z = K(L.p, L.v, A.to);
              if (!isFinite(Z)) continue;
              const V = `${L.v}>${A.to}`,
                nt = L.g + tt(A) + Z;
              nt < (R.get(V) ?? 1 / 0) &&
                (R.set(V, nt),
                N.push({ v: A.to, p: L.v, e: A, g: nt, prev: C }),
                $.push([nt + W(A.to), N.length - 1]));
            }
          }
        }
        return null;
      },
      X = D[0],
      q = D[D.length - 1],
      xt =
        D.length >= 4 && _t(u(X), u(q)) < 800
          ? [D[Math.floor(D.length / 3)], D[Math.floor((2 * D.length) / 3)], q]
          : [q],
      lt = { path: [X], edges: [] };
    for (const S of xt) {
      const O = lt.path[lt.path.length - 1];
      if (O === S) continue;
      const g = lt.path.length > 1 ? lt.path[lt.path.length - 2] : -1,
        y = H(O, S, g) ?? H(O, S, -1);
      if (y) {
        for (let I = 1; I < y.path.length; I++) lt.path.push(y.path[I]);
        for (const I of y.edges) lt.edges.push(I);
      }
    }
    if (lt.path.length < 2)
      throw new Error(
        "Could not trace this route through the track in the data. Part of the line may be outside the exported area.",
      );
    const ut = (S) => (S && S.way !== -1 ? (i.wayTags.get(S.way) ?? {}) : {}),
      v = [u(lt.path[0])],
      U = [ut(lt.edges[0])],
      Y = [lt.edges[0]?.way ?? -1],
      et = [0],
      J = [];
    for (let S = 1; S < lt.path.length; S++) {
      const O = lt.edges[S - 1];
      (v.push(u(lt.path[S])),
        U.push(ut(O)),
        Y.push(O?.way ?? -1),
        et.push(et[S - 1] + _t(v[S], v[S - 1])),
        O?.way === -1 && J.push(et[S - 1]));
    }
    return {
      frame: c,
      pts: v,
      cum: et,
      tags: U,
      total: et[et.length - 1],
      gaps: J,
      wayIds: Y,
    };
  }
  function Ws(t, n) {
    const e = t.pts.map((o) => yt(n, bn(t.frame, o))),
      a = [0];
    for (let o = 1; o < e.length; o++) a.push(a[o - 1] + _t(e[o], e[o - 1]));
    const i = t.total ? a[a.length - 1] / t.total : 1;
    return {
      frame: n,
      pts: e,
      cum: a,
      tags: t.tags,
      total: a[a.length - 1],
      gaps: t.gaps.map((o) => o * i),
      wayIds: t.wayIds,
    };
  }
  function Qe(t, n) {
    let e = 0,
      a = t.cum.length - 1;
    for (; a - e > 1; ) {
      const l = (e + a) >> 1;
      t.cum[l] <= n ? (e = l) : (a = l);
    }
    const i = t.cum[a] - t.cum[e],
      o = i ? Math.max(0, Math.min(1, (n - t.cum[e]) / i)) : 0;
    return bn(t.frame, [
      t.pts[e][0] + o * (t.pts[a][0] - t.pts[e][0]),
      t.pts[e][1] + o * (t.pts[a][1] - t.pts[e][1]),
    ]);
  }
  function Me(t, n, e, a = 400) {
    let i = 0,
      o = t.pts.length - 1;
    if (e !== void 0) {
      let s = 0,
        _ = t.cum.length - 1;
      for (; _ - s > 1; ) {
        const r = (s + _) >> 1;
        t.cum[r] <= e - a ? (s = r) : (_ = r);
      }
      for (i = s, s = 0, _ = t.cum.length - 1; _ - s > 1; ) {
        const r = (s + _) >> 1;
        t.cum[r] <= e + a ? (s = r) : (_ = r);
      }
      o = Math.min(t.pts.length - 1, _);
    }
    let l = { off: 1 / 0, pos: 0, side: 0 };
    for (let s = i; s < o; s++) {
      const _ = t.pts[s],
        r = t.pts[s + 1],
        c = r[0] - _[0],
        k = r[1] - _[1],
        u = c * c + k * k,
        p =
          u === 0
            ? 0
            : Math.max(
                0,
                Math.min(1, ((n[0] - _[0]) * c + (n[1] - _[1]) * k) / u),
              ),
        f = [_[0] + p * c, _[1] + p * k],
        h = _t(n, f);
      h < l.off &&
        (l = {
          off: h,
          pos: t.cum[s] + p * Math.sqrt(u),
          side: Math.sign(c * (n[1] - _[1]) - k * (n[0] - _[0])),
        });
    }
    return l;
  }
  function sa(t, n, e) {
    const a = qe(t),
      i = a.relations.get(n),
      o = [],
      l = new Set();
    for (const s of i.members.filter(
      (_) => _.type === "node" && _.role?.startsWith("stop"),
    )) {
      const _ =
        t.nodes.get(s.ref) ??
        (s.lon !== void 0 ? { lon: s.lon, lat: s.lat, tags: {} } : null);
      if (!_) continue;
      let r = null,
        c = 400;
      for (const h of a.stations.near(_.lon, _.lat, 0.006)) {
        const w = Uo([h.lon, h.lat], [_.lon, _.lat]);
        w < c && ((c = w), (r = h));
      }
      const k = { ...(_.tags ?? {}), ...(r?.tags ?? {}) },
        u = String(r?.id ?? s.ref);
      if (l.has(u)) continue;
      l.add(u);
      const p = Me(e, yt(e.frame, [_.lon, _.lat])),
        f = Ks(k);
      o.push({
        key: u,
        name: f ? js(f) : `Unnamed stop ${o.length + 1}`,
        nameJa: k.name ?? "",
        source: r ? `station ${r.id}` : `stop ${s.ref}`,
        pos: p.pos,
        lngLat: [_.lon, _.lat],
      });
    }
    return o.sort((s, _) => s.pos - _.pos);
  }
  function Js(t, n, e) {
    const a = [],
      i = Qe(n, e);
    for (const { e: o, ll: l } of qe(t).platforms.near(i[0], i[1], 0.003)) {
      const s = l.map((h) => yt(n.frame, h));
      let _ = 0;
      for (let h = 1; h < s.length; h++) _ += _t(s[h], s[h - 1]);
      const r =
        l[0][0] === l[l.length - 1][0] && l[0][1] === l[l.length - 1][1];
      let c = 0;
      if (r) {
        _ /= 2;
        let h = 0;
        for (let w = 0; w < s.length - 1; w++)
          h += s[w][0] * s[w + 1][1] - s[w + 1][0] * s[w][1];
        c = Math.abs(h / 2) / Math.max(_, 1);
      }
      const k = (r ? s.slice(0, -1) : s).map((h) => Me(n, h, e, 500)),
        u = k.map((h) => h.side * h.off).sort((h, w) => h - w),
        p = k.reduce((h, w) => h + w.pos, 0) / k.length,
        f =
          u.length % 2
            ? u[(u.length - 1) / 2]
            : (u[u.length / 2 - 1] + u[u.length / 2]) / 2;
      Math.abs(p - e) < 150 &&
        Math.min(...k.map((h) => h.off)) < 40 &&
        a.push({ length: _, pos: p, lateral: f, width: c, id: o.id });
    }
    return a;
  }
  function Vs(t, n, e) {
    const a = [],
      i = Qe(n, e);
    for (const { e: l, ll: s } of qe(t).rails.near(i[0], i[1], 0.0015)) {
      if (
        l.tags?.railway !== "rail" &&
        l.tags?.railway !== "subway" &&
        l.tags?.railway !== "light_rail" &&
        l.tags?.railway !== "narrow_gauge"
      )
        continue;
      const _ = s.map((r) => Me(n, yt(n.frame, r), e, 300));
      for (let r = 0; r < _.length - 1; r++) {
        const c = _[r],
          k = _[r + 1];
        if ((c.pos - e) * (k.pos - e) > 0 || c.pos === k.pos) continue;
        const u = (e - c.pos) / (k.pos - c.pos),
          p = c.side * c.off,
          f = k.side * k.off,
          h = p + u * (f - p);
        if (Math.abs(h) < 30) {
          a.push(h);
          break;
        }
      }
    }
    a.sort((l, s) => l - s);
    const o = [];
    for (const l of a) (!o.length || l - o[o.length - 1] > 1.5) && o.push(l);
    return o;
  }
  function qs(t, n, e) {
    const a = new Set();
    for (const i of e) {
      const o = Vs(t, n, i.pos),
        l = i.width > 0 ? i.width / 2 + 5 : 6.5;
      for (const s of o) Math.abs(s - i.lateral) <= l && a.add(s);
    }
    if (a.size) {
      const i = [...a];
      return (Math.min(...i) + Math.max(...i)) / 2;
    }
    return 0;
  }
  function Qs(t) {
    const n = fe[t.trackType]?.minTurnRadius ?? 0;
    return Math.max(40, Math.ceil(Math.PI * Math.sqrt((t.spacing * n) / 2)));
  }
  function tl(t, n) {
    const e = ra(t, n.routeId),
      a = sa(t, n.routeId, e),
      [i, o] = [Math.min(n.fromStop, n.toStop), Math.max(n.fromStop, n.toStop)],
      l = a.slice(i, o + 1);
    if (l.length < 2) throw new Error("Pick two different stations.");
    const s = Zo(t, e, l, n, {
      terminusStart: !0,
      terminusEnd: !0,
      requireStations: !0,
    });
    return ((s.stops = a), s);
  }
  function Zo(t, n, e, a, i) {
    const o = [],
      l = e.map((m) => {
        const x = Js(t, n, m.pos);
        let T = a.defaultStationLength,
          M = m.pos,
          D = 0,
          tt = "none (default length)";
        return (
          x.length &&
            ((T = Math.max(...x.map((F) => F.length))),
            (M = x.reduce((F, K) => F + K.pos, 0) / x.length),
            a.centreOnPlatforms && (D = qs(t, n, x)),
            (tt = `${x.length} platform${x.length > 1 ? "s" : ""}`)),
          (T = Math.round(
            Math.max(a.minStationLength, Math.min(a.maxStationLength, T)),
          )),
          {
            name: m.name,
            nameJa: m.nameJa,
            key: m.key,
            centre: M,
            length: T,
            a: M - T / 2,
            b: M + T / 2,
            lateral: D,
            platformSource: tt,
            level: 0,
          }
        );
      }),
      s = i.terminusStart ? 0 : 40,
      _ = n.total - (i.terminusEnd ? 0 : 40);
    for (const m of l) {
      if (m.a < s) {
        const x = s - m.a;
        ((m.a += x), (m.b += x), (m.centre += x));
      }
      if (m.b > _) {
        const x = m.b - _;
        ((m.a -= x), (m.b -= x), (m.centre -= x));
      }
    }
    const r = l.filter((m) => m.a >= s - 1e-6 && m.b <= _ + 1e-6);
    for (let m = 1; m < r.length; m++)
      r[m].a < r[m - 1].b + 30 &&
        o.push(
          `${r[m - 1].name} and ${r[m].name} overlap or nearly touch; check their lengths.`,
        );
    if (i.requireStations && r.length < 2)
      throw new Error("The line needs at least two stations.");
    const c = i.terminusStart && r.length ? Math.max(0, r[0].a) : 0,
      k =
        i.terminusEnd && r.length
          ? Math.min(n.total, r[r.length - 1].b)
          : n.total;
    for (const m of n.gaps)
      m > c &&
        m < k &&
        o.push(
          `No track is mapped for part of the line around ${Math.round((m - c) / 10) / 100} km; it is bridged with a straight line.`,
        );
    const u =
        a.trackType === "auto" || !fe[a.trackType]
          ? Hs(t, a.routeId, n, c, k)
          : { id: a.trackType, reason: "chosen by you" },
      p = fe[u.id];
    a = {
      ...a,
      trackType: u.id,
      spacing: p.spacing,
      maxGrade: Math.min(a.maxGrade, p.maxSlope),
    };
    const f = [];
    let h = null;
    for (let m = 1; m < n.pts.length; m++) {
      const x = n.tags[m],
        T =
          x.tunnel === "yes" || x.tunnel === "building_passage"
            ? "tunnel"
            : x.bridge && x.bridge !== "no"
              ? "bridge"
              : null,
        M = n.cum[m - 1],
        D = n.cum[m];
      if (D <= c || M >= k) {
        h = null;
        continue;
      }
      if (T && h && h.kind === T && Math.abs(h.end - M) < 1e-6) {
        ((h.end = Math.min(D, k)), (h.length = h.end - h.start));
        continue;
      }
      if (T) {
        const tt =
          x["tunnel:name:en"] ||
          x["bridge:name:en"] ||
          x["tunnel:name"] ||
          x["bridge:name"] ||
          "";
        ((h = {
          id: St(),
          kind: T,
          start: Math.max(M, c),
          end: Math.min(D, k),
          length: 0,
          label: tt,
          osmLevel: T === "bridge" ? a.bridgeLevel : a.tunnelLevel,
          level: T === "bridge" ? a.bridgeLevel : a.tunnelLevel,
        }),
          (h.length = h.end - h.start),
          f.push(h));
      } else h = null;
    }
    const w = [];
    if (a.scissorsAtEnds && r.length) {
      const m = Qs(a),
        x = r[0],
        T = r[r.length - 1];
      (i.terminusStart &&
        x.b + 20 + m < k - 20 &&
        w.push({ a: x.b + 20, b: x.b + 20 + m, level: 0 }),
        i.terminusEnd &&
          T.a - 20 - m > c + 20 &&
          (r.length > 1 || !i.terminusStart) &&
          w.push({ a: T.a - 20 - m, b: T.a - 20, level: 0 }));
    }
    return {
      options: a,
      trackReason: u.reason,
      chain: n,
      stops: e,
      S0: c,
      S1: k,
      stations: r,
      features: f,
      scissors: w,
      warnings: o,
    };
  }
  function Fo(t, n) {
    const e = t.chain,
      a = [];
    for (let f = 0; f < e.pts.length - 1; f++)
      e.cum[f + 1] > t.S0 &&
        e.cum[f] < t.S1 &&
        a.push([e.pts[f], e.pts[f + 1], e.cum[f], e.cum[f + 1]]);
    if (!a.length) return;
    const i = Math.min(...a.map((f) => Math.min(f[0][0], f[1][0]))) - 50,
      o = Math.max(...a.map((f) => Math.max(f[0][0], f[1][0]))) + 50,
      l = Math.min(...a.map((f) => Math.min(f[0][1], f[1][1]))) - 50,
      s = Math.max(...a.map((f) => Math.max(f[0][1], f[1][1]))) + 50,
      _ = [],
      r = [];
    for (const f of n) {
      const h = f.coords.map((x) => yt(e.frame, x));
      if (!h.some((x) => x[0] > i && x[0] < o && x[1] > l && x[1] < s))
        continue;
      let w = 0;
      const m = [0];
      for (let x = 1; x < h.length; x++) ((w += _t(h[x], h[x - 1])), m.push(w));
      for (let x = 0; x < h.length - 1; x++)
        for (const T of a) {
          const M = Go(T[0], T[1], h[x], h[x + 1]);
          if (!M) continue;
          const D = m[x] + M.u * (m[x + 1] - m[x]),
            tt =
              f.startElevation +
              (f.endElevation - f.startElevation) * (w ? D / w : 0),
            F = Math.atan2(T[1][1] - T[0][1], T[1][0] - T[0][0]),
            K = Math.atan2(h[x + 1][1] - h[x][1], h[x + 1][0] - h[x][0]);
          let H = Math.abs(F - K) % Math.PI;
          H > Math.PI / 2 && (H = Math.PI - H);
          const X = T[2] + M.t * (T[3] - T[2]);
          if (H < (15 * Math.PI) / 180) {
            r.push(X);
            continue;
          }
          _.push({
            pos: X,
            elev: tt,
            half: 15 + (3 * t.options.spacing) / Math.max(Math.tan(H), 0.25),
          });
        }
    }
    _.sort((f, h) => f.pos - h.pos);
    const c = [];
    for (const f of _) {
      const h = c[c.length - 1];
      h && f.pos - h.pos < 40
        ? ((h.elev = Math.max(h.elev, f.elev)),
          (h.half = Math.max(h.half, f.half + (f.pos - h.pos))),
          h.n++)
        : c.push({ ...f, n: 1 });
    }
    if (r.length) {
      r.sort((m, x) => m - x);
      let f = r[0],
        h = r[0];
      const w = () =>
        t.warnings.push(
          `Existing track runs alongside the new line around ${Math.round((f - t.S0) / 10) / 100}–${Math.round((h - t.S0) / 10) / 100} km. It is left alone; check for overlap.`,
        );
      for (const m of r.slice(1)) (m - h > 300 && (w(), (f = m)), (h = m));
      w();
    }
    const k = t.options.maxGrade / 100,
      u = [
        ...t.stations.map((f) => ({ a: f.a, b: f.b, level: f.level })),
        ...t.scissors,
        ...(t.attachStart
          ? [{ a: t.S0, b: t.S0, level: t.attachStart.level }]
          : []),
        ...(t.attachEnd
          ? [{ a: t.S1, b: t.S1, level: t.attachEnd.level }]
          : []),
      ],
      p = (f, h, w) =>
        u.every(
          (m) =>
            Math.max(0, m.a - h, f - m.b) * k + 1e-6 >= Math.abs(w - m.level),
        );
    for (const f of c) {
      if (
        t.stations.some((D) => f.pos > D.a - 15 && f.pos < D.b + 15) ||
        t.scissors.some((D) => f.pos > D.a - 15 && f.pos < D.b + 15)
      ) {
        t.warnings.push(
          Math.abs(f.elev) < 0.5
            ? `Existing track crosses the new line inside a station or crossover at ${Math.round((f.pos - t.S0) / 10) / 100} km; it is a level crossing at 0 m.`
            : `Existing track at ${Math.round(f.elev)} m crosses the new line inside a station or crossover at ${Math.round((f.pos - t.S0) / 10) / 100} km; a level crossing needs both at 0 m, so this one cannot be built cleanly.`,
        );
        continue;
      }
      const w = t.features.find(
          (D) =>
            D.kind !== "crossing" && f.pos >= D.start - 5 && f.pos <= D.end + 5,
        ),
        m = w ? w.kind === "bridge" : f.elev <= 0,
        x = t.options.crossingClearance,
        M = [
          Math.round(f.elev + (m ? x : -x)),
          Math.round(f.elev + (m ? -x : x)),
        ].find((D) => p(f.pos - f.half, f.pos + f.half, D));
      if (M === void 0) {
        Math.abs(f.elev) < 0.5
          ? (t.warnings.push(
              `No room to go over or under the track crossing at ${Math.round((f.pos - t.S0) / 10) / 100} km; it is a level crossing at 0 m.`,
            ),
            t.features.push({
              id: St(),
              kind: "crossing",
              start: f.pos - 20,
              end: f.pos + 20,
              length: 40,
              label: "level crossing (0 m)",
              osmLevel: 0,
              level: 0,
              existingElevation: f.elev,
            }),
            u.push({ a: f.pos - 20, b: f.pos + 20, level: 0 }))
          : t.warnings.push(
              `No room to go over or under the track crossing at ${Math.round((f.pos - t.S0) / 10) / 100} km, and that track is at ${Math.round(f.elev)} m, so it cannot be a level crossing at 0 m either.`,
            );
        continue;
      }
      (t.features.push({
        id: St(),
        kind: "crossing",
        start: f.pos - f.half,
        end: f.pos + f.half,
        length: 2 * f.half,
        label: `crosses existing track at ${Math.round(f.elev)} m`,
        osmLevel: M,
        level: M,
        existingElevation: f.elev,
      }),
        u.push({ a: f.pos - f.half, b: f.pos + f.half, level: M }));
    }
    t.features.sort((f, h) => f.start - h.start);
  }
  function Go(t, n, e, a) {
    const i = [n[0] - t[0], n[1] - t[1]],
      o = [a[0] - e[0], a[1] - e[1]],
      l = i[0] * o[1] - i[1] * o[0];
    if (Math.abs(l) < 1e-12) return null;
    const s = ((e[0] - t[0]) * o[1] - (e[1] - t[1]) * o[0]) / l,
      _ = ((e[0] - t[0]) * i[1] - (e[1] - t[1]) * i[0]) / l;
    return s >= 0 && s <= 1 && _ >= 0 && _ <= 1 ? { t: s, u: _ } : null;
  }
  function la(t) {
    const n = t.options,
      e = t.chain,
      a = e.frame,
      i = n.spacing / 2,
      o = 1,
      l = (n.maxGrade / 100) * o,
      s = t.S0,
      _ = t.S1,
      r = Math.floor((_ - s) / o) + 1,
      c = Array.from({ length: r }, (d, b) => (b === r - 1 ? _ : s + b * o)),
      k = (d) => Math.max(0, Math.min(r - 1, Math.round((d - s) / o)));
    let u = 0;
    const p = c.map((d) => {
        for (; u < e.cum.length - 2 && e.cum[u + 1] < d; ) u++;
        const b = e.cum[u + 1] - e.cum[u],
          E = b ? (d - e.cum[u]) / b : 0;
        return [
          e.pts[u][0] + E * (e.pts[u + 1][0] - e.pts[u][0]),
          e.pts[u][1] + E * (e.pts[u + 1][1] - e.pts[u][1]),
        ];
      }),
      f = Math.ceil((3 * n.smoothing) / o),
      h = Array.from({ length: 2 * f + 1 }, (d, b) =>
        Math.exp(-0.5 * (((b - f) * o) / Math.max(n.smoothing, 0.1)) ** 2),
      ),
      w = p.map((d, b) => {
        let E = 0,
          P = 0,
          B = 0;
        for (let rt = -f; rt <= f; rt++) {
          const ot = b + rt;
          ot < 0 ||
            ot >= r ||
            ((E += h[rt + f] * p[ot][0]),
            (P += h[rt + f] * p[ot][1]),
            (B += h[rt + f]));
        }
        return [E / B, P / B];
      }),
      m = (d, b) => {
        const E = d[Math.max(0, b - 3)],
          P = d[Math.min(r - 1, b + 3)],
          B = _t(E, P) || 1;
        return [(P[0] - E[0]) / B, (P[1] - E[1]) / B];
      },
      x = new Array(r).fill(0),
      T = t.stations,
      M = (d) => d * d * (3 - 2 * d);
    for (let d = 0; d < T.length; d++) {
      const b = T[d],
        E = d > 0 ? b.a - T[d - 1].b : 1 / 0,
        P = d < T.length - 1 ? T[d + 1].a - b.b : 1 / 0,
        B = Math.min(200, E / 2),
        rt = Math.min(200, P / 2);
      for (let ot = k(b.a - B); ot <= k(b.b + rt); ot++) {
        const dt = c[ot];
        let wt = 1;
        (dt < b.a
          ? (wt = M(Math.max(0, 1 - (b.a - dt) / B)))
          : dt > b.b && (wt = M(Math.max(0, 1 - (dt - b.b) / rt))),
          (x[ot] += wt * b.lateral));
      }
    }
    if (t.shift) {
      const { step: d, values: b } = t.shift;
      if (b.length > 1)
        for (let E = 0; E < r; E++) {
          const P = c[E] / d,
            B = Math.max(0, Math.min(b.length - 2, Math.floor(P))),
            rt = Math.max(0, Math.min(1, P - B));
          x[E] += b[B] + rt * (b[B + 1] - b[B]);
        }
    }
    const D = w.map((d, b) => {
        const E = m(w, b);
        return [d[0] - E[1] * x[b], d[1] + E[0] * x[b]];
      }),
      tt = (d) => {
        const b = (d - s) / o,
          E = Math.max(0, Math.min(r - 2, Math.floor(b))),
          P = b - E;
        return {
          p: [
            D[E][0] + P * (D[E + 1][0] - D[E][0]),
            D[E][1] + P * (D[E + 1][1] - D[E][1]),
          ],
          i: E,
        };
      },
      F = (d, b, E = i) => {
        const { p: P, i: B } = tt(d),
          rt = m(D, B);
        return [P[0] - b * E * rt[1], P[1] + b * E * rt[0]];
      },
      K = new Array(r).fill(null),
      H = [
        ...T.map((d) => ({
          kind: "station",
          a: d.a,
          b: d.b,
          level: d.level,
          st: d,
        })),
        ...t.scissors.map((d) => ({
          kind: "scissors",
          a: d.a,
          b: d.b,
          level: d.level,
        })),
      ].sort((d, b) => d.a - b.a);
    for (const d of H) for (let b = k(d.a); b <= k(d.b); b++) K[b] = d.level;
    const X = t.zeroAt ?? [],
      q = (d) =>
        d.level !== 0 &&
        X.some(
          (b) =>
            Math.max(0, d.start - (b + 20), b - 20 - d.end) * (l / o) <
            Math.abs(d.level),
        );
    for (const d of t.features)
      if (d.kind === "crossing" && !q(d))
        for (let b = k(d.start); b <= k(d.end); b++)
          (K[b] === null || !H.some((E) => b >= k(E.a) && b <= k(E.b))) &&
            (K[b] = d.level);
    (t.attachStart && (K[0] = t.attachStart.level),
      t.attachEnd && (K[r - 1] = t.attachEnd.level));
    for (const d of t.zeroAt ?? [])
      for (let b = k(d - 20); b <= k(d + 20); b++) K[b] = 0;
    const ft = new Array(r).fill("G"),
      xt = new Array(r).fill(0);
    for (const d of t.features)
      if (d.kind !== "crossing")
        for (let b = k(d.start); b <= k(d.end); b++)
          ((xt[b] = d.level), (ft[b] = d.kind === "bridge" ? "B" : "T"));
    const lt = (d, b) => {
        const E = [...d];
        for (let P = 1; P < r; P++)
          E[P] = b
            ? Math.max(E[P], E[P - 1] - l)
            : Math.min(E[P], E[P - 1] + l);
        for (let P = r - 2; P >= 0; P--)
          E[P] = b
            ? Math.max(E[P], E[P + 1] - l)
            : Math.min(E[P], E[P + 1] + l);
        return E;
      },
      ut = 1e9,
      v = lt(
        K.map((d) => (d === null ? -ut : d)),
        !0,
      ),
      U = lt(
        K.map((d) => (d === null ? ut : d)),
        !1,
      ),
      Y = lt(
        xt.map((d, b) => (d > 0 && K[b] === null ? d : -ut)),
        !0,
      ),
      et = lt(
        xt.map((d, b) => (d < 0 && K[b] === null ? d : ut)),
        !1,
      ),
      J = new Array(r).fill(0);
    for (let d = 0; d < r; d++) {
      if (K[d] !== null) {
        J[d] = K[d];
        continue;
      }
      let b = Math.max(Y[d], v[d]),
        E = Math.min(et[d], U[d]);
      ((b = Math.min(b, U[d])), (E = Math.max(E, v[d])));
      const P = b > E ? (b + E) / 2 : Math.min(Math.max(0, b), E);
      J[d] = Math.min(Math.max(P, v[d]), U[d]);
    }
    for (let d = 0; d < 3; d++) {
      for (let b = 1; b < r; b++)
        K[b] === null &&
          (J[b] = Math.min(Math.max(J[b], J[b - 1] - l), J[b - 1] + l));
      for (let b = r - 2; b >= 0; b--)
        K[b] === null &&
          (J[b] = Math.min(Math.max(J[b], J[b + 1] - l), J[b + 1] + l));
    }
    const S = new Set([0, r - 1]);
    for (const d of H) (S.add(k(d.a)), S.add(k(d.b)));
    for (const d of t.features)
      d.kind === "crossing" &&
        (S.add(Math.max(0, k(d.start))), S.add(k(d.end)));
    const O = (t.breaks ?? []).filter((d) => d > s && d < _).map(k);
    for (const d of [...S])
      H.some((b) => k(b.a) < d && d < k(b.b)) && S.delete(d);
    for (const d of O) S.add(d);
    for (const d of t.zeroAt ?? [])
      for (const b of [d - 20, d + 20]) {
        const E = k(b);
        E > 0 &&
          E < r - 1 &&
          !H.some((P) => k(P.a) < E && E < k(P.b)) &&
          S.add(E);
      }
    const g = [];
    for (let d = 1; d < r; d++)
      if (Math.floor(J[d - 1] + 1e-9) !== Math.floor(J[d] + 1e-9)) {
        const b = Math.floor(Math.max(J[d - 1], J[d]) + 1e-9);
        g.push(Math.abs(J[d] - b) <= Math.abs(J[d - 1] - b) ? d : d - 1);
      }
    for (let d = 1; d < r - 1; d++)
      Math.abs(J[d + 1] - J[d] - (J[d] - J[d - 1])) > 1e-6 && g.push(d);
    const y = (d) => H.some((b) => k(b.a) < d && d < k(b.b)),
      I = [...S].sort((d, b) => d - b);
    for (const d of g.sort((b, E) => b - E))
      y(d) ||
        (I.every((b) => Math.abs(d - b) >= 15) &&
          (I.push(d), I.sort((b, E) => b - E)));
    const R = [I[0]];
    for (const d of I.slice(1)) {
      for (; (d - R[R.length - 1]) * o > n.maxTrackLength; ) {
        const b = Math.ceil(((d - R[R.length - 1]) * o) / n.maxTrackLength);
        R.push(R[R.length - 1] + Math.floor((d - R[R.length - 1]) / b));
      }
      R.push(d);
    }
    const $ = [...new Set(R)].sort((d, b) => d - b),
      N = (d) => {
        const b = J[d];
        return Math.abs(b - Math.round(b)) < 0.005
          ? Math.round(b)
          : Math.round(b * 100) / 100;
      },
      W = Date.now(),
      z = (d) => {
        let b = 0;
        for (let E = 1; E < d.length; E++)
          b += _t(yt(a, d[E]), yt(a, d[E - 1]));
        return b;
      },
      C = (d, b, E) => {
        const P = [c[d]];
        for (let B = c[d] + E; B < c[b] - E * 0.4; B += E) P.push(B);
        return (P.push(c[b]), P);
      },
      L = (d, b, E, P = 10) => C(d, b, P).map((B) => Ut(a, F(B, E))),
      A = (d, b, E = 10) => C(d, b, E).map((P) => Ut(a, tt(P).p)),
      Z = (d) => {
        const b = d.map((rt) => yt(a, rt)),
          E = [0];
        for (let rt = 1; rt < b.length; rt++)
          E.push(E[rt - 1] + _t(b[rt], b[rt - 1]));
        const P = E[E.length - 1],
          B = b.map((rt, ot) => {
            let dt = ot,
              wt = ot;
            for (; dt > 0 && E[ot] - E[dt] < 15; ) dt--;
            for (; wt < b.length - 1 && E[wt] - E[ot] < 15; ) wt++;
            let pt = 0;
            if (dt < ot && ot < wt) {
              const ht = b[dt],
                bt = b[ot],
                $t = b[wt],
                ue = _t(ht, bt) * _t(bt, $t) * _t($t, ht),
                pe =
                  (bt[0] - ht[0]) * ($t[1] - bt[1]) -
                  (bt[1] - ht[1]) * ($t[0] - bt[0]);
              ue > 1e-9 && (pt = (-2 * pe) / ue);
            }
            return (
              Math.abs(pt) < 1 / 5e4 && (pt = 0),
              { position: P ? E[ot] / P : 0, curvature: pt }
            );
          });
        return (
          B.length > 2 &&
            ((B[0].curvature = B[1].curvature),
            (B[B.length - 1].curvature = B[B.length - 2].curvature)),
          (B[0].position = 0),
          (B[B.length - 1].position = 1),
          {
            startCurvature: B[0].curvature,
            endCurvature: B[B.length - 1].curvature,
            length: P,
            profile: B,
          }
        );
      },
      V = (d, b, E, P = null, B = !1, rt) => {
        const ot = {
          id: rt ?? St(),
          coords: d,
          buildType: "constructed",
          displayType: "constructed",
          type: P,
          reversable: B,
          interactable: P !== "scissors-crossover",
          length: z(d),
          startElevation: b,
          endElevation: E,
          trackType: n.trackType,
          createdAt: W,
        };
        return (
          P !== "scissors-crossover" &&
            ((ot.cantEnabled = !0),
            (ot.curveType = "hobby"),
            (ot.curveGeometry = Z(d))),
          ot
        );
      },
      nt = [],
      mt = [],
      Tt = [],
      zt = [],
      G = [],
      j = [],
      Q = new Map(H.map((d) => [k(d.a), d])),
      it = (d, b) => {
        const E = d.map((ot) => yt(a, ot)),
          P = yt(a, b);
        let B = 0,
          rt = 1 / 0;
        for (let ot = 0; ot < E.length - 1; ot++) {
          const dt = _t(E[ot], P) + _t(E[ot + 1], P) - _t(E[ot], E[ot + 1]);
          dt < rt && ((rt = dt), (B = ot));
        }
        return [
          [...d.slice(0, B + 1), b],
          [b, ...d.slice(B + 1)],
        ];
      };
    for (let d = 0; d < $.length - 1; d++) {
      const b = $[d],
        E = $[d + 1],
        P = Q.get(b);
      if (P && k(P.b) === E && P.kind === "station") {
        const pt = P.st,
          ht = P.level,
          bt = St(),
          $t = Math.floor((b + E) / 2),
          ue = L(b, E, -1),
          pe = L(b, E, 1).reverse(),
          te = Ut(a, F(c[$t], -1)),
          Ft = Ut(a, F(c[$t], 1)),
          [en, ee] = it(ue, te),
          [ua, Xo] = it(pe, Ft),
          Ie = St(),
          ge = St(),
          nn = [
            V(en, ht, ht, "station", !0, Ie + "@@1"),
            V(ee, ht, ht, "station", !0, Ie + "@@2"),
            V(ua, ht, ht, "station", !0, ge + "@@1"),
            V(Xo, ht, ht, "station", !0, ge + "@@2"),
          ];
        (nt.push(...nn),
          mt.push({
            id: bt,
            trackIds: nn.map((_e) => _e.id),
            trackLanesType: "parallel",
            lanes: ["forward", "backward"],
            centerLine: A(b, E),
            type: "station",
            trackType: n.trackType,
            platformLayout: "side-platforms",
            platformWidths: { island: 6, expressIsland: 6, side: 4 },
          }));
        const Sn = St(),
          Yo = St(),
          Wo = [
            {
              id: Sn,
              center: te,
              trackIds: [Ie + "@@1", Ie + "@@2"],
              buildType: "constructed",
            },
            {
              id: Yo,
              center: Ft,
              trackIds: [ge + "@@1", ge + "@@2"],
              buildType: "constructed",
            },
          ];
        zt.push(...Wo);
        for (const _e of Wo)
          G.push({
            id: _e.id + "-signal",
            signalTracks: _e.trackIds.map((rl) => ({
              trackId: rl,
              areaCovered: "all",
            })),
            coords: _e.center,
            status: { occupations: [], reservedBy: null },
            type: "station",
            buildType: "constructed",
          });
        const Te = [wn((te[0] + Ft[0]) / 2), wn((te[1] + Ft[1]) / 2)];
        (Tt.push({
          id: bt,
          _key: pt.key,
          name: pt.name,
          coords: Te,
          trackIds: nn.map((_e) => _e.id),
          trackGroupId: bt,
          buildType: "constructed",
          stNodeIds: [Sn, Yo],
          routeIds: [],
          stationType: "standard",
          createdAt: W,
          maxCars: Math.max(1, Math.floor(pt.length / n.carLength)),
          nearbyStations: [],
        }),
          j.push({
            id: St(),
            name: pt.name,
            stationIds: [bt],
            center: Te,
            bounds: {
              minLng: Te[0],
              maxLng: Te[0],
              minLat: Te[1],
              maxLat: Te[1],
            },
          }));
        continue;
      }
      if (P && k(P.b) === E && P.kind === "scissors") {
        const pt = P.level,
          ht = St(),
          bt = L(b, E, -1, 20).reverse(),
          $t = L(b, E, 1, 20),
          ue = (ee, ua) =>
            Array.from({ length: 7 }, (Xo, Ie) => {
              const ge = Ie / 6,
                nn = c[b] + ge * (c[E] - c[b]),
                Sn = (1 - Math.cos(Math.PI * ge)) / 2;
              return Ut(a, F(nn, 1, (ee + (ua - ee) * Sn) * i));
            }),
          pe = ue(-1, 1),
          te = ue(1, -1);
        ((pe[0] = bt[bt.length - 1]),
          (pe[6] = $t[$t.length - 1]),
          (te[0] = $t[0]),
          (te[6] = bt[0]));
        const Ft = [
          V(bt, pt, pt),
          V($t, pt, pt),
          V(pe, pt, pt, "scissors-crossover", !0),
          V(te, pt, pt, "scissors-crossover", !0),
        ];
        nt.push(...Ft);
        const en = A(b, E, 20);
        (mt.push({
          id: ht,
          trackIds: Ft.map((ee) => ee.id),
          trackLanesType: "parallel",
          lanes: ["backward", "forward"],
          centerLine: en,
          type: "scissors-crossover",
          trackType: n.trackType,
        }),
          G.push({
            id: St(),
            coords: en[Math.floor(en.length / 2)],
            status: { occupations: [], reservedBy: null },
            signalTracks: [Ft[0], Ft[2], Ft[3]].map((ee) => ({
              trackId: ee.id,
              areaCovered: "all",
            })),
            type: "scissors-crossover",
            buildType: "constructed",
          }));
        continue;
      }
      const B = N(b),
        rt = N(E),
        ot = L(b, E, -1),
        dt = L(b, E, 1);
      (b === 0 &&
        t.attachStart &&
        ((ot[0] = t.attachStart.right), (dt[0] = t.attachStart.left)),
        E === r - 1 &&
          t.attachEnd &&
          ((ot[ot.length - 1] = t.attachEnd.right),
          (dt[dt.length - 1] = t.attachEnd.left)));
      const wt = [V(ot.reverse(), rt, B), V(dt, B, rt)];
      (nt.push(...wt),
        mt.push({
          id: St(),
          trackIds: wt.map((pt) => pt.id),
          trackLanesType: "parallel",
          lanes: ["backward", "forward"],
          centerLine: A(b, E),
          type: null,
          trackType: n.trackType,
        }));
    }
    let at = 0,
      jt = 1 / 0,
      Kt = 0,
      Xt = 0;
    for (const d of nt) {
      d.length > 0 &&
        (at = Math.max(
          at,
          (Math.abs(d.endElevation - d.startElevation) / d.length) * 100,
        ));
      for (const b of d.curveGeometry?.profile ?? [])
        if (b.curvature) {
          const E = 1 / Math.abs(b.curvature);
          ((jt = Math.min(jt, E)),
            E < 160 && Kt++,
            E < (fe[n.trackType]?.minTurnRadius ?? 0) && Xt++);
        }
    }
    const ha = t.features
        .filter((d) => d.kind !== "crossing" && d.level !== 0)
        .map((d) => {
          let b = 0;
          for (let E = k(d.start); E <= k(d.end); E++)
            b = d.level > 0 ? Math.max(b, J[E]) : Math.min(b, J[E]);
          return {
            label: d.label || d.kind,
            kind: d.kind,
            at: Math.round(d.start - s),
            wanted: d.level,
            reached: Math.round(b * 10) / 10,
          };
        })
        .filter((d) => Math.abs(d.reached - d.wanted) > 0.05),
      he = [];
    for (let d = 1; d < r; d++)
      Math.abs(J[d] - J[d - 1]) > l * 1.05 &&
        (!he.length || c[d] - s - he[he.length - 1] > 100) &&
        he.push(c[d] - s);
    const tn = [];
    for (let d = 0; d < r; d += 5)
      tn.push({ s: c[d] - s, z: J[d], kind: ft[d] });
    const Ae = [];
    for (let d = 0; d < r; d += 10) Ae.push(Ut(a, D[d]));
    return {
      tracks: nt,
      trackGroups: mt,
      stations: Tt,
      stNodes: zt,
      signals: G,
      stationGroups: j,
      profile: tn,
      outline: Ae,
      report: {
        lengthKm: (_ - s) / 1e3,
        tracks: nt.length,
        maxGradePct: at,
        minRadiusM: jt,
        tightCurves: Kt,
        belowMinRadius: Xt,
        trackType: n.trackType,
        featuresShort: ha,
        steepAt: he,
      },
      viewport: Ut(a, tt((s + _) / 2).p),
      breakPoints: (t.breaks ?? [])
        .filter((d) => d > s && d < _)
        .map((d) => {
          const b = k(d);
          return {
            s: d,
            left: Ut(a, F(c[b], 1)),
            right: Ut(a, F(c[b], -1)),
            z: N(b),
          };
        }),
    };
  }
  function el(t, n, e, a) {
    const i = t.data,
      o = t._bundle?.mainSave;
    e === "fresh" &&
      (Object.assign(i, {
        tracks: [],
        trackGroups: [],
        signals: [],
        stNodes: [],
        stations: [],
        stationGroups: [],
        routes: [],
        trains: [],
        trackEditSession: null,
        elapsedSeconds: 0,
        playTimeSeconds: 0,
        newspaperArticles: [],
        annotations: [],
        totalLifetimeRidership: 0,
        stationsDemolishedAllTime: 0,
        routesDeletedAllTime: 0,
        firstTransferMadeAt: null,
      }),
      (i.timeConfig = {
        ...(i.timeConfig ?? {}),
        paused: !0,
        timeSpeed: i.timeConfig?.timeSpeed ?? "slow",
        elapsedSeconds: 0,
      }),
      Array.isArray(i.fareGroups) &&
        (i.fareGroups = i.fareGroups.map((s) => ({
          ...s,
          routeIds: [],
          routeFares: {},
        }))),
      (i.routeFinancials = {
        byRoute: {},
        lastHourTimestamp: 0,
        currentHour: {},
      }),
      (i.routeRidershipHistory = { startedAt: 0, currentDay: 0, days: {} }),
      i.dailyStats &&
        (i.dailyStats = {
          ...i.dailyStats,
          currentDay: 0,
          trainSum: 0,
          trainPeak: 0,
          capacitySum: 0,
          waitingPeak: 0,
          waitingStationId: null,
          sampleCount: 0,
          serviceSampleCount: 0,
          ridershipAtDayStart: 0,
          lastSampleAt: 0,
          history: [],
        }),
      i.financialHistory &&
        (i.financialHistory = { ...i.financialHistory, entries: [] }),
      o &&
        ((o.timelapse = {
          frames: [],
          lastCapturedDay: null,
          nextCaptureDay: 10,
        }),
        (o.routeThumbnail = "")),
      t._bundle && (t._bundle.autosaves = []),
      (t._autosaveIndex = []));
    for (const s of n.stations) delete s._key;
    for (const s of n.tracks) delete s._c;
    const l = (s, _) => {
      for (const r of _) s.push(r);
    };
    (l(i.tracks, n.tracks),
      l(i.trackGroups, n.trackGroups),
      l(i.signals, n.signals),
      l(i.stNodes, n.stNodes),
      l(i.stations, n.stations),
      (i.stationGroups = i.stationGroups ?? []),
      l(i.stationGroups, n.stationGroups),
      o &&
        ((o.id = St()),
        (o.gameSessionId = St()),
        e === "fresh" &&
          (o.viewport = {
            longitude: n.viewport[0],
            latitude: n.viewport[1],
            zoom: 12.3,
            bearing: 0,
            pitch: 0,
          }),
        (o.name = a),
        o.metadata &&
          Object.assign(o.metadata, {
            stations: i.stations.length,
            routes: i.routes.length,
            trains: i.trains.length,
            money: i.money,
            elapsedSeconds: i.elapsedSeconds,
          })),
      (t.gameSessionId = o?.gameSessionId ?? t.gameSessionId),
      (t.name = a),
      (t.timestamp = Date.now()));
  }
  const nl = (t, n) =>
    t === n || (t.startsWith("commuter-rail") && n.startsWith("commuter-rail"));
  function al(t, n, e, a = () => {}) {
    a("Indexing the data", 0, 1);
    const i = qe(t);
    if (!i.net.lng.length) throw new Error("No railway track in the data.");
    let o = 0,
      l = 0;
    const s = i.net.lng.length;
    for (let g = 0; g < s; g++) ((o += i.net.lng[g]), (l += i.net.lat[g]));
    const _ = oa(o / s, l / s),
      r = [];
    let c = 1 / 0,
      k = 1 / 0,
      u = -1 / 0,
      p = -1 / 0;
    for (const g of t.ways.values())
      if (g.geometry && Oo.has(g.tags?.railway))
        for (const y of g.geometry)
          (y.lon < c && (c = y.lon),
            y.lon > u && (u = y.lon),
            y.lat < k && (k = y.lat),
            y.lat > p && (p = y.lat));
    const f = (g) => {
        const y = bn(_, g);
        return y[0] >= c && y[0] <= u && y[1] >= k && y[1] <= p;
      },
      h = [],
      w = [];
    for (const [g, y] of n.entries()) {
      const I = t.routes.find((R) => R.id === y);
      g % 5 === 0 && a("Tracing routes", g, n.length);
      try {
        w.push({ id: y, name: I?.name ?? String(y), ch: ra(t, y, _) });
      } catch (R) {
        h.push({
          id: y,
          name: I?.name ?? String(y),
          status: `skipped: ${R.message}`,
        });
      }
    }
    w.sort((g, y) => y.ch.total - g.ch.total);
    const m = 25,
      x = new Map(),
      T = [],
      M = [],
      D = (g, y, I, R) => {
        for (let $ = 0; $ < y.pts.length - 1; $++) {
          if (y.cum[$ + 1] < I || y.cum[$] > R) continue;
          const N = y.pts[$],
            W = y.pts[$ + 1],
            z = {
              c: g,
              a: N,
              b: W,
              s0: y.cum[$] - I,
              s1: y.cum[$ + 1] - I,
              gauge: String(y.tags[$ + 1]?.gauge ?? ""),
            },
            C = Math.floor(Math.min(N[0], W[0]) / m),
            L = Math.floor(Math.max(N[0], W[0]) / m),
            A = Math.floor(Math.min(N[1], W[1]) / m),
            Z = Math.floor(Math.max(N[1], W[1]) / m);
          for (let V = C; V <= L; V++)
            for (let nt = A; nt <= Z; nt++) {
              const mt = `${V},${nt}`;
              (x.get(mt) ?? x.set(mt, []).get(mt)).push(z);
            }
        }
      },
      tt = (g, y, I, R) => {
        let $ = null;
        const N = Math.floor(g[0] / m),
          W = Math.floor(g[1] / m);
        for (let z = N - 1; z <= N + 1; z++)
          for (let C = W - 1; C <= W + 1; C++)
            for (const L of x.get(`${z},${C}`) ?? []) {
              if (T[L.c] !== I || (R && L.gauge && R !== L.gauge)) continue;
              const A = L.b[0] - L.a[0],
                Z = L.b[1] - L.a[1],
                V = A * A + Z * Z;
              if (!V) continue;
              const nt = Math.max(
                  0,
                  Math.min(1, ((g[0] - L.a[0]) * A + (g[1] - L.a[1]) * Z) / V),
                ),
                mt = Math.hypot(g[0] - L.a[0] - nt * A, g[1] - L.a[1] - nt * Z),
                Tt = Math.abs(y[0] * A + y[1] * Z) / Math.sqrt(V);
              mt < 7 &&
                Tt > Math.cos((25 * Math.PI) / 180) &&
                (!$ || mt < $.d) &&
                ($ = { c: L.c, s: L.s0 + nt * (L.s1 - L.s0), d: mt });
            }
        return $;
      },
      F = (g, y, I) => {
        const R = { 1: null, [-1]: null },
          $ = Math.ceil(I / m),
          N = Math.floor(g[0] / m),
          W = Math.floor(g[1] / m);
        for (let z = N - $; z <= N + $; z++)
          for (let C = W - $; C <= W + $; C++)
            for (const L of x.get(`${z},${C}`) ?? []) {
              const A = L.b[0] - L.a[0],
                Z = L.b[1] - L.a[1],
                V = A * A + Z * Z;
              if (!V) continue;
              const nt = Math.max(
                  0,
                  Math.min(1, ((g[0] - L.a[0]) * A + (g[1] - L.a[1]) * Z) / V),
                ),
                mt = L.a[0] + nt * A,
                Tt = L.a[1] + nt * Z,
                zt = Math.hypot(g[0] - mt, g[1] - Tt),
                G = Math.abs(y[0] * A + y[1] * Z) / Math.sqrt(V);
              if (zt >= I || G <= Math.cos((20 * Math.PI) / 180)) continue;
              const j =
                  Math.sign(-y[1] * (g[0] - mt) + y[0] * (g[1] - Tt)) || 1,
                Q = R[-j];
              (!Q || zt < Q.d) && (R[-j] = { c: L.c, d: zt });
            }
        return R;
      },
      K = (g, y, I) => {
        let R = null;
        const $ = Math.ceil(I / m),
          N = Math.floor(g[0] / m),
          W = Math.floor(g[1] / m);
        for (let z = N - $; z <= N + $; z++)
          for (let C = W - $; C <= W + $; C++)
            for (const L of x.get(`${z},${C}`) ?? []) {
              if (L.c !== y) continue;
              const A = L.b[0] - L.a[0],
                Z = L.b[1] - L.a[1],
                V = A * A + Z * Z;
              if (!V) continue;
              const nt = Math.max(
                  0,
                  Math.min(1, ((g[0] - L.a[0]) * A + (g[1] - L.a[1]) * Z) / V),
                ),
                mt = Math.hypot(g[0] - L.a[0] - nt * A, g[1] - L.a[1] - nt * Z);
              mt <= I &&
                (!R || mt < R.d) &&
                (R = { s: L.s0 + nt * (L.s1 - L.s0), d: mt });
            }
        return R;
      },
      H = [],
      X = [],
      q = [],
      ft = [],
      xt = [],
      lt = [],
      ut = [],
      v = 5,
      U = (g) =>
        g?.railway === "subway"
          ? "heavy-metro"
          : ["light_rail", "tram", "monorail"].includes(g?.railway)
            ? "light-rail"
            : "commuter",
      Y = (g, y) => {
        if (e.trackType !== "auto" && fe[e.trackType]) return e.trackType;
        if (g !== "commuter") return g;
        let I = 0,
          R = 0;
        for (let $ = 1; $ < y.pts.length; $++) {
          const N = y.tags[$]?.electrified,
            W = y.cum[$] - y.cum[$ - 1];
          N === "no" ? (R += W) : N && (I += W);
        }
        return R > I ? "commuter-rail-diesel" : "commuter-rail";
      },
      et = (g, y, I) => {
        const R = [],
          $ = [],
          N = [],
          W = (A) => {
            let Z = 0;
            for (; Z < g.cum.length - 2 && g.cum[Z + 1] < A; ) Z++;
            const V = g.cum[Z + 1] - g.cum[Z],
              nt = V ? (A - g.cum[Z]) / V : 0;
            return {
              p: [
                g.pts[Z][0] + nt * (g.pts[Z + 1][0] - g.pts[Z][0]),
                g.pts[Z][1] + nt * (g.pts[Z + 1][1] - g.pts[Z][1]),
              ],
              i: Z,
            };
          },
          z = W(y);
        (R.push(z.p),
          $.push(g.tags[z.i + 1] ?? {}),
          N.push(g.wayIds[z.i + 1] ?? -1));
        for (let A = 0; A < g.pts.length; A++)
          g.cum[A] > y &&
            g.cum[A] < I &&
            (R.push(g.pts[A]), $.push(g.tags[A]), N.push(g.wayIds[A]));
        const C = W(I);
        (R.push(C.p),
          $.push(g.tags[C.i + 1] ?? {}),
          N.push(g.wayIds[C.i + 1] ?? -1));
        const L = [0];
        for (let A = 1; A < R.length; A++)
          L.push(L[A - 1] + _t(R[A], R[A - 1]));
        return {
          frame: g.frame,
          pts: R,
          cum: L,
          tags: $,
          total: L[L.length - 1],
          gaps: g.gaps.filter((A) => A > y && A < I).map((A) => A - y),
          wayIds: N,
        };
      };
    for (const [g, y] of w.entries()) {
      g % 5 === 0 && a("Finding shared track", g, w.length);
      const I = y.ch,
        R = Math.max(2, Math.floor(I.total / v) + 1),
        $ = Array.from({ length: R }, (G, j) => Math.min(I.total, j * v));
      let N = 0;
      const W = [],
        z = [],
        C = [],
        L = [];
      for (const G of $) {
        for (; N < I.pts.length - 2 && I.cum[N + 1] < G; ) N++;
        const j = I.pts[N],
          Q = I.pts[N + 1],
          it = I.cum[N + 1] - I.cum[N] || 1,
          at = (G - I.cum[N]) / it;
        (W.push([j[0] + at * (Q[0] - j[0]), j[1] + at * (Q[1] - j[1])]),
          z.push([(Q[0] - j[0]) / it, (Q[1] - j[1]) / it]),
          C.push(e.trackType !== "auto" ? "any" : U(I.tags[N + 1])),
          L.push(String(I.tags[N + 1]?.gauge ?? "")));
      }
      {
        let G = 0;
        for (; G < R; ) {
          let j = G;
          for (; j + 1 < R && C[j + 1] === C[G]; ) j++;
          if ((j - G + 1) * v < 300 && G > 0)
            for (let Q = G; Q <= j; Q++) C[Q] = C[G - 1];
          G = j + 1;
        }
      }
      const A = W.map((G, j) => tt(G, z[j], C[j], L[j])),
        Z = W.map((G) => !f(G)),
        V = (G) => {
          const j = [];
          let Q = -1;
          for (let it = 0; it <= R; it++) {
            const at = it < R && G(it);
            (at && Q < 0 && (Q = it),
              !at && Q >= 0 && (j.push([Q, it - 1]), (Q = -1)));
          }
          return j;
        };
      for (const [G, j] of V((Q) => !A[Q]))
        if ((j - G + 1) * v < 80 && G > 0 && j < R - 1)
          for (let Q = G; Q <= j; Q++) A[Q] = A[G - 1];
      for (const [G, j] of V((Q) => !A[Q])) {
        if (
          G === 0 ||
          j === R - 1 ||
          A[G - 1].c !== A[j + 1].c ||
          (j - G + 1) * v > 2500
        )
          continue;
        const Q = A[G - 1].c,
          it = W.slice(G, j + 1).map((at) => K(at, Q, 45));
        if (it.every(Boolean))
          for (let at = G; at <= j; at++)
            A[at] = { c: Q, s: it[at - G].s, d: it[at - G].d };
      }
      for (const [G, j] of V((Q) => !A[Q])) {
        if ((G === 0) == (j === R - 1) || (j - G + 1) * v > 600) continue;
        const Q = G === 0 ? A[j + 1] : A[G - 1];
        if (!Q) continue;
        const it = W.slice(G, j + 1).map((at) => K(at, Q.c, 30));
        if (it.every(Boolean))
          for (let at = G; at <= j; at++)
            A[at] = { c: Q.c, s: it[at - G].s, d: it[at - G].d };
      }
      const nt = V((G) => !A[G] && !Z[G])
          .filter(([G, j]) => (j - G + 1) * v >= 80)
          .map(([G, j]) => {
            let Q = G,
              it = j;
            for (
              ;
              Q > 1 &&
              A[Q - 1] &&
              A[Q - 2] &&
              A[Q - 1].d > 1 &&
              (G - Q) * v < 400;
            )
              Q--;
            for (
              ;
              it < R - 2 &&
              A[it + 1] &&
              A[it + 2] &&
              A[it + 1].d > 1 &&
              (it - j) * v < 400;
            )
              it++;
            return [Q, it];
          })
          .flatMap(([G, j]) => {
            const Q = [];
            let it = G;
            for (let at = G + 1; at <= j; at++)
              C[at] !== C[at - 1] &&
                (at - it) * v >= 80 &&
                (j - at + 1) * v >= 80 &&
                (Q.push([it, at - 1]), (it = at));
            return (Q.push([it, j]), Q);
          }),
        mt = sa(t, y.id, I).filter((G) => !G.name.startsWith("Unnamed"));
      let Tt = 0;
      const zt = [];
      for (const [G, j] of nt) {
        const Q = $[G],
          it = $[j],
          at = H.length,
          jt = et(I, Q, it),
          Kt = G > 0 ? A[G - 1] : null,
          Xt = j < R - 1 ? A[j + 1] : null,
          ha = G > 0 && !Kt && !Z[G - 1],
          he = j < R - 1 && !Xt && !Z[j + 1];
        H.push({
          id: at,
          name: y.name,
          routeId: y.id,
          plan: null,
          start: Kt ? { parent: Kt.c, s: Kt.s } : void 0,
          end: Xt ? { parent: Xt.c, s: Xt.s } : void 0,
        });
        const tn = Qe(jt, jt.total / 2);
        (q.push(jt),
          X.push(Ws(jt, oa(tn[0], tn[1]))),
          ft.push([]),
          xt.push({ terminusStart: !Kt && !ha, terminusEnd: !Xt && !he }),
          lt.push(y.id),
          (T[at] = C[G]),
          (M[at] = Y(C[G], jt)));
        const Ae = fe[M[at]].spacing,
          d = [];
        for (let B = G; B <= j; B++) {
          const rt = F(W[B], z[B], 22),
            ot = (ht) => {
              const bt = fe[M[ht]]?.spacing ?? Ae;
              return Ae / 2 + bt / 2 + Math.max(Ae, bt);
            },
            dt = rt[1],
            wt = rt[-1];
          let pt = 0;
          if (dt && wt) {
            const ht = dt.d - ot(dt.c),
              bt = wt.d - ot(wt.c);
            (ht < 0 || bt < 0) && (pt = (ht - bt) / 2);
          } else if (dt) {
            const ht = ot(dt.c);
            dt.d < ht && (pt = -(ht - dt.d));
          } else if (wt) {
            const ht = ot(wt.c);
            wt.d < ht && (pt = ht - wt.d);
          }
          d.push(pt);
        }
        const b = v / 15,
          E = [...d.map((B) => Math.max(0, B))],
          P = [...d.map((B) => Math.min(0, B))];
        for (let B = 1; B < E.length; B++)
          ((E[B] = Math.max(E[B], E[B - 1] - b)),
            (P[B] = Math.min(P[B], P[B - 1] + b)));
        for (let B = E.length - 2; B >= 0; B--)
          ((E[B] = Math.max(E[B], E[B + 1] - b)),
            (P[B] = Math.min(P[B], P[B + 1] + b)));
        ((ut[at] = E.map((B, rt) => (B >= -P[rt] ? B : P[rt]))),
          Kt && (ut[at][0] = 0),
          Xt && (ut[at][ut[at].length - 1] = 0),
          D(at, I, Q, it),
          (zt[G] = at),
          (Tt += it - Q));
      }
      for (const G of mt) {
        const j = Math.max(0, Math.min(R - 1, Math.round(G.pos / v))),
          Q = nt.find(([it, at]) => j >= it && j <= at);
        if (Q) {
          const it = zt[Q[0]];
          ft[it].push({ ...G, pos: G.pos - $[Q[0]] });
        } else A[j] && ft[A[j].c].push({ ...G, pos: A[j].s });
      }
      h.push({
        id: y.id,
        name: y.name,
        status:
          Tt > 0
            ? `${(Tt / 1e3).toFixed(1)} km of new track`
            : "shares track already planned",
      });
    }
    const J = H.map(() => []),
      S = (g, y) => {
        const I = X[g];
        return Me(I, yt(I.frame, Qe(q[g], y))).pos;
      };
    for (const g of H)
      (g.start && (g.start.s = S(g.start.parent, g.start.s)),
        g.end && (g.end.s = S(g.end.parent, g.end.s)));
    for (const g of H) {
      g.id % 5 === 0 && a("Planning stations and stretches", g.id, H.length);
      const y = X[g.id],
        R = ft[g.id]
          .map((N) => ({ ...N, pos: Me(y, yt(y.frame, N.lngLat)).pos }))
          .sort((N, W) => N.pos - W.pos)
          .filter(
            (N, W, z) =>
              !z
                .slice(0, W)
                .some((C) => C.key === N.key || Math.abs(C.pos - N.pos) < 60),
          ),
        $ = xt[g.id];
      try {
        ((g.plan = Zo(
          t,
          X[g.id],
          R,
          {
            ...e,
            trackType: M[g.id],
            routeId: lt[g.id],
            fromStop: 0,
            toStop: 0,
          },
          $,
        )),
          (g.plan.trackReason =
            e.trackType !== "auto"
              ? "chosen by you"
              : `from the track (${T[g.id] === "commuter" ? "main-line track" : T[g.id] === "heavy-metro" ? "subway track" : "light rail, tram or monorail track"})`));
        const N = y.total / (q[g.id].total || 1),
          W = ut[g.id];
        if (W?.some((z) => Math.abs(z) > 0.05)) {
          g.plan.shift = { step: v * N, values: W };
          for (const z of g.plan.stations) {
            const C =
              W[
                Math.max(
                  0,
                  Math.min(W.length - 1, Math.round(z.centre / (v * N))),
                )
              ];
            Math.abs(C) > 0.5 && (z.lateral = 0);
          }
        }
      } catch (N) {
        (r.push(`${g.name}: ${N.message}`), (g.plan = null));
      }
    }
    const O = (g) => !!g && !!H[g.parent]?.plan;
    for (const g of H)
      if (g.plan)
        for (const y of ["start", "end"]) {
          const I = g[y];
          if (!I) continue;
          const R = H[I.parent];
          if (
            !O(I) ||
            !nl(R.plan.options.trackType, g.plan.options.trackType)
          ) {
            (r.push(
              `${g.name} meets ${R?.name ?? "another line"} but their track types cannot be joined; that end is left open.`,
            ),
              (g[y] = void 0));
            continue;
          }
          if (I.s < R.plan.S0 - 50 || I.s > R.plan.S1 + 50) {
            g[y] = void 0;
            continue;
          }
          let $ = Math.max(R.plan.S0 + 20, Math.min(R.plan.S1 - 20, I.s));
          for (const N of [...R.plan.stations, ...R.plan.scissors])
            $ > N.a - 10 &&
              $ < N.b + 10 &&
              ($ = $ - N.a < N.b - $ ? N.a - 10 : N.b + 10);
          (Math.abs($ - I.s) > 30 &&
            r.push(
              `${g.name} joins ${R.name} inside a station; the junction was moved ${Math.round(Math.abs($ - I.s))} m along it.`,
            ),
            (I.s = $),
            J[I.parent].push($));
        }
    for (const g of H)
      g.plan &&
        !g.plan.stations.length &&
        !g.start &&
        !g.end &&
        !J[g.id].length &&
        g.plan.S1 - g.plan.S0 < 3e3 &&
        (r.push(
          `${g.name}: a ${Math.round(g.plan.S1 - g.plan.S0)} m piece with no stations and no connection was left out.`,
        ),
        (g.plan = null));
    for (const g of H) g.plan && (g.plan.breaks = J[g.id]);
    for (const g of h) {
      if (g.status.startsWith("skipped")) continue;
      const y =
        H.filter((I) => I.plan && I.routeId === g.id).reduce(
          (I, R) => I + (R.plan.S1 - R.plan.S0),
          0,
        ) / 1e3;
      g.status =
        y > 0.05
          ? `${y.toFixed(1)} km of new track`
          : "shares track already planned";
    }
    for (const g of H)
      g.plan && r.push(...g.plan.warnings.map((y) => `${g.name}: ${y}`));
    return {
      frame: _,
      corridors: H.filter((g) => g.plan),
      warnings: r,
      routesUsed: h,
    };
  }
  function Po(t, n = [], e = () => {}) {
    const a = t.corridors.map((_) => structuredClone(_.plan)),
      i = t.warnings.length,
      o = new Map();
    for (const _ of t.corridors)
      for (const [r, c] of [
        [_.start, !0],
        [_.end, !1],
      ]) {
        if (!r) continue;
        const k = _.plan,
          u = k.options.maxGrade / 100;
        if (
          Math.min(
            ...[...k.stations, ...k.scissors].map((f) =>
              c ? f.a - k.S0 : k.S1 - f.b,
            ),
            1 / 0,
          ) *
            u <
          6
        ) {
          const f = o.get(r.parent) ?? [];
          (f.push(r.s), o.set(r.parent, f));
        }
      }
    let l = null;
    const s = Number(globalThis.process?.env?.LT_PASSES) || 10;
    for (let _ = 1; _ <= s; _++) {
      (t.corridors.forEach((f, h) => {
        ((f.plan = structuredClone(a[h])), (f.plan.zeroAt = o.get(f.id) ?? []));
      }),
        (t.warnings.length = i),
        (l = ol(t, n, (f, h, w) =>
          e(_ === 1 ? f : `${f} (levelling crossings, pass ${_})`, h, w),
        )),
        e(
          _ === 1
            ? "Finding level crossings"
            : `Finding level crossings (pass ${_})`,
          0,
          1,
        ));
      const { signals: r, hits: c } = Bo(l.tracks, t.frame, n),
        k = new Map(t.corridors.map((f) => [f.id, f.plan]));
      let u = 0;
      const p = [];
      for (const f of c)
        for (const [h, w] of [
          [f.a, f.za],
          [f.b, f.zb],
        ]) {
          if (h._c === void 0) {
            Math.abs(w) > 0.05 && p.push(f.coords);
            continue;
          }
          const m = k.get(h._c);
          if (!m) continue;
          const x = Me(m.chain, yt(m.chain.frame, f.coords)).pos,
            T = o.get(h._c) ?? [];
          T.some((M) => Math.abs(M - x) < 10) ||
            (T.push(x), o.set(h._c, T), Math.abs(w) > 0.05 && u++);
        }
      for (const f of t.corridors)
        for (const [h, w] of [
          [f.start, !0],
          [f.end, !1],
        ]) {
          if (!h) continue;
          const m = k.get(f.id);
          if (
            !(o.get(f.id) ?? []).some((M) =>
              w ? M - m.S0 < 80 : m.S1 - M < 80,
            )
          )
            continue;
          const T = o.get(h.parent) ?? [];
          T.some((M) => Math.abs(M - h.s) < 10) ||
            (T.push(h.s), o.set(h.parent, T), u++);
        }
      if (
        (globalThis.process?.env?.LT_DEBUG &&
          console.log(
            "pass",
            _,
            "added",
            u,
            "left",
            c
              .filter((f) => Math.abs(f.za) > 0.05 || Math.abs(f.zb) > 0.05)
              .map(
                (f) =>
                  f.coords.map((h) => h.toFixed(5)).join(",") +
                  " " +
                  f.za.toFixed(2) +
                  "/" +
                  f.zb.toFixed(2),
              )
              .slice(0, 12),
          ),
        !u || _ === s)
      ) {
        for (const h of r) l.signals.push(h);
        p.length &&
          t.warnings.push(
            `${p.length} level crossings with existing track are not at 0 m because that track is raised or lowered there; check them in game.`,
          );
        const f = c.filter(
          (h) =>
            (h.a._c !== void 0 && Math.abs(h.za) > 0.05) ||
            (h.b._c !== void 0 && Math.abs(h.zb) > 0.05),
        );
        f.length &&
          t.warnings.push(
            `${f.length} level crossings could not be brought exactly to 0 m (right beside a station, junction or switchback); check them in game at ${f
              .slice(0, 10)
              .map(
                (h) =>
                  `${h.coords[1].toFixed(5)}, ${h.coords[0].toFixed(5)} (${Math.max(Math.abs(h.za), Math.abs(h.zb)).toFixed(2)} m)`,
              )
              .join("; ")}${f.length > 10 ? " and others" : ""}.`,
          );
        break;
      }
    }
    return (
      e("Grouping interchange stations", 0, 1),
      (l.stationGroups = il(l.stations, t.frame)),
      l
    );
  }
  function ol(t, n, e) {
    const a = {
        tracks: [],
        trackGroups: [],
        stations: [],
        stNodes: [],
        signals: [],
        stationGroups: [],
        profile: [],
        outline: [],
        report: {
          lengthKm: 0,
          tracks: 0,
          maxGradePct: 0,
          minRadiusM: 1 / 0,
          tightCurves: 0,
          belowMinRadius: 0,
          trackType: "",
          featuresShort: [],
          steepAt: [],
        },
        viewport: [0, 0],
        breakPoints: [],
      },
      i = new Map(),
      o = [...t.corridors].sort((u, p) => u.id - p.id),
      l = new Ve(0.01),
      s = (u) => {
        const [p, f, h, w] = yn(u.coords);
        l.add(u, p, f, h, w);
      };
    n.forEach(s);
    const _ = (u, p, f) => {
      const h = new Set();
      for (let w = p; w <= f + 199; w += 200) {
        const m = Qe(u, Math.min(w, f));
        for (const x of l.near(m[0], m[1], 0.006)) h.add(x);
      }
      return [...h];
    };
    let r = 0;
    const c = (u, p, f) => {
      const h = i.get(p.parent);
      if (!h) return;
      const w = h.breakPoints.reduce(
        (q, ft) => (Math.abs(ft.s - p.s) < Math.abs(q.s - p.s) ? ft : q),
        h.breakPoints[0],
      );
      if (!w) return;
      const m = u.plan.chain,
        x = m.frame,
        T = f ? 0 : m.pts.length - 2,
        M = m.pts[T],
        D = m.pts[T + 1],
        tt = [D[0] - M[0], D[1] - M[1]],
        F = f ? M : D,
        K = (q) => {
          const ft = yt(x, q);
          return tt[0] * (ft[1] - F[1]) - tt[1] * (ft[0] - F[0]);
        },
        [H, X] = [w.left, w.right];
      return K(H) > K(X)
        ? { left: H, right: X, level: w.z }
        : { left: X, right: H, level: w.z };
    };
    for (const u of o) {
      const p = u.plan;
      ((p.attachStart = u.start ? c(u, u.start, !0) : void 0),
        (p.attachEnd = u.end ? c(u, u.end, !1) : void 0),
        r++ % 3 === 0 && e("Building track", r, o.length));
      const f = p.features.length;
      (Fo(p, _(p.chain, p.S0, p.S1)),
        (p.features = p.features.filter(
          (w, m) =>
            m < f ||
            w.kind !== "crossing" ||
            ((!u.start || w.start - p.S0 > 150) &&
              (!u.end || p.S1 - w.end > 150)),
        )),
        (p.warnings = p.warnings.filter((w) => !/runs alongside/.test(w))));
      const h = la(p);
      (h.tracks.forEach((w) => {
        ((w._c = u.id), s(w));
      }),
        i.set(u.id, h));
      for (const [w, m] of [
        [a.tracks, h.tracks],
        [a.trackGroups, h.trackGroups],
        [a.stations, h.stations],
        [a.stNodes, h.stNodes],
        [a.signals, h.signals],
        [a.outline, h.outline],
      ])
        for (const x of m) w.push(x);
      (a.outline.push([NaN, NaN]),
        (a.report.lengthKm += h.report.lengthKm),
        (a.report.tracks += h.report.tracks),
        (a.report.maxGradePct = Math.max(
          a.report.maxGradePct,
          h.report.maxGradePct,
        )),
        (a.report.minRadiusM = Math.min(
          a.report.minRadiusM,
          h.report.minRadiusM,
        )),
        (a.report.tightCurves += h.report.tightCurves),
        (a.report.belowMinRadius += h.report.belowMinRadius),
        a.report.featuresShort.push(
          ...h.report.featuresShort.map((w) => ({
            ...w,
            label: `${u.name}: ${w.label}`,
          })),
        ),
        h.report.steepAt.length &&
          t.warnings.push(
            `${u.name}: too steep at ${h.report.steepAt.map((w) => (w / 1e3).toFixed(2)).join(", ")} km (a crossing or junction is too close to a station or crossover).`,
          ),
        a.report.steepAt.push(...h.report.steepAt));
    }
    const k = a.outline.filter((u) => isFinite(u[0]));
    return (
      (a.viewport = k.length
        ? [
            k.reduce((u, p) => u + p[0], 0) / k.length,
            k.reduce((u, p) => u + p[1], 0) / k.length,
          ]
        : [0, 0]),
      (a.report.trackType = [
        ...new Set(t.corridors.map((u) => u.plan.options.trackType)),
      ].join(", ")),
      a
    );
  }
  function Bo(t, n, e = []) {
    const i = new Map();
    let o = [];
    if (e.length) {
      const f = new Ve(0.01);
      for (const h of t) {
        const [w, m, x, T] = yn(h.coords);
        f.add(!0, w, m, x, T);
      }
      o = e.filter((h) => {
        const [w, m, x, T] = yn(h.coords);
        return (
          f.near((w + x) / 2, (m + T) / 2, Math.max(x - w, T - m) / 2 + 0.01)
            .length > 0
        );
      });
    }
    const l = [...t, ...o],
      s = t.length,
      _ = l.map((f) => f.coords.map((h) => yt(n, h))),
      r = _.map((f) => {
        const h = [0];
        for (let w = 1; w < f.length; w++)
          h.push(h[w - 1] + _t(f[w], f[w - 1]));
        return h;
      });
    _.forEach((f, h) => {
      const w = new Set();
      for (const m of f) {
        const x = `${Math.floor(m[0] / 30)},${Math.floor(m[1] / 30)}`;
        w.has(x) || (w.add(x), (i.get(x) ?? i.set(x, []).get(x)).push(h));
      }
    });
    const c = [],
      k = [],
      u = new Set();
    for (const f of i.values())
      for (let h = 0; h < f.length; h++)
        for (let w = h + 1; w < f.length; w++) {
          const m = f[h],
            x = f[w];
          if (m >= s && x >= s) continue;
          const T = m < x ? `${m}|${x}` : `${x}|${m}`;
          if (u.has(T)) continue;
          u.add(T);
          const M = l[m],
            D = l[x];
          if (
            !(
              M.type === "scissors-crossover" && D.type === "scissors-crossover"
            )
          )
            for (let tt = 0; tt < _[m].length - 1; tt++)
              for (let F = 0; F < _[x].length - 1; F++) {
                const K = Go(_[m][tt], _[m][tt + 1], _[x][F], _[x][F + 1]);
                if (
                  !K ||
                  K.t < 1e-6 ||
                  K.t > 1 - 1e-6 ||
                  K.u < 1e-6 ||
                  K.u > 1 - 1e-6
                )
                  continue;
                const H = r[m][tt] + K.t * (r[m][tt + 1] - r[m][tt]),
                  X = r[x][F] + K.u * (r[x][F + 1] - r[x][F]),
                  q = H * (M.length / (r[m][r[m].length - 1] || 1)),
                  ft = X * (D.length / (r[x][r[x].length - 1] || 1)),
                  xt =
                    M.startElevation +
                    (M.endElevation - M.startElevation) * (q / (M.length || 1)),
                  lt =
                    D.startElevation +
                    (D.endElevation - D.startElevation) *
                      (ft / (D.length || 1));
                if (Math.abs(xt - lt) > 1) continue;
                const ut = Ut(n, [
                    _[m][tt][0] + K.t * (_[m][tt + 1][0] - _[m][tt][0]),
                    _[m][tt][1] + K.t * (_[m][tt + 1][1] - _[m][tt][1]),
                  ]),
                  v = 10 / 2;
                (k.push({ a: M, b: D, za: xt, zb: lt, coords: ut }),
                  c.push({
                    id: `diamond-${ut[0]}-${ut[1]}`,
                    signalTracks: [
                      {
                        trackId: M.id,
                        areaCovered: {
                          start: Math.max(0, q - v),
                          end: Math.min(M.length, q + v),
                        },
                      },
                      {
                        trackId: D.id,
                        areaCovered: {
                          start: Math.max(0, ft - v),
                          end: Math.min(D.length, ft + v),
                        },
                      },
                    ],
                    coords: ut,
                    type: "diamond",
                    buildType: "constructed",
                    status: { occupations: [], reservedBy: null },
                  }));
              }
        }
    const p = new Map();
    for (const f of c) {
      const h = p.get(f.id) ?? 0;
      (p.set(f.id, h + 1), h && (f.id = `${f.id}-${h + 1}`));
    }
    return { signals: c, hits: k };
  }
  function il(t, n) {
    const e = [];
    for (const a of t) {
      const i = e.find(
        (o) =>
          (a._key && o.keys.has(a._key)) ||
          (o.name === a.name &&
            o.pts.some((l) => _t(yt(n, l), yt(n, a.coords)) < 500)),
      );
      i
        ? (i.ids.push(a.id), i.pts.push(a.coords), a._key && i.keys.add(a._key))
        : e.push({
            name: a.name,
            ids: [a.id],
            pts: [a.coords],
            keys: new Set(a._key ? [a._key] : []),
          });
    }
    for (const a of t) delete a._key;
    return e.map((a) => {
      const i = a.pts.map((l) => l[0]),
        o = a.pts.map((l) => l[1]);
      return {
        id: St(),
        name: a.name,
        stationIds: a.ids,
        center: [
          i.reduce((l, s) => l + s, 0) / i.length,
          o.reduce((l, s) => l + s, 0) / o.length,
        ],
        bounds: {
          minLng: Math.min(...i),
          maxLng: Math.max(...i),
          minLat: Math.min(...o),
          maxLat: Math.max(...o),
        },
      };
    });
  }
  self.__ltDropOsm = () => {
    ((Ht = null), (Zt = null), (Ee = null));
  };
  let Ht = null,
    ca = null,
    kn = null,
    Zt = null,
    Ee = null;
  const xn = (t, n = []) => self.postMessage(t, n);
  let Ho = 0;
  const de = (t) => (n, e, a) => {
      const i = Date.now();
      (i - Ho < 120 && e < a) ||
        ((Ho = i),
        xn({ type: "progress", id: t, stage: n, done: e, total: a }));
    },
    fa = () => {
      if (!ca) throw new Error("Open a base save first.");
      return Zs(ca.slice().buffer);
    },
    vn = (t) => (t !== "add" ? [] : (kn || (kn = fa().data.tracks ?? []), kn));
  function da(t, n) {
    for (const e of t)
      for (const a of e.features)
        a.kind !== "crossing" &&
          (a.level =
            n.mode === "tags" && a.length >= n.minLength
              ? a.kind === "bridge"
                ? n.bridge
                : n.tunnel
              : 0);
  }
  const jo = (t) => ({
    outline:
      t.outline.length > 6e4
        ? t.outline.filter(
            (n, e) =>
              !isFinite(n[0]) || e % Math.ceil(t.outline.length / 6e4) === 0,
          )
        : t.outline,
    report: t.report,
    viewport: t.viewport,
    stations: t.stations.map((n) => ({ name: n.name, coords: n.coords })),
    stationGroups: t.stationGroups.length,
    diamonds: t.signals.filter((n) => n.type === "diamond").length,
    profile: t.profile,
  });
  self.onmessage = async (t) => {
    const { id: n, type: e, ...a } = t.data;
    try {
      let i = null;
      switch (e) {
        case "loadOsm": {
          (de(n)("Reading the railway data", 0, 1),
            (Ht = Xs(typeof a.text == "string" ? JSON.parse(a.text) : a.json)),
            (Zt = null),
            (Ee = null),
            (i = { routes: Ht.routes }));
          break;
        }
        case "loadBase": {
          ((ca = new Uint8Array(a.bytes)), (kn = null));
          const o = fa(),
            l = o.data;
          i = {
            name: o.name,
            city: o.cityCode,
            stations: l.stations?.length ?? 0,
            tracks: l.tracks?.length ?? 0,
            routes: l.routes?.length ?? 0,
            viewport: o._bundle?.mainSave?.viewport ?? null,
          };
          break;
        }
        case "stops": {
          if (!Ht) throw new Error("Load railway data first.");
          const o = ra(Ht, a.routeId);
          i = sa(Ht, a.routeId, o);
          break;
        }
        case "planLine": {
          if (!Ht) throw new Error("Load railway data first.");
          const o = tl(Ht, a.opts);
          (da([o], a.levels), a.mode === "add" && Fo(o, vn("add")), (i = o));
          break;
        }
        case "generateLine": {
          i = jo(la(a.plan));
          break;
        }
        case "planAll": {
          if (!Ht) throw new Error("Load railway data first.");
          ((Zt = al(Ht, a.ids, a.opts, de(n))),
            da(
              Zt.corridors.map((o) => o.plan),
              a.levels,
            ),
            (Ee = null),
            (i = Ko(Zt)));
          break;
        }
        case "levels": {
          Zt &&
            (da(
              Zt.corridors.map((o) => o.plan),
              a.levels,
            ),
            (Ee = null),
            (i = Ko(Zt)));
          break;
        }
        case "generateAll": {
          if (!Zt) throw new Error("Plan every line first.");
          const o = structuredClone(Zt);
          ((Ee = Po(o, vn(a.mode), de(n))),
            (i = { ...jo(Ee), warnings: o.warnings }));
          break;
        }
        case "write": {
          de(n)("Building track", 0, 1);
          let o;
          if (a.plan) {
            if (((o = la(a.plan)), a.mode === "add"))
              for (const r of Bo(o.tracks, a.plan.chain.frame, vn("add"))
                .signals)
                o.signals.push(r);
          } else o = Ee ?? Po(structuredClone(Zt), vn(a.mode), de(n));
          de(n)("Writing the save", 0, 1);
          const l = fa();
          (el(l, o, a.mode, a.name), de(n)("Simplifying track", 0, 1));
          const s = Bs(l, {
            tolerance: 0.5,
            only: new Set(o.tracks.map((r) => r.id)),
          });
          s.ok || console.warn("[Line Tracer] Track not simplified:", s.error);
          // 1.6.0: the save is streamed straight to disk (no giant string or buffer).
          const _ = await self.__ltWriteSave(l, a.outPath, Us);
          xn({ type: "result", id: n, result: _ });
          return;
        }
        default:
          throw new Error(`Unknown request ${e}`);
      }
      xn({ type: "result", id: n, result: i });
    } catch (i) {
      xn({ type: "error", id: n, message: i?.message ?? String(i) });
    }
  };
  function Ko(t) {
    return {
      warnings: t.warnings,
      routesUsed: t.routesUsed,
      corridors: t.corridors.map((n) => ({
        id: n.id,
        name: n.name,
        trackType: n.plan.options.trackType,
        length: n.plan.S1 - n.plan.S0,
        stations: n.plan.stations.length,
        junctions: (n.start ? 1 : 0) + (n.end ? 1 : 0),
        features: n.plan.features.filter((e) => e.kind !== "crossing").length,
      })),
    };
  }
})();
