const express = require('express');
const cors = require('cors');
const client = require('./bot');

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint buat kirim pesan ke nomor personal
app.post('/api/send', async (req, res) => {
    const { target, message } = req.body;
    try {
        const chatId = target + '@c.us';
        await client.sendMessage(chatId, message);
        res.json({ status: 'ok', msg: 'Terkirim' });
    } catch (e) {
        res.status(500).json({ status: 'error', msg: e.message });
    }
});

// Endpoint buat join grup & kirim payload
app.post('/api/join-and-send', async (req, res) => {
    const { groupLink, message } = req.body;
    try {
        const inviteCode = groupLink.split('chat.whatsapp.com/')[1];
        await client.acceptInvite(inviteCode);
        const group = await client.getInviteInfo(inviteCode);
        await client.sendMessage(group.id._serialized, message);
        res.json({ status: 'ok', msg: 'Sukses kirim ke grup' });
    } catch (e) {
        res.status(500).json({ status: 'error', msg: e.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`[+] Server jalan di port ${PORT}`);
});