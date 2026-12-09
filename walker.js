/* Walking Lucky: the team's own outline of Lucky, cut into a body and four jointed legs.
   window.AreonWalker.create(container) returns { set(phase) } where phase 0..1 is one stride. */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var BOX = { x: 317, y: 40, w: 905, h: 930 };
  // layer boxes (x0, y0, x1, y1) in the original drawing, plus hip and knee joints
  var L = {
    A_up: [541, 633, 624, 799],
    A_lo: [469, 782, 621, 966],
    B_up: [590, 680, 705, 804],
    B_lo: [573, 787, 735, 969],
    C_up: [860, 680, 959, 824],
    C_lo: [792, 807, 930, 946],
    D_up: [946, 668, 1063, 809],
    D_lo: [920, 792, 1071, 959],
    body: [317, 46, 1222, 863]
  };
  var LEGS = [
    // far legs first (behind), near legs last (in front). Walk order: near hind, near fore, far hind, far fore
    { k: "C", hip: [872, 662], knee: [905, 815], front: false, off: 0.5 },
    { k: "A", hip: [555, 615], knee: [560, 790], front: true, off: 0.75 },
    { k: "D", hip: [998, 650], knee: [1012, 800], front: false, off: 0.0 },
    { k: "B", hip: [655, 662], knee: [660, 795], front: true, off: 0.25 }
  ];
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function img(name, parent, base) {
    var b = L[name.replace("leg_", "").replace(/_[fl]$/, "")];
    return el("image", { href: base + name + ".webp", x: b[0], y: b[1], width: b[2] - b[0], height: b[3] - b[1] }, parent);
  }
  function create(box, base) {
    base = base || "assets/walk/";
    var svg = el("svg", { viewBox: BOX.x + " " + BOX.y + " " + BOX.w + " " + BOX.h, role: "img", "aria-label": "Lucky walking" });
    // the drawing faces left: mirror it so Lucky walks to the right
    var flip = el("g", { transform: "translate(" + (BOX.x * 2 + BOX.w) + ",0) scale(-1,1)" }, svg);
    var horse = el("g", {}, flip);
    // each leg: its fill first, then its outline on top; far legs before near legs
    var parts = LEGS.map(function (leg) {
      var stacks = ["f", "l"].map(function (t) {
        var up = el("g", {}, horse), low = el("g", {}, up);
        img("leg_" + leg.k + "_lo_" + t, low, base);
        img("leg_" + leg.k + "_up_" + t, up, base);
        return { up: up, low: low };
      });
      return { stacks: stacks, leg: leg };
    });
    img("body", horse, base);
    // a real walk: each leg is on the ground ~62% of the stride and swings forward ~38%
    var SWING = 0.4, A = 11;
    function set(phase) {
      parts.forEach(function (p) {
        var u = ((phase + p.leg.off) % 1 + 1) % 1, hip, knee;
        if (u < SWING) {
          var s = u / SWING, e = s * s * (3 - 2 * s);
          hip = -A + 2 * A * e;                       // back -> front while lifted
          knee = Math.sin(Math.PI * s) * (p.leg.front ? 26 : 18);
        } else {
          var t = (u - SWING) / (1 - SWING);
          hip = A - 2 * A * t;                        // planted: the ground passes under it
          knee = 0;
        }
        // drawing faces left: positive rotation moves the hoof toward the head
        var tu = "rotate(" + hip.toFixed(2) + " " + p.leg.hip[0] + " " + p.leg.hip[1] + ")";
        var tl = "rotate(" + (-knee).toFixed(2) + " " + p.leg.knee[0] + " " + p.leg.knee[1] + ")";
        p.stacks.forEach(function (s) { s.up.setAttribute("transform", tu); s.low.setAttribute("transform", tl); });
      });
      var bob = Math.abs(Math.sin(phase * Math.PI * 2)) * 5;
      horse.setAttribute("transform", "translate(0," + bob.toFixed(2) + ")");
    }
    set(0);
    box.appendChild(svg);
    return { set: set, svg: svg };
  }
  window.AreonWalker = { create: create };
})();
