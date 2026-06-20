import { ImageResponse } from "next/og";

export const alt = "Qaishar Nabil — Research Console";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#0D0F12";
const INK = "#ECE9E3";
const INK_DIM = "rgba(236,233,227,0.6)";
const INK_DIMMER = "rgba(236,233,227,0.4)";
const CYAN = "#5FC9E8";
const AMBER = "#E8A23D";
const VIOLET = "#B98EE8";

function bar(color: string, height: number, opacity: number) {
  return {
    width: "100%",
    height,
    background: `linear-gradient(90deg, transparent 0%, ${color} 18%, ${color} 82%, transparent 100%)`,
    opacity,
  } as const;
}

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: BG,
          padding: 64,
          position: "relative",
          fontFamily: "sans-serif",
          color: INK,
        }}
      >
        {/* signal-trace backdrop, vertically centered */}
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            gap: 36,
          }}
        >
          <div style={bar(CYAN, 2, 0.55)} />
          <div style={bar(AMBER, 3, 0.9)} />
          <div style={bar(VIOLET, 2, 0.55)} />
        </div>

        {/* top meta row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: 22,
            color: INK_DIM,
            letterSpacing: 3,
          }}
        >
          <div style={{ display: "flex" }}>// RESEARCH CONSOLE</div>
          <div style={{ display: "flex" }}>v0.1</div>
        </div>

        {/* center wordmark */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            marginTop: 110,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 110,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1,
              color: INK,
            }}
          >
            QAISHAR NABIL
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              color: INK_DIM,
              letterSpacing: -0.5,
            }}
          >
            Three channels — one console.
          </div>
        </div>

        {/* spacer that pushes chips to bottom */}
        <div style={{ display: "flex", flexGrow: 1 }} />

        {/* bottom: three channel chips */}
        <div
          style={{
            display: "flex",
            gap: 18,
            fontFamily: "monospace",
            fontSize: 22,
            letterSpacing: 3,
          }}
        >
          {[
            { code: "CH.01", name: "NEXORA", color: CYAN },
            { code: "CH.02", name: "ORVION", color: AMBER },
            { code: "CH.03", name: "ICT", color: VIOLET },
          ].map((c) => (
            <div
              key={c.code}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 16px",
                border: `1px solid ${c.color}55`,
                borderRadius: 8,
                background: "#16181C",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  background: c.color,
                }}
              />
              <div style={{ display: "flex", color: INK_DIMMER }}>{c.code}</div>
              <div style={{ display: "flex", color: c.color }}>{c.name}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
