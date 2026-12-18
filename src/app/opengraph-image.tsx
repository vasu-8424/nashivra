import { ImageResponse } from "next/og";
import { NASHIVRA_BRAND } from "@/data/nashivra";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(155deg, #b5e3ef 0%, #2a74d2 34%, #0d3467 68%, #000000 100%)",
          color: "#feffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#feffff",
            opacity: 0.92,
          }}
        >
          <span>{NASHIVRA_BRAND.name}</span>
          <span>{NASHIVRA_BRAND.domain}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "44px 48px",
            borderRadius: "36px",
            border: "1.5px solid rgba(255, 255, 255, 0.55)",
            background:
              "linear-gradient(135deg, rgba(112, 172, 225, 0.34) 0%, rgba(8, 31, 62, 0.78) 100%)",
          }}
        >
          <span
            style={{
              fontSize: 72,
              lineHeight: 1.05,
              fontWeight: 300,
              letterSpacing: "-0.025em",
            }}
          >
            ONE VISION.
          </span>
          <span
            style={{
              fontSize: 72,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              marginBottom: 20,
            }}
          >
            MANY PATHS.
          </span>
          <span
            style={{
              fontSize: 26,
              lineHeight: 1.45,
              color: "#b4e3ef",
            }}
          >
            {NASHIVRA_BRAND.supportingHeadline}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "rgba(254, 255, 255, 0.85)",
          }}
        >
          <span>Software · Technology &amp; AI · Education · Innovation</span>
          <span>
            {NASHIVRA_BRAND.founder.name} · {NASHIVRA_BRAND.founder.designation}
          </span>
        </div>
      </div>
    ),
    size
  );
}
