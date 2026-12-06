import { useState } from 'react';
import { EMAIL } from '../data/portfolio';

const COPIED_RESET_MS = 1800;

export default function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), COPIED_RESET_MS);
    } catch {
      window.prompt('Copy this email address:', EMAIL);
    }
  };
  return { copied, copy };
}
