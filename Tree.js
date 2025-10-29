import Node from "./Node.js";
class Tree {
  root;
  constructor(arr = null) {
    const sortedArr = this.sortArray(arr);
    this.root = this.buildTree(sortedArr, 0, sortedArr.length - 1);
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
  deleteItem(value) {
    if (this.root === null) return null;
    let current = this.root;
    while (current !== null) {
      if (value === current.left.data) {
        current.left = current.left.left;
        return true;
      }
      if (value === current.right.data) {
        current.right = current.right.right;
        return true;
      }
      if (value < current.data) {
      }
    }
  }
  find(value) {
    let current = this.root;
    while (current !== null) {
      if (value < current.data) {
        current = current.left;
      } else if (value > current.data) {
        current = current.right;
      } else if (value === current.data) {
        return current;
      }
    }
    return null;
  }
}
export default Tree;
