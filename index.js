import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

async function polling() {
    try {
        const res = await fetch('https://api.binance.com/api/v3/trades?symbol=BTCUSDT&limit=10');
        const data = await res.json();
        for(const t of data){
        await prisma.trade.upsert({
            where: { id: t.id },
            update: {},
            create: {
            id: t.id,
            price: parseFloat(t.price),
            qty: parseFloat(t.qty),
            quoteQty: parseFloat(t.quoteQty),
            time: BigInt(t.time),
            buyerMaker: t.isBuyerMaker,
            },
        });
    }
        console.log('Inserted batch:', data);
    } catch (error) {
        console.error('Error occurred while polling:', error);
    }
}
setInterval(polling, 1000);
polling();



