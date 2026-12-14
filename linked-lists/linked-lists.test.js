import { LinkedList, Node } from "./linked-lists"

describe('append', () => {
    test('append to empty list', () => {
        const list = LinkedList()

        const node1 = Node("node1")

        list.append(node1);

        expect(list.head).toEqual(node1)
    })

    test('append to a list with one element', () => {
        const list = LinkedList()

        const node1 = Node("node1")
        const node2 = Node("node2");

        list.append(node1);
        list.append(node2);

        expect(list.head.nextNode).toEqual(node2)
    })

    test('append to a list with two elements', () => {
        const list = LinkedList()

        const node1 = Node("node1")
        const node2 = Node("node2");
        const node3 = Node("node3");

        list.append(node1);
        list.append(node2);
        list.append(node3);

        expect(list.head.nextNode.nextNode).toEqual(node3)
    })
})

describe('prepend', () => {
    test('prepend to empty list', () => {
        const list = LinkedList()

        const node1 = Node("node1")

        list.prepend(node1);

        expect(list.head).toEqual(node1)
    })

    test('prepend to a list with one element', () => {
        const list = LinkedList()

        const node1 = Node("node1")
        const node2 = Node("node2");

        list.prepend(node1);
        list.prepend(node2);

        expect(list.head).toEqual(node2)
        expect(list.head.nextNode).toEqual(node1)
    })
})