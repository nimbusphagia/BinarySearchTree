import Tree from "./Tree.js";
const unorderedArray = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const builtTree = new Tree(unorderedArray);
/* 
const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};
prettyPrint(builtTree.root);
console.log(builtTree.root);
*/

const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const randomArray = (length) => {
  const arr = [];
  for (let i = 0; i < length; i++) {
    arr.push(getRandomInt(1, 100));
  }
  return arr;
};
const unsortedArray = randomArray(30);
// 1️⃣ Create an initial balanced tree
const tree = new Tree(unsortedArray);

// Helper functions to collect traversal results as strings
const getLevelOrder = (tree) => tree.levelOrder().flat().join(", ");
const getPreOrder = (tree) => {
  const arr = [];
  tree.preOrderForEach((node) => arr.push(node.data));
  return arr.join(", ");
};
const getInOrder = (tree) => {
  const arr = [];
  tree.inOrderForEach((node) => arr.push(node.data));
  return arr.join(", ");
};
const getPostOrder = (tree) => {
  const arr = [];
  tree.postOrderForEach((node) => arr.push(node.data));
  return arr.join(", ");
};

// Print all traversals before unbalancing
console.log("=== Before unbalancing ===");
console.log("Level order:", getLevelOrder(tree));
console.log("Pre order:", getPreOrder(tree));
console.log("In order:", getInOrder(tree));
console.log("Post order:", getPostOrder(tree));
console.log("Balanced?", tree.isBalanced());

// 2️⃣ Unbalance the tree
tree.insert(101);
tree.insert(120);
tree.insert(150);
tree.insert(200);
tree.insert(300);

// Confirm imbalance
console.log("\n=== After unbalancing ===");
console.log("Balanced?", tree.isBalanced());

// 3️⃣ Rebalance the tree
tree.rebalance();

// Confirm balance restored
console.log("\n=== After rebalancing ===");
console.log("Balanced?", tree.isBalanced());
console.log("Level order:", getLevelOrder(tree));
console.log("Pre order:", getPreOrder(tree));
console.log("In order:", getInOrder(tree));
console.log("Post order:", getPostOrder(tree));
