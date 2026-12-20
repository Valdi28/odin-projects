function knightTravails(start, finish) {
    const min = 0;
    const max = 8;

    function Node(position, availableMoves, parent) {
        return {
            position,
            availableMoves,
            parent,
        }
    }

    function availablePositions(position) {
        const totalMoves = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]
        const positions = [];

        totalMoves.forEach(move => {
            const x = position[0] + move[0]
            const y = position[1] + move[1]
            const newPosition = [x, y]
            if (max > x && x >= min && max > y && y >= min) {
                positions.push(newPosition);
            }
        })
        return positions
    }

    function BFSearch(start, searched) {
        function includesMove(arr, move) {
            return arr.some(item => item[0] === move[0] && item[1] === move[1])
        }
        const visitedNodes = [];
        let queue = [Node(start)];
        let found;
        if (start[0] === searched[0] && start[1] === searched[1]) found = start;

        while (queue.length > 0 && !found) {
            const availableMoves = availablePositions(queue[0].position);

            availableMoves.map(item => {
                const newNode = Node(item);
                newNode.parent = queue[0]
                
                if(item[0] === searched[0] && item[1] === searched[1]) {
                    found = newNode;
                }
                
                if (!includesMove(visitedNodes, newNode.position)) {
                    queue.push(newNode)
                    visitedNodes.push(newNode.position)
                }
            })
            queue.shift()
        }
        if (!found) return "We were not able to find a path"

        const movementChain = [];
        let pointer = found;
        while (pointer) {
            movementChain.push(pointer.position);
            if (!pointer.parent) {
                break
            }
            pointer = pointer.parent
        }
        movementChain.reverse()

        return `You made it in ${movementChain.length-1} moves.\nPath:\n${movementChain.join("\n")}`;
    }

    return node = BFSearch(start, finish);
}

