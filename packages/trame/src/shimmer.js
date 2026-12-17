/* Trame: dither shimmer for skeletons (.sk).
   A soft diagonal wave, bent by two slow sine terms so its front undulates, is thresholded by a 4×4 Bayer matrix:
   the pixels never move, only their density does. The field is periodic in x, y and time, so the 256px tile repeats
   without a seam and the frames loop. Frames are rendered once, then the current one is handed to each skeleton
   as its mask (--skimg) about ten times a second, which keeps the motion stepped like the rest of the kit. */
(function () {
  'use strict';
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var N = 128, FRAMES = 60, STEP = 100, TAU = Math.PI * 2;
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  var small = document.createElement('canvas'), big = document.createElement('canvas');
  small.width = small.height = N; big.width = big.height = N * 4;
  var sc = small.getContext('2d'), bc = big.getContext('2d'), frames = [], k = 0;
  if (!sc || !bc) return;
  bc.imageSmoothingEnabled = false;

  function build(f) {
    var t = f / FRAMES, img = sc.createImageData(N, N), d = img.data, x, y, p, v;
    for (y = 0; y < N; y++) {
      for (x = 0; x < N; x++) {
        p = (x + y) / N - t + 0.11 * Math.sin(TAU * ((x - y) / N + t)) + 0.05 * Math.sin(TAU * (2 * y / N - t));
        p -= Math.floor(p);
        v = 1 - Math.abs(p - 0.5) / 0.26;                 /* a bump centred on the crest */
        v = v > 0 ? v * v * (3 - 2 * v) * 0.62 : 0;       /* eased, and never a solid fill */
        d[(y * N + x) * 4 + 3] = v > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16 ? 255 : 0;
      }
    }
    sc.putImageData(img, 0, 0);
    bc.clearRect(0, 0, big.width, big.height);
    bc.drawImage(small, 0, 0, big.width, big.height);
    return 'url(' + big.toDataURL('image/png') + ')';
  }
  function paint() {
    if (document.hidden || !frames.length) return;
    var list = document.querySelectorAll('.sk'), i;
    if (!list.length) return;
    for (i = 0; i < list.length; i++) list[i].style.setProperty('--skimg', frames[k % frames.length]);
    k++;
  }
  /* frames are built a few at a time so the page stays responsive, then the loop starts */
  function gen() {
    var stop = Math.min(FRAMES, frames.length + 4);
    try { while (frames.length < stop) frames.push(build(frames.length)); } catch (e) { return; }
    if (frames.length < FRAMES) { if (frames.length === 4) paint(); setTimeout(gen, 0); }
    else { k = 0; setInterval(paint, STEP); }
  }
  setTimeout(gen, 60);
})();
