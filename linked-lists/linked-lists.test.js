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
})