import { BadgeDollarSign, Compass, HeartHandshake, Star } from 'lucide-react';

const signals = [
	['19 years of experience', 'Local knowledge from planning to the trail', Compass],
	['3,700+ traveler reviews', 'Trusted feedback from independent guests', Star],
	['Best price promise', 'Clear quotes with no hidden surprises', BadgeDollarSign],
	['Responsible journeys', 'Support for communities and natural places', HeartHandshake],
];

const TrustSignals = () => (
	<section className="trust-strip">
		<div className="site-container trust-grid">
			{signals.map(([title, desc, Icon]) => (
				<div className="trust-item" key={title}>
					<Icon className="icon" size={19} />
					<strong>{title}</strong>
					<span>{desc}</span>
				</div>
			))}
		</div>
	</section>
);

export default TrustSignals;