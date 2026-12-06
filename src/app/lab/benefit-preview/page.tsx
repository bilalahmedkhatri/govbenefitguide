import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import researchJson from "../../../../prompts/claude-research/us_batch1_research.json";
import JsonTester from "@/components/research/json-tester";
import {
  ProgramPreview,
  type ResearchRecord,
} from "@/components/research/program-preview";

// Static preview of the Claude research output plus a paste-and-render tester.
// Not part of the public directory: nothing here is stored in the database and
// no production page links to it.
const records = researchJson as unknown as ResearchRecord[];

export const metadata: Metadata = {
  title: "Research preview — US batch 1",
  robots: { index: false, follow: false },
};

export default function ResearchPreviewPage() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h1" component="h1" gutterBottom>
        Research preview — US batch 1
      </Typography>
      <Typography variant="body1" sx={{ maxWidth: 820, mb: 1 }}>
        Renders the researcher JSON exactly the way the public benefit page will
        look, without touching the database. The sample below is{" "}
        <Box component="code">prompts/claude-research/us_batch1_research.json</Box>.
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Test page: not linked from the public site and excluded from search engines.
      </Typography>

      <Box component="section" sx={{ mb: 6 }}>
        <Typography variant="h2" component="h2" gutterBottom>
          Test your own JSON
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Paste one record or an array of records and press Render. This is a
          client-side preview only.
        </Typography>
        <JsonTester />
      </Box>

      <Box component="nav" aria-label="Programs in this batch" sx={{ mb: 5 }}>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
          {records.map((record) => (
            <Chip
              key={record.benefit.slug}
              component="a"
              href={`#${record.benefit.slug}`}
              label={record.benefit.title}
              clickable
            />
          ))}
        </Stack>
      </Box>

      <Stack spacing={6}>
        {records.map((record) => (
          <ProgramPreview key={record.benefit.slug} record={record} />
        ))}
      </Stack>
    </Container>
  );
}
