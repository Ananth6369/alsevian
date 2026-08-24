import { WatchComparison } from "./comparison-types";

export const SAMPLE_COMPARISONS: WatchComparison[] = [
  {
    id: "comp-seiko-5-vs-orient-kamasu",
    slug: "seiko-5-sports-vs-orient-kamasu",
    title: "Seiko 5 Sports vs Orient Kamasu: Japanese Automatic Diver Comparison",
    subtitle: "Two Enduring Approaches to Accessible Automatic Tool Watches",
    description:
      "A side-by-side analytical evaluation comparing mechanical calibres, water resistance ratings, crystal materials, and case proportions of the Seiko 5 Sports SRPD55 and Orient Kamasu RA-AA0001B.",
    watchAId: "watch-seiko-srpd55",
    watchBId: "watch-orient-kamasu-ra-aa0001b",
    category: "Dive",
    keyDifferences: [
      "Crystal Material: Orient Kamasu features scratch-resistant synthetic sapphire crystal versus Seiko 5 Sports Hardlex mineral crystal.",
      "Water Resistance: Orient Kamasu provides true 200m ISO-style water resistance with a screw-down crown; Seiko 5 Sports provides 100m water resistance with a push-pull crown.",
      "Case Ergonomics: Seiko 5 Sports offers a shorter 46.0mm lug-to-lug length compared to the Orient Kamasu 46.8mm lug-to-lug profile.",
      "In-House Calibres: Both employ 21,600 vph Japanese automatic movements—Seiko 4R36 (41h power reserve, 24 jewels) vs Orient F6922 (40h power reserve, 22 jewels).",
    ],
    editorialAnalysis: {
      designComparison:
        "The Seiko 5 Sports SRPD55 presents a classic diver-style silhouette with bold LumiBrite round indices and a signature crown guard positioned at 4 o'clock. In contrast, the Orient Kamasu adopts a sharper, aggressive aesthetic defined by barracuda-inspired tooth indices and a traditional 3 o'clock screw-down crown.",
      movementComparison:
        "Under the caseback, both timepieces leverage proven in-house Japanese automatic movements operating at 3 Hz (21,600 vibrations per hour). The Seiko 4R36 utilizes Seiko's Magic Lever bi-directional winding mechanism, whereas the Orient F6922 features Orient's own automatic rotor assembly. Both calibres support hand-winding and second-hand hacking for precise synchronization.",
      wearingExperience:
        "On the wrist, the Seiko 5 Sports wears surprisingly compact despite its 42.5mm diameter thanks to its 46.0mm lug-to-lug footprint. The Orient Kamasu measures 41.8mm across with a 12.8mm height, providing a slightly slimmer vertical profile under long cuff sleeves.",
    },
    audienceGuidance: {
      watchASuits: [
        "Readers prioritizing shorter lug-to-lug ergonomics on moderate to slender wrists.",
        "Collectors who prefer exhibition casebacks showing movement rotor operation.",
        "Daily casual wearers who value the versatile Seiko 5 design heritage.",
      ],
      watchBSuits: [
        "Wearers prioritizing scratch-resistant synthetic sapphire crystal at an entry price point.",
        "Diving enthusiasts requiring 200m water resistance and a dedicated screw-down crown.",
        "Readers who prefer a sunburst black dial with aggressive tooth-shaped indices.",
      ],
    },
    editorialVerdict:
      "Both timepieces stand as benchmarks in Japanese mechanical watchmaking. The Orient Kamasu takes the edge on paper for aquatic durability with sapphire crystal and 200m water resistance. Meanwhile, the Seiko 5 Sports SRPD55 excels in daily wearing ergonomics, legendary LumiBrite night legibility, and effortless crown operation.",
    status: "published",
    seo: {
      title: "Seiko 5 Sports vs Orient Kamasu Comparison & Spec Analysis | Alsevian",
      description: "Objective side-by-side comparison evaluating movements, sapphire vs hardlex crystal, water resistance, and wearing ergonomics.",
    },
  },
];
