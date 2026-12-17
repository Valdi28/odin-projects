function HashMap() {
    const hMap = {};

    let capacity = 16;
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

    return hMap
}

const hm = HashMap()

hm.set(15, "a")
hm.set("aaa", "a")
hm.set("aba", "a")
hm.set("aca", "a")
hm.set("aka", "a")
hm.set("ada", "a")
hm.set("aea", "a")
hm.set("afa", "a")
hm.set("aga", "a")
hm.set("aha", "a")
hm.set("aia", "a")
hm.set("aja", "a")

hm.set("aaa", "a")
hm.set("abb", "a")
hm.set("acc", "a")
hm.set("akd", "a")
hm.set("ade", "a")
hm.set("aef", "a")
hm.set("afg", "a")
hm.set("agh", "a")
hm.set("ahi", "a")
hm.set("aij", "a")
hm.set("ajk", "a")


hm.set("aal", "a")
hm.set("abm", "a")
hm.set("acn", "a")
hm.set("ako", "a")
hm.set("adp", "a")
hm.set("aefq", "a")
hm.set("afgt", "a")
hm.set("aghs", "a")
hm.set("asadhi", "a")
hm.set("aasdij", "a")
hm.set("aasdasdjfdask", "a")
hm.set("aasadsdal", "a")
hm.set("absaddsadsam", "a")
hm.set("aadsdascn", "a")
hm.set("aasdsako", "a")
hm.set("aasdd345sadp", "a")
hm.set("asadfaefq", "a")
hm.set("affadasdgt", "a")
hm.set("agasdfahs", "a")
hm.set("asadgaffashi", "a")
hm.set("aasfadsssdij", "a")
hm.set("ajfaG32fsasdask", "a")

