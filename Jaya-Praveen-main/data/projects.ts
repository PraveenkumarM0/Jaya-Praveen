import { Project } from "./types";

export const projects: Project[] = [
  {
    id: "video-masking",
    index: "01",
    title: "Video Masking",
    category: "Masking & Reveal",
    description:
      "Precision layer masking and rotoscoped transitions that blend scenes together seamlessly inside Adobe Premiere Pro.",
    tags: ["Video Masking", "Keyframing", "Seamless Transitions"],
    youtubeId: "OGQRAi02qQw",
    featured: true,
  },
  {
    id: "trailer-cut",
    index: "02",
    title: "Trailer Cut",
    category: "Trailer Pacing",
    description:
      "High-impact trailer cut built around tension, beat-synced rhythm, dramatic risers and punchy sound design.",
    tags: ["Trailer Cut", "Speed Ramping", "Sound Design"],
    youtubeId: "LukRO8XhVeg",
    featured: true,
  },
  {
    id: "storytelling-edit",
    index: "03",
    title: "Storytelling Cut",
    category: "Storytelling",
    description:
      "A narrative-first vertical cut shaped around emotion, clean pacing, color mood and music-synced story beats.",
    tags: ["Storytelling", "Color Grading", "Reels & Shorts"],
    youtubeId: "K7wSoONH0m8",
    vertical: true,
    featured: true,
  },
];
