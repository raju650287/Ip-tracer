import { describe, it, expect } from "vitest";
import { getIPInfo } from "../../src/core/ip-info";

describe("IP Information", () => {

    it("should identify IPv4", () => {
        const result = getIPInfo("8.8.8.8");

        expect(result.valid).toBe(true);
        expect(result.version).toBe("ipv4");
        expect(result.type).toBe("Public");
    });

    it("should identify Private IP", () => {
        const result = getIPInfo("192.168.1.10");

        expect(result.type).toBe("Private");
    });

    it("should identify Loopback IP", () => {
        const result = getIPInfo("127.0.0.1");

        expect(result.type).toBe("Loopback");
    });

    it("should reject invalid IP", () => {
        const result = getIPInfo("hello");

        expect(result.valid).toBe(false);
        expect(result.type).toBe("Invalid");
    });

});
