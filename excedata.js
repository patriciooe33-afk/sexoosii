// ==============================================
// CONFIGURACIÓN DEL WEBHOOK
// ==============================================
const DISCORD_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1582214361139908710/orTA8LmiuTbVdtzsV-aBKETbYJT61Eznmb_F4JqRj3V5opsQ1B2bVSr_Fkm5HmeMkf-e";

// ==============================================
// FUNCIÓN GENÉRICA: Enviar embed a Discord
// ==============================================
async function sendToDiscord(embed) {
  try {
    const response = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ embeds: [embed] }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error("Error al enviar a Discord:", error);
    return false;
  }
}