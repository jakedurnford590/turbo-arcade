import {CARS} from './catalog.js';
// Silhouette, glasshouse and livery are independent of speed and price.
const bodies=[
  ['M-12-4Q-5-6 6-4L12-2V2L6 4Q-5 6-12 4Z','#ffe3a3','twin'],
  ['M-12-3L-8-5 5-4 12-2V2L5 4-8 5-12 3Z','#ffd456','bolt'],
  ['M-11-5H7L12-3V3L7 5H-11Z','#272e2a','scoop'],
  ['M-12-4H3L7-5 12-3V3L7 5 3 4H-12Z','#43352c','bed'],
  ['M-12-4L-7-5 7-4 12-1V2L5 4-12 4Z','#f4a9ca','edge'],
  ['M-9-5H4L10-3 12 0 9 4-8 5-11 2Z','#e7eac9','twin'],
  ['M-12-3L-9-5-2-3 6-4 13 0 6 4-2 3-9 5-12 3Z','#efc1ff','edge'],
  ['M-10-4H5L10-3V3L5 4H-10Z','#aceafa','bed'],
  ['M-12-4L-8-5 0-3 8-4 12-2V2L8 4 0 3-8 5-12 4Z','#fff2c5','scoop'],
  ['M-13-4L-5-3 4-5 13 0 4 5-5 3-13 4Z','#abffff','edge'],
  ['M-12-2Q-9-6-3-5L7-3 13 0 7 3-3 5Q-9 6-12 2Z','#99e9ff','twin'],
  ['M-13 0L-9-5-2-3 9-5 13-2 8 0 13 2 9 5-2 3-9 5Z','#ffe367','bolt']
];
export function sprite(id){
  const n=CARS.findIndex(c=>c.id===id),[body,accent,trim]=bodies[n];
  const marks={twin:'M-11-2H10M-11 2H10',bolt:'m-10 2 7-3-1 2 11-3',edge:'M-9-4 1-2 9-3M-9 4 1 2 9 3',scoop:'M3-1H9M3 1H9',bed:'M-10-3h5v6h-5z'};
  return '<g data-model="'+id+'"><path d="M-9-4h5m8 0h4M-9 4h5m8 0h4" stroke="#171a20" stroke-width="'+(n===7?4:2.8)+'"/><path d="'+body+'" fill="'+CARS[n].color+'" stroke="#202831" stroke-width=".8"/><path d="'+marks[trim]+'" fill="none" stroke="'+accent+'" stroke-width="1.1"/><path d="M-4-2.8 1-3 4-2v4L1 3-4 2.8Z" fill="#224054" stroke="#a9d2db" stroke-width=".6"/><path d="m9-2 2 .6m-2 3.4 2-.6" stroke="#fff9c7"/></g>';
}
