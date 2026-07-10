import { EncryptionService } from "../../../src/infrastructure/security/EncryptionService";
import { LocalKms } from "../../../src/infrastructure/security/LocalKms";
import { KeyStore } from "../../../src/infrastructure/security/KeyStore";

describe("Encryption Service", () => {
  let encryption: EncryptionService;

  beforeEach(() => {
    encryption = new EncryptionService(
      new LocalKms(
        new KeyStore()
      )
    );
  });

  test("Encrypt Decrypt (Round Trip)", () => {
    const dek = encryption.generateDek();
    const message = Buffer.from("Secret Document");

    const encrypted = encryption.encrypt(message, dek);
    const decrypted = encryption.decrypt(
      encrypted.ciphertext,
      dek,
      encrypted.iv,
      encrypted.authTag
    );

    expect(decrypted.toString()).toBe("Secret Document");
  });

  test("Tampered Ciphertext", () => {
    const dek = encryption.generateDek();
    const encrypted = encryption.encrypt(Buffer.from("ABC"), dek);

    // flip 1 byte
    encrypted.ciphertext[0] ^= 1;

    expect(() =>
      encryption.decrypt(
        encrypted.ciphertext,
        dek,
        encrypted.iv,
        encrypted.authTag
      )
    ).toThrow();
  });

  test("Wrong Auth Tag", () => {
    const dek = encryption.generateDek();
    const encrypted = encryption.encrypt(Buffer.from("ABC"), dek);

    encrypted.authTag[0] ^= 1;

    expect(() =>
      encryption.decrypt(
        encrypted.ciphertext,
        dek,
        encrypted.iv,
        encrypted.authTag
      )
    ).toThrow();
  });

  test("KEK Versions (wrap/unwrap)", () => {
    const dek = encryption.generateDek();

    const wrappedV1 = encryption.wrapDek(dek, 1);
    const unwrappedV1 = encryption.unwrapDek(wrappedV1, 1);
    expect(unwrappedV1.equals(dek)).toBe(true);

    const wrappedV2 = encryption.wrapDek(dek, 2);
    const unwrappedV2 = encryption.unwrapDek(wrappedV2, 2);
    expect(unwrappedV2.equals(dek)).toBe(true);
  });
});

