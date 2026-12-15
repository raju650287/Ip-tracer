
import { getIPv4, getIPv6 } from "./libs/ip";
import { maskIPv4, maskIPv6 } from "./core/privacy";
import { getIPInfo } from "./core/ip-info";
import { getGeoIP } from "./libs/geoip";

async function main() {
    try {
        const ipv4 = await getIPv4();
        const info4 = getIPInfo(ipv4);

        console.log("\n--- IPv4 INFORMATION ---");
       console.log("Address:", maskIPv4(info4.address));
        console.log("Version:", info4.version);
        console.log("Valid:", info4.valid);
        console.log("Range:", info4.range);
        console.log("Type:", info4.type);

        console.log("\n--- GEO IP INFORMATION ---");

        try {
            const geo = await getGeoIP(ipv4);

            console.log("Country:", geo.country);
            console.log("Region:", geo.region);
            console.log("City:", geo.city);
            console.log("ISP:", geo.isp);
            console.log("ASN:", geo.asn);
            console.log("Timezone:", geo.timezone);

        } catch (error) {
            console.log("GeoIP Lookup Error:", error);
        }

        try {
            const ipv6 = await getIPv6();
            const info6 = getIPInfo(ipv6);

            console.log("\n--- IPv6 INFORMATION ---");
           console.log("Address:", maskIPv6(info6.address));
            console.log("Version:", info6.version);
            console.log("Valid:", info6.valid);
            console.log("Range:", info6.range);
            console.log("Type:", info6.type);

        } catch {
            console.log("\nIPv6 is not available");
        }

    } catch (error) {
        console.log("IP Detection Error:", error);
    }
}

main();

