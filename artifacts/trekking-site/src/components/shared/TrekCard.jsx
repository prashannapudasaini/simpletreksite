import { Link } from 'wouter';
import { Activity, ArrowUpRight, Clock3, Home, Mountain } from 'lucide-react';

const TrekCard = ({ id = 'everest-base-camp', title, image, price, region, duration, altitude, difficulty, accommodation, description }) => (
  <article className="trek-card">
    <Link to={`/treks/${id}`} className="trek-card-media" aria-label={`View ${title}`}>
      <img src={image} alt={title} />
      <span className="trek-card-price">{price}</span>
      <h3 className="trek-card-title">{title}</h3>
    </Link>
    <div className="trek-card-body">
      <div className="trek-meta">
        <span><Clock3 size={14} /> {duration}</span>
        <span><Mountain size={14} /> {altitude}</span>
        <span><Activity size={14} /> {difficulty}</span>
        <span><Home size={14} /> {accommodation}</span>
      </div>
      <p>{description}</p>
      <Link className="text-link" to={`/treks/${id}`}>Explore itinerary <ArrowUpRight size={15} /></Link>
    </div>
  </article>
);

export default TrekCard;