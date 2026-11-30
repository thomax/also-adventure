export function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

// Plain-text excerpt from Portable Text, for meta descriptions
export function toExcerpt(blocks = [], maxLength = 200) {
  const text = (blocks || [])
    .filter((block) => block._type === "block" && Array.isArray(block.children))
    .map((block) => block.children.map((child) => child.text || "").join(""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()
  if (text.length <= maxLength) return text
  const lastSpace = text.lastIndexOf(" ", maxLength)
  return text.slice(0, lastSpace > 0 ? lastSpace : maxLength) + "…"
}
