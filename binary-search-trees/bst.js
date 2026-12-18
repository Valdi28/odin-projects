function TreeNode(data) {
    return {
        data,
        left: null,
        right: null
    };
}

function Tree(arr) {
    const tree = {};

    function levelOrder(root) {
        const levelOrderArray = [];
        const queue = [root];

        while (queue[0]) {
            levelOrderArray.push(queue[0].data);

            const leftItem = queue[0].left;
            if (leftItem) queue.push(leftItem);

            const rightItem = queue[0].right;
            if (rightItem) queue.push(rightItem);

            queue.shift()
        }
        return levelOrderArray

    }

    function postOrder(root) {
        if (!root) return []
        return [].concat(postOrder(root.left), postOrder(root.right), root.data)
    }

    function preOrder(root) {
        if (!root) return []
        return [].concat(root.data, preOrder(root.left), preOrder(root.right))
    }

    function inOrder(root) {
        if (!root) return []
        return [].concat(inOrder(root.left), root.data, inOrder(root.right))
    }

    tree.buildTree = function (array) {
        if (array.length === 0) return null
        const deduplicatedArr = [];

        array.forEach(item => {

            if (!deduplicatedArr.includes(item)) {
                deduplicatedArr.push(item)
            }
        })
        const sortedArr = deduplicatedArr.sort((a, b) => a - b)

        const middleIndex = Math.floor((sortedArr.length - 1) / 2)
        const middle = sortedArr[middleIndex];

        const root = TreeNode(middle);

        const leftArray = sortedArr.slice(0, middleIndex);
        const rightArray = sortedArr.slice(middleIndex + 1);

        root.left = this.buildTree(leftArray)
        root.right = this.buildTree(rightArray)

        return root
    }

    tree.includes = function (value) {
        let node = tree.root;

        while (node) {
            if (node.data !== value) {
                if (value < node.data) {
                    node = node.left
                } else {
                    node = node.right
                }
            } else {
                return true
            }
        }
        return false
    }

    tree.insert = function (value) {
        if (tree.includes(value)) return

        let currentNode = tree.root;
        const newNode = TreeNode(value);

        while (currentNode) {
            if (value < currentNode.data) {
                if (!currentNode.left) {
                    currentNode.left = newNode;
                    return
                } else {
                    currentNode = currentNode.left
                }
            } else {
                if (!currentNode.right) {
                    currentNode.right = newNode;
                    return
                } else {
                    currentNode = currentNode.right
                }
            }
        }
    }

    tree.deleteItem = function (value) {
        let node = tree.root;

        let previousNode;
        let itemToDelete;

        function getNodeChildrenValues(node) {
            if (!node) return []

            const right = getNodeChildrenValues(node.right)
            const left = getNodeChildrenValues(node.left)

            return [].concat(node.data, right, left)
        }

        while (node) {
            if (node.data !== value) {
                previousNode = node
                node = (value < node.data) ? node.left : node.right;
            } else {
                itemToDelete = node;
                break
            }
        }

        const itemsToInsert = getNodeChildrenValues(itemToDelete).slice(1)
        if (!previousNode) {
            tree.root = this.buildTree(itemsToInsert)
            return
        }

        if (previousNode.right && previousNode.right.data === value) {
            previousNode.right = null
        } else {
            previousNode.left = null
        }
        itemsToInsert.forEach(itemValue => {
            tree.insert(itemValue)
        })

        return false
    }

    tree.levelOrderForEach = function (callback) {
        if (!callback) throw Error("A callback is required!!!");

        const levelOrderArr = levelOrder(tree.root);

        const callbackedArr = [];
        for (let i = 0; i < levelOrderArr.length; i++) {
            callbackedArr.push(callback(levelOrderArr[i]))
        }

        return callbackedArr
    }

    tree.inOrderForEach = function (callback) {
        if (!callback) throw Error("A callback is required!!!");

        const inOrderArr = inOrder(this.root);
        const callbackedArr = [];

        for (let i = 0; i < inOrderArr.length; i++) {
            callbackedArr.push(callback(inOrderArr[i]))
        }

        return callbackedArr;
    }

    tree.preOrderForEach = function (callback) {
        if (!callback) throw Error("A callback is required!!!");

        const preOrderArr = preOrder(this.root);
        const callbackedArr = [];

        for (let i = 0; i < preOrderArr.length; i++) {
            callbackedArr.push(callback(preOrderArr[i]))
        }

        return callbackedArr;
    }

    tree.postOrderForEach = function (callback) {
        if (!callback) throw Error("A callback is required!!!");

        const postOrderArr = postOrder(this.root);
        const callbackedArr = [];

        for (let i = 0; i < postOrderArr.length; i++) {
            callbackedArr.push(callback(postOrderArr[i]))
        }

        return callbackedArr;
    }

    tree.height = function (value) {
        let node = tree.root;

        function getHeight(node, initial = 0) {
            if (!node) return initial - 1

            const left = getHeight(node.left, initial + 1)
            const right = getHeight(node.right, initial + 1)

            return left > right ? left : right
        }

        while (node) {
            if (node.data !== value) {
                node = (value < node.data) ? node.left : node.right
            } else {
                break
            }
        }

        return getHeight(node)
    }

    tree.depth = function (value) {
        let node = tree.root;
        let depthNum = 0;

        while (node) {
            if (node.data !== value) {
                depthNum++;
                node = (value < node.data) ? node.left : node.right
            } else {
                break
            }
        }
        if (node.data !== value) return

        return depthNum;
    }

    tree.isBalanced = function (node = tree.root) {
        const isLeftBalanced = node.left ? this.isBalanced(node.left) : true
        const isRightBalanced = node.right ? this.isBalanced(node.right) : true

        const leftHeight = node.left ? this.height(node.left.data) : 0;
        const rightHeight = node.right ? this.height(node.right.data) : 0;

        return(Math.abs(leftHeight - rightHeight) <= 1 && isLeftBalanced && isRightBalanced)
        
    }

    tree.rebalance = function () {
        if (!this.isBalanced()) {
            this.root = tree.buildTree(inOrder(this.root));
        }
    }

    tree.root = tree.buildTree(arr);
    return tree
}

export default Tree