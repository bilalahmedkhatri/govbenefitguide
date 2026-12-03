import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function EmptyState({ message }: { message: string }) {
  return (
    <Box sx={{ border: 1, borderColor: "divider", borderRadius: 1, p: 4 }}>
      <Typography color="text.secondary">{message}</Typography>
    </Box>
  );
}
