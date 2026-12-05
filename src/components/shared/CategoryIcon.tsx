import CheckroomOutlinedIcon from "@mui/icons-material/CheckroomOutlined";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import ChairOutlinedIcon from "@mui/icons-material/ChairOutlined";
import CakeOutlinedIcon from "@mui/icons-material/CakeOutlined";
import LocalCafeOutlinedIcon from "@mui/icons-material/LocalCafeOutlined";
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";

const icons = {
  clothing: CheckroomOutlinedIcon,
  perfumes: SpaOutlinedIcon,
  beauty: FaceRetouchingNaturalOutlinedIcon,
  electronics: DevicesOutlinedIcon,
  home: ChairOutlinedIcon,
  sweets: CakeOutlinedIcon,
  coffee: LocalCafeOutlinedIcon,
  gifts: CardGiftcardOutlinedIcon,
};

export default function CategoryIcon({ category }: { category: string }) {
  const Icon =
    icons[category.toLowerCase() as keyof typeof icons] ??
    StorefrontOutlinedIcon;
  return <Icon sx={{ fontSize: 30 }} className="text-accent" />;
}
