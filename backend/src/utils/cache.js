class Cache {
    static instance
    constructor(ttl = 60000) { // default TTL = 60s
        this.ttl = ttl;
        this.store = new Map();
    }

    static getInstance() {
        if(!this.instance) {
            this.instance = new Cache();
        }
        return this.instance;
    }

    set(key, value) {
        const record = {
            value, expiry: Date.now() + this.ttl
        };
        this.store.set(key, record);
    }


    get(key) {
        const record = this.store.get(key);
        if (!record) return null;

        if (Date.now() > record.expiry) {
            this.store.delete(key); // expired
            return null;
        }
        return record.value;
    }

    has(key) {
        return this.get(key) !== null;
    }

    delete(key) {
        this.store.delete(key);
    }

    clear() {
        this.store.clear();
    }
}

module.exports = Cache.getInstance();