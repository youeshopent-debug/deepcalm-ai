import type { ThemeType } from "@/context/ThemeContext"

export const sanctuaryScenes = {
  forest: { image: "/images/sleep-forest.webp", color: "#10221c" },
  twilight: { image: "/images/sanctuary-scenes/twilight.svg", color: "#312438" },
  deepsea: { image: "/images/sanctuary-scenes/deepsea.svg", color: "#143041" },
  starry: { image: "/images/sanctuary-scenes/starry.svg", color: "#202941" },
  deepcalm: { image: "/images/sanctuary-scenes/deepcalm.svg", color: "#241e3a" },
  earth: { image: "/images/sanctuary-scenes/earth.svg", color: "#493a2f" },
  winter_night: { image: "/images/sanctuary-scenes/winter_night.svg", color: "#2f4158" },
} satisfies Record<ThemeType, { image: string; color: string }>
