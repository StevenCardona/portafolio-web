/* The night studio: one picture, three live monitors and a camera. Used by the home hero and by every project page.
   Everything is measured in the pixels of the picture. */
window.createStudio = (() => {
  const SCENE = { width: 2576, height: 1446 };
  const MONITOR = { x: 1264, y: 851, width: 950, height: 288 };
  const TARGETS = {
    left: { x: 575, y: 846, width: 277, height: 460 },
    assistant: { x: 890, y: 852, width: 240, height: 300 },
    right: { x: 2016, y: 905, width: 456, height: 288 },
  };
  const CORNERS = {
    left: [[433, 616], [712, 608], [719, 1052], [436, 1082]],
    right: [[1786, 755], [2248, 775], [2245, 1053], [1785, 1012]],
  };
  const isSmall = () => innerWidth <= 860;

  /* Projects a flat rectangle onto the four corners of a monitor in the picture */
  function fitToCorners(element, width, height, corners) {
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = corners;
    const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
    const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    const base = dx1 * dy2 - dx2 * dy1;
    const g = (dx3 * dy2 - dx2 * dy3) / base, h = (dx1 * dy3 - dx3 * dy1) / base;
    const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
    element.style.transform = `matrix3d(${a / width},${d / width},0,${g / width},${b / height},${e / height},0,${h / height},0,0,1,0,${x0},${y0},0,1)`;
  }

  /* stops: what the camera visits before it enters the main monitor.
     { target, large: [width, height], small: [width, height], shift, drop }
     The pair is the share of the window the monitor may fill. shift (smallShift on phones) moves it aside and drop moves it up to leave room for a caption. */
  return (stops) => {
    const find = (selector) => document.querySelector(selector);
    const scene = find('.hero-scene'), stage = find('.stage'), person = find('.stage-person'), showcase = find('.showcase');
    const camera = { position: 0 };
    let shots = [], view = { width: 0, height: 0 };

    function measure() {
      view = { width: scene.clientWidth, height: scene.clientHeight };
      ['left', 'right'].forEach((side) => {
        const screen = find(`.screen-${side}`);
        fitToCorners(screen, screen.offsetWidth, screen.offsetHeight, CORNERS[side]);
      });
      const small = isSmall();
      const cover = Math.max(view.width / SCENE.width, view.height / SCENE.height);
      const inside = Math.max(view.width / MONITOR.width, view.height / MONITOR.height);
      const clamp = (value, half, size) => Math.min(size - half, Math.max(half, value));
      const shot = (scale, x, y) => ({ scale, x: clamp(x, view.width / 2 / scale, SCENE.width), y: clamp(y, view.height / 2 / scale, SCENE.height) });

      const details = stops.map(({ target, large, small: narrow, shift = 0, smallShift = 0, drop = 0 }) => {
        const box = TARGETS[target];
        const [widthShare, heightShare] = small ? narrow : large;
        const scale = Math.max(cover, Math.min((view.width * widthShare) / box.width, (view.height * heightShare) / box.height));
        return shot(scale, box.x - ((small ? smallShift : shift) * view.width) / scale, box.y + (small ? (drop * view.height) / scale : 0));
      });
      shots = [shot(cover, small ? MONITOR.x : SCENE.width / 2, SCENE.height / 2), ...details, { scale: inside, x: MONITOR.x, y: MONITOR.y }];

      /* The showcase is laid out at its final size, so it is sharp when the monitor fills the window */
      showcase.style.width = `${view.width}px`;
      showcase.style.height = `${view.height}px`;
      showcase.style.transform = `translate(${MONITOR.x - view.width / 2 / inside}px, ${MONITOR.y - view.height / 2 / inside}px) scale(${1 / inside})`;
      const side = (MONITOR.width - view.width / inside) / 2 - 24;
      document.querySelectorAll('.panel').forEach((panel) => { panel.style.width = `${Math.max(200, Math.min(250, side))}px`; });
      place();
    }

    function place() {
      const index = Math.min(shots.length - 2, Math.floor(camera.position));
      const progress = camera.position - index;
      const from = shots[index], to = shots[index + 1];
      const scale = from.scale * (to.scale / from.scale) ** progress;
      const isZoom = Math.abs(to.scale / from.scale - 1) > 0.15;
      const share = isZoom ? (1 / from.scale - 1 / scale) / (1 / from.scale - 1 / to.scale) : progress;
      const x = from.x + (to.x - from.x) * share, y = from.y + (to.y - from.y) * share;
      stage.style.transform = `translate3d(${view.width / 2 - x * scale}px, ${view.height / 2 - y * scale}px, 0) scale(${scale})`;
      /* The person is closer to the camera: grows faster and leaves the frame before we enter the monitor */
      const closeness = Math.min(1, camera.position);
      const exit = Math.max(0, camera.position - stops.length);
      person.style.transform = `scale(${1 + closeness * 0.1 + exit * 1.1}) translateY(${exit * 14}%)`;
      person.style.opacity = String(Math.max(0, 1 - exit * 2.1));
    }

    measure();
    return { camera, measure, place, isSmall };
  };
})();
