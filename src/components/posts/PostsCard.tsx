import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

export type Post = { id: number; title: string };

export function PostsCard({
  posts,
  loading,
  error,
  onRetry,
}: {
  posts: Post[] | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Last 3 Posts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 min-h-[84px]">
        {loading ? (
          <>
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </>
        ) : error ? (
          <div className="flex items-center justify-between gap-2 text-destructive">
            <span className="truncate">{error}</span>
            {onRetry && (
              <Button variant="outline" size="sm" onClick={onRetry}>
                Retry
              </Button>
            )}
          </div>
        ) : posts && posts.length > 0 ? (
          <ul className="list-disc pl-4 space-y-1">
            {posts.map((p) => (
              <li key={p.id} className="leading-snug">
                {p.title}
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-muted-foreground">—</div>
        )}
      </CardContent>
    </Card>
  );
}
