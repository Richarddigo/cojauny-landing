"use client";

import { useMemo, Suspense, useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { localeValues, type Locale } from '@/locales/config';
import { getCommonCopy } from '@/locales/common';
import { SpainFlag, UKFlag, GermanyFlag, FranceFlag } from './FlagIcons';

interface LanguageSwitcherProps {
    currentLocale: Locale;
    label?: string;
    dropdownDirection?: 'up' | 'down';
    onSelect?: (nextLocale: Locale) => void;
    fullWidth?: boolean;
}

const languageLabels: Record<Locale, string> = {
    es: 'Español',
    en: 'English',
    de: 'Deutsch',
    fr: 'Français'
};

const languageFlags: Record<Locale, React.ComponentType<{ className?: string }>> = {
    es: SpainFlag,
    en: UKFlag,
    de: GermanyFlag,
    fr: FranceFlag
};

const languageCodes: Record<Locale, string> = {
    es: 'ES',
    en: 'EN',
    de: 'DE',
    fr: 'FR'
};

const GlobeFallbackFlag = ({ className }: { className?: string }) => (
    <span className={className}>🌐</span>
);

type TouchTrackingElement = HTMLDivElement & { _touchStartX?: number };

const LanguageSwitcherInner = ({ currentLocale, label, dropdownDirection = 'down', onSelect, fullWidth }: LanguageSwitcherProps) => {
    const router = useRouter();
    const pathname = usePathname() ?? '/';
    const searchParams = useSearchParams();
    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);

    const options = useMemo(
        () =>
            localeValues.map((value) => ({
                value,
                label: languageLabels[value],
                flag: languageFlags[value],
                code: languageCodes[value]
            })),
        []
    );

    const navigateToLocale = (nextLocale: Locale) => {
        if (nextLocale === currentLocale) {
            return;
        }

        // Preserve current hash/section and scroll position
        const currentHash = typeof window !== 'undefined' ? window.location.hash : '';
        const currentScrollY = typeof window !== 'undefined' ? window.scrollY : 0;

        // The default locale is normally unprefixed. Keep the first route segment in that case.
        const segments = pathname.split('/').filter(Boolean);
        if (localeValues.some(locale => locale === segments[0])) {
            segments.shift();
        }
        // Some airport articles only exist in one language. The article's alternates
        // identify translations without shipping the blog catalogue to the browser.
        if (segments[0] === 'blog' && segments.length === 2 &&
            document.head.querySelector('link[rel="alternate"][hreflang]') &&
            !document.head.querySelector(`link[rel="alternate"][hreflang="${nextLocale}"]`)) {
            segments.pop();
        }
        // An explicit /en lets next-intl switch the locale cookie before canonicalizing.
        const nextPath = '/' + [nextLocale, ...segments].join('/');
        const query = searchParams?.toString();

        const target = query ? `${nextPath}?${query}${currentHash}` : `${nextPath}${currentHash}`;

        router.push(target);

        // Notify parent (for example to close mobile menus)
        if (typeof onSelect === 'function') {
            try {
                onSelect(nextLocale);
            } catch {
                // ignore
            }
        }

        // Restore scroll position after navigation
        if (typeof window !== 'undefined') {
            // Use requestAnimationFrame to ensure DOM is updated
            requestAnimationFrame(() => {
                window.scrollTo(0, currentScrollY);
            });
        }
    };

    const activeOption = options.find((option) => option.value === currentLocale);
    const buttonLabel = activeOption?.label ?? currentLocale.toUpperCase();
    const ButtonFlag = activeOption?.flag ?? GlobeFallbackFlag;
    const common = getCommonCopy(currentLocale);

    // Include visible text in the accessible name to satisfy WCAG 2.5.3 (label in name).
    const buttonAriaLabel = `${buttonLabel} - ${label ?? common.languageSelectorLabel}`;
    // outside click handler
    useEffect(() => {
        const handleDocClick = (e: MouseEvent) => {
            if (!menuRef.current) return;
            if (!menuRef.current.contains(e.target as Node) && !buttonRef.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        if (open) {
            document.addEventListener('mousedown', handleDocClick);
        }
        return () => {
            document.removeEventListener('mousedown', handleDocClick);
        };
    }, [open]);

    // When used inside the mobile menu (fullWidth), ensure the menu container becomes scrollable when the dropdown opens
    useEffect(() => {
        if (!open || !fullWidth) return;
        try {
            // find closest ancestor with role=dialog (mobile menu portal)
            const el = buttonRef.current?.closest('[role="dialog"]') as HTMLElement | null;
            if (!el) return;
            // store original overflow to restore later
            const prevOverflow = el.style.overflowY;
            const prevMax = el.style.maxHeight;
            el.style.overflowY = 'auto';
            el.style.maxHeight = '100vh';
            return () => {
                el.style.overflowY = prevOverflow;
                el.style.maxHeight = prevMax;
            };
        } catch {
            // ignore
        }
    }, [open, fullWidth]);

    // keyboard handling + focus trap
    useEffect(() => {
        if (!open) return;
        const el = menuRef.current;
        if (!el) return;
        const focusableSelector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

        const focusFirst = () => {
            const focusable = Array.from(el.querySelectorAll<HTMLElement>(focusableSelector));
            // pick the first that is in the document and not inert
            const first = focusable.find((f) => document.contains(f) && !f.hasAttribute('aria-hidden'));
            first?.focus();
        };

        focusFirst();

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpen(false);
                buttonRef.current?.focus();
                return;
            }
            if (e.key === 'Tab') {
                const focusable = Array.from(el.querySelectorAll<HTMLElement>(focusableSelector)).filter((f) => document.contains(f));
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (!first || !last) return;
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }

            // Arrow navigation and Enter activation
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter') {
                const focusable = Array.from(el.querySelectorAll<HTMLElement>(focusableSelector)).filter((f) => document.contains(f));
                if (!focusable.length) return;
                const active = document.activeElement as HTMLElement | null;
                let idx = focusable.findIndex((f) => f === active);
                if (idx === -1) idx = 0;
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const next = focusable[(idx + 1) % focusable.length];
                    next.focus();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prev = focusable[(idx - 1 + focusable.length) % focusable.length];
                    prev.focus();
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    if (active && active instanceof HTMLElement) {
                        (active as HTMLElement).click();
                    }
                }
            }
        };

        const onFocusIn = (e: FocusEvent) => {
            const target = e.target as Node | null;
            if (target && el && !el.contains(target) && !buttonRef.current?.contains(target)) {
                // redirect focus back to menu
                focusFirst();
            }
        };

        document.addEventListener('keydown', onKey);
        document.addEventListener('focusin', onFocusIn);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('focusin', onFocusIn);
        };
    }, [open]);

    return (
        <div className={fullWidth ? 'relative w-full text-center' : 'relative inline-block text-left'} ref={menuRef}>
            <button
                ref={buttonRef}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label={buttonAriaLabel}
                onClick={() => setOpen((v) => !v)}
                className={`${fullWidth ? 'mx-auto' : ''} inline-flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white shadow-soft-glow transition hover:border-brand-200 hover:bg-white/10 focus:outline-none focus-visible:border-brand-200 focus-visible:ring-2 focus-visible:ring-brand-200/50`}
            >
                <span aria-hidden className="flex items-center">
                    <ButtonFlag className="h-5 w-5 rounded-sm" />
                </span>
                <span className="inline">{buttonLabel}</span>
                <ChevronDownIcon className="h-4 w-4 text-white/60" aria-hidden />
            </button>

            {open && (
                <div role="menu" aria-label={common.languageSelectorLabel} className={`absolute z-50 left-1/2 transform -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 min-w-max w-auto overflow-hidden rounded-3xl border border-white/10 bg-slate-900/95 p-2 shadow-soft-glow backdrop-blur ${dropdownDirection === 'up' ? 'bottom-full mb-2 origin-bottom-right' : 'mt-2 origin-top-right'}`}
                    onTouchStart={(e) => {
                        const target = e.currentTarget as TouchTrackingElement;
                        target._touchStartX = e.touches?.[0]?.clientX ?? 0;
                    }}
                    onTouchEnd={(e) => {
                        const target = e.currentTarget as TouchTrackingElement;
                        const touchEndX = e.changedTouches?.[0]?.clientX ?? 0;
                        const touchStartX = target._touchStartX ?? 0;
                        const delta = touchEndX - touchStartX;
                        if (delta < -50) {
                            setOpen(false);
                        }
                    }}
                >
                    {/* Ensure the dropdown itself never causes page overflow on small screens. Limit its height. */}
                    <div className="max-h-[40vh] overflow-y-auto">
                        {options.map((option) => {
                            const isActive = option.value === currentLocale;
                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    role="menuitem"
                                    onClick={() => {
                                        navigateToLocale(option.value);
                                        setOpen(false);
                                    }}
                                    className={`group relative flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2 text-left text-sm transition ${isActive
                                        ? 'text-white [text-shadow:0_0_10px_rgba(255,255,255,0.55)]'
                                        : 'text-white/80 hover:text-white hover:[text-shadow:0_0_10px_rgba(255,255,255,0.55)]'
                                        }`}
                                >
                                    <span className="flex items-center gap-3">
                                        <span aria-hidden className="flex h-8 w-8 items-center justify-center">
                                            <option.flag className="h-6 w-6 rounded-sm" />
                                        </span>
                                        <span className="font-medium">{option.label}</span>
                                    </span>
                                    <span
                                        className={`pointer-events-none absolute bottom-1 right-3 h-0.5 w-4 rounded-full bg-[var(--accent)] transition-all duration-200 ${isActive
                                            ? 'scale-x-100 opacity-100'
                                            : 'scale-x-50 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                                            }`}
                                        aria-hidden
                                    />
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

const LanguageSwitcher = (props: LanguageSwitcherProps) => {
    const FallbackFlag = languageFlags[props.currentLocale];
    return (
        <Suspense fallback={
            <div className="inline-flex items-center gap-2 rounded-3xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white">
                <span className="flex items-center">
                    <FallbackFlag className="h-5 w-5 rounded-sm" />
                </span>
                <span className="hidden sm:inline">{languageLabels[props.currentLocale]}</span>
            </div>
        }>
            <LanguageSwitcherInner {...props} />
        </Suspense>
    );
};

export default LanguageSwitcher;
