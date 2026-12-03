/**
 * Sends a website enquiry payload to the Vercel SMTP endpoint.
 */
export async function submitEnquiry(payload) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) {
    throw new Error(data.error || 'Unable to send your enquiry right now.');
  }
  return data;
}
