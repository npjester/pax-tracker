const vfmMapUrl = 'https://tinyurl.com/pax2026vfm';

export function VfmPage() {
  return <section className="vfm" aria-labelledby="vfm-heading">
    <figure className="vfm-code">
      <img src="/vfm-map-qr.png" width={431} height={431} alt="QR code that opens the PAX 2026 VFM map at tinyurl.com/pax2026vfm" />
      <figcaption>tinyurl.com/pax2026vfm</figcaption>
    </figure>
    <div className="vfm-copy">
      <h2 id="vfm-heading">Scan to find the VFM</h2>
      <p>Hold this screen up so others can scan it with their phone camera. The map is a community-made tool and isn’t part of PAX Tracker.</p>
      <a className="primary button" href={vfmMapUrl} target="_blank" rel="noreferrer">Open the VFM map</a>
    </div>
  </section>;
}
