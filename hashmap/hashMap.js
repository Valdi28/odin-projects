function HashMap() {
    const hMap = {};

    const initialCapacity = 16;
    let capacity = initialCapacity;
    let loadFactor = 0.5;
    
    let buckets = new Array(capacity);

    hMap.hash = function (key) {
        let hashCode = 0;

        key = String(key)
        
        const primeNumber = 31;
        key.split("").forEach((_, index) => {
            hashCode = (hashCode * primeNumber + key.charCodeAt(index)) % capacity;
        })

        return hashCode
    }

    hMap.set = function (key, value) {
        const index = this.hash(key)

        buckets[index] = [key, value]

        const nonEmptyBuckets = buckets.filter(bucket => bucket)

        if (nonEmptyBuckets.length >= (capacity * loadFactor)) {
            capacity *= 2;
            const newBuckets = new Array(capacity);

            nonEmptyBuckets.forEach((bucket) => {
                const bucketKey = bucket[0];
                const bucketValue = bucket[1];

                const bucketIndex = this.hash(bucketKey)

                
                newBuckets[bucketIndex] = [bucketKey, bucketValue];
                
            })
            
            buckets = newBuckets
        }
        

    }

    hMap.get = function (key) {
        let returnedIndex;

        buckets.forEach((bucket, index) => {
            if (bucket[0] === key) returnedIndex = index
        })
        
        return returnedIndex
    }

    hMap.has = function (key) {
        let hasItem = false;

        buckets.forEach((bucket, index) => {
            if (bucket[0] === key) hasItem = true;
        })
        
        return hasItem
    }

    hMap.remove = function (key) {
        const index = this.get(key);

        if(!index) return false

        delete buckets[index]

        return true
    }

    hMap.length = function () {
        return buckets.filter(bucket => bucket).length
    }

    hMap.clear = function () {
        capacity = initialCapacity;
        buckets = new Array(capacity)
    }

    return hMap
}

