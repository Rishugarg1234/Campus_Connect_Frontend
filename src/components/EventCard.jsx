import { Link } from 'react-router-dom';

export default function EventCard({ event, isRegistered, onToggle }) {
  const seatsLeft = event.seats - event.registered;
  const badgeClass = `badge badge-${(event.category || 'tech').toLowerCase()}`;

  return (
    <article className='card'>
      <span className={badgeClass}>{event.category}</span>
      <h3><Link to={`/events/${event.id}`}>{event.title}</Link></h3>
      <p className='muted'>{event.club} • {event.date}</p>
      <p className={seatsLeft > 0 ? 'seats-text' : 'seats-text seats-soldout'}>
        {seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold out'}
      </p>
      {onToggle ? (
        <button
          className={isRegistered ? 'btn-secondary' : ''}
          onClick={() => onToggle(event.id)}
          disabled={seatsLeft <= 0 && !isRegistered}
        >
          {isRegistered ? 'Cancel RSVP' : 'RSVP'}
        </button>
      ) : (
        <Link className='card-link' to='/login'>Login to RSVP →</Link>
      )}
    </article>
  );
}
