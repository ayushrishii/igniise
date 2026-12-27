import { FileDown } from "lucide-react";
import { trackEvent } from "~/lib/analytics";
import type { DownloadableFile } from "~/lib/editorial-types";

export function DownloadLink({ file }: { file: DownloadableFile }) {
  return (
    <a
      href={file.url}
      className="split-action"
      target="_blank"
      rel="noopener noreferrer"
      download={file.originalFilename || true}
      onClick={() => trackEvent("Executive Brief Download")}
    >
      <FileDown aria-hidden="true" /> Download executive brief{" "}
      <span className="download-meta">
        PDF{file.size ? ` · ${(file.size / 1_000_000).toFixed(1)} MB` : ""}
      </span>
    </a>
  );
}
