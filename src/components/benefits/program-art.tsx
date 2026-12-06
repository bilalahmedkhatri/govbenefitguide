import Box from "@mui/material/Box";
import Image from "next/image";
import CategoryArt from "@/components/media/category-art";
import { programLogos } from "@/lib/program-logos";
import { assetUrl } from "@/lib/site";

// Program art is optional; without it the category's inline art stands in.
export default function ProgramArt({
  slug,
  categorySlug,
  height = 250,
  sizes = "(min-width: 1200px) 1200px, 100vw",
}: {
  slug: string;
  categorySlug?: string | null;
  height?: number | string;
  sizes?: string;
}) {
  const logo = programLogos().get(slug);
  if (!logo) {
    return (
      <CategoryArt
        slug={categorySlug ?? undefined}
        height={typeof height === "number" ? height : undefined}
      />
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height,
        overflow: "hidden",
        bgcolor: "action.hover",
      }}
    >
      <Image
        src={assetUrl(`/programs/${logo}`)}
        alt=""
        loading="eager"
        fill
        sizes={sizes}
        // Vector art is served as-is; the optimizer rejects SVG by default.
        unoptimized={logo.endsWith(".svg")}
        // Whole image visible, no crop/zoom.
        style={{ objectFit: "contain" }}
      />
    </Box>
  );
}
