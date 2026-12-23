import jhumkaFlatlay from "./assets/products/jhumka-flatlay.jpg";
import jhumkaSatin from "./assets/products/jhumka-satin.jpg";
import jhumkaVelvet from "./assets/products/jhumka-velvet.jpg";
import flowerJhumkaSatin from "./assets/products/flower-jhumka-satin.jpg";
import flowerJhumkaBowl from "./assets/products/flower-jhumka-bowl.jpg";
import flowerJhumkaSlate from "./assets/products/flower-jhumka-slate.jpg";
import linkChainFlatlay from "./assets/products/link-chain-flatlay.jpg";
import linkChainBust from "./assets/products/link-chain-bust.jpg";
import linkChainWorn from "./assets/products/link-chain-worn.jpg";
import barChainCreamBust from "./assets/products/bar-chain-cream-bust.jpg";
import barChainVelvet from "./assets/products/bar-chain-velvet.jpg";
import barChainSlate from "./assets/products/bar-chain-slate.jpg";
import barChainGreyBust from "./assets/products/bar-chain-grey-bust.jpg";
import flowerBanglesCream from "./assets/products/flower-bangles-cream.jpg";
import flowerBanglesBrass from "./assets/products/flower-bangles-brass.jpg";
import flowerBanglesVelvet from "./assets/products/flower-bangles-velvet.jpg";
import flowerBanglesWorn from "./assets/products/flower-bangles-worn.jpg";

// Each product needs an `image` (shown on the product card).
// Add an `images` list to show extra photos in the quick view.
export const products = [
  {
    id: 2,
    name: "Traditional Jhumka",
    category: "Earrings",
    price: 459,
    tag: "Popular",
    image: jhumkaFlatlay,
    images: [jhumkaFlatlay, jhumkaSatin, jhumkaVelvet],
    description: "Gold-finish temple jhumkas with a ruby-red stone and delicate bead drops. Perfect with sarees and ethnic outfits."
  },
  {
    id: 13,
    name: "Flower Stud Jhumka",
    category: "Earrings",
    price: 399,
    tag: "New",
    image: flowerJhumkaSatin,
    images: [flowerJhumkaSatin, flowerJhumkaBowl, flowerJhumkaSlate],
    description: "Gold-finish jhumkas with a flower stud, a ruby-red centre stone and a beaded bell with a single gold drop. Light and easy to wear all day."
  },
  {
    id: 14,
    name: "Textured Link Chain",
    category: "Chains",
    price: 249,
    tag: "New",
    image: linkChainWorn,
    images: [linkChainWorn, linkChainFlatlay, linkChainBust],
    description: "A gold-finish chain of textured oval links with an S-hook clasp. Simple enough for every day and lovely with silk sarees."
  },
  {
    id: 15,
    name: "Delicate Bar Chain",
    category: "Chains",
    price: 249,
    tag: "New",
    image: barChainCreamBust,
    images: [barChainCreamBust, barChainVelvet, barChainSlate, barChainGreyBust],
    description: "A fine gold-finish chain with small polished bar beads and an S-hook clasp. Minimal, lightweight and perfect for daily wear."
  },
  {
    id: 16,
    name: "Flower Bead Bangles (Set of 2)",
    category: "Bangles",
    price: 399,
    tag: "New",
    image: flowerBanglesCream,
    images: [flowerBanglesCream, flowerBanglesBrass, flowerBanglesVelvet, flowerBanglesWorn],
    description: "A pair of gold-finish bangles with a flower motif, leaf-cut detailing and rows of tiny beads. Beautiful with sarees and festive wear."
  }
];

export const categories = [
  "All",
  "Chains",
  "Bangles",
  "Earrings"
];
