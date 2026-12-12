/**
 * Gallery entries.
 *
 * The entries below are ILLUSTRATIONS: a licensed stock photo ("after") paired with a copy of the
 * same photo with soiling added digitally ("before"). They are not Johnson's projects.
 * To show real jobs: add the two photos to public/images/before-after/, then add an entry with
 * `real: true`. Both photos must be taken from the same spot.
 */
export type Project = {
  id: string;
  title: string;
  category: string;
  note: string;
  before: string;
  after: string;
  alt: string;
  real: boolean;
};

const pair = (id: string) => ({
  before: `/images/before-after/${id}-before.jpg`,
  after: `/images/before-after/${id}-after.jpg`,
});

export const projects: Project[] = [
  {
    id: "driveway",
    title: "Driveway",
    category: "Driveway cleaning",
    note: "Traffic grime and organic staining settle into concrete and darken it over time.",
    alt: "a long concrete driveway",
    real: false,
    ...pair("driveway"),
  },
  {
    id: "siding",
    title: "House siding",
    category: "House washing",
    note: "Green algae and streaking are common on shaded walls in humid climates.",
    alt: "a house with yellow lap siding",
    real: false,
    ...pair("siding"),
  },
  {
    id: "concrete",
    title: "Concrete & walkway",
    category: "Concrete cleaning",
    note: "Front drives and walks set the first impression of a home.",
    alt: "the driveway and walkway of a brick home",
    real: false,
    ...pair("concrete"),
  },
  {
    id: "storefront",
    title: "Storefront",
    category: "Commercial cleaning",
    note: "Pavement outside a business collects spills, gum and foot traffic.",
    alt: "a shop front and its brick paver sidewalk",
    real: false,
    ...pair("storefront"),
  },
  {
    id: "deck",
    title: "Wood deck",
    category: "Outdoor surface restoration",
    note: "Weathering and mildew turn warm wood dull and gray.",
    alt: "wooden deck boards",
    real: false,
    ...pair("deck"),
  },
];
