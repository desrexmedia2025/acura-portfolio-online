/**
 * Inline icon set for the home page service cards. Keys are stored in the CMS,
 * so a service keeps the same icon when its text is edited in /admin.
 */
export const ICON_KEYS = [
  'code',
  'palette',
  'mobile',
  'growth',
  'chat',
  'wifi',
  'shield',
  'graduation',
  'user',
  'box',
  'camera',
  'video',
  'star',
  'bolt',
  'check',
];

const PATHS = {
  code: (
    <>
      <path d="m8 6-5 6 5 6M16 6l5 6-5 6" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 0-4H13a1.5 1.5 0 0 1 0-3h3.5A4.5 4.5 0 0 0 21 9.5C21 5.9 17 3 12 3Z" />
      <circle cx="8.5" cy="9" r="1.2" />
      <circle cx="12" cy="7" r="1.2" />
      <circle cx="15.5" cy="9.5" r="1.2" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  growth: (
    <>
      <path d="M4 19h16" />
      <path d="M7 19v-5M12 19V9M17 19v-8" />
      <path d="m6 8 4-3 4 2 4-4" />
    </>
  ),
  chat: (
    <>
      <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z" />
    </>
  ),
  wifi: (
    <>
      <path d="M3 9a14 14 0 0 1 18 0" />
      <path d="M6.5 12.5a9 9 0 0 1 11 0" />
      <path d="M10 16a4.5 4.5 0 0 1 4 0" />
      <circle cx="12" cy="19" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z" />
      <path d="m9.5 12 1.8 1.8L15 10" />
    </>
  ),
  graduation: (
    <>
      <path d="m3 9 9-4 9 4-9 4-9-4Z" />
      <path d="M7 11v4c0 1.6 2.2 3 5 3s5-1.4 5-3v-4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  box: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="m9 9 3 3 3-3M12 12v4" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.2" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="6.5" width="12" height="11" rx="2" />
      <path d="m15 11 5-3v8l-5-3v-2Z" />
    </>
  ),
  star: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />,
  bolt: <path d="M13 2 4.5 13.5H11l-1 8.5L20 10h-6.5L13 2Z" />,
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.7 2.7L16 9.5" />
    </>
  ),
};

export const ICON_LABELS = ICON_KEYS.map((key) => ({
  value: key,
  label: key.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
}));

export default function Icon({ name = 'star', size = 22, ...rest }) {
  const path = PATHS[name] || PATHS.star;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {path}
    </svg>
  );
}
