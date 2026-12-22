function Ship(length) {
    const ship = {};

    ship.length = length;
    ship.hits = 0;

    ship.hit = function() {
        if (this.hits < this.length) {
            this.hits++;
        }
    }
    ship.isSunk = function () {
        return (this.length - this.hits) <= 0
    }

    return ship;
}

export {Ship}