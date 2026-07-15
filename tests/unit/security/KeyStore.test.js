import { KeyStore } from "../../../src/infrastructure/security/KeyStore";
describe("KeyStore", () => {
    test("supports multiple KEK versions", () => {
        const store = new KeyStore();
        const k1 = store.getKey(1);
        const k2 = store.getKey(2);
        expect(k1.equals(k2)).toBe(false);
    });
});
