import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "The Curated Corner — Fewer, Better Things";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "radial-gradient(circle at 80% 20%, #dfcdb4 0, transparent 30%), radial-gradient(circle at 10% 80%, #c8d2c5 0, transparent 30%), #f5f2eb",
          color: "#171713",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: 70,
          width: "100%"
        }}
      >
        <div
          style={{
            alignItems: "center",
            border: "1px solid rgba(23,23,19,0.12)",
            borderRadius: 42,
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "center",
            textAlign: "center",
            width: "100%"
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.24em",
              textTransform: "uppercase"
            }}
          >
            The Curated Corner
          </div>
          <div
            style={{
              fontFamily: "serif",
              fontSize: 102,
              letterSpacing: "-0.04em",
              lineHeight: 0.9,
              marginTop: 45
            }}
          >
            Fewer, better things.
          </div>
          <div
            style={{
              color: "#7a695e",
              fontSize: 22,
              marginTop: 40
            }}
          >
            Fashion · Beauty · Home · Considered living
          </div>
        </div>
      </div>
    ),
    size
  );
}
