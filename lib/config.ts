export type HeroMode = "3d" | "video"

export const heroMode: HeroMode = (process.env.NEXT_PUBLIC_HERO_MODE as HeroMode) || "video"


