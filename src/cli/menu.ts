
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

export async function showMenu(): Promise<string> {

    const rl = createInterface({
        input: stdin,
        output: stdout
    });

    console.log("\n=========================");
    console.log("      IP CHECKER TOOL");
    console.log("=========================");
    console.log("1. Check My IP");
    console.log("2. GeoIP Lookup");
    console.log("3. Validate IP Address");
    console.log("4. IP Classification");
    console.log("5. Mask IP Address");
   console.log("6. Exit");
console.log("7. DNS Lookup");
    console.log("=========================");

    const choice = await rl.question("Select Option: ");

    rl.close();

    return choice.trim();
}
