export const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect fill='%230f172a' width='800' height='450'/%3E%3Ctext fill='%23cbd5e1' font-family='sans-serif' font-size='28' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle'%3EVaave Events%3C/text%3E%3C/svg%3E";

// Use as <img onError={handleImageError} />
export function handleImageError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_IMAGE;
}