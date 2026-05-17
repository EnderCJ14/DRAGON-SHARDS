bot.getCustomEmojiStickers
const TelegramBot = require('node-telegram-bot-api');

// ==========================================
// CONFIGURACIÓN DE TU BOT (CAMBIA ESTOS DATOS)
// ==========================================
const TOKEN = '8602751706:AAFgYsjrNyeYALI7fQkXXyyGqPlDADvKPVw'; // El token largo que te dio BotFather
const MINI_APP_URL = 'https://dragon-shards-eight.vercel.app/'; // Link de tu web en Vercel
const IMAGEN_BIENVENIDA = 'https://dragon-shards-eight.vercel.app/tu-imagen-welcome.png'; // Cambia esto por la foto de tu dragón/huevo

// Inicializar el bot en modo Polling (escucha activa)
const bot = new TelegramBot(TOKEN, { polling: true });

// Escucha cuando un usuario presiona "Iniciar" o escribe /start
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const firstName = msg.from.first_name || "Guerrero";

    // Texto de bienvenida con estilo Markdown
    const captionText = `🐉 *¡Bienvenido a Dragon Shards, ${firstName}!*\n\n` +
                        `El ecosistema Web3 galáctico definitivo en la red de TON.\n\n` +
                        `⛏️ Mina fragmentos haciendo tap sobre el huevo cuántico, invita a tus amigos para armar tu flota estelar y prepárate para el gran Airdrop.\n\n` +
                        `¡Presiona el botón de abajo para empezar a jugar de inmediato! 👇`;

    // Configuración del botón interactivo (Inline Keyboard) que abre la Mini App
    const opciones = {
        caption: captionText,
        parse_mode: 'Markdown',
        reply_markup: {
            inline_keyboard: [
                [
                    {
                        text: "Let's go! 🚀",
                        web_app: { url: MINI_APP_URL } // Ejecuta la Mini App de forma nativa
                    }
                ]
            ]
        }
    };

    // Envía la imagen con el texto y el botón pegado abajo
    bot.sendPhoto(chatId, IMAGEN_BIENVENIDA, opciones)
        .then(() => {
            console.log(`Mensaje enviado con éxito a ${firstName} (${chatId})`);
        })
        .catch((error) => {
            console.error("Error al enviar la tarjeta de bienvenida:", error);
        });
});

// Control de errores globales para que el script no se caiga por problemas de conexión
bot.on('polling_error', (error) => {
    console.error("Error en el polling de Telegram:", error.code);
});

console.log("=========================================");
console.log("🛸 ¡El bot de Dragon Shards está ENCENDIDO!");
console.log("Abre tu Telegram y presiona Iniciar para probar.");
console.log("=========================================");