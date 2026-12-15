import ipaddr from "ipaddr.js";

export function maskIPv4(ip: string): string {
    try {
        const parsed = ipaddr.parse(ip);

        if (parsed.kind() !== "ipv4") {
            return "Invalid IPv4";
        }

        const parts = ip.split(".");
        return `${parts[0]}.${parts[1]}.xxx.xxx`;

    } catch {
        return "Invalid IPv4";
    }
}

export function maskIPv6(ip: string): string {
    try {
        const parsed = ipaddr.parse(ip);

        if (parsed.kind() !== "ipv6") {
            return "Invalid IPv6";
        }

        const parts = parsed.toNormalizedString().split(":");

        return `${parts[0]}:${parts[1]}:xxxx:xxxx:xxxx:xxxx`;

    } catch {
        return "Invalid IPv6";
    }
}
