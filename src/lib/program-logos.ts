import fs from "node:fs";
import path from "node:path";

// Program art is optional: drop <slug>.webp/.png/.jpg/.svg into public/programs.
// Extensions are read in priority order, so a photo (.webp) wins over a generated mark.
const LOGO_EXTENSIONS = [".webp", ".png", ".jpg", ".jpeg", ".svg"];

export function programLogos(): Map<string, string> {
  const logos = new Map<string, string>();
  let files: string[];
  try {
    files = fs.readdirSync(path.join(process.cwd(), "public", "programs"));
  } catch {
    return logos;
  }
  for (const ext of LOGO_EXTENSIONS) {
    for (const file of files) {
      if (!file.toLowerCase().endsWith(ext)) continue;
      const slug = file.slice(0, -ext.length).toLowerCase();
      if (!logos.has(slug)) logos.set(slug, file);
    }
  }
  return logos;
}
