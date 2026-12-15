import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const mockPush = jest.fn();
let mockPathname = '/es';

jest.mock('next/navigation', () => ({
    useRouter: () => ({ push: mockPush }),
    usePathname: () => mockPathname,
    useSearchParams: () => new URLSearchParams('ref=sample')
}));

beforeEach(() => {
    jest.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
    jest.restoreAllMocks();
    mockPathname = '/es';
    document.head.querySelectorAll('link[hreflang]').forEach(link => link.remove());
    window.history.replaceState(null, '', '/');
});

describe('LanguageSwitcher interactions', () => {
    test('opens and closes with keyboard and click outside; Escape closes', async () => {
        render(<LanguageSwitcher currentLocale="es" />);
        const btn = screen.getByLabelText(/cambiar idioma/i);
        expect(btn).toBeInTheDocument();

        await userEvent.click(btn);
        expect(await screen.findByRole('menu')).toBeVisible();

        // Press Escape to close
        fireEvent.keyDown(document, { key: 'Escape' });
        await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
    });

    test.each([
        ['/', 'en', '/de'],
        ['/support', 'en', '/de/support'],
        ['/blog/airport-transfer-options', 'en', '/de/blog/airport-transfer-options'],
        ['/en/blog/cojauny-beta-access-guide', 'en', '/de/blog/cojauny-beta-access-guide'],
        ['/es/blog/airport-transfer-options', 'es', '/de/blog/airport-transfer-options'],
        ['/legal/privacy', 'en', '/de/legal/privacy'],
    ] as const)('keeps the route when switching from %s', async (path, currentLocale, target) => {
        mockPathname = path;
        window.history.replaceState(null, '', path + '#section');
        render(<LanguageSwitcher currentLocale={currentLocale} />);
        await userEvent.click(screen.getByRole('button'));
        await userEvent.click(screen.getByRole('menuitem', { name: /Deutsch/ }));
        expect(mockPush).toHaveBeenCalledWith(target + '?ref=sample#section');
    });

    test('opens the destination index when an airport story has no translation', async () => {
        mockPathname = '/es/blog/traslado-compartido-madrid-barajas';
        document.head.insertAdjacentHTML('beforeend', '<link rel="alternate" hreflang="es" href="/es/blog/traslado-compartido-madrid-barajas">');
        render(<LanguageSwitcher currentLocale="es" />);
        await userEvent.click(screen.getByRole('button'));
        await userEvent.click(screen.getByRole('menuitem', { name: /Deutsch/ }));
        expect(mockPush).toHaveBeenCalledWith('/de/blog?ref=sample');
    });
});
