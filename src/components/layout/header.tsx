"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useState } from "react";

const directoryLinks = [
  { label: "Find benefits", href: "/finder" },
  { label: "Categories", href: "/categories" },
  { label: "Guides", href: "/guides" },
  { label: "Search", href: "/search" },
];

export default function Header({
  countries,
}: {
  countries: { name: string; slug: string }[];
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [countriesAnchor, setCountriesAnchor] = useState<null | HTMLElement>(null);

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider", bgcolor: "background.paper" }}
    >
      <Container>
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <Typography variant="h3" component="span" sx={{ fontWeight: 700, whiteSpace: "nowrap" }}>
              Gov Benefit Guide
            </Typography>
          </Link>

          <Box sx={{ flexGrow: 1 }} />

          <Stack component="nav" aria-label="Main" direction="row" spacing={1} sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}>
            <Button
              color="inherit"
              endIcon={<KeyboardArrowDownIcon />}
              aria-haspopup="menu"
              aria-expanded={Boolean(countriesAnchor)}
              onClick={(event) => setCountriesAnchor(event.currentTarget)}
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

            {directoryLinks.map((link) => (
              <Button key={link.href} color="inherit" component={Link} href={link.href}>
                {link.label}
              </Button>
            ))}
          </Stack>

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
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box
          id="mobile-nav"
          sx={{ width: 280 }}
          role="presentation"
          onClick={() => setDrawerOpen(false)}
        >
          <Typography variant="h3" component="p" sx={{ px: 2, py: 2 }}>
            Browse
          </Typography>
          <Divider />
          <List aria-label="Countries">
            {countries.map((country) => (
              <ListItemButton
                key={country.slug}
                component={Link}
                href={`/country/${country.slug}`}
              >
                <ListItemText primary={country.name} />
              </ListItemButton>
            ))}
          </List>
          <Divider />
          <List aria-label="Directory">
            {directoryLinks.map((link) => (
              <ListItemButton key={link.href} component={Link} href={link.href}>
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
