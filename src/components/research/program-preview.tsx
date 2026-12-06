import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import TiptapContent, {
  type TiptapNode,
} from "@/components/content/tiptap-content";
import { formatDate } from "@/lib/format";

// Shape of one researcher JSON record. Only the fields this preview renders.
export type ResearchRecord = {
  benefit: {
    title: string;
    slug: string;
    categories: string[];
    program_type: string;
    summary: string | null;
    audience: string | null;
    administering_agency: string | null;
    amount_description: string | null;
    payment_frequency: string | null;
    processing_time: string | null;
    application_deadline: string | null;
    application_method: string | null;
    required_documents: string[];
    official_url: string | null;
    application_url: string | null;
    last_verified_at: string;
    review_interval_days: number;
    content: TiptapNode;
  };
  eligibility_conditions: {
    condition_type: string;
    condition_description: string;
    is_required: boolean;
  }[];
  application_steps: {
    step_number: number;
    title: string;
    description: string | null;
    external_url: string | null;
  }[];
  sources: {
    source_name: string;
    source_url: string;
    source_type: string;
    published_date: string | null;
    is_primary: boolean;
    checked_at: string;
  }[];
  research_notes?: string;
};

type Fact = { label: string; value: string | null };

function FactList({ facts }: { facts: Fact[] }) {
  return (
    <Stack spacing={1}>
      {facts
        .filter((fact) => fact.value)
        .map((fact) => (
          <Typography key={fact.label} component="p" variant="body2">
            <strong>{fact.label}:</strong> {fact.value}
          </Typography>
        ))}
    </Stack>
  );
}

export function ProgramPreview({ record }: { record: ResearchRecord }) {
  const b = record.benefit;
  const nextReview = new Date(
    Date.parse(`${b.last_verified_at}T00:00:00Z`) + b.review_interval_days * 86400000,
  ).toISOString();

  return (
    <Box component="section" id={b.slug} sx={{ scrollMarginTop: 96 }}>
      <Typography variant="h2" component="h2" gutterBottom>
        {b.title}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {b.slug} · {b.categories.join(", ")} · {b.program_type} · verified{" "}
        {formatDate(b.last_verified_at)} · next review {formatDate(nextReview)}
      </Typography>

      {b.summary && (
        <Typography variant="body1" sx={{ maxWidth: 820, mb: 3 }}>
          {b.summary}
        </Typography>
      )}

      <Box
        sx={{
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
          p: 3,
          mb: 4,
          maxWidth: 820,
        }}
      >
        <Typography variant="h3" component="h3" sx={{ mb: 2 }}>
          At a glance
        </Typography>
        <FactList
          facts={[
            { label: "Who it is for", value: b.audience },
            { label: "Support", value: b.amount_description },
            { label: "Payment frequency", value: b.payment_frequency },
            { label: "Processing time", value: b.processing_time },
            { label: "Application deadline", value: b.application_deadline },
            { label: "Administered by", value: b.administering_agency },
            { label: "How to apply", value: b.application_method },
          ]}
        />
        {b.required_documents?.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography component="p" variant="body2" sx={{ fontWeight: 600 }}>
              Required documents:
            </Typography>
            <Box component="ul" sx={{ pl: 3, my: 1 }}>
              {b.required_documents.map((document) => (
                <Typography key={document} component="li" variant="body2">
                  {document}
                </Typography>
              ))}
            </Box>
          </Box>
        )}
      </Box>

      <Box component="section" sx={{ maxWidth: 820, mb: 4 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Researched content (TipTap JSON rendered)
        </Typography>
        <TiptapContent doc={b.content} />
      </Box>

      <Box component="section" sx={{ maxWidth: 820, mb: 4 }}>
        <Typography variant="h3" component="h3" gutterBottom>
          Eligibility rules
        </Typography>
        <Box component="ul" sx={{ pl: 3, m: 0 }}>
          {record.eligibility_conditions?.map((condition, index) => (
            <Typography key={index} component="li" variant="body2" sx={{ mb: 1 }}>
              <strong>{condition.condition_type}:</strong>{" "}
              {condition.condition_description}
              {condition.is_required ? "" : " (optional route)"}
            </Typography>
          ))}
        </Box>
      </Box>

      <Box component="section" sx={{ maxWidth: 820, mb: 4 }}>
        <Typography variant="h3" component="h3" gutterBottom>
          Application steps
        </Typography>
        <Box component="ol" sx={{ pl: 3, m: 0 }}>
          {record.application_steps?.map((step) => (
            <Box component="li" key={step.step_number} sx={{ mb: 2 }}>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {step.title}
              </Typography>
              {step.description && (
                <Typography variant="body2" color="text.secondary">
                  {step.description}
                </Typography>
              )}
              {step.external_url && (
                <Link href={step.external_url} target="_blank" rel="noopener noreferrer">
                  <Typography variant="body2" component="span">
                    Official link
                  </Typography>
                </Link>
              )}
            </Box>
          ))}
        </Box>
      </Box>

      <Box component="section" sx={{ maxWidth: 820, mb: 4 }}>
        <Typography variant="h3" component="h3" gutterBottom>
          Sources
        </Typography>
        <Stack spacing={1.5}>
          {record.sources?.map((source) => (
            <Box key={source.source_url + source.source_name}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {source.is_primary ? "Primary · " : ""}
                {source.source_name} ({source.source_type})
              </Typography>
              <Link href={source.source_url} target="_blank" rel="noopener noreferrer">
                <Typography variant="body2" component="span" sx={{ wordBreak: "break-all" }}>
                  {source.source_url}
                </Typography>
              </Link>
              <Typography variant="caption" color="text.secondary" component="p">
                Checked {formatDate(source.checked_at)}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>

      {record.research_notes && (
        <Box sx={{ maxWidth: 820, p: 2, bgcolor: "action.hover", borderRadius: 1 }}>
          <Typography variant="caption" component="p" sx={{ fontWeight: 600 }}>
            Research notes (not stored in the database)
          </Typography>
          <Typography variant="caption" component="p" sx={{ whiteSpace: "pre-wrap" }}>
            {record.research_notes}
          </Typography>
        </Box>
      )}

      <Divider sx={{ mt: 4 }} />
    </Box>
  );
}
