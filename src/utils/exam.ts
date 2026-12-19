/** Slovenské skloňovanie: 1 okruh, 2–4 okruhy, 5+ okruhov. */
export function topicCountLabel(count: number): string {
  if (count === 1) return "1 okruh";
  if (count >= 2 && count <= 4) return `${count} okruhy`;
  return `${count} okruhov`;
}
