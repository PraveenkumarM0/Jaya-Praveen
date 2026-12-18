export interface TeamMember {
  /** Leave empty to show only the role. */
  name?: string;
  role: string;
  focus: string;
  tools: string[];
}

// Core post-production roles & disciplines.
export const team: TeamMember[] = [
  {
    name: "Jayapraveen",
    role: "Lead Video Editor",
    focus: "Story structure, pacing and final cut across reels, YouTube and promo work.",
    tools: ["Premiere Pro", "Storytelling"],
  },
  {
    role: "Color Grading",
    focus: "Filmic grading, color matching and a consistent look across every shot.",
    tools: ["Color Grading", "LUTs"],
  },
  {
    role: "Sound Design",
    focus: "Music sync, clean dialogue, sound effects and a balanced final mix.",
    tools: ["Sound Design", "Audio Sync"],
  },
  {
    role: "Motion Graphics",
    focus: "Titles, lower thirds, animated captions and branded motion elements.",
    tools: ["Motion Graphics", "Keyframing"],
  },
];
