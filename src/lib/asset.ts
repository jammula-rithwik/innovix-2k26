/**
 * GitHub Pages serves this project from /<repo>/, so every root-relative asset
 * URL needs the same prefix the app is built with. Next.js only rewrites
 * <Link> and router URLs automatically — next/image, metadata icons and CSS
 * @font-face sources have to be prefixed by hand.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
