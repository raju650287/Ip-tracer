import { getDNSInfo } from "../libs/dns";
import { showMenu } from "./menu";

import { getIPv4, getIPv6 } from "../libs/ip";
import { getGeoIP } from "../libs/geoip";

import { getIPInfo } from "../core/ip-info";
import { isIPv4, isIPv6 } from "../core/guards";
import { maskIPv4, maskIPv6 } from "../core/privacy";

import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

async function ask(question: string): Promise<string> {
    const rl = createInterface({
        input: stdin,
        output: stdout
    });

    try {
        return (await rl.question(question)).trim();
    } finally {
        rl.close();
    }
}

async function main() {

    while (true) {

        try {
            const choice = await showMenu();

            switch (choice) {

                case "1": {
                    const ipv4 = await getIPv4();

                    console.log("\n--- MY IP INFORMATION ---");
                    console.log("IPv4:", maskIPv4(ipv4));

                    try {
                        const ipv6 = await getIPv6();
                        console.log("IPv6:", maskIPv6(ipv6));
                    } catch {
                        console.log("IPv6: Not Available");
                    }

                    break;
                }

                case "2": {
                    const ip = await ask("Enter IP Address: ");

                    if (!isIPv4(ip) && !isIPv6(ip)) {
                        console.log("Invalid IP Address");
                        break;
                    }

                    const geo = await getGeoIP(ip);

                    console.log("\n--- GEO IP INFORMATION ---");
                    console.log("IP:", "Masked for privacy");
                    console.log("Country:", geo.country);
                    console.log("Region:", geo.region);
                    console.log("City:", geo.city);
                    console.log("ISP:", geo.isp);
                    console.log("ASN:", geo.asn);
                    console.log("Timezone:", geo.timezone);

                    break;
                }

                case "3": {
                    const ip = await ask("Enter IP Address: ");

                    console.log("\n--- IP VALIDATION ---");
                    console.log("IPv4 Valid:", isIPv4(ip));
                    console.log("IPv6 Valid:", isIPv6(ip));

                    break;
                }

                case "4": {
                    const ip = await ask("Enter IP Address: ");
                    const info = getIPInfo(ip);

                    console.log("\n--- IP CLASSIFICATION ---");
                    console.log("Address:", info.address);
                    console.log("Version:", info.version);
                    console.log("Valid:", info.valid);
                    console.log("Range:", info.range);
                    console.log("Type:", info.type);

                    break;
                }

                case "5": {
                    const ip = await ask("Enter IP Address: ");

                    if (isIPv4(ip)) {
                        console.log("Masked IP:", maskIPv4(ip));
                    } else if (isIPv6(ip)) {
                        console.log("Masked IP:", maskIPv6(ip));
                    } else {
                        console.log("Invalid IP Address");
                    }

                    break;
                }
case "7": {
    const domain = await ask("Enter Domain: ");

    if (!domain) {
        console.log("Domain cannot be empty");
        break;
    }

    const dns = await getDNSInfo(domain);

    console.log("\n--- DNS INFORMATION ---");
    console.log("Domain:", dns.domain);
    console.log("IPv4:", dns.ipv4);
    console.log("IPv6:", dns.ipv6);

    if (dns.ipv4.length === 0 && dns.ipv6.length === 0) {
        console.log("No DNS records found");
    }

    break;
}

                case "6":
                    console.log("\nThank you for using IP Checker!");
                    return;

                default:
                    console.log("Invalid Option. Please select 1-6.");
            }

        } catch (error) {
            console.log("\nError:", error);
        }
    }
}

main();
