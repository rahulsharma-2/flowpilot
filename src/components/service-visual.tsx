import Image from 'next/image';

export function ServiceVisual({ index }: { index: number }) {
  return (
    <div
      className={`service-visual service-visual-${index}`}
      aria-hidden="true"
    >
      {index === 2 ? (
        <div className="visual-brand visual-shopify">
          <Image src="/services/shopify.svg" alt="" width={34} height={34} />
          <span>SHOP</span>
        </div>
      ) : index === 3 ? (
        <div className="visual-flow">
          <span>Form</span>
          <i>→</i>
          <span>Sort</span>
          <i>→</i>
          <span>Notify</span>
        </div>
      ) : index === 4 ? (
        <div className="visual-chat">
          <span>How can I help?</span>
          <span>✳ &nbsp; Ask me anything</span>
        </div>
      ) : index === 5 ? (
        <div className="visual-connect">
          <span className="visual-app">
            <Image src="/services/whatsapp.svg" alt="" width={30} height={30} />
          </span>
          <i>····</i>
          <span className="visual-crm">CRM</span>
        </div>
      ) : index === 6 ? (
        <div className="visual-search">
          <span>⌕</span>
          <span>Search & discovery</span>
          <b>↗</b>
        </div>
      ) : index === 7 ? (
        <div className="visual-identity">
          <span>✳</span>
          <div>
            <b>YOUR BRAND</b>
            <small>COLOUR · TYPE · IDENTITY</small>
          </div>
        </div>
      ) : index === 8 ? (
        <div className="visual-profile">
          <Image src="/services/google.svg" alt="" width={29} height={29} />
          <span>
            <b>Business Profile</b>
            <small>YOUR BUSINESS · ON THE MAP</small>
          </span>
          <strong>⌖</strong>
        </div>
      ) : index === 9 ? (
        <div className="visual-maintenance">
          <span>✓</span>
          <div>
            <b>Website care</b>
            <small>UPDATES & SUPPORT</small>
          </div>
        </div>
      ) : (
        <div
          className={`visual-browser ${index === 1 ? 'visual-browser-site' : ''}`}
        >
          <div className="visual-browser-bar">● ● ●</div>
          <div className="visual-browser-body">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
    </div>
  );
}
