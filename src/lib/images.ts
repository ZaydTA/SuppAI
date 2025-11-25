export function placeholderImage(label: string) {
  const encoded = encodeURIComponent(label);
  return `https://placehold.co/600x400/0f172a/ffffff?text=${encoded}`;
}
