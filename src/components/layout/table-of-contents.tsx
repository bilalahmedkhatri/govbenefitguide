"use client";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useEffect, useRef } from "react";

function TocList({ targetId }: { targetId: string }) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = document.getElementById(targetId);
    const list = listRef.current;
    if (!root || !list) return;

    const headings = Array.from(root.querySelectorAll<HTMLHeadingElement>("h2"));
    const items: HTMLLIElement[] = [];
    const links = headings.map((heading, index) => {
      if (!heading.id) heading.id = `section-${index + 1}`;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent?.trim() ?? "";
      item.appendChild(link);
      items.push(item);
      return link;
    });
    list.replaceChildren(...items);

    if (!headings.length) return;

    const setActive = (id: string) => {
      links.forEach((link) => {
        if (link.hash === `#${id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    setActive(headings[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -65% 0px" },
    );
    headings.forEach((heading) => observer.observe(heading));

    return () => observer.disconnect();
  }, [targetId]);

  return (
    <Box
      component="nav"
      aria-label="On this page"
      sx={{
        "& ol": { listStyle: "none", m: 0, p: 0 },
        "& a": {
          display: "block",
          py: 0.75,
          pr: 1,
          pl: 1.5,
          ml: -0.5,
          borderLeft: 2,
          borderColor: "transparent",
          color: "text.secondary",
          textDecoration: "none",
          typography: "body2",
          transition: "color 150ms ease, background-color 150ms ease, border-color 150ms ease",
          "&:hover": { color: "text.primary", bgcolor: "action.hover" },
        },
        "& a[aria-current='location']": {
          borderColor: "primary.main",
          color: "primary.main",
          fontWeight: 600,
        },
      }}
    >
      <Box component="ol" ref={listRef} />
    </Box>
  );
}

export default function TableOfContents({ targetId }: { targetId: string }) {
  return (
    <>
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        <Accordion variant="outlined">
          <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />}>
            <Typography variant="subtitle2" component="p">On this page</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ pt: 0 }}>
            <TocList targetId={targetId} />
          </AccordionDetails>
        </Accordion>
      </Box>

      <Paper
        variant="outlined"
        sx={{ display: { xs: "none", md: "block" }, position: "sticky", top: 96, p: 2, borderRadius: 2 }}
      >
        <Typography variant="overline" color="text.secondary" component="p">
          On this page
        </Typography>
        <TocList targetId={targetId} />
      </Paper>
    </>
  );
}
