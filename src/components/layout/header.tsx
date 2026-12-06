"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

type NavCategory = { name: string; slug: string };

// The landing page no longer lists categories, so the header carries them all.
const CATEGORY_GROUPS = [
  {
    title: "Money and bills",
    slugs: ["financial-assistance", "tax-credits-rebates", "utility-energy", "internet-mobile"],
  },
  {
    title: "Food, health and housing",
    slugs: ["food-nutrition", "healthcare-medical", "housing-rental"],
  },
  {
    title: "Work, study and business",
    slugs: ["employment-unemployment", "education-student", "business-grants"],
  },
  {
    title: "Family, disability and retirement",
    slugs: ["family-childcare", "disability-support", "seniors-retirement"],
  },
  {
    title: "Travel, emergencies and community",
    slugs: ["transport-travel", "emergency-disaster", "community-local"],
  },
];

function SearchField({
  autoFocus,
  onDone,
}: {
  autoFocus?: boolean;
  onDone?: () => void;
}) {
  const router = useRouter();
  const [term, setTerm] = useState("");

  return (
    <Stack
      component="form"
      role="search"
      direction="row"
      spacing={1}
      onSubmit={(event) => {
        event.preventDefault();
        const query = term.trim();
        router.push(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
        onDone?.();
      }}
      sx={{ width: "100%" }}
    >
      <TextField
        autoFocus={autoFocus}
        size="small"
        fullWidth
        placeholder="Program, country or keyword"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        slotProps={{
          htmlInput: { "aria-label": "Search benefits" },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
        sx={{ flexGrow: 1, "& .MuiOutlinedInput-root": { borderRadius: 999 } }}
      />
      <Button type="submit" variant="contained" size="small">
        Search
      </Button>
    </Stack>
  );
}

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="search-dialog-title"
      sx={{ "& .MuiDialog-container": { alignItems: "flex-start" } }}
      slotProps={{ paper: { sx: { mt: "18vh", mx: 2, borderRadius: 3 } } }}
    >
      <DialogTitle id="search-dialog-title" sx={{ pb: 1 }}>
        Search benefits
      </DialogTitle>
      <DialogContent>
        <SearchField autoFocus onDone={onClose} />
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5 }}>
          Search published programs by name or description, then narrow the
          results on the search page.
        </Typography>
      </DialogContent>
    </Dialog>
  );
}

export default function Header({
  countries,
  categories,
}: {
  countries: { name: string; slug: string }[];
  categories: NavCategory[];
}) {
  const appBarRef = useRef<HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [countriesAnchor, setCountriesAnchor] = useState<null | HTMLElement>(null);
  // Anchor position for the mega menu, so it opens centred under the header.
  const [megaPosition, setMegaPosition] = useState<{ top: number; left: number } | null>(null);

  const bySlug = new Map(categories.map((category) => [category.slug, category]));
  const grouped = new Set(CATEGORY_GROUPS.flatMap((group) => group.slugs));
  const groups = CATEGORY_GROUPS.map((group) => ({
    title: group.title,
    items: group.slugs
      .map((slug) => bySlug.get(slug))
      .filter((category): category is NavCategory => Boolean(category)),
  }));
  const leftovers = categories.filter((category) => !grouped.has(category.slug));
  if (leftovers.length) groups[groups.length - 1].items.push(...leftovers);

  const closeAll = () => {
    setMegaPosition(null);
    setCountriesAnchor(null);
    setSearchOpen(false);
    setDrawerOpen(false);
  };

  return (
    <AppBar
      ref={appBarRef}
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider", bgcolor: "background.paper" }}
    >
      <Container>
        <Toolbar
          disableGutters
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "auto 1fr auto", md: "1fr auto 1fr" },
            alignItems: "center",
            columnGap: 2,
          }}
        >
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <Typography
              variant="h3"
              component="span"
              sx={{ fontWeight: 700, whiteSpace: "nowrap" }}
            >
              Gov Benefit Guide
            </Typography>
          </Link>

          <Box
            component="nav"
            aria-label="Directory"
            sx={{
              display: { xs: "none", md: "flex" },
              justifySelf: "center",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            <Button
              color="inherit"
              size="small"
              endIcon={<KeyboardArrowDownIcon />}
              aria-haspopup="dialog"
              aria-expanded={Boolean(megaPosition)}
              onClick={() => {
                const rect = appBarRef.current?.getBoundingClientRect();
                if (!rect) return;
                setMegaPosition({
                  top: rect.bottom,
                  left: rect.left + rect.width / 2,
                });
              }}
              sx={{ display: { xs: "none", lg: "inline-flex" }, whiteSpace: "nowrap" }}
            >
              Categories
            </Button>
            <Popover
              open={Boolean(megaPosition)}
              anchorReference="anchorPosition"
              anchorPosition={megaPosition ?? { top: 0, left: 0 }}
              onClose={() => setMegaPosition(null)}
              transformOrigin={{ vertical: "top", horizontal: "center" }}
              slotProps={{
                paper: {
                  sx: {
                    width: { md: 980 },
                    maxWidth: "calc(100vw - 32px)",
                    mt: 1,
                    p: 2.5,
                  },
                },
              }}
            >
              <Grid container spacing={2}>
                {groups.map((group) => (
                  <Grid key={group.title} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Typography variant="overline" color="text.secondary" component="p">
                      {group.title}
                    </Typography>
                    <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
                      {group.items.map((category) => (
                        <Box component="li" key={category.slug}>
                          <Link
                            href={`/categories/${category.slug}`}
                            onClick={closeAll}
                            style={{ textDecoration: "none", color: "inherit" }}
                          >
                            <Typography
                              variant="body2"
                              sx={{
                                py: 0.75,
                                "&:hover": { color: "primary.main" },
                              }}
                            >
                              {category.name}
                            </Typography>
                          </Link>
                        </Box>
                      ))}
                    </Box>
                  </Grid>
                ))}
              </Grid>
              <Divider sx={{ my: 2 }} />
              <Stack direction="row" spacing={2} justifyContent="space-between">
                <Button component={Link} href="/categories" onClick={closeAll} size="small">
                  All categories
                </Button>
                <Button component={Link} href="/benefits" onClick={closeAll} size="small">
                  All programs
                </Button>
              </Stack>
            </Popover>

            <Button
              color="inherit"
              size="small"
              endIcon={<KeyboardArrowDownIcon />}
              aria-haspopup="menu"
              aria-expanded={Boolean(countriesAnchor)}
              onClick={(event) => setCountriesAnchor(event.currentTarget)}
              sx={{ display: { xs: "none", lg: "inline-flex" }, whiteSpace: "nowrap" }}
            >
              Countries
            </Button>
            <Menu
              anchorEl={countriesAnchor}
              open={Boolean(countriesAnchor)}
              onClose={() => setCountriesAnchor(null)}
            >
              {countries.map((country) => (
                <MenuItem
                  key={country.slug}
                  component={Link}
                  href={`/country/${country.slug}`}
                  onClick={() => setCountriesAnchor(null)}
                >
                  {country.name}
                </MenuItem>
              ))}
            </Menu>

            <Button
              color="inherit"
              size="small"
              component={Link}
              href="/guides"
              sx={{ display: { xs: "none", lg: "inline-flex" }, whiteSpace: "nowrap" }}
            >
              Guides
            </Button>

            <Button
              variant="contained"
              component={Link}
              href="/finder"
              sx={{ ml: 1, whiteSpace: "nowrap" }}
            >
              Find Benefits
            </Button>
          </Box>

          <Box sx={{ justifySelf: "end" }}>
            <IconButton
              aria-label="Open search"
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(true)}
              sx={{ display: { xs: "none", md: "inline-flex" } }}
            >
              <SearchIcon />
            </IconButton>
            <IconButton
              edge="end"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              // The drawer only exists in the DOM while open, so don't reference it before then.
              aria-controls={drawerOpen ? "mobile-nav" : undefined}
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { md: "none" } }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box id="mobile-nav" sx={{ width: 320 }} role="presentation">
          <Stack spacing={1.5} sx={{ p: 2 }}>
            <SearchField onDone={closeAll} />
            <Button variant="contained" component={Link} href="/finder" onClick={closeAll} fullWidth>
              Find Benefits
            </Button>
          </Stack>
          <Divider />
          {groups.map((group) => (
            <List
              key={group.title}
              dense
              subheader={
                <ListSubheader disableSticky>{group.title}</ListSubheader>
              }
            >
              {group.items.map((category) => (
                <ListItemButton
                  key={category.slug}
                  component={Link}
                  href={`/categories/${category.slug}`}
                  onClick={closeAll}
                >
                  <ListItemText primary={category.name} />
                </ListItemButton>
              ))}
            </List>
          ))}
          <Divider />
          <List aria-label="Countries" dense subheader={<ListSubheader disableSticky>Countries</ListSubheader>}>
            {countries.map((country) => (
              <ListItemButton
                key={country.slug}
                component={Link}
                href={`/country/${country.slug}`}
                onClick={closeAll}
              >
                <ListItemText primary={country.name} />
              </ListItemButton>
            ))}
          </List>
          <Divider />
          <List aria-label="Directory" dense>
            <ListItemButton component={Link} href="/benefits" onClick={closeAll}>
              <ListItemText primary="All programs" />
            </ListItemButton>
            <ListItemButton component={Link} href="/categories" onClick={closeAll}>
              <ListItemText primary="All categories" />
            </ListItemButton>
            <ListItemButton component={Link} href="/guides" onClick={closeAll}>
              <ListItemText primary="Guides" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
