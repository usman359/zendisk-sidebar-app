import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export function TicketCard({
  email,
  subject,
  description,
  loading,
}: {
  email: string | null;
  subject: string | null;
  description: string | null;
  loading: boolean;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ticket</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2">
        <div className="grid gap-1">
          <div className="text-muted-foreground">Email</div>
          <div className="font-medium break-all">{email ?? "—"}</div>
        </div>
        <div className="grid gap-1">
          <div className="text-muted-foreground">Subject</div>
          <div className="font-medium">{subject ?? "—"}</div>
        </div>
        <div className="grid gap-1">
          <div className="text-muted-foreground">Description</div>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ) : (
            <div className="font-medium whitespace-pre-wrap">
              {description ?? "—"}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
