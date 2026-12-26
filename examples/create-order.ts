// Creates one order and waits until it is finished. It spends money from the account behind the token.
//
// This client is deprecated and works only with the older API at api.tronergy.io.
// For new projects use the package `tronergy`: https://github.com/Tronergy/tronergy-packages
//
// Run it with Node.js 22.18 or later: TRONERGY_TOKEN=... node create-order.ts THQb...
import { TronergyApiClient, TronergyApiError } from "tronergy-node-sdk";

const token = process.env.TRONERGY_TOKEN;
const address = process.argv[2];
if (!token || !address) {
    throw new Error("Set TRONERGY_TOKEN and give a TRON address.");
}

const client = new TronergyApiClient({ token });

async function main(address: string): Promise<void> {
    // The client repeats a failed request by itself. For an order that is switched off,
    // because a second request could buy the same thing twice.
    let { order } = await client.order.create({ address, energy: 66000 }, { maxRetries: 0 });

    for (let tries = 0; order.status === "PENDING" && tries < 30; tries++) {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        ({ order } = await client.order.get(order.id));
    }
    console.log(`Order ${order.id}: ${order.status}, ${order.cost} TRX`);
}

main(address).catch((error: unknown) => {
    if (error instanceof TronergyApiError) {
        console.error(`The API answered ${error.statusCode}: ${error.message}`);
    } else {
        console.error(error);
    }
    process.exitCode = 1;
});
