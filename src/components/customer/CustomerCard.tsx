import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Skeleton } from "../ui/skeleton";
import { Button } from "../ui/button";

export type Customer = {
  id: number;
  name: string;
  email: string;
  company?: { name?: string };
  address?: { city?: string };
  website?: string;
};

export function CustomerCard({
  customer,
  loading,
  error,
  onRetry,
  notFound,
}: {
  customer: Customer | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  notFound: boolean;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2">
        {loading ? (
          <div className="grid gap-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
        ) : error ? (
          <div className="text-destructive">{error}</div>
        ) : notFound ? (
          <div>Customer not found</div>
        ) : customer ? (
          <div className="grid gap-2">
            <div className="grid gap-1">
              <div className="text-muted-foreground">Name</div>
              <div className="font-medium">{customer.name}</div>
            </div>
            <div className="grid gap-1">
              <div className="text-muted-foreground">Company</div>
              <div className="font-medium">{customer.company?.name || "—"}</div>
            </div>
            <div className="grid gap-1">
              <div className="text-muted-foreground">City</div>
              <div className="font-medium">{customer.address?.city || "—"}</div>
            </div>
            <div className="grid gap-1">
              <div className="text-muted-foreground">Website</div>
              <div className="font-medium break-all">
                {customer.website || "—"}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-muted-foreground">—</div>
        )}
      </CardContent>
      <CardFooter>
        {error && (
          <Button variant="outline" size="sm" onClick={onRetry}>
            Retry
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
