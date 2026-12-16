"use client";

import { useEffect, useRef, type RefObject } from 'react';

interface Options {
    open: boolean;
    menuRef: RefObject<HTMLElement | null>;
    openerRef: RefObject<HTMLButtonElement | null>;
    closerRef: RefObject<HTMLButtonElement | null>;
    portalEl: HTMLElement | null;
    onEscapeClose?: () => void;
}

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function scheduleFocus(ref: RefObject<HTMLButtonElement | null>, delay: number) {
    let frame: number | undefined;
    const timer = setTimeout(() => {
        frame = requestAnimationFrame(() => ref.current?.focus());
    }, delay);
    return () => {
        clearTimeout(timer);
        if (frame !== undefined) cancelAnimationFrame(frame);
    };
}

let inertPolyfillState: boolean | null = null;
async function ensureInertSupport(): Promise<boolean> {
    if (inertPolyfillState !== null) return inertPolyfillState;
    if ('inert' in HTMLElement.prototype) {
        inertPolyfillState = true;
        return true;
    }
    try {
        // @ts-expect-error - no types for wicg-inert
        await import('wicg-inert');
        inertPolyfillState = true;
        return true;
    } catch {
        inertPolyfillState = false;
        return false;
    }
}

/**
 * Encapsulates all a11y concerns for an open/close modal dialog:
 *   • body scroll lock
 *   • inert on body siblings (with polyfill + aria-hidden fallback)
 *   • focus trap inside menu
 *   • Escape to close (handled by caller via setter; we only call setOpenFalse)
 *   • focus restoration to opener on close
 */
export function useMobileMenuA11y(
    { open, menuRef, openerRef, closerRef, portalEl, onEscapeClose }: Options,
    setOpen: (v: boolean) => void,
) {
    // body scroll lock + inert siblings
    useEffect(() => {
        if (typeof window === 'undefined') return;
        document.body.style.overflow = open ? 'hidden' : '';

        const applyInert = async (apply: boolean) => {
            await ensureInertSupport();
            const children = document.body.children;
            for (let i = 0; i < children.length; i++) {
                const child = children[i];
                if (child === portalEl) continue;
                if (child.tagName === 'SCRIPT' || child.tagName === 'STYLE' || child.tagName === 'LINK') continue;
                if (!(child instanceof HTMLElement)) continue;
                try {
                    if ('inert' in child) {
                        (child as HTMLElement & { inert?: boolean }).inert = apply;
                    } else if (apply) {
                        (child as HTMLElement).setAttribute('aria-hidden', 'true');
                    } else {
                        (child as HTMLElement).removeAttribute('aria-hidden');
                    }
                } catch {
                    if (apply) (child as HTMLElement).setAttribute('aria-hidden', 'true');
                    else (child as HTMLElement).removeAttribute('aria-hidden');
                }
            }
        };

        applyInert(open).catch(() => null);
        return () => {
            document.body.style.overflow = '';
            applyInert(false).catch(() => null);
        };
    }, [open, portalEl]);

    // focus trap + Escape
    useEffect(() => {
        if (!open) return;
        const menu = menuRef.current;
        if (!menu) return;

        const focusFirst = () => {
            const focusable = Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(el => el.offsetParent !== null);
            (closerRef.current ?? focusable[0])?.focus();
        };
        focusFirst();
        const cancelFocus = scheduleFocus(closerRef, 120);

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                onEscapeClose?.();
                setOpen(false);
                return;
            }
            if (e.key === 'Tab') {
                const focusable = Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(el => el.offsetParent !== null);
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
        };

        const onFocusIn = (e: FocusEvent) => {
            const target = e.target as Node | null;
            if (!menu.contains(target)) {
                if (closerRef.current) closerRef.current.focus();
                else {
                    const focusable = Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(el => el.offsetParent !== null);
                    focusable[0]?.focus();
                }
            }
        };

        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('focusin', onFocusIn);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('focusin', onFocusIn);
            cancelFocus();
        };
    }, [open, menuRef, closerRef, setOpen, onEscapeClose]);

    // Restore only on an actual close, after inert removal. Mounting closed
    // must not take focus from a control the visitor has already reached.
    const wasOpen = useRef(false);
    useEffect(() => {
        const closed = wasOpen.current && !open;
        wasOpen.current = open;
        if (closed) return scheduleFocus(openerRef, 80);
    }, [open, openerRef]);
}
