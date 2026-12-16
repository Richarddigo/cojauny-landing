import { renderHook } from '@testing-library/react';
import { useMobileMenuA11y } from './useMobileMenuA11y';

function setup() {
  const opener = document.createElement('button');
  const question = document.createElement('button');
  const menu = document.createElement('div');
  const closer = document.createElement('button');
  menu.append(closer);
  document.body.append(opener, question, menu);
  question.focus();
  const refs = {
    menuRef: { current: menu },
    openerRef: { current: opener },
    closerRef: { current: closer },
    portalEl: menu,
  };
  const setOpen = jest.fn();
  const hook = renderHook((open: boolean) => useMobileMenuA11y({ ...refs, open }, setOpen), {
    initialProps: false,
  });
  return { ...hook, opener, question, closer };
}

describe('mobile menu keyboard focus', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    document.body.replaceChildren();
  });

  it('leaves the focused FAQ alone when mounted closed', () => {
    const { question } = setup();
    jest.runAllTimers();
    expect(question).toHaveFocus();
  });

  it('returns focus to the opener after a real close', () => {
    const { opener, closer, rerender } = setup();
    rerender(true);
    expect(closer).toHaveFocus();
    rerender(false);
    jest.runAllTimers();
    expect(opener).toHaveFocus();
  });

  it('cancels the pending return frame when reopened', () => {
    const { opener, closer, rerender } = setup();
    rerender(true);
    rerender(false);
    jest.advanceTimersByTime(80);
    const focus = jest.spyOn(opener, 'focus');
    rerender(true);
    jest.runAllTimers();
    expect(focus).not.toHaveBeenCalled();
    expect(closer).toHaveFocus();
  });

  it('does not move focus after unmount with a pending return frame', () => {
    const { question, rerender, unmount } = setup();
    rerender(true);
    rerender(false);
    jest.advanceTimersByTime(80);
    unmount();
    question.focus();
    jest.runAllTimers();
    expect(question).toHaveFocus();
  });
});
