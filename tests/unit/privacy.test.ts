    it("should reject invalid IPv4 numbers", () => {
        expect(maskIPv4("999.1.1.1"))
            .toBe("Invalid IPv4");
    });

    it("should reject malformed IPv6", () => {
        expect(maskIPv6("2001:xyz::1"))
            .toBe("Invalid IPv6");
    });import { describe, it, expect } from "vitest";
import { maskIPv4, maskIPv6 } from "../../src/core/privacy";

describe("IP Privacy", () => {

    it("should mask IPv4 address", () => {
        expect(maskIPv4("192.168.1.100"))
            .toBe("192.168.xxx.xxx");
    });

    it("should reject invalid IPv4", () => {
        expect(maskIPv4("hello"))
            .toBe("Invalid IPv4");
    });

    it("should mask IPv6 address", () => {
        expect(maskIPv6("2001:4860:4860::8888"))
         .toBe("2001:4860:xxxx:xxxx:xxxx:xxxx");
    });

    it("should reject invalid IPv6", () => {
        expect(maskIPv6("hello"))
            .toBe("Invalid IPv6");
    });

});
