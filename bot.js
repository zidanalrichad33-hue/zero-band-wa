const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox']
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