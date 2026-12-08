import { ASSETS } from "../../data/images"

// Faint repeating crest pattern behind every page. It is exactly screen-sized
// and unrotated: the old version rotated a layer four times the screen's area,
// which cost a lot of GPU memory on phones.
export default function BackgroundWatermark() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-0 opacity-[0.032] dark:opacity-[0.048]"
      style={{
        contain: "strict",
        backgroundImage: `url(${ASSETS.badgeSmall})`,
        backgroundSize: "75px 75px",
        backgroundRepeat: "repeat",
      }}
    />
  )
}
