import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import type { ReactNode } from "react";

export default function ContentTable({ caption, columns, rows }: {
  caption: string;
  columns: readonly [string, ...string[]];
  rows: readonly (readonly ReactNode[])[];
}) {
  return (
    <TableContainer component="div" role="region" aria-label={caption} tabIndex={0}
      sx={{
        my: 2.5, border: 1, borderColor: "divider", borderRadius: 2,
        "&:focus-visible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: 2 },
        "& th, & td": { verticalAlign: "top", lineHeight: 1.55, overflowWrap: "anywhere" },
        "& tbody th": { fontWeight: 600 },
        "& tr:last-of-type > *": { borderBottom: 0 },
      }}>
      <Table size="small" sx={{ minWidth: columns.length > 2 ? 540 : 300 }}>
        <Box component="caption" sx={{ captionSide: "top", textAlign: "left", py: 1.25, px: 2, bgcolor: "background.paper", fontWeight: 600 }}>
          {caption}
        </Box>
        <TableHead sx={{ bgcolor: "rgba(15, 76, 92, 0.07)", "& th": { fontWeight: 700 } }}>
          <TableRow>{columns.map(column => <TableCell key={column} scope="col">{column}</TableCell>)}</TableRow>
        </TableHead>
        <TableBody>
          {rows.map(([label, ...cells], i) => (
            <TableRow key={i}>
              <TableCell component="th" scope="row">{label}</TableCell>
              {cells.map((cell, j) => <TableCell key={j}>{cell}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
