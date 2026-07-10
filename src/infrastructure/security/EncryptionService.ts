import crypto from "crypto";

import { EncryptionResult } from "./types/EncryptionResult";

import { LocalKms } from "./LocalKms";

export class EncryptionService {

    constructor(

        private readonly kms: LocalKms

    ) {}

    generateDek(): Buffer {

        return crypto.randomBytes(32);

    }

    encrypt(

        data: Buffer,

        dek: Buffer

    ): EncryptionResult {

        const iv = crypto.randomBytes(12);

        const cipher = crypto.createCipheriv(

            "aes-256-gcm",

            dek,

            iv

        );

        const ciphertext = Buffer.concat([

            cipher.update(data),

            cipher.final()

        ]);

        return {

            ciphertext,

            iv,

            authTag: cipher.getAuthTag()

        };

    }

    decrypt(

        ciphertext: Buffer,

        dek: Buffer,

        iv: Buffer,

        authTag: Buffer

    ): Buffer {

        const decipher = crypto.createDecipheriv(

            "aes-256-gcm",

            dek,

            iv

        );

        decipher.setAuthTag(authTag);

        return Buffer.concat([

            decipher.update(ciphertext),

            decipher.final()

        ]);

    }

    wrapDek(

        dek: Buffer,

        version: number

    ) {

        return this.kms.wrapDek(

            dek,

            version

        );

    }

    unwrapDek(

        encryptedDek: Buffer,

        version: number

    ) {

        return this.kms.unwrapDek(

            encryptedDek,

            version

        );

    }

}

