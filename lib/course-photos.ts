export interface CoursePhoto {
  src: string;
  alt: string;
  title: string;
  creator: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
}

export const coursePhotos: Record<number, CoursePhoto> = {
  1: {
    src: "https://upload.wikimedia.org/wikipedia/commons/d/dc/Firefly_autonomous_lawn_mowers_at_a_golf_course.jpg",
    alt: "Fairways klargjøres til Black Desert Championship",
    title: "Firefly autonomous lawn mowers at a golf course",
    creator: "Lawnjunkie",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Firefly_autonomous_lawn_mowers_at_a_golf_course.jpg",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  2: {
    src: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Bogstad_Oslo_Golfklubb_IMG_8681.JPG",
    alt: "Oslo Golfklubb på Bogstad",
    title: "Bogstad Oslo Golfklubb IMG 8681",
    creator: "Bjoertvedt",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bogstad_Oslo_Golfklubb_IMG_8681.JPG",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  3: {
    src: "https://live.staticflickr.com/3227/2701450811_c6c3e3635b_b.jpg",
    alt: "Medinah Country Club i Illinois",
    title: "Medinah Country Club, Medinah, Illinois",
    creator: "danperry.com",
    sourceUrl: "https://www.flickr.com/photos/71018547@N00/2701450811",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  4: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Lofoten_Links_green.jpg/1280px-Lofoten_Links_green.jpg",
    alt: "Green på Lofoten Links med fjellandskap i bakgrunnen",
    title: "Lofoten Links green",
    creator: "Zerblatt",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lofoten_Links_green.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  5: {
    src: "https://upload.wikimedia.org/wikipedia/commons/d/d1/OldHeadGolfLinks18thHole.jpg",
    alt: "Det 18. hullet på Old Head Golf Links",
    title: "OldHeadGolfLinks18thHole",
    creator: "tiarescott",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:OldHeadGolfLinks18thHole.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  6: {
    src: "https://live.staticflickr.com/343/19218426802_4630f4ca9b_b.jpg",
    alt: "Golfbane i Whistler, British Columbia",
    title: "Golf Course, Whistler",
    creator: "dbaron",
    sourceUrl: "https://www.flickr.com/photos/14869313@N00/19218426802",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  7: {
    src: "https://upload.wikimedia.org/wikipedia/commons/4/48/Bandon_Trails_approaching_the_18th_fairway.jpg",
    alt: "Fairway på Bandon Trails ved Bandon Dunes",
    title: "Bandon Trails approaching the 18th fairway",
    creator: "Mwlloyd1216",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bandon_Trails_approaching_the_18th_fairway.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  8: {
    src: "https://live.staticflickr.com/7070/6866375859_a44ba65310_b.jpg",
    alt: "Morgenlys over Moonlight Basin i Montana",
    title: "morning in moonlight basin",
    creator: "Fisherga",
    sourceUrl: "https://www.flickr.com/photos/84724476@N00/6866375859",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  9: {
    src: "https://live.staticflickr.com/4542/38099589104_5ddb9d2231_b.jpg",
    alt: "Luftfoto av Albany Resort på Bahamas",
    title: "Albany-Bahamas #Shotondrone",
    creator: "Daniel Piraino",
    sourceUrl: "https://www.flickr.com/photos/34457549@N08/38099589104",
    license: "CC BY-NC-ND 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-nc-nd/2.0/",
  },
};
