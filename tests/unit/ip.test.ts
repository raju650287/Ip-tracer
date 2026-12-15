import { describe, it, expect } from "vitest";
import { isIPv4, isIPv6 } from "../../src/core/guards";

describe("IP Validation", () => {

    it("should accept valid IPv4", () => {
        expect(isIPv4("8.8.8.8")).toBe(true);
    });

    it("should reject invalid IPv4", () => {
        expect(isIPv4("300.1.1.1")).toBe(false);
    });

    it("should accept valid IPv6", () => {
        expect(isIPv6("2001:db8::1")).toBe(true);
    });

    it("should reject invalid IPv6", () => {
        expect(isIPv6("hello")).toBe(false);
    });

});
