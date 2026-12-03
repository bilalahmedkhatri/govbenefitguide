import ApartmentOutlined from "@mui/icons-material/ApartmentOutlined";
import AccessibilityNewOutlined from "@mui/icons-material/AccessibilityNewOutlined";
import BoltOutlined from "@mui/icons-material/BoltOutlined";
import DirectionsBusOutlined from "@mui/icons-material/DirectionsBusOutlined";
import ElderlyOutlined from "@mui/icons-material/ElderlyOutlined";
import FamilyRestroomOutlined from "@mui/icons-material/FamilyRestroomOutlined";
import GroupsOutlined from "@mui/icons-material/GroupsOutlined";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import MedicalServicesOutlined from "@mui/icons-material/MedicalServicesOutlined";
import ReceiptLongOutlined from "@mui/icons-material/ReceiptLongOutlined";
import RestaurantOutlined from "@mui/icons-material/RestaurantOutlined";
import SavingsOutlined from "@mui/icons-material/SavingsOutlined";
import SchoolOutlined from "@mui/icons-material/SchoolOutlined";
import StorefrontOutlined from "@mui/icons-material/StorefrontOutlined";
import ThunderstormOutlined from "@mui/icons-material/ThunderstormOutlined";
import WifiOutlined from "@mui/icons-material/WifiOutlined";
import WorkOutlined from "@mui/icons-material/WorkOutlined";
import Box from "@mui/material/Box";
import type { SvgIconComponent } from "@mui/icons-material";

type Art = { icon: SvgIconComponent; bg: string; fg: string };

const ART: Record<string, Art> = {
  "financial-assistance": { icon: SavingsOutlined, bg: "#e7f0ef", fg: "#0f4c5c" },
  "food-nutrition": { icon: RestaurantOutlined, bg: "#fbeadd", fg: "#9a3412" },
  "housing-rental": { icon: ApartmentOutlined, bg: "#e9eef7", fg: "#1e3a6e" },
  "utility-energy": { icon: BoltOutlined, bg: "#fdf3d8", fg: "#8a5a00" },
  "healthcare-medical": { icon: MedicalServicesOutlined, bg: "#fde8e8", fg: "#8f1d1d" },
  "education-student": { icon: SchoolOutlined, bg: "#ece7f6", fg: "#4b2e83" },
  "employment-unemployment": { icon: WorkOutlined, bg: "#e6f2ea", fg: "#1f5c3a" },
  "disability-support": { icon: AccessibilityNewOutlined, bg: "#e8eef3", fg: "#24526e" },
  "seniors-retirement": { icon: ElderlyOutlined, bg: "#f6ece2", fg: "#7a4a22" },
  "family-childcare": { icon: FamilyRestroomOutlined, bg: "#fdeaf0", fg: "#8a2748" },
  "internet-mobile": { icon: WifiOutlined, bg: "#e6f0f6", fg: "#1b4f72" },
  "business-grants": { icon: StorefrontOutlined, bg: "#eaf0e4", fg: "#3d5a24" },
  "tax-credits-rebates": { icon: ReceiptLongOutlined, bg: "#f0ece2", fg: "#6b5320" },
  "transport-travel": { icon: DirectionsBusOutlined, bg: "#e8eef6", fg: "#2b4a73" },
  "emergency-disaster": { icon: ThunderstormOutlined, bg: "#fbe9e2", fg: "#93331a" },
  "community-local": { icon: GroupsOutlined, bg: "#e9f1ea", fg: "#2f5d3a" },
};

const FALLBACK: Art = { icon: InfoOutlined, bg: "#eef1f0", fg: "#0f4c5c" };

// Local SVG art instead of stock photos: no licensing risk, and the same
// paths can later be served from object storage (e.g. Backblaze B2).
export default function CategoryArt({
  slug,
  iconSize = 48,
  height,
}: {
  slug?: string;
  iconSize?: number;
  height?: number;
}) {
  const art = (slug && ART[slug]) || FALLBACK;
  const Icon = art.icon;

  return (
    <Box
      aria-hidden
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: art.bg,
        borderRadius: 1,
        display: "grid",
        placeItems: "center",
        ...(height ? { height } : { aspectRatio: "16 / 9" }),
      }}
    >
      <Box
        sx={{
          position: "absolute",
          width: "72%",
          aspectRatio: "1",
          borderRadius: "50%",
          bgcolor: "rgba(255, 255, 255, 0.55)",
          top: "-34%",
          right: "-14%",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          width: "46%",
          aspectRatio: "1",
          borderRadius: "50%",
          bgcolor: "rgba(255, 255, 255, 0.35)",
          bottom: "-24%",
          left: "-10%",
        }}
      />
      <Icon sx={{ position: "relative", fontSize: iconSize, color: art.fg }} />
    </Box>
  );
}
