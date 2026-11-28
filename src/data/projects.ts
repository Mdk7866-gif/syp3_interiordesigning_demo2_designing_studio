export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  size: string;
  summary: string;
  description: string;
  images: ProjectImage[];
};

const restrainedRetreatImages: ProjectImage[] = [
  {
    src: "/a-restrained-retreat/DSC00341.webp",
    alt: "Living room looking through to the dining area and kitchen",
    width: 2560,
    height: 1707,
  },
  {
    src: "/a-restrained-retreat/DSC00236.webp",
    alt: "Interior view from A Restrained Retreat",
    width: 1936,
    height: 2560,
  },
  {
    src: "/a-restrained-retreat/DSC00241.webp",
    alt: "Interior view from A Restrained Retreat",
    width: 2560,
    height: 1707,
  },
  {
    src: "/a-restrained-retreat/DSC00267.webp",
    alt: "Interior view from A Restrained Retreat",
    width: 2560,
    height: 1707,
  },
  {
    src: "/a-restrained-retreat/DSC00270.webp",
    alt: "Interior view from A Restrained Retreat",
    width: 1707,
    height: 2560,
  },
  {
    src: "/a-restrained-retreat/DSC00291.webp",
    alt: "Interior view from A Restrained Retreat",
    width: 2560,
    height: 1707,
  },
  {
    src: "/a-restrained-retreat/DSC00304.webp",
    alt: "Interior view from A Restrained Retreat",
    width: 2560,
    height: 1707,
  },
  {
    src: "/a-restrained-retreat/DSC00321.webp",
    alt: "Interior view from A Restrained Retreat",
    width: 1707,
    height: 2560,
  },
  {
    src: "/a-restrained-retreat/DSC00322.webp",
    alt: "Interior view from A Restrained Retreat",
    width: 2560,
    height: 1707,
  },
  {
    src: "/a-restrained-retreat/DSC00326.webp",
    alt: "Interior view from A Restrained Retreat",
    width: 2560,
    height: 1707,
  },
];


const silverLiningMansionImages: ProjectImage[] = [
  {
    src: "/silver-lining-mansion/NOW_8204.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8011.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8015.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8021.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8027.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8033.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8041.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8050.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8056.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8062.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8079.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8090.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8094.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8115.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8117.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8119.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8138.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8142.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8144.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1706,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8151.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8159.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
  {
    src: "/silver-lining-mansion/NOW_8178.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8182.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8192.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 2560,
    height: 1707,
  },
  {
    src: "/silver-lining-mansion/NOW_8200.webp",
    alt: "Interior view from Silver Lining Mansion",
    width: 1707,
    height: 2560,
  },
];

const hiTechImages: ProjectImage[] = [
  {
    src: "/hi-tech/DSC04738.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 2560,
  },
  {
    src: "/hi-tech/DSC04681.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04683.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04687.webp",
    alt: "Interior view from Hi-Tech",
    width: 1706,
    height: 2560,
  },
  {
    src: "/hi-tech/DSC04692.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04699.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04703.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04709.webp",
    alt: "Interior view from Hi-Tech",
    width: 1706,
    height: 2560,
  },
  {
    src: "/hi-tech/DSC04710.webp",
    alt: "Interior view from Hi-Tech",
    width: 1944,
    height: 2560,
  },
  {
    src: "/hi-tech/DSC04711.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04712.webp",
    alt: "Interior view from Hi-Tech",
    width: 1706,
    height: 2560,
  },
  {
    src: "/hi-tech/DSC04716.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04723.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04726.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04727.webp",
    alt: "Interior view from Hi-Tech",
    width: 1706,
    height: 2560,
  },
  {
    src: "/hi-tech/DSC04728.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04732.webp",
    alt: "Interior view from Hi-Tech",
    width: 2560,
    height: 1706,
  },
  {
    src: "/hi-tech/DSC04734.webp",
    alt: "Interior view from Hi-Tech",
    width: 1706,
    height: 2560,
  },
  {
    src: "/hi-tech/DSC04735.webp",
    alt: "Interior view from Hi-Tech",
    width: 1706,
    height: 2560,
  },
];

const residence171Images: ProjectImage[] = [
  {
    src: "/abhishek-agarwal/DSC00669-2.webp",
    alt: "Interior view from Residence 171",
    width: 1706,
    height: 2560,
  },
  {
    src: "/abhishek-agarwal/DSC00650-1.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00611-1.webp",
    alt: "Interior view from Residence 171",
    width: 1706,
    height: 2560,
  },
  {
    src: "/abhishek-agarwal/DSC00603-1.webp",
    alt: "Interior view from Residence 171",
    width: 1706,
    height: 2560,
  },
  {
    src: "/abhishek-agarwal/DSC00594-1.webp",
    alt: "Interior view from Residence 171",
    width: 1706,
    height: 2560,
  },
  {
    src: "/abhishek-agarwal/DSC00587-1.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00576-1.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00573-1.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00552-1.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00532-1.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1707,
  },
  {
    src: "/abhishek-agarwal/DSC00522-2.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00515-3.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 2560,
  },
  {
    src: "/abhishek-agarwal/DSC00511.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00501-1.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00493.webp",
    alt: "Interior view from Residence 171",
    width: 1706,
    height: 2560,
  },
  {
    src: "/abhishek-agarwal/DSC00488-1.webp",
    alt: "Interior view from Residence 171",
    width: 1706,
    height: 2560,
  },
  {
    src: "/abhishek-agarwal/DSC00481-1.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00478-1.webp",
    alt: "Interior view from Residence 171",
    width: 1706,
    height: 2560,
  },
  {
    src: "/abhishek-agarwal/DSC00453-1.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00448-2.webp",
    alt: "Interior view from Residence 171",
    width: 2560,
    height: 1706,
  },
  {
    src: "/abhishek-agarwal/DSC00446-3.webp",
    alt: "Interior view from Residence 171",
    width: 1707,
    height: 2560,
  },
  {
    src: "/abhishek-agarwal/DSC00441-2.webp",
    alt: "Interior view from Residence 171",
    width: 1706,
    height: 2560,
  },
];

const manorHouseImages: ProjectImage[] = [
  {
    src: "/manor-house/Parents-Bedroom.webp",
    alt: "Parents Bedroom at Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/Master-Walkin-Bathroom.webp",
    alt: "Master Walkin Bathroom at Manor House",
    width: 1706,
    height: 2560,
  },
  {
    src: "/manor-house/Master-Bedroom.webp",
    alt: "Master Bedroom at Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/living-room-5.webp",
    alt: "living room (5) at Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/Living-room-3.webp",
    alt: "Living room (3) at Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/Hometheatre-1.webp",
    alt: "Hometheatre at Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/Guest-Bedroom.webp",
    alt: "Guest Bedroom at Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/FF-Passage-Seating-1.webp",
    alt: "FF Passage Seating at Manor House",
    width: 1706,
    height: 2560,
  },
  {
    src: "/manor-house/DSC04648.webp",
    alt: "Interior view from Manor House",
    width: 1706,
    height: 2560,
  },
  {
    src: "/manor-house/DSC01828.webp",
    alt: "Interior view from Manor House",
    width: 1706,
    height: 2560,
  },
  {
    src: "/manor-house/DSC01826.webp",
    alt: "Interior view from Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/DSC01742.webp",
    alt: "Interior view from Manor House",
    width: 1706,
    height: 2560,
  },
  {
    src: "/manor-house/DSC01699.webp",
    alt: "Interior view from Manor House",
    width: 1706,
    height: 2560,
  },
  {
    src: "/manor-house/Dry-Kitchen.webp",
    alt: "Dry Kitchen at Manor House",
    width: 2560,
    height: 1707,
  },
  {
    src: "/manor-house/Drawing-Room-1.webp",
    alt: "Drawing Room at Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/Drawing-room-2.webp",
    alt: "Drawing room (2) at Manor House",
    width: 1706,
    height: 2560,
  },
  {
    src: "/manor-house/Dining-area-3.webp",
    alt: "Dining area (3) at Manor House",
    width: 1706,
    height: 2560,
  },
  {
    src: "/manor-house/Bar-Lounge-area-8.webp",
    alt: "Bar Lounge area (8) at Manor House",
    width: 2560,
    height: 2560,
  },
  {
    src: "/manor-house/Bar-Lounge-area-4.webp",
    alt: "Bar Lounge area (4) at Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/Bar-Lounge-area-2.webp",
    alt: "Bar Lounge area (2) at Manor House",
    width: 2560,
    height: 1706,
  },
  {
    src: "/manor-house/Bar-Lounge-area-3.webp",
    alt: "Bar Lounge area (3) at Manor House",
    width: 2560,
    height: 1706,
  },
];

const casaOpulenceImages: ProjectImage[] = [
  {
    src: "/casa-opulence/DSC07523-2.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/DSC07529.webp",
    alt: "Interior view from Casa Opulence",
    width: 2034,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07541.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07554.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07560.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07584.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/DSC07585.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07587.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07597.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07609.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/DSC07653.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/DSC07662.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/DSC07677.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/DSC07682.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07689.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/DSC07694.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07698.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07903.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/DSC07916.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07943.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07949.webp",
    alt: "Interior view from Casa Opulence",
    width: 1708,
    height: 2560,
  },
  {
    src: "/casa-opulence/DSC07996.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/Ext-2.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/MG-5.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/MG-11.webp",
    alt: "Interior view from Casa Opulence",
    width: 2560,
    height: 1707,
  },
  {
    src: "/casa-opulence/Vraj-Garden-9.webp",
    alt: "Vraj Garden 9 at Casa Opulence",
    width: 2560,
    height: 2560,
  },
  {
    src: "/casa-opulence/Vraj-Garden-14.webp",
    alt: "Vraj Garden 14 at Casa Opulence",
    width: 1763,
    height: 2560,
  },
  {
    src: "/casa-opulence/Vraj-Garden-16.webp",
    alt: "Vraj Garden 16 at Casa Opulence",
    width: 2560,
    height: 2560,
  },
  {
    src: "/casa-opulence/Vraj-Garden-19-2.webp",
    alt: "Vraj Garden 19 (2) at Casa Opulence",
    width: 2560,
    height: 1744,
  },
];

const parkviewImages: ProjectImage[] = [
  {
    src: "/parkview/6_parkview.webp",
    alt: "6_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/2_parkview.webp",
    alt: "2_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/3_parkview.webp",
    alt: "3_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/1_parkview.webp",
    alt: "1_parkview at Parkview",
    width: 1844,
    height: 2560,
  },
  {
    src: "/parkview/4_parkview.webp",
    alt: "4_parkview at Parkview",
    width: 1844,
    height: 2560,
  },
  {
    src: "/parkview/5_parkview.webp",
    alt: "5_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/7_parkview.webp",
    alt: "7_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/8_parkview.webp",
    alt: "8_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/9_parkview.webp",
    alt: "9_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/10_parkview.webp",
    alt: "10_parkview- at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/11_parkview.webp",
    alt: "11_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/12_parkview.webp",
    alt: "12_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/13_parkview.webp",
    alt: "13_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/14_parkview.webp",
    alt: "14_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
  {
    src: "/parkview/15_parkview.webp",
    alt: "15_parkview at Parkview",
    width: 2560,
    height: 1707,
  },
];

export const projects: Project[] = [
  {
    slug: "a-restrained-retreat",
    name: "A Restrained Retreat",
    category: "Apartment",
    size: "2,200 sq.ft.",
    summary: "A calm apartment shaped by quiet materials and an easy flow between rooms.",
    description:
      "A 2,200 sq.ft. apartment planned as a quiet place to live. Soft neutrals, timber, stone, and fabric sit together without extra ornament, so the rooms stay open, warm, and connected.",
    images: restrainedRetreatImages,
  },
  {
    slug: "silver-lining-mansion",
    name: "Silver Lining Mansion",
    category: "Villa",
    size: "12,500 sq.ft.",
    summary: "A large home of clean lines, quiet luxury, and rooms made for both gathering and rest.",
    description: "A 12,500 sq.ft. villa with open rooms for the family and quieter bedrooms set apart. Materials stay refined, so the house feels comfortable without looking overdone.",
    images: silverLiningMansionImages,
  },
  {
    slug: "hi-tech",
    name: "Hi-Tech",
    category: "Office",
    size: "Fourth floor",
    summary: "A high-rise office in blue, grey, and timber, planned for calm focused work.",
    description: "An office on the fourth floor of a high-rise. Blues and greys sit with timber and plants, and daylight plus quieter surfaces keep the rooms easy to work in.",
    images: hiTechImages,
  },
  {
    slug: "abhishek-agarwal",
    name: "Residence 171",
    category: "Villa",
    size: "10,500 sq.ft.",
    summary: "A family house of strong lines, mixed materials, and a few unexpected rooms.",
    description: "A 10,500 sq.ft. family home. Straight lines meet softer curves, and each room has its own character, from a bright bathroom to a card room upstairs.",
    images: residence171Images,
  },
  {
    slug: "manor-house",
    name: "Manor House",
    category: "Villa",
    size: "14,700 sq.ft.",
    summary: "A four-storey family house with everyday rooms below and a quieter floor above.",
    description: "A 14,700 sq.ft. four-storey home. Daily living sits on the lower floors, the basement holds a theatre and bar lounge, and the top floor is for rest and work.",
    images: manorHouseImages,
  },
  {
    slug: "casa-opulence",
    name: "Casa Opulence",
    category: "Villa",
    size: "7,650 sq.ft.",
    summary: "A limestone villa with a tall living room and quieter rooms stacked above.",
    description: "A 7,650 sq.ft. villa with a limestone front and rooms that step up through the house. The living area rises to double height, with warmer bedrooms and a lounge on the top floor.",
    images: casaOpulenceImages,
  },
  {
    slug: "parkview",
    name: "Parkview",
    category: "Apartment",
    size: "",
    summary: "A light apartment of timber slats, neutral furniture, and black details.",
    description: "An airy apartment where timber slats run across ceilings and walls. Neutral furniture and black accents keep the rooms calm, and large windows bring the light inside.",
    images: parkviewImages,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
