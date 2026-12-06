import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { Fragment, type ReactNode } from "react";

// Subset of TipTap JSON allowed by the research importer.
export type TiptapNode = {
  type: string;
  attrs?: { level?: number; href?: string; [key: string]: unknown };
  text?: string;
  marks?: { type: string; attrs?: { href?: string } }[];
  content?: TiptapNode[];
};

function inline(nodes: TiptapNode[] | undefined): ReactNode {
  if (!nodes) return null;
  return nodes.map((node, index) => {
    if (node.type === "hardBreak") return <br key={index} />;
    if (node.type !== "text") return null;

    let element: ReactNode = node.text;
    for (const mark of node.marks ?? []) {
      if (mark.type === "bold") element = <strong>{element}</strong>;
      else if (mark.type === "italic") element = <em>{element}</em>;
      else if (mark.type === "link") {
        element = (
          <Link
            href={mark.attrs?.href}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ wordBreak: "break-word" }}
          >
            {element}
          </Link>
        );
      }
    }
    return <Fragment key={index}>{element}</Fragment>;
  });
}

function blocks(nodes: TiptapNode[] | undefined, prefix: string): ReactNode {
  if (!nodes) return null;
  return nodes.map((node, index) => {
    const key = `${prefix}-${index}`;
    switch (node.type) {
      case "paragraph":
        return (
          <Typography key={key} component="p" variant="body1" sx={{ mb: 2 }}>
            {inline(node.content)}
          </Typography>
        );
      case "heading": {
        const level = node.attrs?.level === 3 ? 3 : 2;
        return (
          <Typography
            key={key}
            component={level === 2 ? "h2" : "h3"}
            variant={level === 2 ? "h2" : "h3"}
            sx={{ mt: 3, mb: 1 }}
          >
            {inline(node.content)}
          </Typography>
        );
      }
      case "bulletList":
        return (
          <Box key={key} component="ul" sx={{ pl: 3, my: 2 }}>
            {blocks(node.content, key)}
          </Box>
        );
      case "orderedList":
        return (
          <Box key={key} component="ol" sx={{ pl: 3, my: 2 }}>
            {blocks(node.content, key)}
          </Box>
        );
      case "listItem":
        return (
          <Box key={key} component="li" sx={{ mb: 1 }}>
            {blocks(node.content, key)}
          </Box>
        );
      default:
        return null;
    }
  });
}

export default function TiptapContent({ doc }: { doc: TiptapNode }) {
  return <>{blocks(doc.content, "tiptap")}</>;
}
