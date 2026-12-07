import { Icon } from "./Icons";

export default function EmailLink({ email, phone }: { email: string; phone?: string }) {
  const mailto = `mailto:${email}`;
  // wa.me needs the full international number as digits only, e.g. 60123456789.
  const waDigits = phone?.replace(/\D/g, "") ?? "";
  const whatsapp = `https://wa.me/${waDigits}`;

  return (
    <div className="contactlinks">
      <div className="mail">
        <a href={mailto}><code>{email}</code></a>
        <a className="mailbtn" href={mailto} aria-label={`Send an email to ${email}`} title="Send me an email">
          <Icon name="mail" />
        </a>
      </div>
      {waDigits && (
        <div className="mail">
          <a href={`tel:+${waDigits}`}><code>{phone}</code></a>
          <a
            className="mailbtn wa"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Message ${phone} on WhatsApp`}
            title="Message me on WhatsApp"
          >
            <Icon name="whatsapp" />
          </a>
        </div>
      )}
    </div>
  );
}
