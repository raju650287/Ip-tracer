import { describe, it, expect, vi, afterEach } from "vitest";

describe("IP API Error Handling", () => {

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("should reject failed IPv4 API request", async () => {

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: false,
            status: 500
        }));

        const { getIPv4 } = await import("../../src/libs/ip");

        await expect(getIPv4()).rejects.toThrow("IPv4 API Error: 500");
    });

    it("should reject failed IPv6 API request", async () => {

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: false,
            status: 500
        }));

        const { getIPv6 } = await import("../../src/libs/ip");

        await expect(getIPv6()).rejects.toThrow("IPv6 API Error: 500");
    });

});
