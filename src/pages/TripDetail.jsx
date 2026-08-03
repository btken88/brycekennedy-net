import { marked } from 'marked';
import { Link, Navigate, useParams } from 'react-router-dom';
import './TripDetail.css';

const tripDocuments = {
  'montreal-only': {
    title: 'Montréal',
    content: import.meta.glob('../../fall-trips/montreal-only-oct-2026.md', {
      eager: true,
      query: '?raw',
      import: 'default',
    })['../../fall-trips/montreal-only-oct-2026.md'],
  },
  vancouver: {
    title: 'Vancouver, BC',
    content: import.meta.glob('../../fall-trips/vancouver-oct-2026.md', {
      eager: true,
      query: '?raw',
      import: 'default',
    })['../../fall-trips/vancouver-oct-2026.md'],
  },
};

marked.setOptions({
  breaks: false,
  gfm: true,
});

export default function TripDetail() {
  const { tripSlug } = useParams();
  const trip = tripDocuments[tripSlug];

  if (!trip) {
    return <Navigate to="/trips" replace />;
  }

  return (
    <div className="trip-detail-page">
      <div className="trip-detail-container">
        <Link className="trip-back-link" to="/trips">← All trips</Link>
        <header className="trip-detail-header">
          <p className="trip-detail-kicker">Trip itinerary</p>
          <h1>{trip.title}</h1>
        </header>
        <article
          className="trip-markdown"
          dangerouslySetInnerHTML={{ __html: marked.parse(trip.content) }}
        />
      </div>
    </div>
  );
}