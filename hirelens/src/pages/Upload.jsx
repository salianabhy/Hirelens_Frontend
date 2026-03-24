import { useState, useRef, useCallback } from 'react';
import Icon from '../components/Icon';
import Btn from '../components/Btn';

const STEPS = [
  'Parsing document structure…',
  'Running ATS compatibility check…',
  'Analyzing keyword density…',
  'Generating score report…',
];

const Upload = ({ go }) => {
  const [file,     setFile]     = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [step,     setStep]     = useState(0);
  const inputRef = useRef(null);

  const pick = f => { if (f) setFile(f); };

  const onDrop = useCallback(e => {
    e.preventDefault();
    setDragging(false);
    pick(e.dataTransfer.files[0]);
  }, []);

  const analyze = () => {
    setLoading(true);
    let i = 0;
    const iv = setInterval(() => {
      setStep(i++);
      if (i >= STEPS.length) {
        clearInterval(iv);
        setTimeout(() => go('results'), 600);
      }
    }, 750);
  };

  return (
    <div style={{ minHeight: '100vh', paddingTop: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '72px 20px' }}>
      <div style={{ maxWidth: 500, width: '100%' }}>

        <p className="eyebrow ru" style={{ marginBottom: 18 }}>Step 1 of 2</p>
        <h1 className="ru d1" style={{ fontSize: 'clamp(1.9rem,4vw,2.8rem)', fontWeight: 700, letterSpacing: '-.05em', marginBottom: 12 }}>
          Upload your resume
        </h1>
        <p className="ru d2" style={{ color: 'var(--ts)', marginBottom: 32, fontSize: '.95rem', lineHeight: 1.7 }}>
          PDF or Word document. Analyzed in memory — never stored on our servers.
        </p>

        {/* Drop zone */}
        <div
          className={`dz-idle ru d3 ${dragging ? 'dz-hover' : ''}`}
          style={{ borderRadius: 22, padding: 'clamp(32px,5vw,56px) 24px', textAlign: 'center', cursor: 'pointer', transition: 'all .2s', marginBottom: 14 }}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            style={{ display: 'none' }}
            onChange={e => pick(e.target.files[0])}
          />
          {file ? (
            <>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--s3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                <Icon id="file" size={22} color="var(--tp)" />
              </div>
              <p style={{ fontWeight: 600, fontSize: '.93rem', marginBottom: 4, letterSpacing: '-.02em' }}>{file.name}</p>
              <p style={{ fontSize: '.8rem', color: 'var(--tt)' }}>{(file.size / 1024).toFixed(1)} KB · tap to replace</p>
            </>
          ) : (
            <>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: 'var(--s2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Icon id="upload" size={23} color="var(--ts)" />
              </div>
              <p style={{ fontWeight: 600, fontSize: '.93rem', marginBottom: 6, letterSpacing: '-.02em' }}>Drop your file here</p>
              <p style={{ fontSize: '.8rem', color: 'var(--tt)' }}>or tap to browse · PDF, DOC, DOCX</p>
            </>
          )}
        </div>

        {/* Target role */}
        <div className="ru d4" style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 10, fontWeight: 700, letterSpacing: '.07em', textTransform: 'uppercase', color: 'var(--ts)', marginBottom: 8 }}>
            Target role{' '}
            <span style={{ color: 'var(--tt)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span>
          </label>
          <input
            className="inp"
            placeholder="e.g. Senior Software Engineer at Stripe"
            style={{ padding: '12px 15px' }}
          />
        </div>

        {/* Loader or CTA */}
        {loading ? (
          <div className="card" style={{ padding: 26, textAlign: 'center' }}>
            <div
              className="spin"
              style={{ width: 34, height: 34, border: '2.5px solid var(--s2)', borderTopColor: 'var(--near-black)', borderRadius: '50%', margin: '0 auto 18px' }}
            />
            <p style={{ fontWeight: 600, fontSize: '.95rem', marginBottom: 6, letterSpacing: '-.02em' }}>
              Analyzing your resume
            </p>
            <p style={{ fontSize: '.83rem', color: 'var(--ts)', marginBottom: 18 }}>{STEPS[step]}</p>
            <div className="pb-track" style={{ height: 3, maxWidth: 260, margin: '0 auto' }}>
              <div
                className="pb-fill"
                style={{ width: `${((step + 1) / STEPS.length) * 100}%`, background: 'var(--near-black)' }}
              />
            </div>
          </div>
        ) : (
          <Btn v="dark" sz="xl" full onClick={analyze}>
            <Icon id="zap" size={17} color="white" /> Analyze resume
          </Btn>
        )}

        <p className="ru d6" style={{ fontSize: 10, color: 'var(--tt)', textAlign: 'center', marginTop: 14 }}>
          🔒 Private · secure · GDPR compliant
        </p>
      </div>
    </div>
  );
};

export default Upload;
