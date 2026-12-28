/**
 * icons.js — 本地手绘线性图标集（24×24，stroke=currentColor）。
 * 均为本项目原创几何路径；Tesla “T” 标识仅用于界面示意，商标归权利人所有。
 */
import { cnIcons } from './cn-icons.js';
const P = {
  // brand / chevrons
  tesla: '<path d="M3 5.6c2.9-2.2 5.9-2.3 9-.6 3.1-1.7 6.1-1.6 9 .6-2.1-.4-3.9-.2-5.5.7-.7.4-1.4 1-2.1 1.8-.5.6-1.1 1-1.4 1.5-.3-.5-.9-.9-1.4-1.5-.7-.8-1.4-1.4-2.1-1.8-1.6-.9-3.4-1.1-5.5-.7Z" fill="currentColor" stroke="none"/><path d="M10.2 9.5c1.2-.6 2.4-.6 3.6 0l-1.8 3.1-1.8-3.1Z" fill="currentColor" stroke="none"/><path d="M10.5 13.4h3l-.7 6.2c-.2 1.7-1.4 1.7-1.6 0l-.7-6.2Z" fill="currentColor" stroke="none"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronUp: '<path d="m6 15 6-6 6 6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  chevronLeft: '<path d="m15 6-6 6 6 6"/>',
  arrowUp: '<path d="M12 20V5m0 0-6 6m6-6 6 6"/>',
  arrowDown: '<path d="M12 4v15m0 0-6-6m6 6 6-6"/>',
  arrowRight: '<path d="M4 12h15m0 0-6-6m6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H5m0 0 6-6m-6 6 6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m5 12.5 4.4 4.4L19 7.2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.2"/>',
  more: '<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>',

  // status / connectivity
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/><circle cx="12" cy="15.3" r="1.2" fill="currentColor" stroke="none"/><path d="M12 16.2v1.8"/>',
  unlock: '<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V7.8a4 4 0 0 1 7.5-1.9"/><circle cx="12" cy="15.3" r="1.2" fill="currentColor" stroke="none"/><path d="M12 16.2v1.8"/>',
  signal: '<path d="M4 19v-3" stroke-width="2.2"/><path d="M9 19v-6" stroke-width="2.2"/><path d="M14 19V9" stroke-width="2.2"/><path d="M19 19V5" stroke-width="2.2"/>',
  wifi: '<path d="M3.5 9.2a13.3 13.3 0 0 1 17 0"/><path d="M6.6 12.6a8.5 8.5 0 0 1 10.8 0"/><path d="M9.5 15.8a4 4 0 0 1 5 0"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/>',
  wifiOff: '<path d="M3.5 9.2a13.3 13.3 0 0 1 3.2-1.7M10 8.2a13 13 0 0 1 10.5 1M6.6 12.6a8.5 8.5 0 0 1 2.4-1.4M14.4 11.2a8.5 8.5 0 0 1 3 1.4M9.5 15.8a4 4 0 0 1 5 0M12 19h0M4 4l16 16"/>',
  bluetooth: '<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',
  sun: '<circle cx="12" cy="12" r="4.1"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4"/>',
  cloudSun: '<path d="M8.2 9.6a4.6 4.6 0 0 1 8.8-1.3"/><path d="M4.6 8.4V7.2M2 8.4h9" opacity=".01"/><circle cx="8.3" cy="7.2" r="3.2"/><path d="M17.4 19.5H8.1a3.9 3.9 0 0 1-.6-7.7 5.4 5.4 0 0 1 10.3 1.1 3.3 3.3 0 0 1-.4 6.6Z"/>',
  moon: '<path d="M19.5 14.2A8.2 8.2 0 0 1 9.8 4.5a8.2 8.2 0 1 0 9.7 9.7Z"/>',
  battery: '<rect x="2.5" y="7.5" width="17" height="9" rx="2.4"/><path d="M22 10.5v3"/><rect x="5" y="10" width="9" height="4" rx="1" fill="currentColor" stroke="none"/>',

  // vehicle controls
  car: '<path d="M4.5 14.5 6 9.8A2.5 2.5 0 0 1 8.4 8h7.2a2.5 2.5 0 0 1 2.4 1.8l1.5 4.7"/><path d="M3.5 14.5h17v3.2a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-1v-.7H6.7v.7a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1v-3.2Z"/><path d="M6.5 14.6h1.2M16.3 14.6h1.2" stroke-width="2.2"/><path d="M7 18.7v1.1M17 18.7v1.1"/>',
  frunk: '<path d="M4 14.5 6 10a3 3 0 0 1 2.7-1.6h6.6A3 3 0 0 1 18 10l2 4.5"/><path d="M3.5 14.5h17v3.8h-17z"/><path d="m8 10 2.2-3.2h3.6L16 10"/><path d="M7 18.3v1.3M17 18.3v1.3"/>',
  trunk: '<path d="M3.5 15V9.2a2 2 0 0 1 2-2h5.8l2.5 2.8h4.7a2 2 0 0 1 2 2V15"/><path d="M3.5 15h17v3.6a.9.9 0 0 1-.9.9h-15.2a.9.9 0 0 1-.9-.9V15Z"/><path d="M8 15v-4.5M8 10.5 6 7.8M8 10.5l2-2.6"/><circle cx="7.2" cy="19.5" r="1.4"/><circle cx="16.8" cy="19.5" r="1.4"/>',
  door: '<path d="M5 20V5.2a1 1 0 0 1 1-1h8.5a3 3 0 0 1 2.6 1.5l2 3.6a3 3 0 0 1 .4 1.5V20"/><path d="M3.5 20h17"/><path d="M14 10.5h.01" stroke-width="3"/><path d="M8 8.5h6" opacity=".5"/>',
  chargePort: '<path d="M8 3.5h7v8.2a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3V3.5Z"/><path d="M10 3.5v4h3v-4"/><path d="M11.5 14.5V20a2.5 2.5 0 0 0 5 0v-2.5"/><path d="m17.5 16-1 1 1 1 1-1Z"/>',
  chargeBolt: '<path d="M13.2 2.8 5.4 13h5.2l-.8 8.2L18.6 11h-5.2l-.2-8.2Z"/>',
  plug: '<path d="M9 3v5M15 3v5"/><path d="M6.5 8h11v3.2a5.5 5.5 0 0 1-11 0V8Z"/><path d="M12 16.7V21"/>',
  steering: '<circle cx="12" cy="12" r="8.7"/><circle cx="12" cy="12" r="2.7"/><path d="M3.5 11.2h5.9M14.6 11.2h5.9M12 14.8v5.8"/>',
  gauge: '<path d="M4.2 16.8a8.6 8.6 0 1 1 15.6 0"/><path d="m12 13 3.6-3.8"/><circle cx="12" cy="13" r="1.6"/><path d="M5 19.5h14"/>',
  light: '<path d="M9.2 17.5H5.4a1.7 1.7 0 0 1-1.6-2.2l3-8.7A2.3 2.3 0 0 1 9 5.2h5a2.4 2.4 0 0 1 2.2 1.4l3 8.7a1.7 1.7 0 0 1-1.6 2.2h-3.8"/><circle cx="12" cy="12" r="2.7"/><path d="M9.2 17.5 8 20.2h8l-1.2-2.7M7 10.5l1.7-1M17 10.5l-1.7-1"/>',
  ambient: '<path d="m12 3 1.6 4.7L18.3 9l-4.7 1.6L12 15.3l-1.6-4.7L5.7 9l4.7-1.3L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/><path d="m5 15 .6 1.6L7 17l-1.4.6L5 19l-.6-1.4L3 17l1.4-.4L5 15Z"/>',
  seat: '<path d="M7 4.2c1.8-.6 3.5.2 3.8 2l1 6.3h5.7a1.7 1.7 0 0 1 1.7 1.8l-.3 3.7a1.7 1.7 0 0 1-1.7 1.5H10a2.8 2.8 0 0 1-2.7-2.3L5.7 7.6c-.2-1.6.1-2.8 1.3-3.4Z"/><path d="M7.7 15.2h10.1"/>',
  fan: '<circle cx="12" cy="12" r="1.6"/><path d="M12 10.4c-.8-2.6-.3-5.7 2-6.5 1.7-.6 3 .6 2.8 2.2-.2 1.8-2.5 3.5-4.8 4.3ZM13.6 12c2.6-.8 5.7-.3 6.5 2 .6 1.7-.6 3-2.2 2.8-1.8-.2-3.5-2.5-4.3-4.8ZM12 13.6c.8 2.6.3 5.7-2 6.5-1.7.6-3-.6-2.8-2.2.2-1.8 2.5-3.5 4.8-4.3ZM10.4 12c-2.6.8-5.7.3-6.5-2C3.3 8.3 4.5 7 6.1 7.2c1.8.2 3.5 2.5 4.3 4.8Z"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.2 4.8 12 7.6l2.8-2.8M9.2 19.2 12 16.4l2.8 2.8"/>',
  shield: '<path d="M12 3 5 6v5.2c0 4.2 2.8 7.2 7 9.8 4.2-2.6 7-5.6 7-9.8V6l-7-3Z"/><path d="m9 11.8 2.2 2.2 4-4.3"/>',
  pet: '<path d="M8.2 10.4c-1.5-.9-2.6-2.5-2-4.1.4-1.1 1.7-1.6 2.8-.8.9.6 1.5 1.7 2 2.9M15.8 10.4c1.5-.9 2.6-2.5 2-4.1-.4-1.1-1.7-1.6-2.8-.8-.9.6-1.5 1.7-2 2.9"/><path d="M7 13.4c-1.8.6-3 1.9-2.7 3.4.4 1.8 2.3 2.5 4 2.2.8-.2 1.5-.5 2.2-.9M17 13.4c1.8.6 3 1.9 2.7 3.4-.4 1.8-2.3 2.5-4 2.2-.8-.2-1.5-.5-2.2-.9"/><path d="M12 12.8c2.3-2.5 5.2-3 6.2-1.5.8 1.2-.2 2.8-2.2 3.6-1.2.5-2.6 1.2-4 2.3-1.4-1.1-2.8-1.8-4-2.3-2-.8-3-2.4-2.2-3.6 1-1.5 3.9-1 6.2 1.5Z"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.3"/><circle cx="9" cy="17" r="2.3"/><path d="M4 12h4M12 12h8"/><circle cx="10" cy="12" r="2.1"/>',
  gear: '<circle cx="12" cy="12" r="3.1"/><path d="M12 2.7v2.5M12 18.8v2.5M2.7 12h2.5M18.8 12h2.5M5.4 5.4l1.8 1.8M16.8 16.8l1.8 1.8M18.6 5.4l-1.8 1.8M7.2 16.8l-1.8 1.8"/>',
  wrench: '<path d="M14.7 6.3a4.8 4.8 0 0 0-5.9 7.3L3.6 18.8l1.6 1.6 5.2-5.2a4.8 4.8 0 0 0 7.3-5.9l-3.2 3.2-2.3-2.3 3.2-3.2-.7-.7Z"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  shieldCar: '<path d="M12 3 5 6v5.2c0 4.2 2.8 7.2 7 9.8 4.2-2.6 7-5.6 7-9.8V6l-7-3Z"/><path d="M8.5 12.2h7M12 8.7v7"/>',

  // media
  play: '<path d="M7.8 5.4c0-.9 1-1.5 1.8-1l9.2 5.8c.9.5.9 1.8 0 2.4l-9.2 5.8c-.8.5-1.8-.1-1.8-1V5.4Z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6.4" y="4.8" width="3.8" height="14.4" rx="1.3" fill="currentColor" stroke="none"/><rect x="13.8" y="4.8" width="3.8" height="14.4" rx="1.3" fill="currentColor" stroke="none"/>',
  prev: '<path d="M18.2 5.4v13.2L8.4 12l9.8-6.6Z" fill="currentColor" stroke="none"/><rect x="5" y="5.2" width="2.5" height="13.6" rx="1.2" fill="currentColor" stroke="none"/>',
  next: '<path d="M5.8 5.4v13.2L15.6 12 5.8 5.4Z" fill="currentColor" stroke="none"/><rect x="16.5" y="5.2" width="2.5" height="13.6" rx="1.2" fill="currentColor" stroke="none"/>',
  music: '<path d="M9 18V5.5l10-2v12"/><ellipse cx="6.3" cy="18.2" rx="2.9" ry="2.3"/><ellipse cx="16.3" cy="15.8" rx="2.9" ry="2.3"/>',
  note: '<path d="M9 18V5.5l10-2v12"/><ellipse cx="6.3" cy="18.2" rx="2.9" ry="2.3"/><ellipse cx="16.3" cy="16.2" rx="2.9" ry="2.3"/>',
  volume: '<path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4v-5Z"/><path d="M15.5 9a4.4 4.4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
  mute: '<path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4v-5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',
  list: '<path d="M8 6.5h12M8 12h12M8 17.5h12"/><circle cx="4.2" cy="6.5" r="1" fill="currentColor"/><circle cx="4.2" cy="12" r="1" fill="currentColor"/><circle cx="4.2" cy="17.5" r="1" fill="currentColor"/>',
  shuffle: '<path d="M3.5 7h3.2c4.5 0 5.7 10 10.3 10h3.5M17 14l3.5 3-3.5 3M3.5 17h3.2c1.5 0 2.8-1.1 4-2.7M13.2 9.7C14.3 8.5 15.4 7 18 7h2.5M17 4l3.5 3-3.5 3"/>',
  repeat: '<path d="m17 3.5 3.5 3.5L17 10.5"/><path d="M3.5 11V9a2 2 0 0 1 2-2h15M7 20.5 3.5 17 7 13.5"/><path d="M20.5 13v2a2 2 0 0 1-2 2h-15"/>',

  // navigation / map / apps
  nav: '<path d="M12 2.8c3.8 0 6.9 3 6.9 6.8 0 5-6.9 11.6-6.9 11.6S5.1 14.6 5.1 9.6c0-3.8 3.1-6.8 6.9-6.8Z"/><path d="m9.3 9.9 5.7-2.2-2.2 5.7-1.4-2.1-2.1-1.4Z" fill="currentColor" stroke="none"/>',
  locate: '<circle cx="12" cy="12" r="6.2"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.6 4.6"/>',
  home: '<path d="m3.5 10.7 8.5-7 8.5 7"/><path d="M5.6 9.3v10.4a1 1 0 0 0 1 1h3.2v-5.5h4.4v5.5h3.2a1 1 0 0 0 1-1V9.3"/><path d="M12 3.7 9.9 5.5h4.2L12 3.7Z" fill="currentColor" stroke="none"/>',
  briefcase: '<rect x="3.2" y="7.4" width="17.6" height="12.4" rx="2.2"/><path d="M8.5 7.4V5.8a1.8 1.8 0 0 1 1.8-1.8h3.4a1.8 1.8 0 0 1 1.8 1.8v1.6M3.5 12.5h17M10.2 12.5v2.2h3.6v-2.2"/>',
  coffee: '<path d="M4.5 8.5h12v5.6a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5V8.5Z"/><path d="M16.5 9.7h1.3a2.5 2.5 0 0 1 0 5h-1.3M7.2 5.2c0-1 1-1.4 1-2.4M11 5.2c0-1 1-1.4 1-2.4M8 21h7"/>',
  plane: '<path d="M21 3 3 10.5l6.3 2.2L11.5 19l2.8-3.6 4.4 1.6L21 3Z"/><path d="m9.3 12.7 4.9-4.4"/>',
  flag: '<path d="M5.5 21V4.2M5.5 4.8c4.4-2 6.8 2 11.5.3v8.4c-4.7 1.7-7.1-2.3-11.5-.3"/>',
  apps: '<rect x="3.3" y="3.3" width="7.2" height="7.2" rx="2.1"/><rect x="13.5" y="3.3" width="7.2" height="7.2" rx="2.1"/><rect x="3.3" y="13.5" width="7.2" height="7.2" rx="2.1"/><rect x="13.5" y="13.5" width="7.2" height="7.2" rx="2.1"/>',
  grid: '<rect x="3.3" y="3.3" width="7.2" height="7.2" rx="2.1"/><rect x="13.5" y="3.3" width="7.2" height="7.2" rx="2.1"/><rect x="3.3" y="13.5" width="7.2" height="7.2" rx="2.1"/><rect x="13.5" y="13.5" width="7.2" height="7.2" rx="2.1"/>',
  camera: '<path d="M3.2 8.2a2 2 0 0 1 2-2h2.1l1.3-2h6.8l1.3 2h2.1a2 2 0 0 1 2 2v9.6a2 2 0 0 1-2 2H5.2a2 2 0 0 1-2-2V8.2Z"/><circle cx="12" cy="12.9" r="3.6"/><circle cx="17.6" cy="9.2" r=".9" fill="currentColor" stroke="none"/>',
  video: '<rect x="2.8" y="6" width="12.5" height="12" rx="3"/><path d="m15.3 10.5 5.2-3v9l-5.2-3"/>',
  phone: '<path d="M6.3 3.5h3l1.5 4.2-2 1.5a12.8 12.8 0 0 0 5.9 5.9l1.5-2 4.3 1.5v3a2 2 0 0 1-2.2 2C10.8 19.1 4.9 13.2 3.4 5.7a2 2 0 0 1 2-2.2h.9Z"/>',
  hangup: '<path d="M3.2 15.2c0-3.3 3.9-5.4 8.8-5.4s8.8 2.1 8.8 5.4l-.5 2.2a1.4 1.4 0 0 1-1.6 1l-3-.6a1.4 1.4 0 0 1-1.1-1.4v-1.5a17 17 0 0 0-5.2 0v1.5a1.4 1.4 0 0 1-1.1 1.4l-3 .6a1.4 1.4 0 0 1-1.6-1l-.5-2.2Z" fill="currentColor" stroke="none"/>',
  calendar: '<rect x="3.4" y="5.2" width="17.2" height="15.4" rx="3"/><path d="M3.4 10h17.2M8 3.2v4M16 3.2v4"/><path d="M7.4 13.5h2M11 13.5h2M14.6 13.5h2M7.4 17h2M11 17h2"/>',
  user: '<circle cx="12" cy="8.2" r="4"/><path d="M4.2 20.2c.8-3.8 3.8-6 7.8-6s7 2.2 7.8 6"/>',
  lockSmall: '<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',
  mouse: '<rect x="7" y="2.8" width="10" height="18.4" rx="5"/><path d="M12 6.5v3.2"/>',
  rotate: '<path d="M3.8 12a8.2 8.2 0 1 0 2.5-5.9L3.5 8.6"/><path d="M3.5 4.2v4.4h4.4"/>',
  cameraSide: '<rect x="2.8" y="7" width="18.4" height="11" rx="3"/><path d="M6.2 11.2h2.1M6.2 14h2.1M11.2 12h1M14.5 12h4" opacity=".9"/>',
  trip: '<circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="5.5" r="2"/><path d="M7.5 18.5h5.2a3.3 3.3 0 0 0 0-6.6h-1.4a3.3 3.3 0 0 1 0-6.4h5.2"/>',
  leaf: '<path d="M20.5 3.5C11 3.5 4.5 8 4.5 14.2c0 2.2.8 4 2.1 5.3C8 13.6 12 10.3 17 9.2c-4 2-7.2 5.3-8.7 10.3 1.1.4 2.3.6 3.7.6 6.5 0 8.5-6.3 8.5-16.6Z"/>',
  parking: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M9.3 17V7.2h3.5a3.2 3.2 0 0 1 0 6.4H9.3"/>',
  headlights: '<path d="M10 6c-3 1.5-5 4-6.2 7.2 1.2 1.2 2.7 2 4.5 2.4L14 6.8C12.7 6.2 11.4 5.9 10 6Z"/><path d="M15.8 7.6 11.6 15M18.2 9.3l-3.9 6.6M20.4 11.4 17.3 16"/>',
  mirror: '<path d="M5 15c0-4 2.3-7.8 5.7-9.3l1.5 3.3c-1.3 2.1-2.4 4.5-2.5 6.9L5 15Z"/><path d="M15 14.4c-.2-2.7-1.2-5.1-2.9-6.9l1.7-3c3 1.7 5.1 5.4 5.2 9.4l-4 .5Z"/><path d="M12.5 15.8v4.4M10.8 20.2h3.4"/>',

  // Tesla-style fills / owner's-manual chrome (study-only recreation)
  lockSolid: '<rect x="4.8" y="10" width="14.4" height="10.8" rx="2.4" fill="currentColor" stroke="none"/><path d="M8 10V7.3a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="12" cy="15.2" r="1.45" fill="#f6f6f8" stroke="none"/>',
  unlockSolid: '<rect x="4.8" y="10" width="14.4" height="10.8" rx="2.4" fill="currentColor" stroke="none"/><path d="M8 10V7.3a4 4 0 0 1 7.4-2.1" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="12" cy="15.2" r="1.45" fill="#f6f6f8" stroke="none"/>',
  airbag: '<circle cx="12" cy="12" r="9.3" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="8.3" r="2.05" fill="currentColor" stroke="none"/><path d="M7.9 16.9c.5-2.6 2-4 4.1-4s3.6 1.4 4.1 4" fill="currentColor" stroke="none"/><path d="M4.8 4.8 19.2 19.2" stroke="currentColor" stroke-width="1.7"/>',
  sentry: '<circle cx="12" cy="13" r="7.4" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 8.8v4.4l2.8 1.7" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4.8 5.2 6.7 3.8M19.2 5.2l-1.9-1.4M3.2 8.2l1.2-1.6M20.8 8.2l-1.2-1.6" stroke="currentColor" stroke-width="1.8"/>',
  carFront: '<path d="M3.2 15.4v3c0 .8.6 1.4 1.4 1.4h2c.8 0 1.4-.6 1.4-1.4v-.8h8v.8c0 .8.6 1.4 1.4 1.4h2c.8 0 1.4-.6 1.4-1.4v-3c0-2.1-.8-3.4-3-3.9l-1.5-3.7c-.6-1.3-1.8-2.3-3.6-2.3h-4.3c-1.8 0-3 1-3.6 2.3L5.9 11.5c-2.1.5-2.7 1.8-2.7 3.9Z" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"/><path d="M7.9 11.3h8.2l1 2.8H6.9l1-2.8Z" fill="currentColor" stroke="none"/><circle cx="6.8" cy="15.2" r="1.05" fill="#f4f4f6" stroke="none"/><circle cx="17.2" cy="15.2" r="1.05" fill="#f4f4f6" stroke="none"/><path d="M9.3 19.9h5.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  railCar: '<g fill="none" stroke="currentColor" stroke-width=".82"><path d="M7.3 4Q7.4 1.6 12 1.45Q16.6 1.6 16.7 4L16.9 13L16.6 20Q16.4 22.55 12 22.55Q7.6 22.55 7.4 20L7.1 13Z"/><path d="M7.2 6Q12 4.55 16.8 6L15.8 9.8Q12 9.1 8.2 9.8ZM7.2 18.85Q12 20.25 16.8 18.85L15.85 16.55Q12 17.25 8.15 16.55ZM8.2 9.8v6.75m7.6 0V9.8M7.15 8.55l-1.8 1.1m11.5-1.1 1.8 1.1"/></g>',
  seatHeat: '<path d="M12.4 5.6c1.1-1.1 2.7-1 3.4.3l2.4 5.4h2.4c1 0 1.8.8 1.8 1.8v2.4c0 .9-.7 1.6-1.5 1.8l-6.3 1.1c-1.1.2-2.2-.4-2.6-1.4l-2.3-5.6c-.4-1-.2-2 .6-2.7Z" fill="currentColor" stroke="none"/><path d="M5.4 8.2c.9-.8.9-1.6 0-2.4M9.1 8.2c.9-.8.9-1.6 0-2.4M5.4 13.2c.9-.8.9-1.6 0-2.4M9.1 13.2c.9-.8.9-1.6 0-2.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  compassArrow: '<path d="M12 3.2 19 20l-7-3.7L5 20 12 3.2Z" fill="currentColor" stroke="none"/>',
  globe: '<circle cx="12" cy="12" r="8.6" fill="currentColor" stroke="none"/><path d="M3.6 12h16.8M12 3.4c2.5 2.5 3.8 5.3 3.8 8.6s-1.3 6.1-3.8 8.6c-2.5-2.5-3.8-5.3-3.8-8.6S9.5 5.9 12 3.4Z" fill="none" stroke="#f4f4f6" stroke-width="1.25"/>',
  layers: '<rect x="7.4" y="3.2" width="9.2" height="17.6" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="8" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="16" r="1" fill="currentColor"/>',
  mapPin: '<path d="M12 2.8c3.8 0 6.9 3 6.9 6.8 0 5-6.9 11.8-6.9 11.8S5.1 14.6 5.1 9.6c0-3.8 3.1-6.8 6.9-6.8Z" fill="currentColor" stroke="none"/><circle cx="12" cy="9.5" r="2.2" fill="#f4f4f6"/>',
  close: '<path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  radioWave: '<rect x="5" y="2.8" width="14" height="18.4" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 16.8v-2.4M12 16.8v-5M15 16.8v-7.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
  clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.3V12l3.1 2.1"/>',
};

export function icon(name, cls = '') {
  const body = cnIcons[name] || P[name] || P.info;
  return `<svg class="ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

export const ICON_NAMES = Object.keys({ ...P, ...cnIcons });
