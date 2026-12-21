const TOKEN = '9125311029:AAFuqXujQOhFOQTNLfzmEwhdQbiPxgII9Go';
const URL = 'https://happynewyear-lake.vercel.app/';

const TEXT = `🎄✨ С наступающим Новым годом!

🇷🇺 Желаю счастья, крепкого здоровья, любви, успехов и исполнения всех желаний! Пусть новый год принесёт много радости, улыбок и волшебных моментов! 🎁

🇬🇧 Happy New Year! ✨
Wishing you happiness, good health, love, success, and dreams come true! May your year be filled with joy, magic, and beautiful moments! 🎄

🇺🇿 Yangi yil muborak! ❄️
Sizga baxt, sog‘lik, sevgi, omad va barcha orzularingiz amalga oshishini tilayman! Yangi yil quvonch va unutilmas lahzalarga boy bo‘lsin! 🤍

🎁 Хотите продолжить новогоднее волшебство?
Нажмите на кнопку ниже и откройте праздничный сюрприз! ✨`;

async function poll() {
  let offset = 0;
  while (true) {
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${TOKEN}/getUpdates?timeout=30&offset=${offset}`
      );
      const data = await res.json();
      for (const u of data.result || []) {
        offset = u.update_id + 1;
        const chatId = u.message?.chat?.id;
        if (!chatId) continue;

        await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: TEXT,
            reply_markup: {
              inline_keyboard: [
                [{ text: 'Открыть сюрприз ✨', web_app: { url: URL } }],
              ],
            },
          }),
        });
      }
    } catch (e) {
      console.error('Ошибка polling:', e);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

poll();
