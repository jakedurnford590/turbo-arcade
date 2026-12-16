const paths = {
  home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
  garage:'<path d="M3 21V7l9-4 9 4v14M6 21V10h12v11M7 14h10M7 18h10"/>',
  trophy:'<path d="M7 3h10v5c0 4-2 7-5 7s-5-3-5-7zM7 5H3v2q0 5 6 5m8-7h4v2q0 5-6 5m-3 3v5m-5 1h10"/>',
  settings:'<path d="m9 4 1-2h4l1 2 2 1 2-.2 2 3.4-1.2 1.7v3l1.2 1.9-2 3.4-2-.2-2 1-1 2h-4l-1-2-2-1-2 .2-2-3.4L4 13V10L3 8.2l2-3.4 2 .2z"/><circle cx="12" cy="11.5" r="3"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back:'<path d="M20 12H5m6-6-6 6 6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  switch:'<path d="M3 8h17l-4-4m5 12H4l4 4"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  flag:'<path d="m4 21 2-18m0 2c5-5 9 5 16-1l-2 10c-6 5-9-5-15-1"/>',
  bolt:'<path d="m14 2-11 12h8l-1 8L21 9h-8z"/>',
  check:'<path d="m4 12 5 5L21 5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 7 0 0 1 16 0v2"/>',
  coin:'<circle cx="12" cy="12" r="9"/><path d="m13 6-5 7h4l-1 5 6-8h-5z"/>'
};
export const icon = (name,size=20) => '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';

