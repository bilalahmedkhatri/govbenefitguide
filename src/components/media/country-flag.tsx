import Box from "@mui/material/Box";
import Image from "next/image";

export default function CountryFlag({
  code,
  name,
  width = 36,
}: {
  code: string | null;
  name: string;
  width?: number;
}) {
  if (!code) return null;

  return (
    <Box
      sx={{
        position: "relative",
        width,
        height: Math.round(width * 0.7),
        flexShrink: 0,
        overflow: "hidden",
        borderRadius: "3px",
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Image
        src={`/flags/${code}.svg`}
        alt={`Flag of ${name}`}
        fill
        sizes={`${width}px`}
        style={{ objectFit: "contain" }}
      />
    </Box>
  );
}
