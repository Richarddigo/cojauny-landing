/**
 * @jest-environment jsdom
 */
import { render, screen, fireEvent } from '@testing-library/react';
import CookieBanner from './CookieBanner';
import type { LandingCopy } from '@/locales/copy';

const mockAcceptAll = jest.fn();
const mockRejectAnalytics = jest.fn();
const mockSavePreferences = jest.fn();
let mockIsConfigured = false;
let mockAnalyticsAllowed = false;

jest.mock('@/hooks/useConsent', () => ({
  useConsent: () => ({
    isConfigured: mockIsConfigured,
    analyticsAllowed: mockAnalyticsAllowed,
    acceptAll: mockAcceptAll,
    rejectAnalytics: mockRejectAnalytics,
    savePreferences: mockSavePreferences,
  }),
}));

const mockCopy: LandingCopy['cookie'] = {
  message: 'Usamos cookies esenciales y analíticas opcionales.',
  acceptAll: 'Aceptar todas',
  reject: 'Solo necesarias',
  customize: 'Personalizar',
  savePreferences: 'Guardar preferencias',
  essentialLabel: 'Esenciales',
  essentialDescription: 'Necesarias para el sitio.',
  analyticsLabel: 'Analíticas',
  analyticsDescription: 'Nos ayudan a medir visitas.',
  alwaysOn: 'Siempre activas',
  moreInfo: 'Más información',
};

describe('CookieBanner', () => {
  beforeEach(() => {
    mockIsConfigured = false;
    mockAnalyticsAllowed = false;
    mockAcceptAll.mockClear();
    mockRejectAnalytics.mockClear();
    mockSavePreferences.mockClear();
  });

  it('shows the banner when consent is not configured', () => {
    render(<CookieBanner copy={mockCopy} locale="es" />);

    expect(screen.getByText(mockCopy.message)).toBeInTheDocument();
    expect(screen.getByText(mockCopy.acceptAll)).toBeInTheDocument();
    expect(screen.getByText(mockCopy.reject)).toBeInTheDocument();
  });

  it('hides the banner when consent is configured', () => {
    mockIsConfigured = true;
    render(<CookieBanner copy={mockCopy} locale="es" />);

    const dialog = screen.getByRole('dialog', { hidden: true });
    expect(dialog).toHaveAttribute('aria-hidden', 'true');
  });

  it('calls acceptAll on accept click', () => {
    render(<CookieBanner copy={mockCopy} locale="es" />);
    fireEvent.click(screen.getByText(mockCopy.acceptAll));
    expect(mockAcceptAll).toHaveBeenCalledTimes(1);
  });

  it('calls rejectAnalytics on reject click', () => {
    render(<CookieBanner copy={mockCopy} locale="es" />);
    fireEvent.click(screen.getByText(mockCopy.reject));
    expect(mockRejectAnalytics).toHaveBeenCalledTimes(1);
  });

  it('links to cookie policy with locale', () => {
    render(<CookieBanner copy={mockCopy} locale="fr" />);
    expect(screen.getByText(mockCopy.moreInfo)).toHaveAttribute('href', '/fr/legal/cookies');
  });

  it('reopens with the saved grant and preserves it when saving without edits', () => {
    mockIsConfigured = true;
    mockAnalyticsAllowed = true;
    render(<CookieBanner copy={mockCopy} locale="es" />);
    fireEvent(window, new Event('cojauny:cookie-settings'));
    fireEvent.click(screen.getByText(mockCopy.customize));
    expect(screen.getByRole('checkbox')).toBeChecked();
    fireEvent.click(screen.getByText(mockCopy.savePreferences));
    expect(mockSavePreferences).toHaveBeenCalledWith(true);
  });

  it('discards the unsaved checkbox when essentials are chosen', () => {
    render(<CookieBanner copy={mockCopy} locale="es" />);
    fireEvent.click(screen.getByText(mockCopy.customize));
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByText(mockCopy.reject));

    fireEvent(window, new Event('cojauny:cookie-settings'));
    fireEvent.click(screen.getByText(mockCopy.customize));
    expect(screen.getByRole('checkbox')).not.toBeChecked();
    expect(mockSavePreferences).not.toHaveBeenCalled();
  });

  it('keeps an untouched editor in sync when another tab revokes consent', () => {
    mockIsConfigured = true;
    mockAnalyticsAllowed = true;
    const { rerender } = render(<CookieBanner copy={mockCopy} locale="es" />);
    fireEvent(window, new Event('cojauny:cookie-settings'));
    fireEvent.click(screen.getByText(mockCopy.customize));
    expect(screen.getByRole('checkbox')).toBeChecked();

    mockAnalyticsAllowed = false;
    rerender(<CookieBanner copy={mockCopy} locale="es" />);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
    fireEvent.click(screen.getByText(mockCopy.savePreferences));
    expect(mockSavePreferences).toHaveBeenCalledWith(false);
  });

  it('discards the first-visit draft if another tab completes the decision', () => {
    const { rerender } = render(<CookieBanner copy={mockCopy} locale="es" />);
    fireEvent.click(screen.getByText(mockCopy.customize));
    fireEvent.click(screen.getByRole('checkbox'));

    mockIsConfigured = true;
    rerender(<CookieBanner copy={mockCopy} locale="es" />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent(window, new Event('cojauny:cookie-settings'));
    fireEvent.click(screen.getByText(mockCopy.customize));
    expect(screen.getByRole('checkbox')).not.toBeChecked();
    fireEvent.click(screen.getByText(mockCopy.savePreferences));
    expect(mockSavePreferences).toHaveBeenCalledWith(false);
  });

  it('preserves the current edit when the preferences event is repeated while open', () => {
    render(<CookieBanner copy={mockCopy} locale="es" />);
    fireEvent.click(screen.getByText(mockCopy.customize));
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent(window, new Event('cojauny:cookie-settings'));
    expect(screen.getByRole('checkbox')).toBeChecked();
  });
});
