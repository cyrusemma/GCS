import { useState } from "react"

const HONORIFICS = /^(mr|mrs|ms|miss|dr|prof|rev|madam|mad)\.?$/i

export function initialsOf(name = "") {
  const words = name.split(/\s+/).filter((w) => w && !HONORIFICS.test(w))
  if (words.length === 0) return "?"
  const first = words[0][0]
  const last = words.length > 1 ? words[words.length - 1][0] : ""
  return (first + last).toUpperCase()
}

// A person's photo, or their initials when there is no photo (or it fails to
// load). Named staff and parents get initials rather than a stock model's
// face, so no stranger is presented as a real member of the school.
export default function Avatar({ name, src, position, className = "", textClassName = "text-2xl" }) {
  const [failed, setFailed] = useState(false)
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        style={position ? { objectPosition: position } : undefined}
        className={`object-cover ${className}`}
      />
    )
  }
  return (
    <div
      role="img"
      aria-label={name}
      className={`flex items-center justify-center bg-gradient-to-br from-crown-blue to-crown-blue-dark text-crown-gold font-poppins font-bold select-none ${className}`}
    >
      <span aria-hidden="true" className={textClassName}>
        {initialsOf(name)}
      </span>
    </div>
  )
}
