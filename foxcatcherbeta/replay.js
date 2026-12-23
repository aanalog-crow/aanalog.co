async function startReplay() {
  const root = document.querySelector('main');
  const mapPanel = root.querySelector('.fc-map');
  const { landPath, lakePath } = await (await fetch('./earth.json')).json();
  const { groups, places, events } = {
    groups: {
      macOS: { California: 1 },
      Chrome: { Querétaro: 3, Oregon: 2, 'D.C.': 4, Quebec: 2, Virginia: 2, 'New Jersey': 1, California: 3 },
      'Node.js': { Ontario: 1 },
      Discord: { Ontario: 2 },
      Codex: { 'New Jersey': 16 },
    },
    places: {
      California: [35.2627, -119.255],
      Querétaro: [20.6078, -100.186],
      Oregon: [44.7746, -122.615],
      'D.C.': [38.9, -76.9853],
      Quebec: [46.0703, -72.8112],
      Virginia: [38.1979, -77.5878],
      'New Jersey': [40.5174, -74.3996],
      Ontario: [44.0842, -79.4248],
    },
    events: {
      labels: [
        'head',
        'cat',
        'ls',
        'zsh',
        'sed',
        'rg',
        'git',
        'git',
        'sh',
        'tail',
        'bash',
        'arp',
        'env',
        'jq',
        'node',
        'sleep',
        'grep',
        'mkdir',
        'cp',
        'sqlite3',
        'python3',
        'python3.9',
        'Python',
      ],
      seq: [
        0, 1, 0, 1, 0, 2, 0, 3, 3, 4, 4, 0, 0, 2, 1, 5, 6, 0, 7, 8, 4, 9, 10, 11, 12, 13, 0, 14, 14, 14, 15, 3,
        3, 0, 5, 16, 4, 4, 5, 0, 0, 0, 0, 2, 12, 13, 0, 14, 14, 14, 15, 3, 3, 17, 18, 19, 0, 1, 8, 10, 12, 20,
        21, 22,
      ],
    },
  };
  const apps = Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  const canvas = mapPanel.querySelector('canvas'),
    shield = root.querySelector('.fc-brand img');
  const pi = Math.PI,
    deg = pi / 180,
    cyan = '#71e6ff',
    gold = '#ffcf6a',
    white = '#f6fcff';
  const circle = (c, x, y, r, f) => {
    c.fillStyle = f;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * pi);
    c.fill();
  };
  const glow = (c, x, y, r, col) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + '00');
    circle(c, x, y, r, g);
  };
  function label(c, str, x, y, size = 15, color = white, weight = 570, align = 'left') {
    c.font = weight + ' ' + size + 'px -apple-system,BlinkMacSystemFont,sans-serif';
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.fillStyle = color;
    c.fillText(str, x, y);
  }
  function bg(c, h) {
    c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createRadialGradient(0, 0, 10, 0, 0, 665);
    g.addColorStop(0, '#143654');
    g.addColorStop(1, '#061123');
    c.fillStyle = g;
    c.fillRect(0, 0, 640, h);
    for (let i = 19; i < 638; i += 33) for (let j = 49; j < h - 49; j += 33) circle(c, i, j, 0.9, '#d6efff38');
    c.fillStyle = '#e8f5ff38';
    c.fillRect(16, h - 47, 608, 1);
    if (shield.naturalWidth) c.drawImage(shield, 594, h - 40, 34, 34);
  }
  const eventCanvases = [...document.querySelectorAll('.fc-event')],
    controls = [...document.querySelectorAll('.fc-spin')];
  const { labels, seq } = events;
  const pts = labels.map((s, i) => {
    const k = ((i + 1) * 37) % 96;
    return [35 + (k % 16) * 38, 50 + Math.floor(k / 16) * 34];
  });
  const paths = seq.map((id, i) => {
    if (!i) return null;
    const [a, b] = pts[seq[i - 1]],
      [x, y] = pts[id],
      d = Math.hypot(x - a, y - b),
      bend = Math.min(110, 0.18 * d + 14) * (i % 2 ? -1 : 1);
    const u = ((y - b) * bend) / (d || 1),
      v = ((x - a) * bend) / (d || 1),
      bound = (t) => Math.min(231, Math.max(39, t));
    const [x1, y1, x2, y2] = d
      ? [
          a + 0.26 * (x - a) - u,
          bound(b + 0.26 * (y - b) + v),
          a + 0.72 * (x - a) - 0.82 * u,
          bound(b + 0.72 * (y - b) + 0.82 * v),
        ]
      : [x - 25, bound(y + 28), x + 25, bound(y + 28)];
    const point = (t) => {
      const q = 1 - t;
      return [
        a * q * q * q + 3 * x1 * q * q * t + 3 * x2 * q * t * t + x * t * t * t,
        b * q * q * q + 3 * y1 * q * q * t + 3 * y2 * q * t * t + y * t * t * t,
      ];
    };
    const arc = new Path2D();
    arc.moveTo(a, b);
    arc.bezierCurveTo(x1, y1, x2, y2, x, y);
    return { arc, point };
  });
  // Play the captured sequence at a readable pace. Keep every program in a stable position.
  function drawEvents(time) {
    const stage = eventCanvases[1].offsetWidth ? eventCanvases[1] : eventCanvases[0];
    const c = stage.getContext('2d');
    const pos = Math.min(seq.length - 1, (time / 0.62) % (seq.length + 1)),
      index = Math.floor(pos);
    const t = Math.max(0, (pos - index - 0.26) / 0.74),
      next = paths[index + 1];
    bg(c, 295);
    for (const [x, y] of [
      [21, 16],
      [31, 18],
      [27, 26],
    ])
      circle(c, x, y, 2.2, white);
    label(c, 'Program starts', 45, 22, 16, white, 690);
    label(c, labels.length + ' programs  ·  ' + seq.length + ' starts', 621, 22, 15, '#d8e6ef', 540, 'right');
    c.lineCap = 'round';
    for (let i = 1; i < seq.length; i++) {
      const age = pos - i;
      c.strokeStyle = i > index ? '#69deff38' : '#69deff58';
      c.lineWidth = 0.9;
      c.stroke(paths[i].arc);
      if (age >= 0 && age < 4) {
        c.strokeStyle = 'rgba(105,222,255,' + 0.75 * (1 - age / 4) + ')';
        c.lineWidth = 2;
        c.stroke(paths[i].arc);
      }
    }
    const last = seq[index];
    if (next && t > 0) {
      c.beginPath();
      c.moveTo(...pts[last]);
      for (let j = 1; j <= 38; j++) c.lineTo(...next.point((t * j) / 38));
      c.strokeStyle = '#70e7ff45';
      c.lineWidth = 7;
      c.stroke();
      c.strokeStyle = '#88eaff';
      c.lineWidth = 2.1;
      c.stroke();
    }
    pts.forEach(([x, y], i) => {
      const f = i === last ? gold : cyan;
      glow(c, x, y, 13, f + '9a');
      circle(c, x, y, 3 + 0.38 * Math.log2(seq.filter((n) => n === i).length), i === last ? white : f);
      if (i === last) {
        c.strokeStyle = gold;
        c.lineWidth = 1.6;
        c.beginPath();
        c.arc(x, y, 8 + 2 * Math.sin(pi * t), 0, pi * 2);
        c.stroke();
      }
      label(c, labels[i].slice(0, 4), x, y + 13, 11, i === last ? gold : white, 620, 'center');
    });
    const [px, py] = next ? next.point(t) : pts[last];
    glow(c, px, py, 18, '#ffbe55de');
    circle(c, px, py, 4.6, gold);
    circle(c, px, py, 2.7, white);
    circle(c, 20, 272, 4, gold);
    label(c, labels[last], 34, 272, 15, white, 660);
    label(c, 'Start ' + (index + 1) + ' of ' + seq.length, 131, 272, 14, '#d3e7ff', 520);
    c.fillStyle = '#ffffff26';
    c.fillRect(251, 270, 174, 3);
    c.fillStyle = cyan;
    c.fillRect(251, 270, (174 * (1 + pos)) / seq.length, 3);
    if (stage === eventCanvases[0]) label(c, 'Mac mini', 579, 272, 14, '#c2d4e3', 530, 'right');
  }
  // Precompute the orthographic projection once. Turning the globe only shifts longitude.
  const surface = (w, h) =>
    Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d');
  const W = 2160,
    H = W / 2,
    tex = surface(W, H);
  tex.scale(W / 1000, H / 500);
  tex.fillStyle = '#000';
  tex.fillRect(0, 0, 1000, 500);
  const land = new Path2D(landPath);
  tex.fillStyle = '#878787';
  tex.fill(land, 'evenodd');
  tex.lineWidth = 0.62;
  tex.strokeStyle = '#edfaff';
  tex.stroke(land);
  tex.fillStyle = '#000';
  tex.fill(new Path2D(lakePath), 'evenodd');
  const pix = tex.getImageData(0, 0, W, H).data;
  const N = 496,
    earth = surface(N, N),
    img = earth.createImageData(N, N),
    data = img.data;
  const tilt = 31 * deg,
    st = Math.sin(tilt),
    ct = Math.cos(tilt);
  const uv = new Int32Array(N * N),
    shine = new Float32Array(N * N),
    rim = new Float32Array(N * N),
    texels = new Uint8Array(W * H);
  for (let j = 0; j < H; j++) {
    let cols = Math.round(390 * Math.sin((pi * (j + 0.5)) / H));
    for (let i = 0; i < W; i++) {
      const val = pix[(j * W + i) * 4];
      const dot =
        Math.abs(((((i + 0.5) * cols) / W) % 1) - 0.5) < 0.146 &&
        Math.abs(((((j + 0.5) * 195) / H) % 1) - 0.5) < 0.146;
      const line = i % 90 < 1 || j % 90 < 1;
      texels[j * W + i] = Math.min(255, val * 0.8 + (dot && val > 80 ? 48 : 0) + (line ? 38 : 0));
    }
  }
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const k = j * N + i,
        x = (2 * (i + 0.5)) / N - 1,
        y = 1 - (2 * (j + 0.5)) / N,
        q = 1 - x * x - y * y;
      if (q <= 0) continue;
      const z = Math.sqrt(q),
        lat = Math.asin(y * ct + z * st),
        lon = Math.atan2(x, z * ct - y * st);
      uv[k] =
        Math.min(H - 1, Math.floor(H * (0.5 - lat / pi))) * W + (Math.floor(W * (0.5 + lon / (2 * pi))) % W);
      shine[k] = 0.49 + 0.68 * Math.max(0, Math.min(1, 0.62 * z - 0.46 * x + 0.49 * y));
      rim[k] = (0.69 * Math.pow(1 - z, 3.4) + 0.11 * (1 - z)) * (0.88 + 0.2 * y - 0.19 * x) * 255;
      data[4 * k + 3] = Math.min(255, q * N * 80);
    }
  function globe(angle) {
    const off = (((((angle % 360) + 360) % 360) * W) / 360) | 0;
    for (let k = 0; k < N * N; k++) {
      const sun = shine[k];
      if (!sun) continue;
      let p = uv[k];
      const v = texels[p + off - ((p % W) + off >= W ? W : 0)];
      const a = Math.min(1, v / 106),
        b = Math.max(0, v - 106),
        r = rim[k],
        i = k * 4;
      data[i] = (9 + 12 * a + b * 0.65) * sun + r * 0.45;
      data[i + 1] = (41 + 55 * a + b * 0.85) * sun + r;
      data[i + 2] = (73 + 65 * a + b * 0.85) * sun + r * 1.34;
    }
    earth.putImageData(img, 0, 0);
  }
  const c = canvas.getContext('2d'),
    X = 432,
    Y = 166,
    R = 121;
  function draw(angle, t) {
    bg(c, 340);
    c.strokeStyle = white;
    c.lineWidth = 1.3;
    c.beginPath();
    c.arc(24, 21, 7, 0, pi * 2);
    c.moveTo(17, 21);
    c.lineTo(31, 21);
    c.ellipse(24, 21, 3, 7, 0, 0, pi * 2);
    c.stroke();
    label(c, 'Network connections', 41, 22, 16, white, 680);
    label(c, '37 paths  ·  5 sources  ·  8 regions', 621, 22, 15, '#cbddeb', 520, 'right');
    const pins = Object.entries(places).map(([name, [la, lo]]) => {
      const a = la * deg,
        b = (lo - angle) * deg,
        v = Math.cos(a) * Math.cos(b);
      return {
        name,
        x: X + R * Math.cos(a) * Math.sin(b),
        y: Y + R * (v * st - Math.sin(a) * ct),
        z: Math.sin(a) * st + v * ct,
      };
    });
    const path = (i, p, n, front) => {
      const x = 181,
        y = 64 + 49 * i,
        dx = p.x - x,
        dy = p.y - y;
      const h = 35 + ((n * 17 + i * 7) % 50);
      c.strokeStyle = front ? '#65dfff92' : '#65dfff45';
      c.lineWidth = 1.25;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + dx * 0.43, Math.max(36, y + dy * 0.5 - h), p.x, p.y);
      c.stroke();
      const u = (t * 0.23 + 0.131 * n + 0.237 * i) % 1,
        s = 1 - u;
      const a = x + dx * (0.86 * s * u + u * u),
        b = y * s * s + 2 * s * u * Math.max(36, y + dy * 0.5 - h) + p.y * u * u;
      glow(c, a, b, 9, cyan + 'bf');
      circle(c, a, b, 1.9, white);
    };
    function trails(front) {
      apps.forEach(([, routes], i) =>
        pins.forEach((p, n) => {
          if (routes[p.name] && p.z > 0 === front) path(i, p, n, front);
        }),
      );
    }
    trails(false);
    glow(c, X, Y, R + 25, '#30ceff9b');
    globe(angle);
    c.shadowColor = '#24cfff9c';
    c.shadowBlur = 31;
    c.drawImage(earth.canvas, X - R, Y - R, R * 2, R * 2);
    c.shadowBlur = 0;
    trails(true);
    apps.forEach(([name, routes], i) => {
      const y = 64 + 49 * i;
      label(c, name, 17, y, 16, white, 570);
      label(
        c,
        Object.values(routes).reduce((a, b) => a + b, 0),
        161,
        y,
        16,
        cyan,
        540,
        'right',
      );
      glow(c, 181, y, 15, cyan + 'cc');
      circle(c, 181, y, 3.5, white);
    });
    const offsets = {
      California: [-19, 18],
      Oregon: [-23, -20],
      Ontario: [7, -49],
      Quebec: [42, -23],
      'New Jersey': [54, 7],
      Querétaro: [2, 33],
    };
    for (const p of pins) {
      if (p.z <= 0) continue;
      glow(c, p.x, p.y, 14, '#5be4ffcf');
      circle(c, p.x, p.y, 5, cyan);
      circle(c, p.x, p.y, 2.8, white);
    }
    const occupied = [];
    for (const [name, [ox, oy]] of Object.entries(offsets)) {
      const p = pins.find((p) => p.name === name);
      if (!p || p.z < 0.15) continue;
      const w = name.length * 7.1 + 19,
        x = Math.max(198, Math.min(630 - w, p.x + ox - (ox < 0 ? w : 0))),
        y = Math.min(270, Math.max(50, p.y + oy));
      if (occupied.some(([a, b, d]) => Math.abs(b - y) < 25 && x < a + d + 4 && a < x + w + 4)) continue;
      occupied.push([x, y, w]);
      c.strokeStyle = '#8de8fcaa';
      c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(p.x, p.y);
      c.lineTo(x + w / 2, y);
      c.stroke();
      c.fillStyle = '#051226e8';
      c.beginPath();
      c.roundRect(x, y - 11, w, 22, 6);
      c.fill();
      label(c, name, x + w / 2, y, 13, white, 580, 'center');
    }
    circle(c, 20, 315, 3.6, cyan);
    label(c, 'Mac mini  ·  Drag to rotate', 33, 315, 15, '#d4e3f3', 530);
  }
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches,
    phase = 0,
    offset = -97,
    drag = null,
    last = 0;
  const angle = () => offset + 35 * Math.sin(phase * 0.19);
  function paint() {
    if (mapPanel.offsetWidth && (!dialog.open || dialog.contains(mapPanel))) draw(angle(), phase);
    if (!dialog.open || eventCanvases[1].offsetWidth) drawEvents(phase);
  }
  const update = () => {
    controls.forEach((btn) => {
      btn.textContent = paused ? 'Play' : 'Pause';
      btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'Play both maps' : 'Pause both maps');
    });
    paint();
  };
  const dialog = document.querySelector('dialog');
  let inView = true;
  new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
  }).observe(root.querySelector('.fc-gallery'));
  new MutationObserver(paint).observe(dialog, {
    subtree: true,
    attributes: true,
    attributeFilter: ['hidden', 'open'],
  });
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  motion.addEventListener('change', () => {
    paused = motion.matches;
    update();
  });

  function tick(now) {
    if (
      !paused &&
      !drag &&
      now - last >= 33 &&
      document.visibilityState !== 'hidden' &&
      (dialog.open ? !!dialog.querySelector('figure:not([hidden]) canvas') : inView)
    ) {
      phase += Math.min(0.08, (now - last) / 1000);
      last = now;
      paint();
    }
    requestAnimationFrame(tick);
  }
  controls.forEach(
    (btn) =>
      (btn.onclick = () => {
        paused = !paused;
        update();
      }),
  );
  canvas.onpointerdown = (e) => {
    drag = { x: e.clientX, offset };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    offset = drag.offset - ((e.clientX - drag.x) * 210) / canvas.clientWidth;
    draw(angle(), phase);
  };
  canvas.onlostpointercapture = () => {
    drag = null;
  };
  canvas.onpointerup = (e) => {
    if (drag && Math.abs(e.clientX - drag.x) < 5 && mapPanel.closest('#fc-globe-slot'))
      root.querySelector('.fc-map-caption').click();
    drag = null;
  };
  document.querySelector('.fc-gallery').hidden = false;
  document.querySelector('#fallback').hidden = true;
  update();
  shield
    .decode()
    .then(paint)
    .catch(() => {});
  requestAnimationFrame(tick);
}
startReplay().catch(() => {
  document.querySelector('.fc-gallery').hidden = true;
  document.querySelector('#fallback').hidden = false;
});
