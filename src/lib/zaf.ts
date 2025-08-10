export type TicketData = {
  email: string | null;
  subject: string | null;
  description: string | null;
};

// Minimal ZAF types
type ZAFClient = {
  get: (paths: string[]) => Promise<Record<string, any>>;
};

declare global {
  interface Window {
    ZAFClient?: { init: () => ZAFClient };
  }
}

export function getZAFClientSafe(): ZAFClient | null {
  try {
    if (typeof window !== "undefined" && window.ZAFClient) {
      return window.ZAFClient.init();
    }
  } catch {}
  return null;
}

export async function readTicketData(
  client: ZAFClient | null
): Promise<TicketData> {
  if (!client) {
    // Dev fallback for local testing
    const params = new URLSearchParams(window.location.search);
    return {
      email: params.get("email") ?? "Sincere@april.biz",
      subject: params.get("subject") ?? "Sample subject about billing",
      description:
        params.get("description") ??
        "Hello, I am seeing an unexpected charge on my account this month. Can you help?\nThanks! — Customer",
    };
  }

  const result = await client.get([
    "ticket.requester.email",
    "ticket.subject",
    "ticket.description",
  ]);
  return {
    email: result["ticket.requester.email"] ?? null,
    subject: result["ticket.subject"] ?? null,
    description: result["ticket.description"] ?? null,
  };
}
