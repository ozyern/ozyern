export default function DeskFrame() {
  return (
    <div className="desk-frame" aria-hidden="true">
      <div className="stamp-rail stamp-rail--left" />
      <div className="stamp-rail stamp-rail--right" />

      <svg className="chalk-doodle chalk-doodle--headphones" viewBox="0 0 110 110" fill="none">
        <path d="M22 60v-8a33 33 0 0 1 66 0v8" stroke="#f2e3cf" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="14" y="58" width="16" height="28" rx="8" stroke="#f2e3cf" strokeWidth="2.4" />
        <rect x="80" y="58" width="16" height="28" rx="8" stroke="#f2e3cf" strokeWidth="2.4" />
        <path d="M41 56c4-9 8 9 12 0s8 9 12 0 7 6 10 0" stroke="#f2e3cf" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <svg className="chalk-doodle chalk-doodle--chip" viewBox="0 0 120 110" fill="none">
        <rect x="30" y="25" width="60" height="60" rx="10" stroke="#f2e3cf" strokeWidth="2.2" />
        <rect x="44" y="39" width="32" height="32" rx="4" stroke="#f2e3cf" strokeWidth="1.8" />
        <path
          d="M44 14v11M60 14v11M76 14v11M44 85v11M60 85v11M76 85v11M18 41h12M18 55h12M18 69h12M90 41h12M90 55h12M90 69h12"
          stroke="#f2e3cf"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <svg className="chalk-doodle chalk-doodle--espresso" viewBox="0 0 120 110" fill="none">
        <path
          d="M28 48h52v24a20 20 0 0 1-20 20H48a20 20 0 0 1-20-20V48Z"
          stroke="#f2e3cf"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M80 54h10a9 9 0 0 1 0 18H80" stroke="#f2e3cf" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M22 92h64" stroke="#f2e3cf" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M44 37c0-6 6-8 6-14M60 35c0-6 6-8 6-14" stroke="#f2e3cf" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  )
}
