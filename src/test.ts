import { isIPv4, isIPv6 } from "./core/guards";

console.log("IPv4 Test:", isIPv4("192.168.1.1"));
console.log("Invalid IPv4:", isIPv4("999.999.999.999"));

console.log("IPv6 Test:", isIPv6("2001:db8::1"));
console.log("Invalid IPv6:", isIPv6("hello"));
