export type Service = {
  slug: string;
  name: string;
  /** false = not verified through the business's own listings; shown as "ask about availability". */
  confirmed: boolean;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  covers: string[];
  askAbout: string;
  image: { src: string; alt: string; position?: string };
};

export const services: Service[] = [
  {
    slug: "house-washing",
    name: "House Washing",
    confirmed: true,
    summary: "Remove dirt, grime, algae and buildup to restore the look of your home's exterior.",
    metaTitle: "House Washing in Albany, GA",
    metaDescription:
      "House washing in Albany, GA. Remove dirt, algae and grime from siding, brick and trim. Request an estimate from Johnson's Pressure Washing.",
    heading: "House washing in Albany, GA",
    intro:
      "Humid South Georgia summers are hard on a home's exterior. Algae, mildew, pollen and road dust build up on siding until the whole house looks tired. A thorough wash brings the color and clean lines back.",
    covers: ["Vinyl and painted siding", "Brick and stucco", "Trim, soffits and fascia", "Porches and entryways"],
    askAbout:
      "Tell us your siding material and roughly how many stories. Delicate surfaces call for a low-pressure soft wash rather than high pressure.",
    image: {
      src: "/images/house-washing.jpg",
      alt: "Technician in rain gear spraying down the gray siding of a house",
      position: "50% 30%",
    },
  },
  {
    slug: "driveway-concrete-cleaning",
    name: "Driveway & Concrete Cleaning",
    confirmed: true,
    summary: "Driveways, sidewalks, walkways, patios and other concrete, cleaned with hot water capability.",
    metaTitle: "Driveway Cleaning in Albany, GA",
    metaDescription:
      "Driveway and concrete cleaning in Albany, GA with hot water capability and industrial-strength soaps. Request an estimate today.",
    heading: "Driveway cleaning and concrete washing in Albany, GA",
    intro:
      "Does your driveway need a hot bath? Hot water and industrial-strength soaps cut through grime that cold water leaves behind, and bring concrete surfaces back to life.",
    covers: ["Driveways and parking pads", "Sidewalks and walkways", "Patios and porch slabs", "Curbs and entry steps"],
    askAbout: "Mention oil spots, rust or clay staining up front so we can tell you what to expect from cleaning.",
    image: { src: "/images/driveway-cleaning.jpg", alt: "Long clean concrete driveway leading to a two-car garage", position: "50% 70%" },
  },
  {
    slug: "roof-cleaning",
    name: "Roof Cleaning",
    confirmed: true,
    summary: "Exterior roof cleaning that lifts dark streaks and growth and improves curb appeal.",
    metaTitle: "Roof Cleaning in Albany, GA",
    metaDescription:
      "Roof cleaning in Albany, GA to remove dark streaks and organic growth. Request an estimate from Johnson's Pressure Washing.",
    heading: "Roof cleaning in Albany, GA",
    intro:
      "Dark streaks and green growth are some of the first things people notice from the street. Roof cleaning removes that discoloration and freshens the look of the whole property.",
    covers: ["Algae and mildew streaking", "Organic growth on roof surfaces", "Residential roofs", "Commercial roofs by request"],
    askAbout:
      "Tell us the roof type, such as shingle, metal or tile, and its approximate age. The right method depends on the material.",
    image: { src: "/images/roof-cleaning.jpg", alt: "Worker spraying down a dark tiled roof" },
  },
  {
    slug: "gutter-cleaning",
    name: "Gutter Cleaning",
    confirmed: true,
    summary: "Clear out accumulated leaves, dirt and debris so your gutters can do their job.",
    metaTitle: "Gutter Cleaning in Albany, GA",
    metaDescription: "Gutter cleaning in Albany, GA. Remove leaves, dirt and debris from your gutters. Request an estimate today.",
    heading: "Gutter cleaning in Albany, GA",
    intro:
      "Pine straw, oak leaves and grit collect fast around here. Clogged gutters spill water down siding and onto foundations, so keeping them clear protects the rest of your exterior.",
    covers: ["Removal of leaves and pine straw", "Flushing out dirt and sludge", "Downspout openings", "Pairs well with a house wash"],
    askAbout: "Let us know if water is overflowing in a particular spot so it gets attention.",
    image: { src: "/images/gutter-cleaning.jpg", alt: "Pressure wand rinsing out a roof gutter", position: "50% 60%" },
  },
  {
    slug: "window-cleaning",
    name: "Window Cleaning",
    confirmed: false,
    summary: "Exterior window cleaning for a finished look. Ask us about availability for your property.",
    metaTitle: "Exterior Window Cleaning Inquiries in Albany, GA",
    metaDescription:
      "Ask Johnson's Pressure Washing about exterior window cleaning for your Albany, GA property when you request an estimate.",
    heading: "Exterior window cleaning",
    intro:
      "Clean glass finishes off a freshly washed exterior. Ask whether exterior window cleaning can be included when you request your estimate, and we will confirm what is available.",
    covers: ["Exterior glass", "Frames and sills", "Storefront windows", "Add-on to a house wash"],
    askAbout: "Share the number of windows and stories so we can confirm whether we can take it on.",
    image: { src: "/images/window-cleaning.jpg", alt: "Gloved hand drawing a squeegee across a soapy window" },
  },
  {
    slug: "commercial-pressure-washing",
    name: "Commercial Pressure Washing",
    confirmed: true,
    summary: "Buildings, storefronts, sidewalks, restaurant exteriors and other business properties.",
    metaTitle: "Commercial Pressure Washing in Albany, GA",
    metaDescription:
      "Commercial pressure washing in Albany, GA for storefronts, sidewalks, restaurant exteriors and buildings. Request a commercial estimate.",
    heading: "Commercial pressure washing in Albany, GA",
    intro:
      "Customers judge a business before they reach the door. Clean entries, sidewalks and walls tell them the place is looked after.",
    covers: ["Storefronts and building exteriors", "Sidewalks and entryways", "Restaurant exterior areas", "Other business properties"],
    askAbout: "Tell us your business hours and any access limits so the work can be planned around your customers.",
    image: { src: "/images/commercial-washing.jpg", alt: "Worker using a surface cleaner on the pavement outside a shop entrance" },
  },
  {
    slug: "deck-patio-cleaning",
    name: "Deck & Patio Cleaning",
    confirmed: true,
    summary: "Refresh outdoor living spaces by removing built-up dirt, grime and mildew.",
    metaTitle: "Deck and Patio Cleaning in Albany, GA",
    metaDescription: "Deck and patio cleaning in Albany, GA. Remove dirt, grime and mildew from outdoor living spaces. Request an estimate.",
    heading: "Deck and patio cleaning in Albany, GA",
    intro:
      "Decks and patios gray over and get slick as dirt and mildew settle in. Cleaning brings back the surface and makes the space somewhere you want to sit again.",
    covers: ["Wood and composite decks", "Concrete and paver patios", "Steps and railings", "Outdoor entertaining areas"],
    askAbout: "Tell us the decking material and whether you plan to stain or seal afterward.",
    image: { src: "/images/deck-cleaning.jpg", alt: "Close view of rich brown wooden deck boards" },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
