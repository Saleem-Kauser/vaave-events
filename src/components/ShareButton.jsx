import { useState } from 'react';

function ShareButton({ title, text }) {
  const [status, setStatus] = useState('idle'); // idle | copied | failed

  const handleShare = async () => {
    const url = window.location.href;

    // Native share sheet on phones and some desktops
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {
        // The person closed the share sheet. Nothing to do.
      }
      return;
    }

    // Fallback: copy the link
    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    setTimeout(() => setStatus('idle'), 2200);
  };

  const label =
    status === 'copied' ? '✓ Link copied' : status === 'failed' ? 'Copy failed' : 'Share';

  return (
    <button type="button" className="share-btn" onClick={handleShare} aria-live="polite">
      {label}
    </button>
  );
}

export default ShareButton;