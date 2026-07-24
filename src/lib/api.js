// In dev, Vite proxies nothing by default, so we call the backend directly.
// Set VITE_API_URL in a .env file when you deploy the backend somewhere else.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export async function submitFeedback(payload) {
  const res = await fetch(`${API_URL}/api/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Something went wrong. Please try again.')
  }

  return res.json()
}
