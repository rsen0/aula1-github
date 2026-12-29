import { Download } from "lucide-react";

export function DocumentLink({ name, size, published }: { name: string; size: number; published: boolean }) {
  const filename = name.slice(37);
  return <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-4">
    <div className="min-w-0">
      <p className="font-medium text-ink [overflow-wrap:anywhere]">{filename}</p>
      <p className="mt-1 text-xs text-body">{filename.slice(-3).toUpperCase()} · {Math.ceil(size / 1024)} KB</p>
    </div>
    <a download={filename} href={(published ? "/download" : "/admin/documents") + "?file=" + name}
      aria-label={"Download " + filename}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-navy hover:bg-accent-deep">
      <Download size={16} aria-hidden /> Download
    </a>
  </div>;
}
