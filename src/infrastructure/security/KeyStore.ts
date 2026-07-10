import crypto from "crypto";

export class KeyStore {

    private readonly keys = new Map<number, Buffer>();

    constructor() {

        this.keys.set(1, crypto.randomBytes(32));
        this.keys.set(2, crypto.randomBytes(32));

    }


    getKey(version: number): Buffer {

        const key = this.keys.get(version);

        if (!key) {
            throw new Error(
                `Unknown KEK version: ${version}`
            );
        }

        return key;

    }

}

