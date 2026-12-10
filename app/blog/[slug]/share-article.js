"use client";

const channels = [
  { label: "LinkedIn", icon: "in", url: "https://www.linkedin.com/sharing/share-offsite/?url=" },
  { label: "Facebook", icon: "f", url: "https://www.facebook.com/sharer/sharer.php?u=" },
  { label: "X", icon: "𝕏", url: "https://twitter.com/intent/tweet?url=" },
  { label: "WhatsApp", icon: "◔", url: "https://wa.me/?text=" },
];

export default function ShareArticle() {
  return (
    <div role="group" aria-label="Share this article">
      <strong>Share</strong>
      {channels.map(({ label, icon, url }) => (
        <button key={label} type="button" aria-label={`Share on ${label}`}
          onClick={() => window.open(url + encodeURIComponent(window.location.href), "_blank", "noopener,noreferrer")}>
          {icon}
        </button>
      ))}
    </div>
  );
}
