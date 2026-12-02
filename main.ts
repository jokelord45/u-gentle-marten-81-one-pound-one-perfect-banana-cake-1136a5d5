import { mkdirSync, writeFileSync } from "node:fs";

// One Pound, One Perfect Banana Cake — classic recipe, 1 lb (454 g) of each
// of flour, butter, sugar, eggs and very ripe bananas. Writes entry.txt.
const recipe = `ONE POUND BANANA CAKE
Heat oven to 180°C (350°F). Grease and line a 9-inch round tin.
Cream 1 lb (454 g) soft butter with 1 lb (454 g) sugar 5 min until pale and fluffy. Beat in 1 lb (454 g) eggs, about 8, one at a time. Mash 1 lb (454 g) very ripe, black-skinned bananas with a fork until almost smooth. Fold in the bananas, then 1 lb (454 g) flour sifted with 2 tsp baking powder and 1 tsp salt, in two goes; don't overmix.
Pour into the tin and bake 55-60 min until deep gold and a skewer comes out clean. Cool 15 min in the tin, then on a rack.
VARIATIONS: 1) Fold in 100 g dark chocolate chips plus a pinch of cinnamon. 2) Swap half the sugar for brown sugar and add 1 tsp vanilla for a caramel edge.
TIPS: 1) Moist crumb: use bananas so ripe they smell of toffee — underripe fruit bakes dry. 2) Even rise: cream butter and sugar the full 5 min — trapped air lifts the cake. 3) Banana flavour: mash, don't blend, and rest the batter 5 min so banana perfumes the crumb.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
