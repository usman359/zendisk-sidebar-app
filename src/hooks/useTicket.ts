import useSWR from "swr";
import { getZAFClientSafe, readTicketData, type TicketData } from "../lib/zaf";

async function ticketFetcher(): Promise<TicketData> {
  const client = getZAFClientSafe();
  return readTicketData(client);
}

export function useTicket() {
  const swr = useSWR<TicketData>("ticket", ticketFetcher);
  return swr;
}
