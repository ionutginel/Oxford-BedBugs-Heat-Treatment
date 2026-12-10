import { useId, useState } from 'react';
import { Flame } from 'lucide-react';
import type { BlogPost } from '../data/blogPosts';
import { BLOG_ILLUSTRATION_META, getImageAssetMeta } from '../data/images';

interface BlogVisualProps {
  post: BlogPost;
  priority?: boolean;
}

export function BlogVisual({ post, priority = false }: BlogVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const uid = useId();

  if (post.image && !imgFailed) {
    const meta = getImageAssetMeta(post.image);
    const altText = post.imageAlt ?? meta?.alt ?? `${post.title} — Oxfordshire Bed Bugs Control`;
    const descriptionText =
      post.imageDescription ??
      meta?.description ??
      post.excerpt;
    const descId = `${uid}-img-desc`;

    return (
      <figure className="w-full">
        <div
          className={`w-full overflow-hidden rounded-lg bg-slate-100 ${
            priority ? 'aspect-[16/9]' : 'aspect-[4/3]'
          }`}
        >
          <img
            src={post.image}
            alt={altText}
            title={descriptionText}
            aria-describedby={descId}
            width={meta?.width ?? 1200}
            height={meta?.height ?? 896}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
        <figcaption
          id={descId}
          className={priority ? 'mt-2.5 text-xs leading-relaxed text-slate-600' : 'sr-only'}
        >
          {descriptionText}
        </figcaption>
      </figure>
    );
  }

  const variant = post.illustrationVariant ?? 'hmo';
  const diagramMeta = BLOG_ILLUSTRATION_META[variant];
  const titleId = `${uid}-svg-title`;
  const descId = `${uid}-svg-desc`;

  return (
    <figure
      className={`w-full overflow-hidden rounded-lg border border-[#1a4d8f] bg-[#012555] p-5 sm:p-6 text-white flex flex-col justify-between ${
        priority ? 'aspect-[16/9]' : 'aspect-[4/3]'
      }`}
    >
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span>{post.category}</span>
        <span className="font-mono tabular-nums text-red-300">56°C Thermal</span>
      </div>

      <div className="my-auto flex items-center justify-center py-2">
        {variant === 'hmo' && (
          <svg
            viewBox="0 0 320 140"
            role="img"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="h-auto max-h-48 w-full max-w-lg"
          >
            <title id={titleId}>{diagramMeta.alt}</title>
            <desc id={descId}>{diagramMeta.description}</desc>
            <rect x="16" y="24" width="84" height="92" rx="6" fill="#06326b" stroke="#285da1" strokeWidth="1.5" />
            <rect x="118" y="14" width="84" height="102" rx="6" fill="#06326b" stroke="#e10c0f" strokeWidth="2" />
            <rect x="220" y="24" width="84" height="92" rx="6" fill="#06326b" stroke="#285da1" strokeWidth="1.5" />
            <circle cx="160" cy="65" r="22" fill="#e10c0f" fillOpacity="0.22" stroke="#e10c0f" strokeWidth="1.5" />
            <text x="160" y="69" textAnchor="middle" fill="#FCA5A5" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              56°C
            </text>
            <text x="58" y="74" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="DM Sans, sans-serif">
              Room A
            </text>
            <text x="262" y="74" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="DM Sans, sans-serif">
              Room C
            </text>
          </svg>
        )}

        {variant === 'prep' && (
          <svg
            viewBox="0 0 320 140"
            role="img"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="h-auto max-h-48 w-full max-w-lg"
          >
            <title id={titleId}>{diagramMeta.alt}</title>
            <desc id={descId}>{diagramMeta.description}</desc>
            <rect x="24" y="18" width="272" height="28" rx="6" fill="#06326b" stroke="#285da1" strokeWidth="1" />
            <circle cx="44" cy="32" r="5" fill="#e10c0f" />
            <text x="60" y="36" fill="#E2E8F0" fontSize="11" fontFamily="DM Sans, sans-serif">
              1. Remove aerosols, wax candles &amp; houseplants
            </text>
            <rect x="24" y="56" width="272" height="28" rx="6" fill="#06326b" stroke="#285da1" strokeWidth="1" />
            <circle cx="44" cy="70" r="5" fill="#e10c0f" />
            <text x="60" y="74" fill="#E2E8F0" fontSize="11" fontFamily="DM Sans, sans-serif">
              2. Launder fitted sheets at 60°C hot cycle
            </text>
            <rect x="24" y="94" width="272" height="28" rx="6" fill="#06326b" stroke="#285da1" strokeWidth="1" />
            <circle cx="44" cy="108" r="5" fill="#e10c0f" />
            <text x="60" y="112" fill="#E2E8F0" fontSize="11" fontFamily="DM Sans, sans-serif">
              3. Leave mattresses &amp; wardrobes in place
            </text>
          </svg>
        )}

        {variant === 'resistance' && (
          <svg
            viewBox="0 0 320 140"
            role="img"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="h-auto max-h-48 w-full max-w-lg"
          >
            <title id={titleId}>{diagramMeta.alt}</title>
            <desc id={descId}>{diagramMeta.description}</desc>
            <line x1="30" y1="115" x2="290" y2="115" stroke="#285da1" strokeWidth="1.5" />
            <line x1="30" y1="18" x2="30" y2="115" stroke="#285da1" strokeWidth="1.5" />
            <path d="M 38 104 Q 140 94 282 90" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 4" />
            <path d="M 38 104 C 110 100, 145 34, 282 24" fill="none" stroke="#e10c0f" strokeWidth="3" />
            <text x="200" y="38" fill="#FCA5A5" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              56°C Heat: 100% Kill
            </text>
            <text x="176" y="82" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Pyrethroid Spray: ~25%
            </text>
          </svg>
        )}

        {variant === 'steam' && (
          <svg
            viewBox="0 0 320 140"
            role="img"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="h-auto max-h-48 w-full max-w-lg"
          >
            <title id={titleId}>{diagramMeta.alt}</title>
            <desc id={descId}>{diagramMeta.description}</desc>
            <rect x="24" y="64" width="272" height="54" rx="6" fill="#06326b" stroke="#285da1" strokeWidth="1.5" />
            <rect x="24" y="64" width="272" height="14" rx="3" fill="#e10c0f" fillOpacity="0.32" />
            <path d="M 64 22 Q 160 52 256 22" fill="none" stroke="#FCA5A5" strokeWidth="2" />
            <path d="M 90 40 Q 160 62 230 40" fill="none" stroke="#e10c0f" strokeWidth="2" />
            <text x="160" y="98" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Deep Mattress Core Equilibrium: 56°C
            </text>
          </svg>
        )}
      </div>

      <figcaption className="flex items-center gap-2 text-xs text-slate-200">
        <Flame className="h-3.5 w-3.5 text-red-300 shrink-0" aria-hidden="true" />
        <span className="truncate">{priority ? diagramMeta.description : post.readTime}</span>
      </figcaption>
    </figure>
  );
}
