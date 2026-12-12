"use client";

import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import { useRouter, useSearchParams } from "next/navigation";
import { FINDER_NEEDS } from "@/lib/finder-needs";
import type { Country } from "@/types/content";

export default function FinderForm({
  countries,
}: {
  countries: Pick<Country, "name" | "slug">[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    router.push(query ? `/finder?${query}` : "/finder");
  };

  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
      <FormControl size="small" sx={{ width: { xs: "100%", md: 240 }, minWidth: 0 }}>
        <InputLabel id="finder-country">Country</InputLabel>
        <Select
          labelId="finder-country"
          label="Country"
          value={searchParams.get("country") ?? ""}
          onChange={(event) => update("country", event.target.value)}
        >
          <MenuItem value="">All countries</MenuItem>
          {countries.map((country) => (
            <MenuItem key={country.slug} value={country.slug}>
              {country.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ width: { xs: "100%", md: 320 }, minWidth: 0 }}>
        <InputLabel id="finder-need">What do you need help with?</InputLabel>
        <Select
          labelId="finder-need"
          label="What do you need help with?"
          value={searchParams.get("need") ?? ""}
          onChange={(event) => update("need", event.target.value)}
        >
          <MenuItem value="">Anything</MenuItem>
          {FINDER_NEEDS.map((need) => (
            <MenuItem key={need.value} value={need.value}>
              {need.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Button variant="text" onClick={() => router.push("/finder")}>
        Reset
      </Button>
    </Stack>
  );
}
