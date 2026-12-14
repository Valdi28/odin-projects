function Node(value = null, nextNode = null) {
    return {
        value, nextNode
    }
}

function LinkedList() {
    const list = {};

    list._head = null;

    list.append = function (value) {
        const node = Node(value)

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

    list.prepend = function (value) {
        const node = Node(value);

        const oldHead = list._head;
        list._head = node;

        if (!oldHead) return

        node.nextNode = oldHead;
    }

    list.size = function () {
        if (!list._head) return 0

        let count = 1;
        let cur = list._head;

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

    list.at = function (index) {
        if (!list._head) return undefined

        let cur = list._head;

        for (let i = 0; i < index; i++) {
            if (!cur.nextNode) return undefined
            cur = cur.nextNode;
        }

        return cur
    }

    list.pop = function () {
        if (!list._head) return undefined
        const oldHead = list._head

        list._head = list._head.nextNode ? list._head.nextNode : null

        return oldHead
    }

    list.contains = function (value) {
        if (!list._head) return false

        let cur = list._head;

        while (cur.value !== value) {
            if (!cur.nextNode) return false
            cur = cur.nextNode;
        }

        return true
    }

    list.findIndex = function (value) {

        let cur = list._head;
        if (!cur) return -1
        let index = 0;

        while (cur.value != value) {
            index++;
            if (!cur.nextNode) return -1
            cur = cur.nextNode;
        }

        return index
    }

    list.toString = function () {
        let string = "";
        let cur = list._head;
        if (!cur) return string

        while (cur) {
            string += `( ${cur.value || null} ) -> `
            cur = cur.nextNode;
        }
        string += "null"

        return string
    }

    list.insertAt = function (index, ...values) {
        const errMsg = `The entered index is bigger than the length of the list.`
        let cur = list._head;
        let prev;
        let actualIndex = 0;
        if (!values) return
        if (!cur) throw new RangeError(errMsg);

        const nodes = values.map(value => Node(value))
            .map((node, ind, array) => {
                if (ind !== (array.length - 1)) {
                    node.nextNode = array[ind + 1]
                }

                return node
            })


        while (cur) {
            if (index > actualIndex && !cur.nextNode) throw new RangeError(errMsg);
            if (!cur.nextNode) break

            prev = cur;
            cur = cur.nextNode;
            actualIndex++;

            if (index === actualIndex) {
                prev.nextNode = nodes[0];
                nodes[nodes.length - 1].nextNode = cur;
            }
        }
    }

    list.removeAt = function (index) {
        
        const errMsg = `The entered index is bigger than the length of the list.`
        let cur = list._head;
        let prev;
        let actualIndex = 0;
        if (!cur) throw new RangeError(errMsg);
        if (index == 0) {
            list.pop();
            return
        }

        while (cur) {
            if (index > actualIndex && !cur.nextNode) throw new RangeError(errMsg);
            if (!cur.nextNode) break

            if (index == actualIndex) {
                prev.nextNode = cur.nextNode;
                cur.nextNode = null;
                return
            }
            
            prev = cur;
            cur = cur.nextNode;
            
            actualIndex++;
        }
    }

    return list
}


export { Node, LinkedList }