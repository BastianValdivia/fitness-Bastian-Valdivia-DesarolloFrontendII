import { getCategoryLabel } from '../utils/format';
import { CATEGORY_IMAGES } from '../config/appConfig';
import MediaImage from './MediaImage';
import { CategoryIcon, ChevronRightIcon, ClockIcon } from './Icons';

const STATUS_LABELS = { done: 'Hecho', plan: 'En mi plan' };

function WorkoutCard({ workout, onSelect, status }) {
  const { id, title, duration, category } = workout;

  return (
    <button
      type="button"
      className="workout-card"
      data-testid={`workout-card-${id}`}
      onClick={() => onSelect(workout)}
    >
      <MediaImage src={CATEGORY_IMAGES[category]} className="media workout-card__media" />
      <span className="workout-card__body">
        <span className="workout-card__title">{title}</span>
        <span className="badge">
          <CategoryIcon category={category} />
          {getCategoryLabel(category)}
        </span>
        <span className="meta">
          <ClockIcon />
          {duration} min
        </span>
        {status && (
          <span className={`tag tag--${status}`} data-testid={`workout-status-${id}`}>
            {STATUS_LABELS[status]}
          </span>
        )}
      </span>
      <span className="workout-card__chevron" aria-hidden="true">
        <ChevronRightIcon />
      </span>
    </button>
  );
}

export default WorkoutCard;
