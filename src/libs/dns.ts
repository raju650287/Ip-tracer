import { resolve4, resolve6 } from "node:dns/promises";

export async function getDNSInfo(domain: string) {
    const result = {
        domain,
        ipv4: [] as string[],
        ipv6: [] as string[]
    };

    try {
        result.ipv4 = await resolve4(domain);
    } catch {
        result.ipv4 = [];
    }

    try {
        result.ipv6 = await resolve6(domain);
    } catch {
        result.ipv6 = [];
    }

    return result;
}
