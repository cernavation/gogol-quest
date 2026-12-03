/**
 * Notion-inspired flat illustrated character marks and playful academic doodles.
 * Adapts gently in dark mode so circles and ink lines remain legible without glare.
 */

interface CharacterProps {
  borderColor: string;
  variant: 'glasses' | 'smile' | 'wink' | 'thinking' | 'star' | 'sigma' | 'leaf';
  size?: number;
  className?: string;
}

export function NotionCharacterMark({
  borderColor,
  variant,
  size = 44,
  className = '',
}: CharacterProps) {
  return (
    <div
      className={`rounded-full bg-white dark:bg-[#24262c] text-[#111111] dark:text-[#d8dae0] flex items-center justify-center shrink-0 select-none ${className}`}
      style={{
        width: size,
        height: size,
        border: `2px solid ${borderColor}`,
      }}
      aria-hidden="true"
    >
      <svg width={size * 0.68} height={size * 0.68} viewBox="0 0 32 32" fill="none">
        {variant === 'glasses' && (
          <>
            <circle cx="11" cy="14" r="3.5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="21" cy="14" r="3.5" stroke="currentColor" strokeWidth="1.8" />
            <path d="M14.5 14H17.5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="11" cy="14" r="1" fill="currentColor" />
            <circle cx="21" cy="14" r="1" fill="currentColor" />
            <path d="M12.5 21C14 22.8 18 22.8 19.5 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {variant === 'smile' && (
          <>
            <circle cx="11.5" cy="13.5" r="1.6" fill="currentColor" />
            <circle cx="20.5" cy="13.5" r="1.6" fill="currentColor" />
            <path d="M10.5 19.5C12.2 22.8 19.8 22.8 21.5 19.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="8" cy="17.5" r="1.8" fill="#F6D5B8" className="dark:opacity-60" />
            <circle cx="24" cy="17.5" r="1.8" fill="#F6D5B8" className="dark:opacity-60" />
          </>
        )}
        {variant === 'wink' && (
          <>
            <circle cx="11.5" cy="13.5" r="1.6" fill="currentColor" />
            <path d="M18 13.5C19.2 11.8 21.8 11.8 23 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M11.5 19.5C13.8 22 18.5 22 20.5 19" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </>
        )}
        {variant === 'thinking' && (
          <>
            <path d="M9.5 11.5L13 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M19 11L22.5 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="11.5" cy="14.5" r="1.5" fill="currentColor" />
            <circle cx="20.5" cy="14.5" r="1.5" fill="currentColor" />
            <path d="M13 21H19" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </>
        )}
        {variant === 'star' && (
          <path
            d="M16 5L18.4 12.2L26 14.5L18.4 16.8L16 24L13.6 16.8L6 14.5L13.6 12.2L16 5Z"
            fill="#e5b13a"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        )}
        {variant === 'sigma' && (
          <path
            d="M22 9H10L16.5 16L10 23H22"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {variant === 'leaf' && (
          <>
            <path
              d="M16 6C11 9.5 9 14.5 11.5 20.5C13.5 22 18.5 22 20.5 20.5C23 14.5 21 9.5 16 6Z"
              fill="#62aef0"
              fillOpacity="0.28"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path d="M16 10V24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
}

export function NotionCharacterRow() {
  const items: { border: string; variant: CharacterProps['variant']; delay: string }[] = [
    { border: '#3d88cc', variant: 'glasses', delay: '0s' },
    { border: '#d69d2c', variant: 'smile', delay: '0.4s' },
    { border: '#cf5a48', variant: 'sigma', delay: '0.8s' },
    { border: '#629fd6', variant: 'wink', delay: '1.2s' },
    { border: '#d69d2c', variant: 'star', delay: '1.6s' },
    { border: '#3d88cc', variant: 'thinking', delay: '2.0s' },
    { border: '#cf5a48', variant: 'leaf', delay: '2.4s' },
  ];

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap" aria-hidden="true">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="notion-character-bob"
          style={{ animationDelay: item.delay }}
        >
          <NotionCharacterMark borderColor={item.border} variant={item.variant} size={40} />
        </div>
      ))}
    </div>
  );
}

export function NotionDoodleSparkle({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
