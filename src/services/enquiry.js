export async function sendEnquiry(payload) {
  const response = await fetch('/api/enquiry', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || 'We could not send your enquiry. Please try again.')
  return result
}
