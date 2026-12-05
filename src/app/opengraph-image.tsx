import { ImageResponse } from "next/og";
import { config } from "@/data/config";

export const alt = config.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadGoogleFont(
  family: string,
  weight: number,
): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}`;
    const cssRes = await fetch(cssUrl, {
      headers: {
        // Older UA instructs Google Fonts to serve TTF/OTF rather than woff2, which Satori supports.
        "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      },
      signal: AbortSignal.timeout(4000),
    });
    if (!cssRes.ok) return null;

    const css = await cssRes.text();
    const match = css.match(
      /src:\s*url\(([^)]+)\)\s*format\(['"](?:truetype|opentype)['"]\)/,
    );
    if (!match?.[1]) return null;

    const fontRes = await fetch(match[1], {
      signal: AbortSignal.timeout(4000),
    });
    if (!fontRes.ok) return null;
    return await fontRes.arrayBuffer();
  } catch {
    return null;
  }
}

type Pt = [number, number];

function iso(u: number, v: number, z = 0, ox = 210, oy = 112): Pt {
  return [
    Math.round((ox + (u - v) * 0.866) * 10) / 10,
    Math.round((oy + (u + v) * 0.5 - z) * 10) / 10,
  ];
}

function pts(points: Pt[]): string {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}

function renderKeycap(row: number, col: number) {
  const step = 62;
  const pad = 7;
  const u0 = col * step + pad;
  const u1 = (col + 1) * step - pad;
  const v0 = row * step + pad;
  const v1 = (row + 1) * step - pad;
  const inset = 6.5;

  const isHero = row === 1 && col === 1;
  const isAccent =
    (row === 0 && col === 2) ||
    (row === 2 && col === 0) ||
    (row === 1 && col === 0);

  const zBase = 26;
  const zTop = isHero ? 48 : 42;

  const b00 = iso(u0, v0, zBase);
  const b10 = iso(u1, v0, zBase);
  const b11 = iso(u1, v1, zBase);
  const b01 = iso(u0, v1, zBase);

  const t00 = iso(u0 + inset, v0 + inset, zTop);
  const t10 = iso(u1 - inset, v0 + inset, zTop);
  const t11 = iso(u1 - inset, v1 - inset, zTop);
  const t01 = iso(u0 + inset, v1 - inset, zTop);

  // Center of the top face in screen space for isometric legend projection
  const [cx, cy] = iso((u0 + u1) / 2, (v0 + v1) / 2, zTop);
  const isoMatrix = `matrix(0.866 0.5 -0.866 0.5 ${cx} ${cy})`;

  // Contact shadow slightly shifted down
  const s00 = iso(u0 - 2, v0 - 2, zBase - 1);
  const s10 = iso(u1 + 3, v0 - 2, zBase - 1);
  const s11 = iso(u1 + 3, v1 + 3, zBase - 1);
  const s01 = iso(u0 - 2, v1 + 3, zBase - 1);

  const rightFaceFill = isHero ? "#0c4a6e" : "#111c33";
  const leftFaceFill = isHero ? "#075985" : "#1b2944";
  const topFaceFill = isHero
    ? "url(#heroKeyTop)"
    : isAccent
      ? "url(#accentKeyTop)"
      : "url(#stdKeyTop)";
  const topStroke = isHero
    ? "#7dd3fc"
    : isAccent
      ? "#38bdf8"
      : "#475569";

  return (
    <g key={`${row}-${col}`}>
      {/* Contact shadow */}
      <polygon
        points={pts([s00, s10, s11, s01])}
        fill="#020617"
        fillOpacity={0.7}
      />

      {/* Hero key ambient underglow */}
      {isHero && (
        <polygon
          points={pts([
            iso(u0 - 4, v0 - 4, zBase),
            iso(u1 + 4, v0 - 4, zBase),
            iso(u1 + 4, v1 + 4, zBase),
            iso(u0 - 4, v1 + 4, zBase),
          ])}
          fill="#38bdf8"
          fillOpacity={0.22}
        />
      )}

      {/* Right-front extruded wall (u = u1) */}
      <polygon
        points={pts([b10, b11, t11, t10])}
        fill={rightFaceFill}
        stroke="#020617"
        strokeWidth={1}
        strokeLinejoin="round"
      />

      {/* Left-front extruded wall (v = v1) */}
      <polygon
        points={pts([b01, b11, t11, t01])}
        fill={leftFaceFill}
        stroke="#020617"
        strokeWidth={1}
        strokeLinejoin="round"
      />

      {/* Top face */}
      <polygon
        points={pts([t00, t10, t11, t01])}
        fill={topFaceFill}
        stroke={topStroke}
        strokeWidth={isHero ? 1.8 : 1.1}
        strokeLinejoin="round"
      />

      {/* Top rim bevel highlight */}
      <polyline
        points={pts([t01, t00, t10])}
        fill="none"
        stroke={isHero ? "#e0f2fe" : "#94a3b8"}
        strokeOpacity={isHero ? 0.75 : 0.35}
        strokeWidth={1}
        strokeLinecap="round"
      />

      {/* Engraved vector legends projected onto isometric top plane */}
      <g transform={isoMatrix}>
        {isHero && (
          <g>
            {/* Glowing PDH emblem */}
            <path
              d="M -13 5 L -13 -6 L -8 -6 A 3 3 0 0 1 -8 0 L -13 0 M -3 5 L -3 -6 L 0 -6 A 5.5 5.5 0 0 1 0 5 Z M 8 5 L 8 -6 M 8 -0.5 L 13 -0.5 M 13 5 L 13 -6"
              fill="none"
              stroke="#f8fafc"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1={-8}
              y1={11}
              x2={8}
              y2={11}
              stroke="#38bdf8"
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          </g>
        )}
        {row === 0 && col === 0 && (
          /* Terminal prompt >_ */
          <path
            d="M -8 -5 L -2 0 L -8 5 M 1 5 L 9 5"
            fill="none"
            stroke="#94a3b8"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {row === 0 && col === 1 && (
          /* AI neural nodes */
          <g stroke="#7dd3fc" strokeWidth={1.8} fill="none">
            <circle cx={-6} cy={-4} r={2.3} />
            <circle cx={6} cy={-4} r={2.3} />
            <circle cx={0} cy={6} r={2.3} />
            <line x1={-4} y1={-2.5} x2={4} y2={-2.5} />
            <line x1={-4.8} y1={-2} x2={-1} y2={4} />
            <line x1={4.8} y1={-2} x2={1} y2={4} />
          </g>
        )}
        {row === 0 && col === 2 && (
          /* 3D wireframe cube icon */
          <path
            d="M 0 -8 L 7 -4 L 7 4 L 0 8 L -7 4 L -7 -4 Z M -7 -4 L 0 0 L 7 -4 M 0 0 L 0 8"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
        )}
        {row === 1 && col === 0 && (
          /* Code brackets </> */
          <path
            d="M -4 -5 L -9 0 L -4 5 M 4 -5 L 9 0 L 4 5 M 1.5 -6 L -1.5 6"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {row === 1 && col === 2 && (
          /* Spark / Bolt */
          <path
            d="M 2 -8 L -5 1 L 0 1 L -2 8 L 5 -1 L 0 -1 Z"
            fill="none"
            stroke="#94a3b8"
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        )}
        {row === 2 && col === 0 && (
          /* Status LED bars */
          <g strokeLinecap="round">
            <line x1={-8} y1={-4} x2={4} y2={-4} stroke="#38bdf8" strokeWidth={2.2} />
            <line x1={-8} y1={2} x2={8} y2={2} stroke="#94a3b8" strokeWidth={2} />
          </g>
        )}
        {row === 2 && col === 1 && (
          /* Directional arrow */
          <path
            d="M -7 0 L 7 0 M 2 -5 L 7 0 L 2 5"
            fill="none"
            stroke="#94a3b8"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {row === 2 && col === 2 && (
          /* Return / Enter key glyph */
          <path
            d="M 7 -5 L 7 2 L -7 2 M -3 -2 L -7 2 L -3 6"
            fill="none"
            stroke="#94a3b8"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
    </g>
  );
}

function IsometricKeyboardSvg() {
  const deckSpan = 186;
  const pad = 16;

  // Chassis outer corners
  const c00 = iso(-pad, -pad, 0);
  const c10 = iso(deckSpan + pad, -pad, 0);
  const c11 = iso(deckSpan + pad, deckSpan + pad, 0);
  const c01 = iso(-pad, deckSpan + pad, 0);

  const d00 = iso(-pad, -pad, 26);
  const d10 = iso(deckSpan + pad, -pad, 26);
  const d11 = iso(deckSpan + pad, deckSpan + pad, 26);
  const d01 = iso(-pad, deckSpan + pad, 26);

  // Inner switch tray recess
  const r00 = iso(-4, -4, 26);
  const r10 = iso(deckSpan + 4, -4, 26);
  const r11 = iso(deckSpan + 4, deckSpan + 4, 26);
  const r01 = iso(-4, deckSpan + 4, 26);

  // Drop shadow on desk plane
  const sh00 = iso(-pad - 8, -pad - 8, -14);
  const sh10 = iso(deckSpan + pad + 12, -pad - 8, -14);
  const sh11 = iso(deckSpan + pad + 12, deckSpan + pad + 12, -14);
  const sh01 = iso(-pad - 8, deckSpan + pad + 12, -14);

  const keys = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      keys.push(renderKeycap(row, col));
    }
  }

  return (
    <svg width={420} height={440} viewBox="0 0 420 440">
      <defs>
        <linearGradient id="chassisTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="stdKeyTop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#263759" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="accentKeyTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="heroKeyTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Ambient halo behind keyboard */}
      <ellipse
        cx={210}
        cy={215}
        rx={175}
        ry={130}
        fill="#38bdf8"
        fillOpacity={0.09}
      />

      {/* Ground shadow */}
      <polygon
        points={pts([sh00, sh10, sh11, sh01])}
        fill="#020617"
        fillOpacity={0.65}
      />

      {/* Chassis right-front wall */}
      <polygon
        points={pts([c10, c11, d11, d10])}
        fill="#0b1324"
        stroke="#334155"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />

      {/* Chassis left-front wall */}
      <polygon
        points={pts([c01, c11, d11, d01])}
        fill="#162238"
        stroke="#475569"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />

      {/* Front LED light bar accent */}
      <line
        x1={iso(12, deckSpan + pad, 11)[0]}
        y1={iso(12, deckSpan + pad, 11)[1]}
        x2={iso(88, deckSpan + pad, 11)[0]}
        y2={iso(88, deckSpan + pad, 11)[1]}
        stroke="#38bdf8"
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Chassis top frame */}
      <polygon
        points={pts([d00, d10, d11, d01])}
        fill="url(#chassisTop)"
        stroke="#64748b"
        strokeOpacity={0.6}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />

      {/* Recessed switch plate */}
      <polygon
        points={pts([r00, r10, r11, r01])}
        fill="#020617"
        stroke="#334155"
        strokeWidth={1}
      />

      {/* 3x3 sculpted keycaps rendered back-to-front */}
      {keys}
    </svg>
  );
}

function MiniKeycapLogo() {
  return (
    <svg width={44} height={44} viewBox="0 0 128 128">
      <defs>
        <linearGradient id="miniCase" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#475569" />
          <stop offset="1" stopColor="#0a1020" />
        </linearGradient>
        <linearGradient id="miniFace" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#243557" />
          <stop offset="1" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect x={8} y={12} width={112} height={108} rx={27} fill="#020617" />
      <rect x={8} y={8} width={112} height={105} rx={27} fill="url(#miniCase)" />
      <rect
        x={16}
        y={13}
        width={96}
        height={88}
        rx={22}
        fill="url(#miniFace)"
        stroke="#657895"
      />
      <path
        d="M29 69V43h10a7 7 0 0 1 0 14H29m26 12V43h6a13 13 0 0 1 0 26Zm29 0V43m15 26V43m-15 13h15"
        fill="none"
        stroke="#f8fafc"
        strokeWidth={5.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 83h36"
        stroke="#7dd3fc"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </svg>
  );
}

export default async function Image() {
  const [unboundedBold, spaceMedium, spaceBold] = await Promise.all([
    loadGoogleFont("Unbounded", 700),
    loadGoogleFont("Space Grotesk", 500),
    loadGoogleFont("Space Grotesk", 700),
  ]);

  const fonts: NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"] = [];
  if (unboundedBold) {
    fonts.push({
      name: "Unbounded",
      data: unboundedBold,
      style: "normal",
      weight: 700,
    });
  }
  if (spaceMedium) {
    fonts.push({
      name: "Space Grotesk",
      data: spaceMedium,
      style: "normal",
      weight: 500,
    });
  }
  if (spaceBold) {
    fonts.push({
      name: "Space Grotesk",
      data: spaceBold,
      style: "normal",
      weight: 700,
    });
  }

  const firstSpace = config.author.indexOf(" ");
  const firstName =
    firstSpace > -1 ? config.author.slice(0, firstSpace) : config.author;
  const lastName =
    firstSpace > -1 ? config.author.slice(firstSpace + 1) : "";
  const displayFont = unboundedBold ? "Unbounded, sans-serif" : "sans-serif";
  const bodyFont = spaceMedium || spaceBold ? "Space Grotesk, sans-serif" : "sans-serif";
  const domain = config.site.replace(/^https?:\/\//, "");
  const techTags = ["Next.js", "Three.js", "TypeScript", "AI"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#030712",
          backgroundImage:
            "radial-gradient(circle at 82% 28%, rgba(56, 189, 248, 0.18), transparent 46%), radial-gradient(circle at 14% 86%, rgba(99, 102, 241, 0.16), transparent 48%), linear-gradient(135deg, #030712 0%, #091122 55%, #0d172c 100%)",
          padding: "48px 56px",
          fontFamily: bodyFont,
          color: "#f8fafc",
        }}
      >
        {/* Subtle technical grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Framed inner card border */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderRadius: "28px",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            backgroundColor: "rgba(9, 14, 28, 0.52)",
            padding: "42px 48px",
            position: "relative",
          }}
        >
          {/* Left column: Identity + Tagline + Domain */}
          <div
            style={{
              width: "600px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top status pill */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                gap: "10px",
                padding: "8px 16px",
                borderRadius: "9999px",
                border: "1px solid rgba(56, 189, 248, 0.35)",
                backgroundColor: "rgba(15, 23, 42, 0.85)",
              }}
            >
              <div
                style={{
                  width: "9px",
                  height: "9px",
                  borderRadius: "9999px",
                  backgroundColor: "#38bdf8",
                }}
              />
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "#7dd3fc",
                }}
              >
                INTERACTIVE 3D PORTFOLIO
              </span>
            </div>

            {/* Center hero identity */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 500,
                  color: "#94a3b8",
                }}
              >
                Hi, I am
              </span>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  fontFamily: displayFont,
                  fontSize: "62px",
                  fontWeight: 700,
                  lineHeight: 1.04,
                  letterSpacing: "-0.025em",
                  color: "#f8fafc",
                }}
              >
                <span>{firstName}</span>
                {lastName ? <span>{lastName}</span> : null}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  marginTop: "6px",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "3px",
                    borderRadius: "9999px",
                    backgroundColor: "#38bdf8",
                  }}
                />
                <span
                  style={{
                    fontSize: "26px",
                    fontWeight: 700,
                    color: "#e2e8f0",
                  }}
                >
                  {config.tagline}
                </span>
              </div>

              <span
                style={{
                  fontSize: "18px",
                  fontWeight: 500,
                  color: "#94a3b8",
                  lineHeight: 1.4,
                }}
              >
                AI Tools · Desktop Apps · Interactive Web Platforms
              </span>
            </div>

            {/* Bottom bar: Logo + Domain + Tech pills */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: "16px",
                borderTop: "1px solid rgba(148, 163, 184, 0.14)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <MiniKeycapLogo />
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#cbd5e1",
                  }}
                >
                  {domain}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                {techTags.map((tag) => (
                  <div
                    key={tag}
                    style={{
                      display: "flex",
                      padding: "5px 11px",
                      borderRadius: "8px",
                      backgroundColor: "rgba(30, 41, 59, 0.72)",
                      border: "1px solid rgba(148, 163, 184, 0.2)",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#94a3b8",
                    }}
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: 3D Isometric Keyboard Illustration */}
          <div
            style={{
              width: "400px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IsometricKeyboardSvg />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length > 0 ? fonts : undefined,
    },
  );
}
