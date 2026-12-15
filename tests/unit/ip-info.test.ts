import { describe, it, expect } from "vitest";
import { getIPInfo } from "../../src/core/ip-info";

describe("IP Information", () => {

    it("should identify IPv4", () => {
        const result = getIPInfo("8.8.8.8");

        expect(result.valid).toBe(true);
        expect(result.version).toBe("ipv4");
    });

    it("should identify IPv6", () => {
        const result = getIPInfo("2001:db8::1");

        expect(result.valid).toBe(true);
        expect(result.version).toBe("ipv6");
    });

    it("should reject invalid IP", () => {
        const result = getIPInfo("hello");

        expect(result.valid).toBe(false);
    });

});
