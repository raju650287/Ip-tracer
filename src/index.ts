import { getIPv4, getIPv6 } from "./libs/ip";
import { isIPv4, isIPv6 } from "./core/guards";

async function main() {
    try {
        const ipv4 = await getIPv4();

        console.log("Public IPv4:", ipv4);
        console.log("IPv4 Valid:", isIPv4(ipv4));

        try {
            const ipv6 = await getIPv6();

            console.log("Public IPv6:", ipv6);
            console.log("IPv6 Valid:", isIPv6(ipv6));

        } catch {
            console.log("IPv6 is not available");
        }

    } catch (error) {
        console.log("IP Detection Error:", error);
    }
}

main();
