import { CheckIcon, PlusIcon } from './Icons';

// Botones del detalle: guardar el entrenamiento en el plan y marcarlo como hecho.
function WorkoutActions({ inPlan, completed, onTogglePlan, onToggleCompleted }) {
  return (
    <div className="actions">
      <button
        type="button"
        className={`action${inPlan ? ' action--on' : ''}`}
        aria-pressed={inPlan}
        data-testid="plan-button"
        onClick={onTogglePlan}
      >
        {inPlan ? <CheckIcon /> : <PlusIcon />}
        {inPlan ? 'En mi plan' : 'Guardar en mi plan'}
      </button>

      <button
        type="button"
        className={`action${completed ? ' action--on' : ''}`}
        aria-pressed={completed}
        data-testid="done-button"
        onClick={onToggleCompleted}
      >
        <CheckIcon />
        {completed ? 'Hecho' : 'Marcar como hecho'}
      </button>
    </div>
  );
}

export default WorkoutActions;
