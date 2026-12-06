"use client";

import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { assetUrl } from "@/lib/site";

const ACCENTS = ["#0f4c5c", "#9a3412", "#3f6212", "#1e3a8a"];

type Program = { title: string; slug: string; logo: string | null };

// Government logos are trademarks and are not bundled in the repo, so each
// program gets a wordmark-style monogram instead.
function monogram(title: string) {
  const acronym = title.match(/\b[A-Z][A-Z0-9&]{1,5}\b/);
  if (acronym) return acronym[0];
  const parenthetical = title.match(/\(([^)]+)\)/);
  if (parenthetical && /\d/.test(parenthetical[1])) {
    const words = parenthetical[1].split(/\s+/).filter(Boolean);
    return words.map((word) => word[0]).join("").slice(0, 4).toUpperCase();
  }
  const words = title
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !/^(for|and|of|the|in|to)$/i.test(word));
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words.map((word) => word[0]).join("").slice(0, 3).toUpperCase();
}

function ProgramTile({
  program,
  index,
  tabIndex,
}: {
  program: Program;
  index: number;
  tabIndex?: number;
}) {
  const code = monogram(program.title);
  return (
    <Box
      component={Link}
      href={`/benefit/${program.slug}`}
      aria-label={program.title}
      tabIndex={tabIndex}
      sx={{
        width: { xs: 112, sm: 132 },
        height: { xs: 60, sm: 70 },
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        p: 1.25,
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
        bgcolor: "background.paper",
        textDecoration: "none",
        color: "inherit",
        transition: "border-color 150ms ease, box-shadow 150ms ease",
        "&:hover": {
          borderColor: "primary.main",
          boxShadow: "0 2px 10px rgba(15, 76, 92, 0.10)",
        },
        "&:focus-visible": {
          outline: "2px solid",
          outlineColor: "primary.main",
          outlineOffset: 2,
        },
      }}
    >
      {program.logo ? (
        <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
          <Image
            src={assetUrl(`/programs/${program.logo}`)}
            alt=""
            fill
            sizes="180px"
            // Vector placeholders are served as-is; the optimizer rejects SVG by default.
            unoptimized={program.logo.endsWith(".svg")}
            style={{ objectFit: "contain" }}
          />
        </Box>
      ) : (
        <Box
          aria-hidden="true"
          sx={{
            width: { xs: 40, sm: 48 },
            height: { xs: 40, sm: 48 },
            borderRadius: 1.5,
            display: "grid",
            placeItems: "center",
            bgcolor: ACCENTS[index % ACCENTS.length],
            color: "#fff",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            fontSize: code.length > 4 ? 10 : code.length > 3 ? 12 : 15,
          }}
        >
          {code}
        </Box>
      )}
    </Box>
  );
}

function TrackGroup({
  programs,
  duplicate = false,
}: {
  programs: Program[];
  duplicate?: boolean;
}) {
  return (
    <Box
      aria-hidden={duplicate || undefined}
      sx={{
        display: "flex",
        gap: 1.5,
        pr: 1.5,
        ...(duplicate
          ? { "@media (prefers-reduced-motion: reduce)": { display: "none" } }
          : {}),
      }}
    >
      {programs.map((program, index) => (
        <ProgramTile
          key={`${duplicate ? "dup" : "main"}-${program.slug}`}
          program={program}
          index={index}
          tabIndex={duplicate ? -1 : undefined}
        />
      ))}
    </Box>
  );
}

export default function ProgramMarquee({ programs }: { programs: Program[] }) {
  const [paused, setPaused] = useState(false);

  if (programs.length === 0) return null;

  return (
    <Box
      component="section"
      aria-labelledby="programs-heading"
      sx={{
        mt: { xs: 6, md: 8 },
        py: { xs: 2.5, md: 3 },
        px: { xs: 2, md: 3 },
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
        bgcolor: "rgba(15, 76, 92, 0.04)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          mb: 2,
        }}
      >
        <Box>
          <Typography id="programs-heading" variant="h2" component="h2">
            Government programs
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Official programs listed in the directory.
          </Typography>
        </Box>
        <IconButton
          size="small"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Resume program carousel" : "Pause program carousel"}
          aria-pressed={paused}
          sx={{
            border: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            flexShrink: 0,
            "@media (prefers-reduced-motion: reduce)": { display: "none" },
          }}
        >
          {paused ? <PlayArrowIcon fontSize="small" /> : <PauseIcon fontSize="small" />}
        </IconButton>
      </Box>

      <Box
        sx={{
          overflow: "hidden",
          maskImage:
            "linear-gradient(90deg, transparent 0, #000 4%, #000 96%, transparent 100%)",
          "@media (prefers-reduced-motion: reduce)": {
            overflowX: "auto",
            maskImage: "none",
            pb: 1,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            width: "max-content",
            animation: "program-marquee 160s linear infinite",
            animationPlayState: paused ? "paused" : "running",
            willChange: "transform",
            "&:hover": { animationPlayState: "paused" },
            "&:focus-within": { animationPlayState: "paused" },
            "@keyframes program-marquee": {
              from: { transform: "translateX(0)" },
              to: { transform: "translateX(-50%)" },
            },
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
              width: "auto",
            },
          }}
        >
          <TrackGroup programs={programs} />
          <TrackGroup programs={programs} duplicate />
        </Box>
      </Box>
    </Box>
  );
}
