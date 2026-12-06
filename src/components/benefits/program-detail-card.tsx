import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import ProgramArt from "@/components/benefits/program-art";
import { formatDate } from "@/lib/format";
import type { BenefitListItem } from "@/types/content";

// Landing-page card: real database fields, not just a title and summary.
export default function ProgramDetailCard({ benefit }: { benefit: BenefitListItem }) {
  const verified = formatDate(benefit.last_verified_at);
  const category = benefit.categories[0]?.category;
  const regions = benefit.regions.map((entry) => entry.region.name).join(", ");

  return (
    <Link
      href={`/benefit/${benefit.slug}`}
      style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
    >
      <Card variant="outlined" sx={{ height: "100%" }}>
        <ProgramArt
          slug={benefit.slug}
          categorySlug={category?.slug}
          height={150}
          sizes="(min-width: 900px) 400px, 100vw"
        />
        <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
          <Typography variant="overline" color="text.secondary" component="p">
            {category?.name ?? benefit.program_type}
          </Typography>
          <Typography variant="h3" component="h3" gutterBottom>
            {benefit.title}
          </Typography>
          {benefit.summary && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mb: 2,
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {benefit.summary}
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
            <Typography variant="caption" color="text.secondary" component="p">
              {benefit.country.name}
              {regions ? ` · ${regions}` : " · National"}
              {verified ? ` · Last verified ${verified}` : ""}
            </Typography>
            <Typography variant="body2" color="primary">
              Read the official details →
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Link>
  );
}
