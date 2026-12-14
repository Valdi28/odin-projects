function Node(value = null, nextNode = null) {
    return {
        value, nextNode
    }
}

function LinkedList() {
    const list = {};

    list.head = null;

    list.append = function (node) {
        if (!list.head) {
            list.head = node;
        } else {
            let item = list.head;

            while (item.nextNode != null) {
                item = item.nextNode
            }

            item.nextNode = node
        }
    }

    list.prepend = function (node) {
        const oldHead = list.head;
        list.head = node;

        if (!oldHead) return

        node.nextNode = oldHead;
    }

    list.size = function () {
        console.log(list.head);
        if (!list.head) return 0

        let count = 1;
        let item = list.head;
        
        console.log('aaa', !item.nextNode);
        
        while (item.nextNode) {
            count++;

            item = item.nextNode;
        }

        return count;
    }

    return list
}


export { Node, LinkedList }