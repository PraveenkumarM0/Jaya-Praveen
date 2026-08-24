import { Project } from "./types";

export const projects: Project[] = [
  {
    id: "social-media-reels",
    index: "01",
    title: "Social Media Reels",
    category: "Reels & Shorts",
    description:
      "A set of fast-paced, trend-aware reels edited for maximum scroll-stopping impact — tight cuts, punchy captions and music-synced transitions built for Instagram and YouTube Shorts.",
    tags: ["Premiere Pro", "Speed Ramping", "Sound Design"],
    image: "/images/projects/social-reels.svg",
    featured: true,
  },
  {
    id: "cinematic-travel-edit",
    index: "02",
    title: "Cinematic Travel Edit",
    category: "Cinematic",
    description:
      "A mood-driven travel edit built around color, pacing and sound — graded for a warm, filmic look with smooth transitions that let each location breathe.",
    tags: ["Color Grading", "Keyframing & Masking", "Sound Design"],
    image: "/images/projects/travel-edit.svg",
    featured: true,
  },
  {
    id: "promotional-video",
    index: "03",
    title: "Promotional Video",
    category: "Promo",
    description:
      "A clean, brand-first promotional edit combining motion graphics, on-screen text and product footage into a clear, persuasive narrative.",
    tags: ["Motion Graphics", "Green Screen", "Video Editing"],
    image: "/images/projects/promo-video.svg",
    featured: true,
  },
];
