function Node(value = null, nextNode = null) {
    return {
        value, nextNode
    }
}

function LinkedList() {
    const list = {};

    list._head = null;

    list.append = function (node) {
        if (!list._head) {
            list._head = node;
        } else {
            let cur = list._head;

            while (cur.nextNode != null) {
                cur = cur.nextNode
            }

            cur.nextNode = node
        }
    }

    list.prepend = function (node) {
        const oldHead = list._head;
        list._head = node;

        if (!oldHead) return

        node.nextNode = oldHead;
    }

    list.size = function () {
        console.log(list._head);
        if (!list._head) return 0

        let count = 1;
        let cur = list._head;
        
        console.log('aaa', !cur.nextNode);
        
        while (cur.nextNode) {
            count++;

            cur = cur.nextNode;
        }

        return count;
    }

    list.head = function () {
        if (!list._head) return undefined

        return list._head
    }

    list.tail = function () {
        if (!list._head) return undefined
        let cur = list._head;

        while (cur.nextNode) {
            cur = cur.nextNode;
        }

        return cur;
    }

    return list
}


export { Node, LinkedList }