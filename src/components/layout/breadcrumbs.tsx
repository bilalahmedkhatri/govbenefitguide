import MuiBreadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import Link from "next/link";

export default function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <MuiBreadcrumbs aria-label="Breadcrumb" sx={{ mb: 3 }}>
      {items.map((item, index) =>
        item.href ? (
          <Link key={item.href} href={item.href} style={{ color: "inherit" }}>
            <Typography variant="body2" color="text.secondary">
              {item.label}
            </Typography>
          </Link>
        ) : (
          <Typography
            key={`current-${index}`}
            variant="body2"
            color="text.secondary"
            aria-current="page"
          >
            {item.label}
          </Typography>
        ),
      )}
    </MuiBreadcrumbs>
  );
}
