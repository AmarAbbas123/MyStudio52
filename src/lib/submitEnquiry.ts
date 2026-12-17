export interface EnquiryPayload {
  source: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error:
          data.error ||
          "Could not send your request right now. Please try again.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error while sending your request. Please try again.",
    };
  }
}
