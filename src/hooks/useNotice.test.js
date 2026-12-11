import { act, renderHook } from '@testing-library/react';
import { NOTICE_DURATION_MS } from '../config/appConfig';
import { useNotice } from './useNotice';

describe('useNotice', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('empieza sin aviso', () => {
    const { result } = renderHook(() => useNotice());

    expect(result.current[0]).toBe('');
  });

  it('muestra el aviso y lo borra solo después del tiempo configurado', () => {
    const { result } = renderHook(() => useNotice());

    act(() => result.current[1]('Hola'));
    expect(result.current[0]).toBe('Hola');

    act(() => jest.advanceTimersByTime(NOTICE_DURATION_MS - 1));
    expect(result.current[0]).toBe('Hola');

    act(() => jest.advanceTimersByTime(1));
    expect(result.current[0]).toBe('');
  });
});
