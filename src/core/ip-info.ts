import ipaddr from "ipaddr.js";

export function getIPInfo(value: string) {
    try {
        const ip = ipaddr.parse(value);
        const range = ip.range();

        let type = "Special";

        if (range === "unicast") {
            type = "Public";
        } else if (
            range === "private" ||
            range === "uniqueLocal"
        ) {
            type = "Private";
        } else if (range === "loopback") {
            type = "Loopback";
        }

        return {
            address: value,
            version: ip.kind(),
            valid: true,
            range,
            type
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
