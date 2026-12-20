import CenterSwellGallery, { type GalleryItem } from "@/components/showcase/CenterSwellGallery";

export type Work = GalleryItem;

export type GalleryWordPanelsProps = {
  label?: string;
  title?: string;
  items?: Work[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Work[] = [
  {
    title: "Halden",
    category: "Brand & Digital",
    description: "Identity system and product design for a minimalist hardware startup.",
    imageSrc: "https://images.pexels.com/photos/31783554/pexels-photo-31783554.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Halden product design",
  },
  {
    title: "Fjord",
    category: "Field Guide & Web",
    description: "Digital platform and route guide for Scandinavian expedition tours.",
    imageSrc: "https://images.pexels.com/photos/8112139/pexels-photo-8112139.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Fjord expedition platform",
  },
  {
    title: "Marlo",
    category: "Visual Identity",
    description: "Brand identity, packaging and digital presence for specialty coffee roasters.",
    imageSrc: "https://images.pexels.com/photos/8327756/pexels-photo-8327756.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Marlo Coffee visual identity",
  },
  {
    title: "Vinter",
    category: "Architecture Portfolio",
    description: "Web design and portfolio system for modern architectural practice.",
    imageSrc: "https://images.pexels.com/photos/14055666/pexels-photo-14055666.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Vinter Architects portfolio",
  },
];

export default function GalleryWordPanels({
  label = "04 / Selected work",
  title = "Ideas out in the world.",
  items = DEFAULT_ITEMS,
  ariaLabel = "Gallery",
  className = "",
}: GalleryWordPanelsProps) {
  return (
    <CenterSwellGallery
      label={label}
      title={title}
      items={items}
      ariaLabel={ariaLabel}
      className={className}
    />
  );
}
