import { jest } from '@jest/globals';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { randomUUID } from 'node:crypto';

import BetaSignupForm from '@/components/BetaSignupForm';
import { getLandingCopy } from '@/locales/copy';

jest.mock('@/i18n/useAppMessages', () => {
    const { getLandingCopy: getCopy } = require('@/locales/copy');
    return {
        useAppMessages: () => ({
            landing: getCopy('es')
        })
    };
});

describe('BetaSignupForm', () => {
    const originalFetch = global.fetch;
    const mockFetch = jest.fn() as jest.MockedFunction<typeof fetch>;
    Object.defineProperty(globalThis.crypto, 'randomUUID', { configurable: true, value: randomUUID });

    beforeEach(() => {
        mockFetch.mockResolvedValue({
            ok: true,
            json: async () => ({
                success: true,
                id: 'test-id',
                confirmationToken: 'test-token',
                referralLink: 'https://test.com/ref/abc123'
            })
        } as unknown as Response);
        global.fetch = mockFetch as unknown as typeof fetch;
    });

    afterEach(() => {
        global.fetch = originalFetch;
        jest.resetAllMocks();
    });

    it('envía el formulario cuando los datos son válidos', async () => {
        const copy = getLandingCopy('es');

        render(<BetaSignupForm copy={copy.forms.beta} referralPanelCopy={copy.referralPanel} locale="es" />);

        const formCopy = copy.forms.beta;

        fireEvent.change(screen.getByLabelText(new RegExp(formCopy.fields.fullName || 'Nombre completo', 'i')), {
            target: { value: 'Juan Pérez' }
        });
        fireEvent.change(screen.getByLabelText(new RegExp(formCopy.fields.email || 'Email', 'i')), {
            target: { value: 'juan@example.com' }
        });
        fireEvent.change(screen.getByLabelText(new RegExp(formCopy.fields.country || 'País', 'i')), {
            target: { value: 'es' }
        });
        // Fill home airport using the field label (placeholder is not label)
        fireEvent.change(screen.getByLabelText(new RegExp(formCopy.fields.homeAirport || 'Aeropuerto de origen', 'i')), {
            target: { value: 'Madrid (MAD)' }
        });
        // Select flight frequency option by role (radio) using visible label
        const freqLabel = formCopy.flightFrequencyOptions?.[1]?.label ?? '2–5 veces al año';
        fireEvent.click(screen.getByRole('radio', { name: new RegExp(freqLabel, 'i') }));
        fireEvent.change(screen.getByLabelText(new RegExp(formCopy.fields.useCase || '¿Cómo usarás Cojauny?', 'i')), {
            target: { value: 'Gestionar beta testers' }
        });
        // Click updates opt-in checkbox (label text)
        fireEvent.click(screen.getByRole('checkbox', { name: new RegExp(formCopy.fields.updatesOptIn || 'Quiero recibir novedades del desarrollo', 'i') }));
        // privacy acceptance checkbox (label uses copy.fields.privacyAcceptance)
        fireEvent.click(screen.getByRole('checkbox', { name: new RegExp(formCopy.fields.privacyAcceptance || 'Acepto la política de privacidad', 'i') }));
        // terms/checkbox with privacy link is rendered as copy.checkboxLabel; match part of it
        const checkboxLabelSnippet = formCopy.checkboxLabel?.split('{privacyLink}')[0].trim() || 'He leído y acepto la';
        fireEvent.click(screen.getByRole('checkbox', { name: new RegExp(checkboxLabelSnippet, 'i') }));

        fireEvent.submit(screen.getByRole('button', { name: formCopy.submit }));

        await waitFor(() => {
            expect(screen.getByText(new RegExp(formCopy.success, 'i'))).toBeInTheDocument();
        });

        expect(mockFetch).toHaveBeenCalledWith(
            '/api/beta-signups',
            expect.objectContaining({ method: 'POST' })
        );
    });

    it('muestra un mensaje claro cuando el correo ya está registrado', async () => {
        // Primera llamada: error de duplicado, segunda: stats también falla
        mockFetch
            .mockResolvedValueOnce({
                ok: false,
                json: async () => ({ errorCode: 'beta_duplicate_email' })
            } as unknown as Response)
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({ data: [] })
            } as unknown as Response);

        const copy = getLandingCopy('es');
        const formCopy = copy.forms.beta;

        render(<BetaSignupForm copy={formCopy} locale="es" />);

        // Llenar todos los campos requeridos
        fireEvent.change(screen.getByLabelText(/nombre completo/i), {
            target: { value: 'Ana Gómez' }
        });
        fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
            target: { value: 'ana@example.com' }
        });

        // Seleccionar frecuencia de vuelo
        const freqLabel = formCopy.flightFrequencyOptions?.[1]?.label ?? '2–5 veces al año';
        fireEvent.click(screen.getByRole('radio', { name: new RegExp(freqLabel, 'i') }));

        // Aceptar términos y privacidad (ambos checkboxes requeridos)
        const checkboxLabelSnippet = formCopy.checkboxLabel?.split('{privacyLink}')[0].trim() || 'He leído y acepto la';
        fireEvent.click(screen.getByRole('checkbox', { name: new RegExp(checkboxLabelSnippet, 'i') }));
        fireEvent.click(screen.getByRole('checkbox', { name: new RegExp(formCopy.fields.privacyAcceptance || 'Acepto', 'i') }));

        fireEvent.submit(screen.getByRole('button', { name: formCopy.submit }));

        await waitFor(() => {
            // Verificar que aparece el mensaje de error usando role alert
            expect(screen.getByRole('alert')).toBeInTheDocument();
        });
    });

    it('permite enviar el formulario sin el campo useCase (opcional)', async () => {
        const copy = getLandingCopy('es');
        const formCopy = copy.forms.beta;

        render(<BetaSignupForm copy={formCopy} referralPanelCopy={copy.referralPanel} locale="es" />);

        // Llenar solo los campos requeridos, sin useCase
        fireEvent.change(screen.getByLabelText(/nombre completo/i), {
            target: { value: 'Pedro Sánchez' }
        });
        fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
            target: { value: 'pedro@example.com' }
        });

        // Aceptar términos y privacidad (ambos checkboxes requeridos)
        const checkboxLabelSnippet = formCopy.checkboxLabel?.split('{privacyLink}')[0].trim() || 'He leído y acepto la';
        fireEvent.click(screen.getByRole('checkbox', { name: new RegExp(checkboxLabelSnippet, 'i') }));
        fireEvent.click(screen.getByRole('checkbox', { name: new RegExp(formCopy.fields.privacyAcceptance || 'Acepto', 'i') }));

        // Enviar el formulario sin rellenar useCase
        fireEvent.submit(screen.getByRole('button', { name: formCopy.submit }));

        await waitFor(() => {
            expect(screen.getByText(new RegExp(formCopy.success, 'i'))).toBeInTheDocument();
        });

        expect(mockFetch).toHaveBeenCalledWith(
            '/api/beta-signups',
            expect.objectContaining({ method: 'POST' })
        );
    });

    it('reuses the visit UUID across repeated mounts in the same document', () => {
        const originalUrl = window.location.href;
        const copy = getLandingCopy('es');
        try {
            window.history.replaceState(null, '', '?ref=DemoReferral');
            const first = render(<BetaSignupForm copy={copy.forms.beta} locale="es" />);
            first.unmount();
            render(<BetaSignupForm copy={copy.forms.beta} locale="es" />);

            const bodies = mockFetch.mock.calls
                .filter(([url]) => url === '/api/referral/visit')
                .map(([, options]) => JSON.parse(String(options?.body)));
            expect(bodies).toHaveLength(2);
            expect(bodies[0]).toEqual({
                referralCode: 'DemoReferral',
                visitId: expect.stringMatching(/^[a-f0-9-]{36}$/),
            });
            expect(bodies[1]).toEqual(bodies[0]);
        } finally {
            window.history.replaceState(null, '', originalUrl);
        }
    });
});
