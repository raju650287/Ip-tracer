import ipaddr from "ipaddr.js";

export function getIPInfo(value: string) {
    try {
        const ip = ipaddr.parse(value);

        return {
            address: value,
            version: ip.kind(),
            valid: true,
            range: ip.range()
        };

    } catch {
        return {
            address: value,
            version: "unknown",
            valid: false,
            range: "invalid"
        };
    }
}
