require('dotenv').config(); 
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const OpenAI = require('openai');

const OPENROUTER_KEY = process.env.OPENROUTER_KEY;
const TARGET_GROUP_ID = process.env.TARGET_GROUP_ID; 

let chatHistory = []; 
const MAX_HISTORY = 10; 

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { 
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    }
});

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: OPENROUTER_KEY,
});

client.on('qr', qr => qrcode.generate(qr, { small: true }));

client.on('ready', () => {
    console.log('🚀 SWAB-Assistant ACTIVE');
});

client.on('message_create', async (msg) => {
    const isTargetChat = msg.from === TARGET_GROUP_ID || msg.to === TARGET_GROUP_ID;
    if (!isTargetChat) return;

    if (msg.body === '!clear') {
        chatHistory = [];
        await client.sendMessage(TARGET_GROUP_ID, "reset 👍");
        return;
    }

    if (msg.body.startsWith('🤖')) return;

    try {
        let textInput = msg.body || "";

        chatHistory.push({ role: "user", content: textInput });
        if (chatHistory.length > MAX_HISTORY) chatHistory.shift();

        const response = await openai.chat.completions.create({
            model: "openrouter/auto",
            messages: [
                { 
                    role: "system", 
                    content: "You are texting a friend. Keep it extremely short, casual, and in lowercase. No lists, no formal headers. Use slang and emojis occasionally." 
                },
                ...chatHistory
            ],
        });

        const aiReply = response.choices[0].message.content;
        const finalReply = `🤖 ${aiReply.toLowerCase()}`;

        chatHistory.push({ role: "assistant", content: aiReply });
        if (chatHistory.length > MAX_HISTORY) chatHistory.shift();

        await client.sendMessage(TARGET_GROUP_ID, finalReply);

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
});

client.initialize();