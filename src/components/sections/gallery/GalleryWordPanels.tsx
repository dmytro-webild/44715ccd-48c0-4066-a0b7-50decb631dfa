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
    imageSrc: "https://img.b2bpic.net/free-photo/stationery-lying-paper-sheet_23-2147823690.jpg",
    imageAlt: "Stationery lying on paper sheet",
  },
  {
    title: "Fjord",
    category: "Field Guide & Web",
    description: "Digital platform and route guide for Scandinavian expedition tours.",
    imageSrc: "https://img.b2bpic.net/free-photo/old-fishing-boat-from_1401-326.jpg",
    imageAlt: "Old Fishing boat from above",
  },
  {
    title: "Marlo",
    category: "Visual Identity",
    description: "Brand identity, packaging and digital presence for specialty coffee roasters.",
    imageSrc: "https://img.b2bpic.net/free-photo/desk-with-objects_23-2147982362.jpg",
    imageAlt: "Desk with objects",
  },
  {
    title: "Vinter",
    category: "Architecture Portfolio",
    description: "Web design and portfolio system for modern architectural practice.",
    imageSrc: "https://img.b2bpic.net/free-photo/detail-shot-patterned-wall_1359-1004.jpg",
    imageAlt: "Detail shot of patterned wall",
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
