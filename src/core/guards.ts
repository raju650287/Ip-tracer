import ipaddr from "ipaddr.js";

export function isIPv4(value: string): boolean {
    try {
        return ipaddr.parse(value).kind() === "ipv4";
    } catch {
        return false;
    }
}

export function isIPv6(value: string): boolean {
    try {
        return ipaddr.parse(value).kind() === "ipv6";
    } catch {
        return false;
    }
}
