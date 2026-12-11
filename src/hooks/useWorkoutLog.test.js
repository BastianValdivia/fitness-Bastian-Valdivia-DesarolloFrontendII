import { act, renderHook } from '@testing-library/react';
import { STORAGE_KEY, useWorkoutLog } from './useWorkoutLog';

const readStored = () => JSON.parse(window.localStorage.getItem(STORAGE_KEY));

describe('useWorkoutLog', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('empieza vacío', () => {
    const { result } = renderHook(() => useWorkoutLog());

    expect(result.current.listedIds).toEqual([]);
    expect(result.current.completedCount).toBe(0);
    expect(result.current.getStatus('1')).toBeNull();
  });

  it('guarda y quita un entrenamiento del plan', () => {
    const { result } = renderHook(() => useWorkoutLog());

    act(() => result.current.togglePlan('1'));
    expect(result.current.isInPlan('1')).toBe(true);
    expect(result.current.getStatus('1')).toBe('plan');
    expect(result.current.listedIds).toEqual(['1']);

    act(() => result.current.togglePlan('1'));
    expect(result.current.isInPlan('1')).toBe(false);
    expect(result.current.listedIds).toEqual([]);
  });

  it('marca y desmarca un entrenamiento como hecho', () => {
    const { result } = renderHook(() => useWorkoutLog());

    act(() => result.current.toggleCompleted('2'));
    expect(result.current.isCompleted('2')).toBe(true);
    expect(result.current.getStatus('2')).toBe('done');
    expect(result.current.completedCount).toBe(1);

    act(() => result.current.toggleCompleted('2'));
    expect(result.current.isCompleted('2')).toBe(false);
    expect(result.current.completedCount).toBe(0);
  });

  it('muestra "hecho" aunque también esté en el plan y lista primero el plan', () => {
    const { result } = renderHook(() => useWorkoutLog());

    act(() => result.current.toggleCompleted('3'));
    act(() => result.current.togglePlan('2'));
    act(() => result.current.togglePlan('3'));

    expect(result.current.getStatus('3')).toBe('done');
    expect(result.current.getStatus('2')).toBe('plan');
    expect(result.current.listedIds).toEqual(['2', '3']);
  });

  it('guarda la fecha en que se completó el entrenamiento', () => {
    const { result } = renderHook(() => useWorkoutLog());

    act(() => result.current.toggleCompleted('1'));

    expect(Date.parse(readStored().completed['1'])).not.toBeNaN();
  });

  it('guarda los cambios en el navegador y los recupera al volver a abrir la app', () => {
    const { result: firstVisit, unmount } = renderHook(() => useWorkoutLog());
    act(() => firstVisit.current.togglePlan('4'));
    act(() => firstVisit.current.toggleCompleted('1'));
    unmount();

    const { result: secondVisit } = renderHook(() => useWorkoutLog());

    expect(secondVisit.current.isInPlan('4')).toBe(true);
    expect(secondVisit.current.isCompleted('1')).toBe(true);
  });

  it('empieza vacío si lo guardado está dañado', () => {
    window.localStorage.setItem(STORAGE_KEY, '{no es json');

    const { result } = renderHook(() => useWorkoutLog());

    expect(result.current.listedIds).toEqual([]);
  });

  it('ignora datos guardados con un formato inesperado', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ plan: 'x', completed: 5 }));

    const { result } = renderHook(() => useWorkoutLog());

    expect(result.current.listedIds).toEqual([]);
  });

  it('sigue funcionando en memoria si el navegador no deja guardar', () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Sin espacio');
    });
    const { result } = renderHook(() => useWorkoutLog());

    act(() => result.current.togglePlan('1'));

    expect(result.current.isInPlan('1')).toBe(true);
  });
});
