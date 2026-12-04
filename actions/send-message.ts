// Sends the contact form through our own /api/contact function, which holds
// the Telegram bot token server-side.
export async function sendMessageToTelegram(formData: FormData) {
  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    username: formData.get("username"),
    message: formData.get("message"),
    website: formData.get("website") ?? "",
    startedAt: Number(formData.get("startedAt")) || 0,
  };

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => null);

    if (response.ok && result?.success) {
      return { success: true, message: "Message sent successfully!" };
    }
    return { success: false, error: result?.error || "Failed to send message to Telegram." };
  } catch {
    return { success: false, error: "An unexpected error occurred." };
  }
}
