import { img } from "./site";

export const ARTICLES = [
  {
    id: "mediterranean-slow-down",
    category: "Mediterranean",
    title: "The Mediterranean destinations worth slowing down for",
    excerpt:
      "Beyond the postcards: quiet stretches of the Amalfi Coast, Ionian villages and the art of the long lunch.",
    image: img("photo-1561956021-947f09ae0101", 1800),
    readTime: "6 min read",
    body: [
      "The Mediterranean rewards the unhurried. The famous villages earn their crowds for a reason, but the coast reveals a different character entirely once you stop collecting sights and start living in the rhythm of the place - espresso at the bar, a swim before lunch, an afternoon that belongs to nobody.",
      "On the Amalfi Coast, this means staying above Positano in Nocelle or Montepertuso, where the trails are quiet and the limoncello is made by the family who pours it. It means taking the early boat instead of the midday ferry, and letting one village fill your whole day.",
      "Further east, the Ionian islands of Greece keep their rhythms old: fishing boats in the morning, tavernas that open when the owner decides, beaches that ask only for a hat and a book. And in Puglia, the whitewashed towns of the south feel almost suspended - a slower Italy that pairs olive groves with some of the country's best seafood.",
      "The pattern repeats across the basin. Wherever you go, choose one base, stay a week, and shop where the locals shop. The Mediterranean is not a checklist; it is a tempo.",
    ],
  },
  {
    id: "first-alpine-escape",
    category: "Mountains",
    title: "A guide to your first Alpine escape",
    excerpt:
      "Where to stay, when to go and how to plan a first trip to the Swiss Alps that never feels rushed.",
    image:
      "https://images.pexels.com/photos/27981933/pexels-photo-27981933.jpeg?auto=compress&cs=tinysrgb&w=1800",
    readTime: "5 min read",
    body: [
      "A first trip to the Alps can be intimidating: enormous mountains, hundreds of valleys, and guidebooks full of itineraries that seem to require climbing gear. In practice, Switzerland's train and cable-car network means the highest terraces in the country are a ticket ride away.",
      "Start with the Bernese Oberland. Base yourself in Lauterbrunnen or Wengen - car-free villages stacked above a valley of seventy-two waterfalls - and let the days revolve around one walk and one viewpoint. The rails do the climbing; you choose the pace.",
      "Go between late June and early September for meadows and open trails, or December to March for snow and fireside evenings. Pack layers: a summit terrace at 3,000 metres can be twenty degrees cooler than the valley below.",
      "And leave one day completely unplanned. In the Alps, the unplanned day is often the one you remember - a lake swim, a mountain inn, a thunderstorm watched from the right balcony.",
    ],
  },
  {
    id: "holiday-truly-yours",
    category: "Planning",
    title: "How to plan a holiday that feels truly yours",
    excerpt:
      "The questions to ask before you book anything - so the trip is shaped by you, not by an itinerary template.",
    image: img("photo-1516546453174-5e1098a4b4af", 1800),
    readTime: "4 min read",
    body: [
      "Most trips go wrong before they are booked - when a beautiful itinerary is copied rather than chosen. The fix is simple: answer a few honest questions first, and let them rule every decision that follows.",
      "What is your pace? Some travellers are restored by full days; others by empty ones. Neither is wrong, but a plan built for the other one will exhaust you. Decide first, book second.",
      "What do you want more of - and less of? More water, less driving. More food, fewer museums. Write the two lists and hold them up against every booking. It is remarkable how quickly the wrong hotels and the wrong regions eliminate themselves.",
      "Finally, choose one thing to do properly. One long meal, one summit, one island by boat. A holiday anchored by a single thing done well always feels like it was designed around you - because it was.",
    ],
  },
  {
    id: "slow-travel-journey-matters",
    category: "Slow travel",
    title: "Slow travel: why the journey matters more than the list",
    excerpt:
      "Fewer places, longer stays and better stories - the case for travelling at the speed of a train window.",
    image: img("photo-1787339791438-7bb1513a9a26", 1800),
    readTime: "7 min read",
    body: [
      "There is a particular kind of travel where you arrive home needing a holiday from the holiday - and another where you come home with your head full again. The difference is rarely the destination. It is the tempo.",
      "Slow travel is not about doing less for its own sake. It is about staying long enough in one place for the barista to remember your order, for the market to cycle past twice, for a village to stop being a sight and start being a place.",
      "Trains make it practical. A rail pass through Switzerland, the coast towns of Italy, or the tulip fields of the Netherlands turns transfer days into the best part of the itinerary - landscapes unfolding at reading pace, conversations that a flight would have skipped.",
      "Start small: one trip, one base, seven days. Walk the same street every morning and watch it change. By the end of the week you will know the town's dogs, its bakery queue, and its best sunset bench. That knowledge is the souvenir that does not fade.",
    ],
  },
];

export const getArticle = (id) => ARTICLES.find((a) => a.id === id);
