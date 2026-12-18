import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1E3A5F",
          color: "#FFFFFF",
          borderRadius: "7px",
          fontSize: "16px",
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontWeight: 500,
          letterSpacing: "-0.03em",
        }}
      >
        SK
      </div>
    ),
    {
      ...size,
    }
  );
}
