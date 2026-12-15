import { describe, it, expect, vi, afterEach } from "vitest";

import { resolve4, resolve6 } from "node:dns/promises";
import { getDNSInfo } from "../../src/libs/dns";

vi.mock("node:dns/promises", () => ({
    resolve4: vi.fn(),
    resolve6: vi.fn()
}));

describe("DNS Lookup", () => {

    afterEach(() => {
        vi.clearAllMocks();
    });

    it("should return IPv4 and IPv6 records", async () => {
        vi.mocked(resolve4).mockResolvedValue(["8.8.8.8"]);
        vi.mocked(resolve6).mockResolvedValue(["2001:4860:4860::8888"]);

        const result = await getDNSInfo("google.com");

        expect(result.ipv4).toEqual(["8.8.8.8"]);
        expect(result.ipv6).toEqual(["2001:4860:4860::8888"]);
    });

    it("should handle missing IPv4 records", async () => {
        vi.mocked(resolve4).mockRejectedValue(new Error("No IPv4"));
        vi.mocked(resolve6).mockResolvedValue(["2001:4860:4860::8888"]);

        const result = await getDNSInfo("example.com");

        expect(result.ipv4).toEqual([]);
        expect(result.ipv6).toEqual(["2001:4860:4860::8888"]);
    });

    it("should handle missing IPv6 records", async () => {
        vi.mocked(resolve4).mockResolvedValue(["8.8.8.8"]);
        vi.mocked(resolve6).mockRejectedValue(new Error("No IPv6"));

        const result = await getDNSInfo("example.com");

        expect(result.ipv4).toEqual(["8.8.8.8"]);
        expect(result.ipv6).toEqual([]);
    });

    it("should handle no DNS records", async () => {
        vi.mocked(resolve4).mockRejectedValue(new Error("Not found"));
        vi.mocked(resolve6).mockRejectedValue(new Error("Not found"));

        const result = await getDNSInfo("invalid.test");

        expect(result.ipv4).toEqual([]);
        expect(result.ipv6).toEqual([]);
    });

});
