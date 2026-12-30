export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })
  const { name, email, phone, destination, startDate, travellers, budget, message, tripTitle } = req.body || {}
  if (!name || !email || !phone || !destination || !travellers) return res.status(400).json({ error: 'Please complete all required fields.' })
  if (!process.env.RESEND_API_KEY || !process.env.ENQUIRY_TO_EMAIL || !process.env.ENQUIRY_FROM_EMAIL) {
    return res.status(503).json({ error: 'Email delivery is not configured yet. Please contact us through WhatsApp or email.' })
  }
  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL,
        to: [process.env.ENQUIRY_TO_EMAIL],
        reply_to: email,
        subject: `New Roamora trip enquiry: ${destination}`,
        html: `<h2>New trip enquiry</h2><p><b>Trip:</b> ${escapeHtml(tripTitle || 'Custom trip')}</p><p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Phone:</b> ${escapeHtml(phone)}</p><p><b>Destination:</b> ${escapeHtml(destination)}</p><p><b>Preferred date:</b> ${escapeHtml(startDate || 'Not specified')}</p><p><b>Travellers:</b> ${escapeHtml(travellers)}</p><p><b>Budget:</b> ${escapeHtml(budget || 'Not specified')}</p><p><b>Additional details:</b><br/>${escapeHtml(message || 'None')}</p>`
      })
    })
    const data = await emailResponse.json()
    if (!emailResponse.ok) return res.status(502).json({ error: 'Email provider could not send the enquiry. Please try again.' })
    return res.status(200).json({ success: true, id: data.id })
  } catch {
    return res.status(500).json({ error: 'Something went wrong while sending your enquiry.' })
  }
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])) }
