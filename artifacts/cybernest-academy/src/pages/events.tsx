
export default function EventsPage() {
  const photos = [
    'WhatsApp Image 2026-10-22 at 17.17.32 (10).jpeg',
    'WhatsApp Image 2026-10-22 at 17.17.32 (2).jpeg',
    'WhatsApp Image 2026-10-22 at 17.17.32 (4).jpeg',
    'WhatsApp Image 2026-11-26 at 14.15.29.jpeg',
    'WhatsApp Image 2026-11-26 at 14.16.24.jpeg',
    'WhatsApp Image 2026-11-26 at 20.44.39.jpeg',
    'WhatsApp Image 2026-12-10 at 21.24.41.jpeg',
  ];

  return (
    <main style={{
      minHeight: '100vh',
      background: '#080d18',
      color: 'white',
      padding: '50px 20px'
    }}>
      <div style={{
        maxWidth: '1150px',
        margin: '0 auto'
      }}>
        <a href="/" style={{
          color: '#22d3ee',
          textDecoration: 'none',
          fontSize: '16px'
        }}>
          ← Ana səhifəyə qayıt
        </a>

        <div style={{ margin: '45px 0 35px' }}>
          <p style={{
            color: '#22d3ee',
            letterSpacing: '4px',
            fontSize: '13px'
          }}>
            CYBERNEST ACADEMY
          </p>

          <h1 style={{
            fontSize: 'clamp(30px, 5vw, 48px)',
            margin: '15px 0'
          }}>
            Tədbirlər və fəaliyyətlər
          </h1>

          <p style={{ color: '#a1a1aa', fontSize: '17px' }}>
            Akademiyamızdan görüntülər
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '22px'
        }}>
          {photos.map((photo, index) => (
            <div key={photo} style={{
              overflow: 'hidden',
              borderRadius: '16px',
              border: '1px solid #263244',
              background: '#111827'
            }}>
              <img
                src={`/${encodeURI(photo)}`}
                alt={`CyberNest Academy tədbiri ${index + 1}`}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '260px',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
