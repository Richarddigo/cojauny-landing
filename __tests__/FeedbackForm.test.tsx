import { jest } from '@jest/globals';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { randomUUID } from 'node:crypto';

import FeedbackForm from '@/components/FeedbackForm';
import { getLandingCopy } from '@/locales/copy';

jest.mock('@/i18n/useAppMessages', () => {
    const { getLandingCopy: getCopy } = require('@/locales/copy');
    return {
        useAppMessages: () => ({
            landing: getCopy('es')
        })
    };
});

describe('FeedbackForm', () => {
    const originalFetch = global.fetch;
    const mockFetch = jest.fn() as jest.MockedFunction<typeof fetch>;
    Object.defineProperty(globalThis.crypto, 'randomUUID', { configurable: true, value: randomUUID });

    beforeEach(() => {
        mockFetch.mockResolvedValue({
            ok: true,
            json: async () => ({ success: true })
        } as unknown as Response);
        global.fetch = mockFetch as unknown as typeof fetch;
    });

    afterEach(() => {
        global.fetch = originalFetch;
        jest.resetAllMocks();
    });

    it('envía feedback correctamente', async () => {
        const copy = getLandingCopy('es');

        render(<FeedbackForm copy={copy.forms.feedback} locale="es" />);

        const formCopy = copy.forms.feedback;

        fireEvent.change(screen.getByLabelText(new RegExp(`^${formCopy.fields.fullName}$`, 'i')), {
            target: { value: 'Laura' }
        });
        fireEvent.change(screen.getByLabelText(new RegExp(`^${formCopy.fields.email}$`, 'i')), {
            target: { value: 'laura@example.com' }
        });
        // select case radio by its visible option label to avoid ambiguity with other labels
        const caseLabel = formCopy.caseOptions?.[0]?.label || 'Feedback';
        fireEvent.click(screen.getByRole('radio', { name: new RegExp(caseLabel, 'i') }));
        fireEvent.change(screen.getByLabelText(new RegExp(formCopy.fields.message || 'Mensaje', 'i')), {
            target: { value: 'Me encanta la interfaz y la velocidad.' }
        });

        fireEvent.submit(screen.getByRole('button', { name: new RegExp(formCopy.submit, 'i') }));

        await waitFor(() => {
            expect(screen.getByText(formCopy.success)).toBeInTheDocument();
        });

        expect(mockFetch).toHaveBeenCalledWith(
            '/api/feedback',
            expect.objectContaining({ method: 'POST' })
        );
    });

    it('reuses the submission ID for an unchanged retry and replaces it after editing', async () => {
        mockFetch.mockRejectedValue(new Error('Synthetic loss of HTTP response'));
        const copy = getLandingCopy('es').forms.feedback;
        render(<FeedbackForm copy={copy} locale="es" />);
        const message = screen.getByLabelText(new RegExp(copy.fields.message || 'Mensaje', 'i'));
        const button = screen.getByRole('button', { name: new RegExp(copy.submit, 'i') });
        fireEvent.change(screen.getByLabelText(new RegExp(`^${copy.fields.fullName}$`, 'i')), {
            target: { value: 'Demo' },
        });
        fireEvent.change(screen.getByLabelText(new RegExp(`^${copy.fields.email}$`, 'i')), {
            target: { value: 'synthetic@example.org' },
        });
        fireEvent.change(message, { target: { value: 'A synthetic feedback message.' } });

        for (let attempt = 0; attempt < 2; attempt++) {
            fireEvent.submit(button);
            expect(await screen.findByRole('alert')).toBeInTheDocument();
        }
        fireEvent.change(message, { target: { value: 'A different synthetic feedback message.' } });
        fireEvent.submit(button);
        expect(await screen.findByRole('alert')).toBeInTheDocument();

        const ids = mockFetch.mock.calls.map(([, options]) => JSON.parse(String(options?.body)).submissionId);
        expect(ids).toHaveLength(3);
        expect(ids[0]).toMatch(/^[a-f0-9-]{36}$/);
        expect(ids[1]).toBe(ids[0]);
        expect(ids[2]).toMatch(/^[a-f0-9-]{36}$/);
        expect(ids[2]).not.toBe(ids[0]);
    });
});
