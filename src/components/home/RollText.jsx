/**
 * Text hover transformation: letters roll up one after another and are
 * replaced by an italic accent copy. Pure CSS transitions (transform only).
 * Trigger: hover on the closest `.roll-host` ancestor or the element itself.
 */
const RollText = ({ text, className = '' }) => {
  const letters = Array.from(text);
  return (
    <span className={`roll-text ${className}`} aria-label={text}>
      <span className="roll-row" aria-hidden="true">
        {letters.map((ch, i) => (
          <span className="roll-char" style={{ '--i': i }} key={`a${i}`}>
            <span className="roll-a">{ch === ' ' ? '\u00A0' : ch}</span>
            <span className="roll-b">{ch === ' ' ? '\u00A0' : ch}</span>
          </span>
        ))}
      </span>
    </span>
  );
};

export default RollText;
