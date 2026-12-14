import { LinkedList, Node } from "./linked-lists"

describe('append', () => {
    test('append to empty list', () => {
        const list = LinkedList()

        list.append("node1");

        expect(list.head().value).toEqual("node1")
    })

    test('append to a list with one element', () => {
        const list = LinkedList()

        list.append("node1");
        list.append("node2");

        expect(list.head().nextNode.value).toEqual("node2")
    })

    test('append to a list with two elements', () => {
        const list = LinkedList()

        list.append("node1");
        list.append("node2");
        list.append("node3");

        expect(list.head().nextNode.nextNode.value).toEqual("node3")
    })
})

describe('prepend', () => {
    test('prepend to empty list', () => {
        const list = LinkedList()

        list.prepend("node1");

        expect(list.head().value).toEqual("node1")
    })

    test('prepend to a list with one element', () => {
        const list = LinkedList()

        list.prepend("node1");
        list.prepend("node2");

        expect(list.head().value).toEqual("node2")
        expect(list.head().nextNode.value).toEqual("node1")
    })
})

describe('size', () => {
    test('empty list should return 0', () => {
        const list = LinkedList();

        expect(list.size()).toBe(0);
    })

    test('list with 3 items', () => {
        const list = LinkedList();

        list.append("")
        list.append("")
        list.append("")

        expect(list.size()).toBe(3);
    })
})

describe('tail', () => {
    test('empty list', () => {
        const list = LinkedList();

        expect(list.tail()).toBe(undefined);
    })

    test('list with 3 items', () => {
        const list = LinkedList();

        list.append("0")
        list.append("1")
        list.append("2")

        expect(list.tail().value).toBe("2");
    })
})

describe('at(index)', () => {
    test('empty list', () => {
        const list = LinkedList();

        expect(list.at(3)).toBe(undefined);
    })

    test('list with 3 items', () => {
        const list = LinkedList();

        list.append("0")
        list.append("1")
        list.append("2")

        expect(list.at(2).value).toBe("2");
    })

    test('no node at that index', () => {
        const list = LinkedList();

        list.append()
        list.append()
        list.append()

        expect(list.at(4)).toBe(undefined);
    })
})

describe('pop', () => {
    test('empty list', () => {
        const list = LinkedList();

        expect(list.pop()).toBe(undefined);
    })

    test('list with 3 items', () => {
        const list = LinkedList();

        list.append("0")
        list.append("1")
        list.append("2")

        expect(list.pop().value).toEqual("0");
        expect(list.head().value).toEqual("1");
    })
})

describe('contains', () => {
    test('empty list', () => {
        const list = LinkedList();

        expect(list.contains("abc")).toBe(false);
    })

    test('list with 3 items', () => {
        const list = LinkedList();

        list.append("0")
        list.append("1")
        list.append("2")

        expect(list.contains("2")).toEqual(true);
        expect(list.contains("4")).toEqual(false);
    })
})

describe('findIndex(value)', () => {
    test('empty list', () => {
        const list = LinkedList();

        expect(list.findIndex("abc")).toBe(-1);
    })

    test('list with 3 items', () => {
        const list = LinkedList();

        const node0 = Node()
        const node1 = Node("2")
        const node2 = Node("2")

        list.append("1")
        list.append("2")
        list.append("2")

        expect(list.findIndex("2")).toEqual(1);
        expect(list.findIndex("4")).toEqual(-1);
    })
})

describe('toString', () => {
    test('empty list', () => {
        const list = LinkedList();

        expect(list.toString()).toBe("");
    })

    test('list with 3 items', () => {
        const list = LinkedList();

        list.append("1")
        list.append("2")
        list.append("3")

        expect(list.toString()).toEqual("( 1 ) -> ( 2 ) -> ( 3 ) -> null");

        list.append()

        expect(list.toString()).toEqual("( 1 ) -> ( 2 ) -> ( 3 ) -> ( null ) -> null");
    })
})

describe('insertAt(index, ...values)', () => {
    test('insert 3 values', () => {
        const list = LinkedList();

        list.append("0")
        list.append("4")
        list.append("5")

        list.insertAt(1, "1", "2", "3")

        expect(list.at(1).value).toBe("1");
        expect(list.at(2).value).toBe("2");
        expect(list.at(3).value).toBe("3");
        expect(list.at(4).value).toBe("4");
    })

    test('throw RangeError on invalid index', () => {
        const list = LinkedList();

        expect(() => {
            list.insertAt(5, "1", "2")
        }).toThrow(RangeError);

        const list2 = LinkedList();
        list2.append(Node())
        expect(() => {
            list2.insertAt(5, "1", "2")
        }).toThrow(RangeError);
    })
})

describe('removeAt(index)', () => {
    test('remove a value on a valid index', () => {
        const list = LinkedList();

        list.append("0")
        list.append("1")
        list.append("1")
        list.append("2")

        list.removeAt(1)

        expect(list.at(0).value).toBe("0");
        expect(list.at(1).value).toBe("1");
        expect(list.at(2).value).toBe("2");
    })

    test('remove first value', () => {
        const list = LinkedList();


        list.append("0")
        list.append("1")

        list.removeAt(0)

        expect(list.at(0).value).toBe("1");
    })

    test('throw RangeError on invalid index', () => {
        const list = LinkedList();

        expect(() => {
            list.removeAt(5)
        }).toThrow(RangeError);

        const list2 = LinkedList();
        list2.append(Node())
        list2.append(Node())

        expect(() => {
            list2.removeAt(5, "1", "2")
        }).toThrow(RangeError);
    })
})