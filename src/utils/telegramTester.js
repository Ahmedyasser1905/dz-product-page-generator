export async function testTelegramConnection(botToken, chatId) {
  if (!botToken || !chatId) {
    return {
      success: false,
      message: "يرجى إدخال Bot Token و Chat ID معاً لتجربة الاتصال."
    };
  }

  const cleanToken = botToken.trim();
  const cleanChatId = chatId.trim();

  const message = `🧪 *رسالة اختبار من مولد صفحات الهبوط الجزائرية!*\\n` +
    `━━━━━━━━━━━━━━━━━━\\n` +
    `✅ *الاتصال ناجح 100%!*\\n` +
    `🤖 البوت الخاص بك مربوط وجاهز الآن لاستقبال طلبات الزبائن وتأكيدها فورياً.\\n` +
    `🇩🇿 بالتوفيق في مبيعاتك مع التجارة الإلكترونية والدفع عند الاستلام!\\n` +
    `━━━━━━━━━━━━━━━━━━\\n` +
    `⏰ ${new Date().toLocaleString('ar-DZ')}`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${cleanToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: cleanChatId,
        text: message,
        parse_mode: 'Markdown'
      })
    });

    const data = await response.json();

    if (data.ok) {
      return {
        success: true,
        message: "تم إرسال رسالة الاختبار بنجاح إلى حسابك في تليغرام! 🎉"
      };
    } else {
      return {
        success: false,
        message: `فشل الاتصال: ${data.description || 'تأكد من صحة التوكن والـ Chat ID وأنك ضغطت Start في البوت'}`
      };
    }
  } catch (error) {
    return {
      success: false,
      message: `خطأ في الشبكة أثناء الاتصال بتلغرام: ${error.message}`
    };
  }
}
