import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function MetricTiles({
  items,
}: {
  items: Array<{ value: number | string; label: string }>;
}) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
      {items.map((item) => (
        <Box
          key={item.label}
          sx={{
            border: 1,
            borderColor: "divider",
            borderRadius: 1.5,
            px: 2,
            py: 1.25,
            minWidth: 112,
            bgcolor: "background.paper",
          }}
        >
          <Typography variant="h3" component="p" sx={{ lineHeight: 1.1 }}>
            {item.value}
          </Typography>
          <Typography variant="caption" component="p" color="text.secondary">
            {item.label}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
