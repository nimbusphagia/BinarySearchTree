import Node from "./Node.js";
class Tree {
  root;

  constructor(arr = []) {
    const sortedArr = this.sortArray(arr);
    this.root = sortedArr
      ? this.buildTree(sortedArr, 0, sortedArr.length - 1)
      : null;
  }

  sortArray(arr) {
    if (!Array.isArray(arr)) return null;
    return [...new Set(arr)].sort((a, b) => a - b);
  }
  buildTree(arr, start, end) {
    if (arr === null) return null;

    if (start > end) return null;
    const mid = Math.floor((start + end) / 2);
    const rootNode = new Node(arr[mid]);
    rootNode.left = this.buildTree(arr, start, mid - 1);
    rootNode.right = this.buildTree(arr, mid + 1, end);

    return rootNode;
  }

  insert(value) {
    const newNode = new Node(value);
    if (this.root === null) {
      this.root = newNode;
      return;
    }

    let current = this.root;
    while (true) {
      if (value < current.data) {
        if (current.left === null) {
          current.left = newNode;
          break;
        }
        current = current.left;
      } else if (value > current.data) {
        if (current.right === null) {
          current.right = newNode;
          break;
        }
        current = current.right;
      } else {
        break; // duplicate
      }
    }
  }
  getSuccessor(current) {
    //LOOK FOR SMALLEST NODE IN RIGHT SUBTREE, ONLY FOR NODES WITH TWO NODES UNDERNEATH
    current = current.right;
    while (current !== null && current.left !== null) {
      current = current.left;
    }
    return current;
  }
  deleteItem(value, currentNode = this.root) {
    if (currentNode === null) return null;
    if (currentNode.data > value) {
      currentNode.left = this.deleteItem(value, currentNode.left);
    } else if (currentNode.data < value) {
      currentNode.right = this.deleteItem(value, currentNode.right);
    } else {
      //NODE WITH 0 OR 1 CHILD
      if (currentNode.left === null) return currentNode.right;
      if (currentNode.right === null) return currentNode.left;
      //NODE WITH 2 CHILDREN
      const succesor = this.getSuccessor(currentNode);
      currentNode.data = succesor.data;
      currentNode.right = this.deleteItem(currentNode.right, succesor.data);
    }
    return currentNode;
  }
  find(value) {
    let current = this.root;
    while (current !== null) {
      if (value < current.data) {
        current = current.left;
      } else if (value > current.data) {
        current = current.right;
      } else {
        return current;
      }
    }
    return null;
  }
  levelOrder() {
    if (this.root === null) return [];
    let queue = [];
    let result = [];
    queue.push(this.root);
    let currentLvl = 0;

    while (queue.length > 0) {
      let qLength = queue.length;
      result.push([]);

      for (let i = 0; i < qLength; i++) {
        let node = queue.shift();
        result[currentLvl].push(node.data);

        if (node.left !== null) queue.push(node.left);
        if (node.right !== null) queue.push(node.right);
      }
      currentLvl++;
    }
    return result;
  }
  levelOrderForEach(callback) {
    if (!callback) throw new Error("Callback function is required!");
    if (this.root === null) return null;

    const queue = [this.root];
    let i = 0;
    while (queue.length > i) {
      const node = queue[i++];
      callback(node);

      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
  }
  preOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("Callback function is required!");
    if (this.root === null) return null;

    const stack = [this.root];

    while (stack.length > 0) {
      const node = stack.pop();
      callback(node);
      if (node.right) stack.push(node.right);
      if (node.left) stack.push(node.left);
    }
  }
  inOrderForEach(callback, node = this.root) {
    if (typeof callback !== "function")
      throw new Error("Callback function is required!");
    if (node === null) return;
    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }
  postOrderForEach(callback, node = this.root) {
    if (typeof callback !== "function")
      throw new Error("Callback function is required!");
    if (node === null) return;
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }
  calcHeight(node) {
    if (node === null) return -1;
    const leftHeight = this.calcHeight(node.left);
    const rightHeight = this.calcHeight(node.right);
    return 1 + Math.max(leftHeight, rightHeight);
  }

  height(value) {
    const node = this.find(value);
    if (node === null) return null;

    return this.calcHeight(node);
  }

  depth(value) {
    let current = this.root;
    let depth = 0;

    while (current !== null) {
      if (value === current.data) return depth;
      current = value < current.data ? current.left : current.right;
      depth++;
    }

    return null;
  }
  isBalanced() {
    const checkHeight = (node) => {
      if (node === null) return 0;

      const left = checkHeight(node.left);
      if (left === -1) return -1;

      const right = checkHeight(node.right);
      if (right === -1) return -1;

      if (Math.abs(left - right) > 1) return -1;

      return 1 + Math.max(left, right);
    };
    return checkHeight(this.root) !== -1;
  }
  rebalance() {
    const sortedArr = [];
    this.inOrderForEach((node) => {
      sortedArr.push(node.data);
    });
    this.root = this.buildTree(sortedArr, 0, sortedArr.length - 1);
  }
}
export default Tree;
