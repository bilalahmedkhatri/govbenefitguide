import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { BenefitListItem } from "@/types/content";
import ProgramArt from "@/components/benefits/program-art";

export default function BenefitCard({ benefit }: { benefit: BenefitListItem }) {
  const verified = formatDate(benefit.last_verified_at);
  const category = benefit.categories[0]?.category;
  const regions = benefit.regions.map((entry) => entry.region.name).join(", ");

  return (
    <Link
      href={`/benefit/${benefit.slug}`}
      style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
    >
      <Card variant="outlined" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <ProgramArt
          slug={benefit.slug}
          categorySlug={category?.slug}
          height={250}
          sizes="(min-width: 900px) 300px, 100vw"
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h3" component="h2" gutterBottom>
            {benefit.title}
          </Typography>
          {benefit.summary && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {benefit.summary}
            </Typography>
          )}
          <Typography variant="caption" color="text.secondary" component="p">
            {benefit.country.name}
            {regions ? ` · ${regions} only` : ""}
            {category ? ` · ${category.name}` : ""}
            {verified ? ` · Last verified ${verified}` : ""}
          </Typography>
        </CardContent>
      </Card>
    </Link>
  );
}
