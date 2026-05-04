export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // buang simbol
    .replace(/\s+/g, "-")     // spasi → dash
    .replace(/-+/g, "-");     // rapihin dash
}
