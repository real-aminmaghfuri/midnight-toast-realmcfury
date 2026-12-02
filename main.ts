// Midnight Honey-Chilli Toast — The Midnight Toast Recipe Contest
// Writes one short toast recipe to /output/entry.txt.
// One slice of bread, four pantry ingredients, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Honey-Chilli Toast

1 thick slice white bread, 1 tbsp salted butter, 1 tsp honey, a pinch of chilli flakes, a pinch of flaky sea salt.

Toast the bread until golden, the crust crackling and the edges crisp. Spread the butter while it is still hot, so it melts into every crumb. Drizzle the honey in ribbons — it pools glossy into the melted butter, instant hot honey — then scatter the chilli flakes and flaky sea salt on top.

Sweet honey, salty butter, slow chilli heat — two minutes, no pan — eat it standing in the kitchen, straight off the board, before it cools.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
