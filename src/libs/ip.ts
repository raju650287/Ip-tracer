const TIMEOUT = 5000;

export async function getIPv4(): Promise<string> {
    const response = await fetch(
        "https://api.ipify.org",
        { signal: AbortSignal.timeout(TIMEOUT) }
    );

    if (!response.ok) {
        throw new Error(`IPv4 API Error: ${response.status}`);
    }

    return await response.text();
}

export async function getIPv6(): Promise<string> {
    const response = await fetch(
        "https://api6.ipify.org",
        { signal: AbortSignal.timeout(TIMEOUT) }
    );

    if (!response.ok) {
        throw new Error(`IPv6 API Error: ${response.status}`);
    }

    return await response.text();
}
