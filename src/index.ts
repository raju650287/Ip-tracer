import { getIPv4, getIPv6 } from "./libs/ip";
import { getIPInfo } from "./core/ip-info";

async function main() {
    try {
        const ipv4 = await getIPv4();
        const info4 = getIPInfo(ipv4);

        console.log("\n--- IPv4 INFORMATION ---");
        console.log("Address:", info4.address);
        console.log("Version:", info4.version);
        console.log("Valid:", info4.valid);
        console.log("Range:", info4.range);

        try {
            const ipv6 = await getIPv6();
            const info6 = getIPInfo(ipv6);

            console.log("\n--- IPv6 INFORMATION ---");
            console.log("Address:", info6.address);
            console.log("Version:", info6.version);
            console.log("Valid:", info6.valid);
            console.log("Range:", info6.range);

        } catch {
            console.log("\nIPv6 is not available");
        }

    } catch (error) {
        console.log("IP Detection Error:", error);
    }
}

main();
