"use client";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { ProgramPreview, type ResearchRecord } from "./program-preview";

export default function JsonTester() {
  const [text, setText] = useState("");
  const [records, setRecords] = useState<ResearchRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  function renderJson() {
    try {
      const parsed = JSON.parse(text) as unknown;
      const list = (Array.isArray(parsed) ? parsed : [parsed]) as ResearchRecord[];
      if (list.length === 0) throw new Error("JSON is empty");
      list.forEach((record, index) => {
        if (!record?.benefit?.title) {
          throw new Error(`Record ${index + 1} has no benefit.title`);
        }
      });
      setRecords(list);
      setError(null);
    } catch (cause) {
      setRecords(null);
      setError(cause instanceof Error ? cause.message : "Invalid JSON");
    }
  }

  function clear() {
    setText("");
    setRecords(null);
    setError(null);
  }

  return (
    <Stack spacing={2}>
      <TextField
        label="Researcher JSON"
        placeholder='{"benefit": {…}, "eligibility_conditions": […], "application_steps": […], "sources": […]}'
        value={text}
        onChange={(event) => setText(event.target.value)}
        multiline
        minRows={8}
        maxRows={20}
        fullWidth
        slotProps={{ htmlInput: { style: { fontFamily: "monospace", fontSize: 13 } } }}
      />
      <Stack direction="row" spacing={1}>
        <Button variant="contained" onClick={renderJson} disabled={!text.trim()}>
          Render JSON
        </Button>
        <Button variant="text" onClick={clear}>
          Clear
        </Button>
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
      {records && (
        <>
          <Typography variant="body2" color="text.secondary">
            Rendering {records.length} record{records.length === 1 ? "" : "s"} from the
            pasted JSON. Nothing is saved and the database is not touched.
          </Typography>
          <Stack spacing={6}>
            {records.map((record, index) => (
              <ProgramPreview
                key={`${record.benefit.slug}-${index}`}
                record={record}
              />
            ))}
          </Stack>
        </>
      )}
    </Stack>
  );
}
