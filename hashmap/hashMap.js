function HashMap() {
    const hMap = {};

    const initialCapacity = 16;
    let capacity = initialCapacity;
    let loadFactor = 0.75;

    let buckets = new Array(capacity);

    hMap.hash = function (key) {
        let hashCode = 0;

        key = String(key)
        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = (hashCode * primeNumber + key.charCodeAt(i)) % capacity;
        }

        return hashCode
    }

    hMap.set = function (key, value) {
        const index = this.hash(key)

        if (!buckets[index]) buckets[index] = []

        if (this.has(key)) {
            buckets[index].forEach((item, itemIndex) => {
                if (item[0] === key) {

                    item[1] = value
                }

                buckets[index][itemIndex] = item
            })
        } else {

            buckets[index].push([key, value])
        }

        if (hMap.length() >= (capacity * loadFactor)) {
            capacity *= 2;
            const newBuckets = new Array(capacity);


            hMap.entries().forEach((item) => {
                const index = this.hash(item[0])

                if (!newBuckets[index]) {
                    newBuckets[index] = [];

                }


                newBuckets[index].push([item[0], item[1]])
            })

            buckets = newBuckets
        }


    }

    hMap.get = function (key) {
        const index = this.hash(key);
        let found = false;
        if (!buckets[index]) return

        buckets[index].map(item => {

            if (item[0].includes(key)) found = true
        })
        return found ? index : undefined

    }

    hMap.has = function (key) {
        if (this.get(key) !== undefined) return true

        return false
    }

    hMap.remove = function (key) {
        const index = this.get(key);

        if (!index) return false

        let indexToRemove;

        buckets[index].map((item, itemIndex) => {
            if (item[0] === key) {
                indexToRemove = itemIndex;
            }
        })

        if (indexToRemove !== undefined) {

            buckets[index].splice(indexToRemove, 1)

            if (buckets[index].length === 0) {
                delete buckets[index]
            }

            return true
        } else {
            return false
        }
    }

    hMap.length = function () {
        let length = 0;
        buckets.map(bucket => {
            if (bucket) bucket.map(() => length++)
        })


        return length
    }

    hMap.clear = function () {
        capacity = initialCapacity;
        buckets = new Array(capacity)
    }

    hMap.keys = function () {
        const keys = []

        buckets.map(bucket => bucket.forEach((item) => {
            keys.push(item[0])
        }))

        return keys
    }

    hMap.values = function () {
        const values = []

        buckets.map(bucket => bucket.forEach((item) => {
            values.push(item[1])
        }))

        return values
    }

    hMap.entries = function () {
        const entries = []

        buckets.map(bucket => bucket.forEach((item) => {
            entries.push([item[0], item[1]])
        }))

        return entries
    }

    return hMap
}
