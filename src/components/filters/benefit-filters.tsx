"use client";

import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import type { Category, Country } from "@/types/content";

export default function BenefitFilters({
  countries,
  categories,
  basePath = "/benefits",
  withSearch = false,
}: {
  countries: Pick<Country, "name" | "slug">[];
  categories: Pick<Category, "name" | "slug">[];
  basePath?: string;
  withSearch?: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [term, setTerm] = useState(searchParams.get("q") ?? "");

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    router.push(query ? `${basePath}?${query}` : basePath);
  };

  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
      {withSearch && (
        <Stack
          component="form"
          direction="row"
          spacing={1}
          onSubmit={(event) => {
            event.preventDefault();
            update("q", term.trim());
          }}
          sx={{ flexGrow: 1 }}
        >
          <TextField
            size="small"
            fullWidth
            label="Search benefits"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          />
          <Button type="submit" variant="contained">
            Search
          </Button>
        </Stack>
      )}

      <FormControl size="small" sx={{ width: { xs: "100%", md: 220 }, minWidth: 0 }}>
        <InputLabel id="country-filter">Country</InputLabel>
        <Select
          labelId="country-filter"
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

      <FormControl size="small" sx={{ width: { xs: "100%", md: 260 }, minWidth: 0 }}>
        <InputLabel id="category-filter">Category</InputLabel>
        <Select
          labelId="category-filter"
          label="Category"
          value={searchParams.get("category") ?? ""}
          onChange={(event) => update("category", event.target.value)}
        >
          <MenuItem value="">All categories</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category.slug} value={category.slug}>
              {category.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
}
