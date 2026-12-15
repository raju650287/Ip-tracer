import { describe, it, expect, vi, afterEach } from "vitest";
import { getGeoIP } from "../../src/libs/geoip";

describe("GeoIP API", () => {

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("should return valid GeoIP information", async () => {

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                success: true,
                ip: "8.8.8.8",
                country: "United States",
                region: "California",
                city: "San Jose",
                connection: {
                    isp: "Google LLC",
                    asn: 15169
                },
                timezone: {
                    id: "America/Los_Angeles"
                }
            })
        }));

        const result = await getGeoIP("8.8.8.8");

        expect(result.country).toBe("United States");
        expect(result.city).toBe("San Jose");
        expect(result.isp).toBe("Google LLC");
        expect(result.asn).toBe("15169");
    });

    it("should reject failed API request", async () => {

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: false,
            status: 500
        }));

        await expect(getGeoIP("8.8.8.8"))
            .rejects.toThrow("GeoIP API Error: 500");
    });

    it("should reject invalid IP response", async () => {

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                success: false,
                message: "Invalid IP address"
            })
        }));

        await expect(getGeoIP("invalid"))
            .rejects.toThrow("Invalid IP address");
    });

});
