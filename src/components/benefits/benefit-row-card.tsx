import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import ProgramArt from "@/components/benefits/program-art";
import { formatDate } from "@/lib/format";
import type { BenefitListItem } from "@/types/content";

// Shortened while rendering on the server, so the browser never receives the full
// text and no CSS line-clamp is needed.
function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

// Only the image column moves; the title always stays before the content column.
const COLUMNS = {
  left: "360px minmax(200px, 1fr) minmax(0, 1.3fr)",
  center: "minmax(200px, 1fr) 360px minmax(0, 1.3fr)",
  right: "minmax(200px, 1fr) minmax(0, 1.3fr) 360px",
};

const ORDER = {
  left: { image: 0, title: 1, content: 2 },
  center: { title: 0, image: 1, content: 2 },
  right: { title: 0, content: 1, image: 2 },
};

const IMAGE_HEIGHT = 300;

// Full-width row: image | title | content, with the image on either side or between.
export default function BenefitRowCard({
  benefit,
  imagePosition = "left",
}: {
  benefit: BenefitListItem;
  imagePosition?: keyof typeof COLUMNS;
}) {
  const verified = formatDate(benefit.last_verified_at);
  const published = formatDate(benefit.published_at);
  const category = benefit.categories[0]?.category;
  const regions = benefit.regions.map((entry) => entry.region.name).join(", ");
  const order = ORDER[imagePosition];

  return (
    <Link
      href={`/benefit/${benefit.slug}`}
      style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
    >
      <Card variant="outlined" sx={{ height: "100%" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: COLUMNS[imagePosition] },
            alignItems: "stretch",
            minHeight: { md: IMAGE_HEIGHT },
          }}
        >
          <Box sx={{ order: order.image, minHeight: IMAGE_HEIGHT, display: "flex" }}>
            <ProgramArt
              slug={benefit.slug}
              categorySlug={category?.slug}
              height="100%"
              sizes="(min-width: 900px) 360px, 100vw"
            />
          </Box>

          <Box
            sx={{
              order: order.title,
              p: { xs: 2.5, md: 3 },
              borderRight: { md: 1 },
              borderColor: { md: "divider" },
            }}
          >
            <Typography variant="overline" color="text.secondary" component="p">
              {category?.name ?? benefit.program_type}
            </Typography>
            <Typography variant="h3" component="h3" gutterBottom>
              {benefit.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" component="p">
              {benefit.country.name}
              {regions ? ` · ${regions} only` : " · National"}
            </Typography>
            {verified && (
              <Typography variant="caption" color="text.secondary" component="p">
                Last verified {verified}
              </Typography>
            )}
          </Box>

          <Box
            sx={{
              order: order.content,
              p: { xs: 2.5, md: 3 },
              display: "flex",
              flexDirection: "column",
            }}
          >
            {benefit.summary && (
              <Typography variant="body2" sx={{ mb: 2 }}>
                {truncate(benefit.summary, 400)}
              </Typography>
            )}
            <Stack spacing={1} sx={{ mt: "auto" }}>
              {benefit.amount_description && (
                <Typography variant="body2">
                  <strong>Support:</strong> {benefit.amount_description}
                </Typography>
              )}
              {benefit.administering_agency && (
                <Typography variant="body2">
                  <strong>Administered by:</strong> {benefit.administering_agency}
                </Typography>
              )}
              {published && (
                <Typography variant="body2">
                  <strong>Published:</strong> {published}
                </Typography>
              )}
              <Typography variant="body2" color="primary" component="p">
                Read the official details →
              </Typography>
            </Stack>
          </Box>
        </Box>
      </Card>
    </Link>
  );
}
