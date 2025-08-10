import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Copy, RotateCw } from "lucide-react";
import toast from "react-hot-toast";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export type Tone = "Friendly" | "Concise";

export function ReplyDraftCard({
  tone,
  onToneChange,
  draft,
  setDraft,
  onRegenerate,
  showActions,
}: {
  tone: Tone;
  onToneChange: (tone: Tone) => void;
  draft: string;
  setDraft: (val: string) => void;
  onRegenerate: () => void;
  showActions: boolean;
}) {
  const [copying, setCopying] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Reply Draft</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <label className="flex w-full flex-col gap-1 text-sm">
            <span className="text-muted-foreground">Tone</span>
            <Select value={tone} onValueChange={(v: Tone) => onToneChange(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a tone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Friendly">Friendly</SelectItem>
                <SelectItem value="Concise">Concise</SelectItem>
              </SelectContent>
            </Select>
          </label>
          {showActions && (
            <div
              className="flex items-end justify-end gap-2"
              aria-live="polite"
            >
              <Button
                variant="outline"
                size="sm"
                disabled={regenerating}
                className={regenerating ? "cursor-not-allowed" : undefined}
                onClick={() => {
                  setRegenerating(true);
                  onRegenerate();
                  toast.success("Draft regenerated");
                  setTimeout(() => setRegenerating(false), 1000);
                }}
                title="Regenerate"
              >
                <RotateCw className="mr-2 h-4 w-4" />
                <span className="inline-flex items-center">Regenerate</span>
              </Button>
              <Button
                size="sm"
                disabled={copying}
                className={copying ? "cursor-not-allowed" : undefined}
                onClick={async () => {
                  try {
                    setCopying(true);
                    await navigator.clipboard.writeText(draft);
                    toast.success("Copied to clipboard");
                  } catch {
                    toast.error("Failed to copy");
                  } finally {
                    setTimeout(() => setCopying(false), 1000);
                  }
                }}
                title="Copy"
              >
                <Copy className="mr-2 h-4 w-4" />
                <span className="inline-flex items-center">
                  Copy to Clipboard
                </span>
              </Button>
            </div>
          )}
        </div>
        <Separator />
        <Textarea
          className="min-h-[200px]"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
      </CardContent>
    </Card>
  );
}
