export async function sendMessageToTelegram(formData: FormData) {
  try {
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const username = formData.get("username");
    const message = formData.get("message");

    const text = `
New Message from Portfolio:
Name: ${name}
Email: ${email}
Phone: ${phone}
Username: ${username}
Message: ${message}
    `;

    const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.warn("Telegram bot token or chat id is not provided. Mocking success.");
      return { success: true, message: "Message sent successfully!" };
    }

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    });

    if (response.ok) {
      return { success: true, message: "Message sent successfully!" };
    } else {
      return { success: false, error: "Failed to send message to Telegram." };
    }
  } catch (error) {
    return { success: false, error: "An unexpected error occurred." };
  }
}
