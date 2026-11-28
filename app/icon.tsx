import { ImageResponse } from "next/og";

export const size: { width: number; height: number } = { width: 32, height: 32 };
export const contentType: string = "image/png";

export default function Icon(): ImageResponse {
  return new ImageResponse(
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      borderRadius: 6,
      background: "#20321E",
      color: "#F5F3EB",
      fontSize: 22,
    }}>j</div>,
    size,
  );
}
