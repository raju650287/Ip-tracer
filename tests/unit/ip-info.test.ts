import { describe, it, expect } from "vitest";
import { getIPInfo } from "../../src/core/ip-info";

describe("IP Information", () => {

    it("Public IPv4", () => {
        expect(getIPInfo("8.8.8.8").type).toBe("Public");
    });

    it("Private IPv4", () => {
        expect(getIPInfo("192.168.1.10").type).toBe("Private");
    });

    it("Loopback IPv4", () => {
        expect(getIPInfo("127.0.0.1").type).toBe("Loopback");
    });

    it("Link-Local IPv4", () => {
        expect(getIPInfo("169.254.1.1").type).toBe("Link-Local");
    });

    it("Multicast IPv4", () => {
        expect(getIPInfo("224.0.0.1").type).toBe("Multicast");
    });

    it("Public IPv6", () => {
        expect(getIPInfo("2001:4860:4860::8888").type).toBe("Public");
    });

    it("Private IPv6", () => {
        expect(getIPInfo("fc00::1").type).toBe("Private IPv6");
    });

    it("Link-Local IPv6", () => {
        expect(getIPInfo("fe80::1").type).toBe("Link-Local");
    });

    it("Loopback IPv6", () => {
        expect(getIPInfo("::1").type).toBe("Loopback");
    });

    it("Invalid IP", () => {
        expect(getIPInfo("hello").valid).toBe(false);
    });

});
