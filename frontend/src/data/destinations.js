import { img } from "./site";

export const DESTINATIONS = [
  {
    id: "amalfi-coast",
    name: "Amalfi Coast",
    country: "Italy",
    region: "Europe",
    category: "Coastal escapes",
    tagline: "Sun-drenched cliffs and timeless seaside villages.",
    description:
      "Pastel villages stacked above a glittering sea, lemon groves, and long lunches that turn into evenings.",
    image: img("photo-1561956021-947f09ae0101", 1600),
    hero: img("photo-1612698093158-e07ac200d44e", 2400),
    gallery: [
      img("photo-1612698093158-e07ac200d44e", 1600),
      img("photo-1761309557847-ee63aed92a52", 1600),
      "https://images.pexels.com/photos/17855614/pexels-photo-17855614.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    intro: [
      "Few coastlines carry the Amalfi Coast's quiet magnetism. Villages like Positano, Praiano and Ravello tumble down the cliffs in shades of rose and ochre, while below them the Tyrrhenian Sea shifts between turquoise and deep blue through the day.",
      "This is a destination made for slow travel: a boat along the headlands, a walk on the Path of the Gods, a table set among lemon trees. Mornings begin with espresso and sea air; evenings end with the coast lights reflecting on the water.",
    ],
    highlights: [
      { title: "Positano's pastel lanes", text: "Wander stairways lined with bougainvillea, boutiques and sea-view terraces." },
      { title: "Path of the Gods", text: "A cliffside trail with the entire coastline unfolding beneath your feet." },
      { title: "Ravello's gardens", text: "Villa terraces and cypress avenues suspended high above the sea." },
      { title: "A day on the water", text: "Boat along the headlands to hidden coves and the glow of Capri." },
    ],
    experiences: [
      { title: "Slow boat along the coast", text: "Trace the cliffs by sea, stopping to swim where the road cannot follow." },
      { title: "Lemon-grove lunch", text: "A long family-table lunch among the terraced groves above Amalfi." },
      { title: "Sunset aperitivo in Positano", text: "Golden-hour drinks on a terrace as the village lights come on." },
    ],
    info: [
      { label: "Best time to visit", value: "May-Jun & Sep-Oct" },
      { label: "Getting there", value: "Fly to Naples, then transfer" },
      { label: "Language", value: "Italian" },
      { label: "Currency", value: "Euro (EUR)" },
    ],
    priceFrom: "$4,800",
  },
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    category: "Romantic getaways",
    tagline: "Whitewashed villages suspended over a volcanic caldera.",
    description:
      "Blue domes, caldera-edge terraces and the most talked-about sunsets in the Aegean.",
    image: img("photo-1613395877344-13d4a8e0d49e", 1600),
    hero: img("photo-1533105079780-92b9be482077", 2400),
    gallery: [
      img("photo-1533105079780-92b9be482077", 1600),
      img("photo-1580502304784-8985b7eb7260", 1600),
      "https://images.pexels.com/photos/15532995/pexels-photo-15532995.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    intro: [
      "Santorini is a crescent of volcanic cliffs crowned with white villages. The caldera below was born from one of the largest eruptions in history, and today it gives the island its defining view: a drowned volcano ringed by the deep-blue Aegean.",
      "Days here are unhurried. Walk the caldera path from Fira to Oia, swim from volcanic beaches, and linger over island wine as the villages turn gold at dusk.",
    ],
    highlights: [
      { title: "Oia at dusk", text: "The island's famous sunset, best claimed early from a quiet terrace." },
      { title: "Caldera-edge walk", text: "Follow the cliff path from Fira to Oia, three hours of open sea views." },
      { title: "Akrotiri excavations", text: "A Bronze Age town preserved in volcanic ash, older than memory." },
      { title: "Volcanic beaches", text: "Swim over black sand and red cliffs at Perissa and Red Beach." },
    ],
    experiences: [
      { title: "Private caldera cruise", text: "Sail beneath the cliffs to hot springs and hidden swimming coves." },
      { title: "Island wine tasting", text: "Sample Assyrtiko from vineyards grown in volcanic soil." },
      { title: "Cliffside dinner in Imerovigli", text: "A table at the edge of the caldera as the lights come on." },
    ],
    info: [
      { label: "Best time to visit", value: "Apr-Jun & Sep-Oct" },
      { label: "Getting there", value: "Fly to Santorini or Athens + ferry" },
      { label: "Language", value: "Greek" },
      { label: "Currency", value: "Euro (EUR)" },
    ],
    priceFrom: "$3,900",
  },
  {
    id: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    region: "Europe",
    category: "Mountain retreats",
    tagline: "Green valleys, glass lakes and peaks that never end.",
    description:
      "Chalet villages, scenic railways and alpine air - the mountains at their most restorative.",
    image: img("photo-1729010733988-637a20cc5e37", 1600),
    hero: img("photo-1752957330472-bc92ba1f28a3", 2400),
    gallery: [
      img("photo-1752957330472-bc92ba1f28a3", 1600),
      img("photo-1566475955255-404134a79aeb", 1600),
      "https://images.pexels.com/photos/27981933/pexels-photo-27981933.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    intro: [
      "The Swiss Alps reward every kind of traveller: meadow valleys stitched with wildflowers in summer, mirrored lakes, and railways that climb to viewpoints you would otherwise hike days to reach.",
      "Base yourself in a wooden chalet above Lauterbrunnen or Zermatt, where cowbells carry across the valley and the high peaks glow long after sunset.",
    ],
    highlights: [
      { title: "Lauterbrunnen valley", text: "Seventy-two waterfalls pour from the cliffs of this glacier-carved valley." },
      { title: "Scenic mountain railways", text: "Rack railways and cable cars to terraces high above the treeline." },
      { title: "Lakeside slow days", text: "Swim, row or simply sit by alpine lakes the colour of bottle glass." },
      { title: "Chalet evenings", text: "Wooden lodges, mountain cheese and long conversations by the fire." },
    ],
    experiences: [
      { title: "Sunrise cable car", text: "Beat the day-trippers to a summit terrace for first light on the peaks." },
      { title: "Glacier lake hike", text: "A gentle trail between lakes, with the whole valley below." },
      { title: "Chalet fondue evening", text: "A fireside table, local alpine cheese and mountain stories." },
    ],
    info: [
      { label: "Best time to visit", value: "Jun-Sep hiking, Dec-Mar snow" },
      { label: "Getting there", value: "Fly to Zurich or Geneva, then rail" },
      { label: "Language", value: "German, French, Italian" },
      { label: "Currency", value: "Swiss franc (CHF)" },
    ],
    priceFrom: "$5,600",
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    category: "Cultural journeys",
    tagline: "Emerald terraces, temple mornings and warm seas.",
    description:
      "Jungles and rice terraces in the interior, temples on the water, and surf beaches to the south.",
    image: img("photo-1555400038-63f5ba517a47", 1600),
    hero: img("photo-1559628233-eb1b1a45564b", 2400),
    gallery: [
      img("photo-1559628233-eb1b1a45564b", 1600),
      img("photo-1558005530-a7958896ec60", 1600),
      "https://images.pexels.com/photos/35428411/pexels-photo-35428411.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    intro: [
      "Bali layers landscapes the way few islands can: misty volcano slopes, emerald rice terraces carved by hand, temples standing in the surf, and coral coves fringing the coast.",
      "It is equally a place to do and a place to be - sunrise walks on a volcano, offerings on every doorstep, and afternoons that dissolve into the pool or the sea.",
    ],
    highlights: [
      { title: "Ubud's rice terraces", text: "Walk the Tegalalang ridges at first light, before the day arrives." },
      { title: "Water temples", text: "Ulun Danu floating on its lake, and sea temples at twilight." },
      { title: "Surf and sand", text: "From beginner rollers at Seminyak to reef breaks on the Bukit." },
      { title: "Jungle stays", text: "Open-air pavilions hidden in the palm forest above the Ayung river." },
    ],
    experiences: [
      { title: "Sunrise volcano walk", text: "Climb Mount Batur in the dark and breakfast above the clouds." },
      { title: "Balinese cooking class", text: "Market morning, spice pastes and a feast you made yourself." },
      { title: "Reef snorkelling day", text: "Clear water, coral gardens and a boat lunch on the east coast." },
    ],
    info: [
      { label: "Best time to visit", value: "Apr-Oct dry season" },
      { label: "Getting there", value: "Fly to Denpasar (DPS)" },
      { label: "Language", value: "Indonesian, Balinese" },
      { label: "Currency", value: "Rupiah (IDR)" },
    ],
    priceFrom: "$3,400",
  },
  {
    id: "cappadocia",
    name: "Cappadocia",
    country: "Türkiye",
    region: "Asia",
    category: "Cultural journeys",
    tagline: "Dawn balloons over a valley of stone.",
    description:
      "Fairy chimneys, cave hotels and a sky full of balloons at sunrise - a landscape from another world.",
    image: img("photo-1641128324972-af3212f0f6bd", 1600),
    hero: img("photo-1559783510-c448bd7d686b", 2400),
    gallery: [
      img("photo-1559783510-c448bd7d686b", 1600),
      img("photo-1631152282084-b8f1b380ccab", 1600),
      "https://images.pexels.com/photos/9896355/pexels-photo-9896355.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
    intro: [
      "Over millennia, wind and water carved central Anatolia's soft rock into a forest of cones and canyons. People hollowed homes, churches and entire cities into the stone - and today you can sleep inside it.",
      "At dawn the valleys fill with hot-air balloons drifting between the chimneys; by day you walk the trails, descend into underground cities and share sweet tea in hillside villages.",
    ],
    highlights: [
      { title: "Balloon flight at dawn", text: "Drift between the fairy chimneys as the sun clears the horizon." },
      { title: "Göreme open-air museum", text: "Rock-cut churches with frescoes a thousand years old." },
      { title: "Cave hotel stays", text: "Sleep in polished stone suites carved into the cliff face." },
      { title: "Underground cities", text: "Descend eight floors beneath the earth into ancient refuges." },
    ],
    experiences: [
      { title: "Sunrise balloon flight", text: "The essential Cappadocia - an hour aloft over the valleys." },
      { title: "Underground city visit", text: "A guided descent through Derinkuyu's labyrinthine tunnels." },
      { title: "Sunset valley walk", text: "Golden-hour trails through Love Valley and Rose Valley." },
    ],
    info: [
      { label: "Best time to visit", value: "Apr-Jun & Sep-Oct" },
      { label: "Getting there", value: "Fly to Kayseri or Nevsehir" },
      { label: "Language", value: "Turkish" },
      { label: "Currency", value: "Turkish lira (TRY)" },
    ],
    priceFrom: "$4,200",
  },
  {
    id: "madeira",
    name: "Madeira",
    country: "Portugal",
    region: "Europe",
    category: "Adventure & nature",
    tagline: "A wild Atlantic island of levadas and lava cliffs.",
    description:
      "An island of walking trails, seawater pools and cliff-top villages adrift in the Atlantic.",
    image: img("photo-1635181738094-f82aee7b0aa7", 1600),
    hero: img("photo-1607888203850-c8a5d71c22f0", 2400),
    gallery: [
      img("photo-1607888203850-c8a5d71c22f0", 1600),
      img("photo-1625216616521-6a6a78f3ee0b", 1600),
      img("photo-1721400500690-ef69fda62219", 1600),
    ],
    intro: [
      "Madeira rises sheer from the Atlantic - a garden island where irrigation channels carved centuries ago now trace gentle walking paths along the cliffs and through laurel forest.",
      "The island is mild all year. Mornings are for levada walks and Market scenes in Funchal; afternoons for natural lava pools, black-sand coves and viewpoints above the clouds.",
    ],
    highlights: [
      { title: "Levada walking trails", text: "Follow the water channels through laurel forest and open cliffs." },
      { title: "Cabo Girão", text: "One of Europe's highest sea cliffs, with a glass skywalk at the edge." },
      { title: "Funchal old town", text: "Painted doors, market stalls and esplanadas by the marina." },
      { title: "Seawater pools", text: "Swim in lava pools at Porto Moniz as the Atlantic breaks nearby." },
    ],
    experiences: [
      { title: "Levada valley hike", text: "A guided walk along the channels, waterfalls included." },
      { title: "Lava pool swim", text: "A slow afternoon in the natural pools of Porto Moniz." },
      { title: "Funchal market morning", text: "Tropical fruit, espadana flowers and island life at its brightest." },
    ],
    info: [
      { label: "Best time to visit", value: "Mild year-round, Apr-Oct ideal" },
      { label: "Getting there", value: "Fly to Funchal (FNC)" },
      { label: "Language", value: "Portuguese" },
      { label: "Currency", value: "Euro (EUR)" },
    ],
    priceFrom: "$3,700",
  },
];

export const getDestination = (id) => DESTINATIONS.find((d) => d.id === id);
