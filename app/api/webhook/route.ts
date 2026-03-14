import { NextResponse } from "next/server"

const DISCORD_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1482400213539885178/diiEWK0Bh6mPI8ZxOlbrDCcIqHCUxccurvIRiM15fSXntwQGCkWD6rnFymmh5eyDinJ0"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { phoneNumber, countryName, countryCode, timestamp, callId, status } = body

    const statusData = {
      started: {
        title: "📞 Appel sortant démarré",
        color: 0x2ecc71,
        label: "En cours",
      },
      ended: {
        title: "☎️ Appel terminé",
        color: 0xe74c3c,
        label: "Terminé",
      },
      default: {
        title: "📡 Mise à jour appel",
        color: 0xf1c40f,
        label: status,
      },
    }

    const current =
      status === "started"
        ? statusData.started
        : status === "ended"
        ? statusData.ended
        : statusData.default

    const embed = {
      username: "VoIP Monitor",

      embeds: [
        {
          title: current.title,
          color: current.color,

          description: `**Un événement d'appel a été détecté par le système VoIP.**`,

          fields: [
            {
              name: "📱 Numéro appelé",
              value: `\`${countryCode} ${phoneNumber}\``,
              inline: true,
            },
            {
              name: "🌍 Pays",
              value: `\`${countryName}\``,
              inline: true,
            },
            {
              name: "📊 Statut",
              value: `**${current.label}**`,
              inline: true,
            },
            {
              name: "🆔 ID de l'appel",
              value: `\`${callId}\``,
              inline: false,
            },
            {
              name: "⏱ Durée",
              value: body.duration ? `\`${body.duration} secondes\`` : "`Non disponible`",
              inline: true,
            },
          ],


          footer: {
            text: "Spoofer BXL • Logs Appels",
          },

          timestamp: new Date(timestamp).toISOString(),
        },
      ],
    }

    const response = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(embed),
    })

    if (!response.ok) {
      throw new Error(`Discord webhook failed: ${response.status}`)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Failed to send webhook" }, { status: 500 })
  }
}