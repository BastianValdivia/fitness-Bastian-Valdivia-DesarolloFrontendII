import WorkoutList from './WorkoutList';

// Pantalla "Mis Rutinas": lo que el usuario guardó en su plan o completó, con su avance.
function MyPlan({ log, onSelect, onBrowse }) {
  const total = log.listedIds.length;

  return (
    <section className="my-plan" data-testid="my-plan">
      <h2 className="section-title">Mis Rutinas</h2>

      {total === 0 ? (
        <div className="my-plan__empty" data-testid="my-plan-empty">
          <p className="message">
            Todavía no guardaste ningún entrenamiento. Elegí uno y tocá "Guardar en mi plan".
          </p>
          <button type="button" className="action" data-testid="my-plan-browse" onClick={onBrowse}>
            Ver entrenamientos
          </button>
        </div>
      ) : (
        <>
          <div className="progress">
            <p className="progress__label" data-testid="my-plan-progress">
              {log.completedCount} de {total} completados
            </p>
            <progress className="progress__bar" value={log.completedCount} max={total} />
          </div>
          <WorkoutList
            onSelect={onSelect}
            workoutIds={log.listedIds}
            getStatus={log.getStatus}
            showHeader={false}
          />
        </>
      )}
    </section>
  );
}

export default MyPlan;
