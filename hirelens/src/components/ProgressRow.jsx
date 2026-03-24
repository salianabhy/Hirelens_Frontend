import { useState, useEffect } from 'react';

const ProgressRow = ({ label, value, delay = 0, dark }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(value), delay + 500);
    return () => clearTimeout(t);
  }, [value, delay]);

  const color = value < 40
    ? 'var(--red)'
    : value < 65
      ? 'var(--amber)'
      : 'var(--green)';

  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: '.82rem', color: dark ? 'var(--td)' : 'var(--ts)', fontWeight: 500 }}>
          {label}
        </span>
        <span style={{ fontSize: '.82rem', fontWeight: 700, color, fontFamily: "'Instrument Sans'" }}>
          {value}%
        </span>
      </div>
      <div className={`pb-track ${dark ? 'pb-track-dark' : ''}`} style={{ height: 4 }}>
        <div className="pb-fill" style={{ width: `${width}%`, background: color }} />
      </div>
    </div>
  );
};

export default ProgressRow;
