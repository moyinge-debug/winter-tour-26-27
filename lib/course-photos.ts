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
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/The_Golf_Club_at_Dove_Mountain_%28Saguaro%29_no_3.jpg/1280px-The_Golf_Club_at_Dove_Mountain_%28Saguaro%29_no_3.jpg",
    alt: "Ørkenbane med fairway og vannhinder",
    title: "The Golf Club at Dove Mountain (Saguaro), hull 3",
    creator: "Bernard Gagnon",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Golf_Club_at_Dove_Mountain_(Saguaro)_no_3.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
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
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/DSC_6941_A_golfer_follows_through_on_a_powerful_tee_shot_under_a_clear_blue_sky_palm_trees_and_rolling_hills_in_the_background.jpg/1280px-DSC_6941_A_golfer_follows_through_on_a_powerful_tee_shot_under_a_clear_blue_sky_palm_trees_and_rolling_hills_in_the_background.jpg",
    alt: "Golfspiller slår ut med fairway, palmer og åser i bakgrunnen",
    title: "A golfer follows through on a tee shot",
    creator: "PattayaPatrol",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:DSC_6941_A_golfer_follows_through_on_a_powerful_tee_shot_under_a_clear_blue_sky_palm_trees_and_rolling_hills_in_the_background.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  9: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/DSC_6923_A_peaceful_golf_course_fairway_winding_alongside_a_calm_water_hazard_framed_by_palm_trees_and_distant_hills_under_a_clear_blue_sky.jpg/1280px-DSC_6923_A_peaceful_golf_course_fairway_winding_alongside_a_calm_water_hazard_framed_by_palm_trees_and_distant_hills_under_a_clear_blue_sky.jpg",
    alt: "Tropisk fairway ved et vannhinder med palmer og åser",
    title: "A peaceful golf course fairway with a water hazard",
    creator: "PattayaPatrol",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:DSC_6923_A_peaceful_golf_course_fairway_winding_alongside_a_calm_water_hazard_framed_by_palm_trees_and_distant_hills_under_a_clear_blue_sky.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};
