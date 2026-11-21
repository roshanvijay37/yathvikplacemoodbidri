// The /virtual-tour/ viewer: one Pannellum panorama per scene in content.js
// `tour`, switched by the buttons under it. Only loaded once a scene exists.
/* global pannellum */

const host = document.getElementById('tour');
const scenes = JSON.parse(host.dataset.scenes);
const buttons = [...document.querySelectorAll('#tour-scenes [data-scene]')];

const viewer = pannellum.viewer('tour', {
  default: { firstScene: scenes[0].id, autoLoad: true, sceneFadeDuration: 800 },
  showControls: true,
  compass: false,
  autoRotate: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : -2,
  autoRotateInactivityDelay: 4000,
  orientationOnByDefault: false,
  scenes: Object.fromEntries(scenes.map((s) => [s.id, { title: s.title, type: 'equirectangular', panorama: s.image, hfov: 100 }])),
});

const mark = (id) => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scene === id)));
buttons.forEach((b) => b.addEventListener('click', () => { viewer.loadScene(b.dataset.scene); mark(b.dataset.scene); }));
viewer.on('scenechange', mark);
