/**
 * Notification Engine (V2)
 * Sends real-time alerts to Slack/Discord/Telegram.
 */

export async function sendHighPriorityAlert(filing: unknown) {
  const slackUrl = process.env.SLACK_WEBHOOK_URL;
  const discordUrl = process.env.DISCORD_WEBHOOK_URL;
  const telegramUrl = process.env.TELEGRAM_WEBHOOK_URL; // Requires format: https://api.telegram.org/bot<token>/sendMessage?chat_id=<id>

  if (!slackUrl && !discordUrl && !telegramUrl) return;

  const textMsg = `🚨 *High Priority Filing Detected* 🚨\n\n` +
           `*Company:* ${filing.issuer.name} (${filing.issuer.ticker || 'OTC'})\n` +
           `*Score:* ${filing.score}/100\n` +
           `*Insider:* ${filing.insider?.fullName || 'Multiple'}\n` +
           `*Signals:* ${filing.hasAgedDebt ? '✅ Aged Debt' : ''} ${filing.hasRestricted ? '✅ Restricted Shares' : ''}\n\n` +
           `<${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard|View in Intelligence Command Center>`;

  const promises = [];

  if (slackUrl) {
    promises.push(fetch(slackUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: textMsg })
    }).catch(e => console.error("Slack webhook error:", e)));
  }

  if (discordUrl) {
    promises.push(fetch(discordUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: textMsg.replace(/<|>/g, "").replace(/\|/g, " - ") }) // Basic Discord formatting
    }).catch(e => console.error("Discord webhook error:", e)));
  }

  if (telegramUrl) {
    promises.push(fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: textMsg.replace(/<|>/g, "").replace(/\|/g, " - "), parse_mode: "Markdown" })
    }).catch(e => console.error("Telegram webhook error:", e)));
  }

  await Promise.allSettled(promises);
  console.log(`[Notification] Alerts dispatched for ${filing.accessionNumber}`);
}
