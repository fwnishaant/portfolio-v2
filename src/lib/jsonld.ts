/** JSON for a <script type="application/ld+json"> block, with "<" escaped so it can't close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
