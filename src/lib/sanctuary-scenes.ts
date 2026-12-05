import type { ThemeType } from "@/context/ThemeContext"

export const sanctuaryScenes = {
  forest: { image: "/images/sleep-forest.webp", color: "#10221c" },
  twilight: { image: "/images/sanctuary-scenes/twilight.webp", color: "#312438" },
  deepsea: { image: "/images/sanctuary-scenes/deepsea.webp", color: "#143041" },
  starry: { image: "/images/sanctuary-scenes/starry.webp", color: "#202941" },
  deepcalm: { image: "/images/sanctuary-scenes/deepcalm.webp", color: "#241e3a" },
  earth: { image: "/images/sanctuary-scenes/earth.webp", color: "#493a2f" },
  winter_night: { image: "/images/sanctuary-scenes/winter_night.webp", color: "#2f4158" },
} satisfies Record<ThemeType, { image: string; color: string }>
