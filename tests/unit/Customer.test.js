import { Customer } from "../../src/domain/entities/Customer";
describe("Customer Entity", () => {
    test("should create customer successfully", () => {
        const customer = new Customer({
            firstName: "Anup",
            lastName: "Suman",
            email: "anup@test.com",
            phone: "9876543210",
        });
        expect(customer.firstName).toBe("Anup");
        expect(customer.riskScore).toBe(0);
    });
    test("should reject invalid email", () => {
        expect(() => new Customer({
            firstName: "Anup",
            lastName: "Suman",
            email: "wrong",
            phone: "9876543210",
        })).toThrow();
    });
    test("should reject empty first name", () => {
        expect(() => new Customer({
            firstName: "",
            lastName: "Suman",
            email: "a@test.com",
            phone: "9876543210",
        })).toThrow();
    });
    test("should reject invalid phone", () => {
        expect(() => new Customer({
            firstName: "Anup",
            lastName: "Suman",
            email: "a@test.com",
            phone: "123",
        })).toThrow();
    });
    test("should update risk score", () => {
        const customer = new Customer({
            firstName: "A",
            lastName: "B",
            email: "a@test.com",
            phone: "9876543210",
        });
        customer.updateRisk(75);
        expect(customer.riskScore).toBe(75);
    });
    test("should reject risk score >100", () => {
        const customer = new Customer({
            firstName: "A",
            lastName: "B",
            email: "a@test.com",
            phone: "9876543210",
        });
        expect(() => customer.updateRisk(150)).toThrow();
    });
});
