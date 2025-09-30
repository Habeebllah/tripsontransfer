"use client";

import { showToast } from "@/lib/toast";
import { useState } from "react";

/**
 * Custom hook for copying text to clipboard and sharing via Web Share API, with optional toast notification.
 * @param successMessage Message to show in a toast on success (optional)
 * @returns [copy, share, { copied, shared, error }]
 */

export default function useClipboard(
  successMessage?: string,
): [
  (text: string) => Promise<void>,
  (data: { title?: string; text: string; url?: string }) => Promise<void>,
  { copied: boolean; shared: boolean; error: string | null },
] {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const copy = async (text: string) => {
    if (!navigator?.clipboard) {
      setError("Clipboard API not supported");
      showToast("Clipboard API not supported", "error");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (successMessage) showToast(successMessage, "success");
      setTimeout(() => setCopied(false), 1200);
    } catch {
      setError("Failed to copy");
      showToast("Failed to copy", "error");
    }
  };

  const share = async (data: {
    title?: string;
    text: string;
    url?: string;
  }) => {
    if (navigator?.share) {
      try {
        await navigator.share(data);
        setShared(true);
        if (successMessage) showToast(successMessage, "success");
        setTimeout(() => setShared(false), 1200);
      } catch {
        setError("Failed to share");
        showToast("Failed to share", "error");
      }
    } else {
      // Fallback to copy if Web Share API is not supported
      await copy(data.text);
      setError("Web Share API not supported, copied instead");
      showToast("Web Share API not supported, copied instead", "info");
    }
  };

  return [copy, share, { copied, shared, error }];
}
