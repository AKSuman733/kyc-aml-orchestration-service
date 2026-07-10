import crypto from "crypto";

import { KeyStore } from "./KeyStore";

export class LocalKms {

    constructor(

        private readonly keyStore: KeyStore

    ) {}

    wrapDek(

        dek: Buffer,

        kekVersion: number

    ): Buffer {

        const kek = this.keyStore.getKey(kekVersion);

        const cipher = crypto.createCipheriv(

            "aes-256-ecb",

            kek,

            null

        );

        return Buffer.concat([

            cipher.update(dek),

            cipher.final()

        ]);

    }

    unwrapDek(

        encryptedDek: Buffer,

        kekVersion: number

    ): Buffer {

        const kek = this.keyStore.getKey(kekVersion);

        const decipher = crypto.createDecipheriv(

            "aes-256-ecb",

            kek,

            null

        );

        return Buffer.concat([

            decipher.update(encryptedDek),

            decipher.final()

        ]);

    }

}

