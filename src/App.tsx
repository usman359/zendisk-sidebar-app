import { useCallback, useEffect, useMemo, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import type { Customer as CustomerType } from "./components/customer/CustomerCard";
import { CustomerCard } from "./components/customer/CustomerCard";
import { PostsCard } from "./components/posts/PostsCard";
import { ReplyDraftCard, type Tone } from "./components/reply/ReplyDraftCard";
import { TicketCard } from "./components/ticket/TicketCard";
import { useCustomerByEmail, useLastPostsByUserId } from "./hooks/useCustomer";
import { useSearchParamState } from "./hooks/useSearchParam";
import { useTicket } from "./hooks/useTicket";
import { type TicketData } from "./lib/zaf";

function trimText(text: string | null | undefined, max = 140): string {
  if (!text) return "";
  return text.length > max ? text.slice(0, max - 1) + "…" : text;
}

function buildReplyDraft({
  ticket,
  customer,
  tone,
}: {
  ticket: TicketData;
  customer: CustomerType | null;
  tone: Tone;
}): string {
  const name = customer?.name || "there";
  const subject = ticket.subject || "your request";
  const company = customer?.company?.name || "your company";
  const city = customer?.address?.city || "your city";

  const base = `Hi ${name},\n\nThanks for reaching out about "${subject}". I’ve reviewed your message and your account with ${company} in ${city}.\n\nHere’s what I can do next:\n- [Next step 1]\n- [Next step 2]\n\nPlease confirm any extra details so I can proceed.\n\nBest regards,\nSupport`;

  if (tone === "Concise") {
    return `Hi ${name}, regarding "${subject}": I reviewed your account (${company}, ${city}). Next steps: [1], [2]. Share any extra details to proceed. — Support`;
  }
  return base;
}

export default function App() {
  const {
    data: ticket,
    isLoading: ticketLoading,
    mutate: reloadTicket,
  } = useTicket();

  const [tone, setTone] = useState<Tone>("Friendly");
  const [emailOverride] = useSearchParamState<string | null>("email", {
    defaultValue: null,
    parse: (v) => v ?? null,
    serialize: (v) => v ?? "",
  });

  const effectiveEmail = emailOverride ?? ticket?.email ?? null;

  const {
    data: users,
    isLoading: userLoading,
    error: userError,
    mutate: refetchUser,
  } = useCustomerByEmail(effectiveEmail);

  const customer = users && users.length > 0 ? users[0] : null;

  const {
    data: posts,
    isLoading: postsLoading,
    error: postsError,
  } = useLastPostsByUserId(customer?.id ?? null);

  const [draft, setDraft] = useState("");

  useEffect(() => {
    setDraft(
      buildReplyDraft({
        ticket: ticket ?? { email: null, subject: null, description: null },
        customer,
        tone,
      })
    );
  }, [ticket, customer, tone]);

  const refreshAll = useCallback(async () => {
    try {
      await Promise.all([reloadTicket(), refetchUser()]);
      toast.success("Data refreshed");
    } catch {
      toast.error("Refresh failed");
    }
  }, [reloadTicket, refetchUser]);

  const ticketPreview = useMemo(
    () => ({
      email: ticket?.email || "—",
      subject: trimText(ticket?.subject, 80) || "—",
      description: trimText(ticket?.description, 160) || "—",
    }),
    [ticket]
  );

  const uiReady = !ticketLoading && !userLoading && !postsLoading;

  return (
    <div className="p-3 space-y-3 text-sm font-sans">
      <div className="text-center text-sm font-medium text-muted-foreground">
        ZenYC Public API Mini
      </div>

      <TicketCard
        email={ticketPreview.email}
        subject={ticketPreview.subject}
        description={ticketPreview.description}
        loading={ticketLoading}
      />

      <CustomerCard
        customer={customer}
        loading={userLoading}
        error={(userError as Error)?.message ?? null}
        onRetry={refreshAll}
        notFound={!!effectiveEmail && !userLoading && !userError && !customer}
      />

      <PostsCard
        posts={posts ?? null}
        loading={userLoading || postsLoading}
        error={(postsError as Error)?.message ?? null}
      />

      {uiReady && (
        <ReplyDraftCard
          tone={tone}
          onToneChange={setTone}
          draft={draft}
          setDraft={setDraft}
          onRegenerate={() => {
            setDraft(
              buildReplyDraft({
                ticket: ticket ?? {
                  email: null,
                  subject: null,
                  description: null,
                },
                customer,
                tone,
              })
            );
          }}
          showActions={uiReady}
        />
      )}

      <Toaster position="top-center" />
    </div>
  );
}
