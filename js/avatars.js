// The driver badges share a keyline and a 64-unit drawing grid.
const navy = '#202635';
const white = '#fff8e8';
const apricot = '#ffb182';
const base = (d, fill) => '<path d="' + d + '" fill="' + fill + '"/>';
const line = d => base(d, 'none');
const eyes = (y = 33) => '<g stroke="none" fill="' + navy + '"><circle cx="25" cy="' + y + '" r="2"/><circle cx="39" cy="' + y + '" r="2"/></g>';
const face = (d, color) => base(d, color);
const icons = {
  helmet: () => base('M9 35C9 21 17 10 31 9c15-1 24 10 25 23l-4 12 2 6-18 7-20-6z', '#f3493d') + base('M13 28c12-4 26-6 42-4l1 9-5 8-21 2-11-6z', navy) + base('m32 27 17-1-9 7-11 1z', '#86c8e0') + line('m38 49 10-3m-26-6-5-2') + base('m24 12 7-2-6 12-6 1z', '#ffd054'),
  driver: () => base('M10 61c0-10 11-18 22-18s22 8 22 18', '#316eac') + base('m21 48 11 9 11-9-4-5H25z', white) + base('M15 29c0-12 7-20 17-20s17 8 17 20v5c0 12-9 19-17 19s-17-7-17-19z', apricot) + base('M12 32v-7c0-12 8-19 20-19s20 8 20 20v8l-7 2-2-13-23 1-2 11z', '#397cbb') + base('m24 9 9-2-3 12h-8z', '#ffd054') + eyes(33) + line('M27 43q5 4 10-1'),
  dinosaur: () => base('m11 31-5-7 8-1-1-10 9 3 4-10 7 8 9-5 2 10z', '#f69a40') + face('M13 51c-6-10-6-24 1-31 5-7 17-10 27-5l6 13c10 1 13 6 10 14-3 8-10 12-24 12l-5 4z','#80ba70') + base('m35 46 15-4-3 8-5-3-4 5z',white) + '<circle cx="32" cy="27" r="3"/><circle cx="49" cy="34" r="1.2"/>' + line('m14 37 4-2m-4 7 4-2'),
  robot: () => line('M32 16V8') + '<circle cx="32" cy="7" r="4" fill="#f48251"/>' + base('M15 26h-6v15h6m33-15h7v15h-7z','#e9ab49') + '<rect x="14" y="17" width="36" height="35" rx="7" fill="#80bec7"/><rect x="19" y="24" width="26" height="14" rx="5" fill="' + navy + '"/><g fill="#ffe780" stroke="none"><circle cx="26" cy="31" r="2.7"/><circle cx="38" cy="31" r="2.7"/></g>' + line('m25 44 14 0m-12 8-2 5h14l-2-5'),
  fox: () => face('M9 10l17 9q6-2 13 0l16-9-1 22 4 8-13 7-13 11-15-10-11-8 5-9z','#eb8951') + base('m13 16 8 6-7 6zm37 0-6 7 7 4z','#713f3c') + base('M7 39q16-3 25 10 9-13 25-10L33 57h-2z',white) + eyes(34) + base('m28 45 8 0-4 5z',navy),
  astronaut: () => base('m18 47-7 11h42l-7-11z', '#b8cbd3') + base('M9 30C9 17 19 8 32 8s23 10 23 22v7c0 12-11 17-23 17S9 48 9 37z',white) + base('M15 32c0-10 7-17 18-17s17 7 17 16v5c0 7-9 11-18 11s-17-4-17-10z', '#475f85') + base('m21 29 7-8 8-1-13 13z','#b0deec') + line('M15 45h5m19 5h6') + '<circle cx="44" cy="35" r="2" fill="#f2bc53"/>',
  shark: () => face('M7 38c3-10 9-16 17-20l-2-11 15 9c8 1 15 8 20 15l-2 9-14 13-13 4-9-9-12-4z','#76acbe') + base('M11 40q20 5 44-9l1 7-16 15-12 4z',white) + base('m15 37 8 2-4 5zm10 1 8-1-4 7zm10-2 8-3-2 7z',white) + '<circle cx="43" cy="25" r="2.7"/>' + line('m15 31 3 3m1-6 4 4'),
  dragon: () => base('m12 33-6-15 13 3-1-14 10 10 12-9 0 11 13-4-5 15z','#e5a148') + face('M12 41c-2-12 3-20 12-24l16 3 4 13 12 2-1 10-15 8-16 3z','#99ad64') + base('m17 29-9-3 4 12 8-4z','#e2b15d') + '<circle cx="35" cy="27" r="2.8"/><circle cx="49" cy="39" r="1.6"/>' + line('M33 47q7 1 13-3') + base('m37 47 5-1-3 6z',white),
  panda: () => '<circle cx="16" cy="18" r="9" fill="' + navy + '"/><circle cx="48" cy="18" r="9" fill="' + navy + '"/>' + face('M10 34c0-12 9-21 22-21s22 9 22 21c2 13-8 21-22 21s-24-8-22-21z',white) + base('M18 31c2-6 10-7 11-1l-3 8c-6 5-12-1-8-7zm28 0c-2-6-10-7-11-1l3 8c6 5 12-1 8-7z',navy) + '<g fill="#fff" stroke="none"><circle cx="25" cy="31" r="1.8"/><circle cx="39" cy="31" r="1.8"/></g>' + base('m27 41 10 0-5 5z',navy) + line('M26 47q3 3 6-1 4 4 7 0'),
  tiger: () => '<circle cx="15" cy="18" r="8" fill="#fbac4c"/><circle cx="49" cy="18" r="8" fill="#fbac4c"/>' + face('M10 34c0-12 8-20 22-20s22 8 22 20l-3 12-12 8-7 3-10-4-8-7z','#fbac4c') + base('m26 15 4 9 2-8 4 8 3-9zm-15 13 9 4-10 0zm42 0-9 4 10 0z',navy) + base('M18 42q7-6 14-1 7-5 14 1l-5 9-9 5-10-5z',white) + eyes(34) + base('m28 39 8 0-4 5z',navy) + line('m12 39 6 1m29 0 6-1'),
  cat: () => face('m11 31 1-20 15 9h11l14-9 1 23c3 10-8 21-21 21S8 45 11 31z','#ac91c6') + base('m16 18 7 5-8 4zm32 0-7 5 8 4z','#efd3cb') + eyes(34) + base('m28 40 8 0-4 4z','#d68b98') + line('m18 38-10-2m10 7-11 1m39-6 10-2m-10 7 11 1M26 46q3 3 6-2 3 5 6 2'),
  falcon: () => face('m10 24 9-8 17-6 14 6 6 10-5 2 3 6-12 13-16 9-8-5-9 1 6-10-7-1 6-10-6 1z','#ab927b') + base('m16 31 10-7 16 2 11 5-9 12-18 12-6-6 7-7-8 0 7-9z',white) + base('m40 29 12-2 6 8-10 1-7 7 2-9z','#f6bd4d') + '<circle cx="37" cy="26" r="2.6"/>' + line('m28 23 14 0'),
};

export const avatarLabels = { helmet: 'Rocket helmet', driver: 'Racing driver', dinosaur: 'Dino', robot: 'Robot', fox: 'Fox', astronaut: 'Astronaut', shark: 'Shark', dragon: 'Dragon', panda: 'Panda', tiger: 'Tiger', cat: 'Cat', falcon: 'Falcon' };

export function avatar(profile) {
  const id = Object.hasOwn(icons, profile.avatar) ? profile.avatar : 'helmet';
  const color = /^#[0-9a-f]{6}$/i.test(profile.color) ? profile.color : '#E63238';
  const stripes = 'M0 55 55 0h9v12L12 64H0zm29 9 35-35v6L35 64z';
  const checks = Array.from({length:32}, (_, i) => {
    const row = Math.floor(i / 4);
    return 'M' + (16 * (i % 4) + 8 * (row % 2)) + ' ' + row * 8 + 'h8v8h-8z';
  }).join('');
  const pattern = profile.appearance === 'checks' ? checks : stripes;
  const decoration = profile.appearance === 'plain' ? '' : '<path d="' + pattern + '" fill="#fff" opacity=".2"/>';
  return '<svg class="driver-badge" viewBox="0 0 64 64" role="img" aria-label="' + avatarLabels[id] + ' badge" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="13" fill="' + color + '"/>' + decoration + '<g fill="' + navy + '" stroke="' + navy + '" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' + icons[id]() + '</g></svg>';
}
