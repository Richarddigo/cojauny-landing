/**
 * @jest-environment jsdom
 */
import { render, act } from '@testing-library/react';
import HashScrollHandler from './HashScrollHandler';

describe('HashScrollHandler', () => {
    const originalScrollTo = window.scrollTo;
    const originalMatchMedia = window.matchMedia;
    const originalUrl = window.location.href;
    let mockScrollTo: jest.Mock;

    beforeEach(() => {
        mockScrollTo = jest.fn();
        window.scrollTo = mockScrollTo;
        window.matchMedia = jest.fn().mockReturnValue({ matches: false });

        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);

        document.body.innerHTML = '';
        jest.useFakeTimers();
    });

    afterEach(() => {
        window.scrollTo = originalScrollTo;
        window.matchMedia = originalMatchMedia;
        window.history.replaceState(window.history.state, '', originalUrl);
        jest.useRealTimers();
    });

    it('no renderiza nada visible', () => {
        const { container } = render(<HashScrollHandler />);
        expect(container).toBeEmptyDOMElement();
    });

    it('no hace scroll si no hay hash', () => {
        render(<HashScrollHandler />);
        act(() => {
            jest.runAllTimers();
        });
        expect(mockScrollTo).not.toHaveBeenCalled();
    });

    it('hace scroll al elemento cuando hay hash', () => {
        // Create target element
        const target = document.createElement('div');
        target.id = 'features';
        target.getBoundingClientRect = jest.fn().mockReturnValue({ top: 500 });
        document.body.appendChild(target);

        // Create header
        const header = document.createElement('header');
        header.getBoundingClientRect = jest.fn().mockReturnValue({ height: 80 });
        document.body.appendChild(header);

        window.history.replaceState(window.history.state, '', '#features');

        render(<HashScrollHandler />);

        act(() => {
            jest.runAllTimers();
        });

        expect(mockScrollTo).toHaveBeenCalledWith(
            expect.objectContaining({ top: 420, behavior: 'smooth' })
        );
    });

    it('escucha eventos hashchange', () => {
        const target = document.createElement('div');
        target.id = 'contact';
        target.getBoundingClientRect = jest.fn().mockReturnValue({ top: 1000 });
        document.body.appendChild(target);

        render(<HashScrollHandler />);

        window.history.replaceState(window.history.state, '', '#contact');

        act(() => {
            window.dispatchEvent(new HashChangeEvent('hashchange'));
            jest.runAllTimers();
        });

        expect(mockScrollTo).toHaveBeenCalled();
    });

    it('limpia event listener al desmontar', () => {
        const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');

        const { unmount } = render(<HashScrollHandler />);
        unmount();

        expect(removeEventListenerSpy).toHaveBeenCalledWith('hashchange', expect.any(Function));
        removeEventListenerSpy.mockRestore();
    });
});
