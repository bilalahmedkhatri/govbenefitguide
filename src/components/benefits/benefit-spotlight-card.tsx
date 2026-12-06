import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Link from "next/link";
import CategoryArt from "@/components/media/category-art";
import { formatDate } from "@/lib/format";
import { programLogos } from "@/lib/program-logos";
import { assetUrl } from "@/lib/site";
import type { BenefitListItem } from "@/types/content";

// Image-led card: the photo runs edge to edge and the text sits on a dark scrim.
export default function BenefitSpotlightCard({ benefit }: { benefit: BenefitListItem }) {
  const verified = formatDate(benefit.last_verified_at);
  const category = benefit.categories[0]?.category;
  const logo = programLogos().get(benefit.slug);

  return (
    <Link
      href={`/benefit/${benefit.slug}`}
      style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
    >
      <Card
        sx={{
          position: "relative",
          height: 260,
          overflow: "hidden",
          borderRadius: 2,
          // Slight lift on hover so the card reads as clickable.
          transition: "box-shadow 150ms ease",
          "&:hover": { boxShadow: 4 },
        }}
      >
        {logo ? (
          <Image
            src={assetUrl(`/programs/${logo}`)}
            alt=""
            fill
            sizes="(min-width: 900px) 600px, 100vw"
            unoptimized={logo.endsWith(".svg")}
            style={{ objectFit: "cover" }}
          />
        ) : (
          <Box sx={{ position: "absolute", inset: 0 }}>
            <CategoryArt slug={category?.slug} iconSize={56} height={260} />
          </Box>
        )}

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(6, 30, 36, 0.35) 0%, rgba(6, 30, 36, 0.15) 40%, rgba(6, 30, 36, 0.88) 100%)",
          }}
        />

        <Box
          sx={{
            position: "relative",
            height: "100%",
            p: 2.5,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Typography
            variant="caption"
            component="p"
            sx={{
              alignSelf: "flex-start",
              px: 1,
              py: 0.25,
              borderRadius: 0.5,
              bgcolor: "rgba(255, 255, 255, 0.92)",
              color: "primary.dark",
              fontWeight: 600,
            }}
          >
            {category?.name ?? benefit.program_type}
          </Typography>

          <Box>
            <Typography variant="h3" component="h3" sx={{ color: "#fff" }} gutterBottom>
              {benefit.title}
            </Typography>
            <Typography variant="caption" component="p" sx={{ color: "rgba(255,255,255,0.85)" }}>
              {benefit.country.name}
              {verified ? ` · Last verified ${verified}` : ""}
            </Typography>
          </Box>
        </Box>
      </Card>
    </Link>
  );
}
