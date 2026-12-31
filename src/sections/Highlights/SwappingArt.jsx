import { useEffect, useRef, useState } from 'react';
import Art from '../../components/Art/Art.jsx';

const SWAP_TIME = 700; // ms, a little longer than the CSS transition

/**
 * Shows one drawing. When `name` changes, the new one swings in as the old one leaves.
 * Without a `name` the last drawing stays, at first `initialName`.
 */
export default function SwappingArt({ name, initialName }) {
  const nextKey = useRef(1);
  const [drawings, setDrawings] = useState([{ key: 0, name: name ?? initialName, state: 'shown' }]);
  const latest = drawings[drawings.length - 1].name;

  useEffect(() => {
    if (!name || name === latest) return;
    const key = nextKey.current;
    nextKey.current += 1;
    setDrawings((current) => [...current, { key, name, state: 'entering' }]);
  }, [name, latest]);

  // Two frames later the entering drawing has been drawn, so its transition can run.
  const entering = drawings.find((drawing) => drawing.state === 'entering')?.key;
  useEffect(() => {
    if (entering === undefined) return undefined;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        setDrawings((current) =>
          current.map((drawing) => ({
            ...drawing,
            state: drawing.key < entering ? 'leaving' : 'shown',
          })),
        );
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [entering]);

  const hasLeaving = drawings.some((drawing) => drawing.state === 'leaving');
  useEffect(() => {
    if (!hasLeaving) return undefined;
    const timer = setTimeout(() => {
      setDrawings((current) => current.filter((drawing) => drawing.state !== 'leaving'));
    }, SWAP_TIME);
    return () => clearTimeout(timer);
  }, [hasLeaving, latest]);

  return (
    <div className="highlight-photo" aria-hidden="true">
      {drawings.map((drawing) => (
        <Art
          key={drawing.key}
          className={drawing.state === 'shown' ? undefined : `is-${drawing.state}`}
          name={drawing.name}
        />
      ))}
    </div>
  );
}
