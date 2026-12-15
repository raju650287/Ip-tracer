const TIMEOUT = 5000;

export interface GeoIPInfo {
    ip: string;
    country: string;
    region: string;
    city: string;
    isp: string;
    asn: string;
    timezone: string;
}

export async function getGeoIP(ip: string): Promise<GeoIPInfo> {

    const response = await fetch(
        `https://ipwho.is/${encodeURIComponent(ip)}`,
        { signal: AbortSignal.timeout(TIMEOUT) }
    );

    if (!response.ok) {
        throw new Error(`GeoIP API Error: ${response.status}`);
    }

    const data = await response.json() as any;

    if (data.success === false) {
        throw new Error(data.message || "GeoIP lookup failed");
    }

    return {
        ip: data.ip,
        country: data.country,
        region: data.region,
        city: data.city,
        isp: data.connection?.isp ?? "Unknown",
        asn: String(data.connection?.asn ?? "Unknown"),
        timezone: data.timezone?.id ?? "Unknown"
    };
}
