/**
 * Freely licensed photographs, downloaded into this repo.
 * Treatments (duotone, halftone, glitch, grain, cutout frames) are done in CSS.
 * Nothing here is hotlinked.
 */

export interface PhotoCredit {
  id: string;
  file: string;
  alt: string;
  author: string;
  /** Extra credit when a Commons editor made a derived file we use. */
  editor?: string;
  license: "CC BY-SA 4.0" | "CC BY-SA 3.0";
  licenseUrl: string;
  sourceUrl: string;
  taken: string;
}

export const photos: PhotoCredit[] = [
  {
    id: "qatar",
    file: "images/qatar.webp",
    alt: "Lionel Messi in Argentina's shirt at the 2022 World Cup, against Mexico",
    author: "Hossein Zohrevand, Tasnim News Agency",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Lionel-Messi-Argentina-2022-FIFA-World-Cup_sharpness.jpg",
    taken: "26 November 2022",
  },
  {
    id: "nigeria",
    file: "images/nigeria.webp",
    alt: "Lionel Messi celebrating a goal for Argentina against Nigeria at the 2018 World Cup",
    author: "Kirill Venediktov",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Messi_vs_Nigeria1.jpg",
    taken: "26 June 2018",
  },
  {
    id: "barcelona",
    file: "images/barcelona.webp",
    alt: "Lionel Messi in a Barcelona shirt, 2011, with the background removed",
    author: "Christopher Johnson",
    editor: "CHUCAO (background removed on Wikimedia Commons)",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Lionel_Messi,_Player_of_FC_Barcelona_team.JPG",
    taken: "15 December 2011",
  },
  {
    id: "argentina2011",
    file: "images/argentina-2011.webp",
    alt: "Lionel Messi playing for Argentina against Portugal in 2011, with the background removed",
    author: "Fanny Schertzer",
    editor: "CHUCAO (background removed on Wikimedia Commons)",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Lionel_Messi,_Player_of_Argentina_national_football_team.JPG",
    taken: "9 February 2011",
  },
];

export function photoById(id: string): PhotoCredit {
  const photo = photos.find((item) => item.id === id);
  if (!photo) throw new Error(`Missing photo ${id}`);
  return photo;
}

export function photoUrl(photo: PhotoCredit): string {
  return `${import.meta.env.BASE_URL}${photo.file}`;
}
