import Box from "@mui/material/Box";

export default function HeroArt() {
  return (
    <Box
      component="svg"
      viewBox="0 0 720 460"
      role="img"
      aria-label="Illustration of a civic building, a verified document, and location pins"
      sx={{ width: "100%", height: "auto", display: "block" }}
    >
      <rect width="720" height="460" rx="28" fill="#e9f1f0" />
      <circle cx="588" cy="92" r="54" fill="#f3d3c1" />

      <path d="M0 352 Q160 300 330 338 T720 322 L720 460 L0 460 Z" fill="#d6e5e1" />
      <path d="M0 396 Q210 352 430 388 T720 372 L720 460 L0 460 Z" fill="#c3d8d3" />

      {/* civic building */}
      <path d="M232 190 L360 118 L488 190 Z" fill="#0f4c5c" />
      <rect x="230" y="184" width="260" height="16" rx="4" fill="#0f4c5c" />
      <rect x="248" y="200" width="224" height="152" fill="#ffffff" />
      {[262, 318, 374, 430].map((x) => (
        <g key={x}>
          <rect x={x} y="216" width="26" height="10" rx="2" fill="#d3e3e0" />
          <rect x={x} y="222" width="26" height="104" fill="#e3edec" />
          <rect x={x} y="326" width="26" height="10" rx="2" fill="#d3e3e0" />
        </g>
      ))}
      <rect x="338" y="290" width="44" height="62" rx="3" fill="#9a3412" />
      <circle cx="350" cy="322" r="3" fill="#f6d9c9" />
      <rect x="224" y="352" width="272" height="14" fill="#cfe0dd" />
      <rect x="208" y="366" width="304" height="16" fill="#bfd4d0" />

      {/* verified document */}
      <g transform="rotate(-6 151 220)">
        <rect x="96" y="146" width="112" height="146" rx="10" fill="#ffffff" stroke="#0f4c5c" strokeOpacity="0.12" />
        <rect x="114" y="170" width="76" height="8" rx="4" fill="#dbe6e4" />
        <rect x="114" y="188" width="58" height="8" rx="4" fill="#dbe6e4" />
        <rect x="114" y="206" width="68" height="8" rx="4" fill="#dbe6e4" />
        <circle cx="176" cy="258" r="18" fill="#9a3412" />
        <path d="M168 258 l6 6 l12 -13" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* location pins */}
      <path d="M534 128 c-23 0 -42 19 -42 42 0 29 42 64 42 64 s42 -35 42 -64 c0 -23 -19 -42 -42 -42 z" fill="#0f4c5c" />
      <circle cx="534" cy="170" r="13" fill="#e9f1f0" />
      <path d="M622 214 c-15 0 -28 13 -28 28 0 19 28 42 28 42 s28 -23 28 -42 c0 -15 -13 -28 -28 -28 z" fill="#9a3412" />
      <circle cx="622" cy="242" r="8" fill="#fbeadd" />

      {/* tree */}
      <rect x="628" y="316" width="10" height="62" rx="3" fill="#8a5a3b" />
      <circle cx="633" cy="300" r="34" fill="#7fa8a0" />
      <circle cx="604" cy="318" r="24" fill="#93b8b0" />
      <circle cx="662" cy="318" r="24" fill="#93b8b0" />
    </Box>
  );
}
