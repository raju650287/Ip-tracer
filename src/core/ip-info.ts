import ipaddr from "ipaddr.js";

export function getIPInfo(value: string) {
    try {
        const ip = ipaddr.parse(value);
        const range = ip.range();

        const classifications: Record<string, string> = {
            unicast: "Public",
            private: "Private",
            uniqueLocal: "Private IPv6",
            loopback: "Loopback",
            linkLocal: "Link-Local",
            multicast: "Multicast",
            broadcast: "Broadcast",
            unspecified: "Unspecified",
            reserved: "Reserved",
            ipv4Mapped: "IPv4-Mapped IPv6",
            rfc6052: "NAT64",
            "6to4": "6to4",
            teredo: "Teredo"
        };

        return {
            address: value,
            version: ip.kind(),
            valid: true,
            range,
            type: classifications[range] ?? "Special"
        };

    } catch {
        return {
            address: value,
            version: "unknown",
            valid: false,
            range: "invalid",
            type: "Invalid"
        };
    }
}
