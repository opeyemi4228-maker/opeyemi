"use client";

// Share an edition the way it actually travels: WhatsApp first, then
// LinkedIn and X, and a copy-link button. On phones that support it, a
// "Share" button opens the system share sheet instead (Instagram, Telegram,
// Messages, anything installed). Every link carries the edition's address,
// so the preview card (its opengraph-image) comes with it.

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { FaWhatsapp, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const noopSubscribe = () => () => {};

export default function ShareEdition({ url, title, line }) {
  const [copied, setCopied] = useState(false);
  // False on the server and on first paint, true after hydration on devices
  // with a share sheet, so server and client markup always agree.
  const canNativeShare = useSyncExternalStore(
    noopSubscribe,
    () => typeof navigator.share === "function",
    () => false,
  );

  const whatsappText = `*${title}*\n_${line}_\n\nWords on Marble by Opeyemi T. Ojurongbe\n${url}`;
  const links = [
    {
      label: "WhatsApp",
      Icon: FaWhatsapp,
      href: `https://wa.me/?text=${encodeURIComponent(whatsappText)}`,
      tint: "hover:bg-[#25D366] hover:text-white hover:border-[#25D366]",
    },
    {
      label: "LinkedIn",
      Icon: FaLinkedinIn,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      tint: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]",
    },
    {
      label: "X",
      Icon: FaXTwitter,
      href: `https://x.com/intent/post?text=${encodeURIComponent(`${title}: “${line}”`)}&url=${encodeURIComponent(url)}`,
      tint: "hover:bg-ink hover:text-porcelain hover:border-ink",
    },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Older browsers: select-and-copy through a temporary field.
      const field = document.createElement("textarea");
      field.value = url;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  async function nativeShare() {
    try {
      await navigator.share({ title, text: `“${line}”`, url });
    } catch {
      // Dismissed by the reader: nothing to do.
    }
  }

  // Shape only; each button sets its own colours, so no two classes compete.
  const shape =
    "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
  const pill = `${shape} border-hairline bg-paper text-ink`;

  return (
    <div className="mt-12 rounded-3xl border border-hairline bg-alabaster p-6 sm:p-7">
      <p className="text-[11px] font-bold tracking-[0.22em] text-slate uppercase">Share this word</p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {canNativeShare && (
          <button type="button" onClick={nativeShare} className={`${shape} border-ink bg-ink text-porcelain hover:bg-graphite`}>
            <Share2 aria-hidden="true" className="size-4" />
            Share
          </button>
        )}
        {links.map(({ label, Icon, href, tint }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${pill} ${tint}`}
            aria-label={`Share on ${label} (opens in a new tab)`}
          >
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </a>
        ))}
        <button type="button" onClick={copy} className={`${pill} hover:border-ink`}>
          {copied ? <Check aria-hidden="true" className="size-4 text-gold-ink" /> : <Link2 aria-hidden="true" className="size-4" />}
          {copied ? "Link copied" : "Copy link"}
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? "Link copied to clipboard" : ""}
        </span>
      </div>
    </div>
  );
}
