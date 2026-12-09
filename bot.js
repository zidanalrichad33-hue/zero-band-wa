const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--single-process',
            '--disable-gpu'
        ]
    }
});

client.on('qr', (qr) => {
    console.log('[!] SCAN QR INI DI WHATSAPP LU:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('[+] BOT WHATSAPP SIAP!');
});

client.on('message', message => {
    console.log(`[Pesan Masuk] ${message.body}`);
});

module.exports = client;
