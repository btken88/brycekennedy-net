import './Trips.css';
import { Link } from 'react-router-dom';

const trips = [
  {
    slug: 'montreal-only',
    title: 'Montréal',
    dates: '15–19 October 2026',
    description: 'Fall foliage, gardens, art, literature, and dining in Montréal.',
  },
  {
    slug: 'vancouver',
    title: 'Vancouver, BC',
    dates: '15–19 October 2026',
    description: 'Gardens, writers, art, and restaurants across Vancouver.',
  },
];

export default function Trips() {
  return (
    <div className="trips-page">
      <div className="container">
        <header className="trips-header">
          <h1 className="trips-title">Trips</h1>
        </header>
        <div className="trips-list">
          {trips.map((trip) => (
            <Link className="trip-card card-link" to={`/trips/${trip.slug}`} key={trip.slug}>
              <span className="trip-card-header">
                <h2>{trip.title}</h2>
                <span className="trip-card-arrow" aria-hidden="true">↗</span>
              </span>
              <p className="trip-card-dates">{trip.dates}</p>
              <p>{trip.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
