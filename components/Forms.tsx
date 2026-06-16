import { Button } from "@/components/Button";
import { useTranslations } from "next-intl";

const inputClass =
  "min-h-12 rounded-md border border-soft bg-cream px-4 text-charcoal placeholder:text-charcoal/45";

export function ContactForm() {
  const t = useTranslations("Forms");

  return (
    <form className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-brown">
          {t("name")}
          <input className={inputClass} name="name" required />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-brown">
          {t("email")}
          <input className={inputClass} name="email" type="email" required />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-brown">
        {t("message")}
        <textarea
          className="min-h-36 rounded-md border border-soft bg-cream px-4 py-3 text-charcoal"
          name="message"
          required
        />
      </label>
      <Button type="submit" className="w-full sm:w-auto">
        {t("send")}
      </Button>
    </form>
  );
}

export function TradeApplicationForm() {
  const t = useTranslations("Forms");
  const fields = [
    ["name", "text"],
    ["company", "text"],
    ["email", "email"],
    ["country", "text"]
  ] as const;

  return (
    <form className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map(([field, type]) => (
          <label key={field} className="grid gap-2 text-sm font-semibold text-brown">
            {t(field)}
            <input
              className={inputClass}
              name={field}
              type={type}
              required
            />
          </label>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-brown">
          {t("businessType")}
          <select className={inputClass} name="businessType" required>
            <option>Interior design studio</option>
            <option>Boutique store</option>
            <option>Hotel or hospitality</option>
            <option>Corporate gifting</option>
            <option>Other</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-brown">
          {t("volume")}
          <select className={inputClass} name="volume" required>
            <option>10-25 pieces</option>
            <option>26-75 pieces</option>
            <option>76-150 pieces</option>
            <option>150+ pieces</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-brown">
        {t("message")}
        <textarea className="min-h-36 rounded-md border border-soft bg-cream px-4 py-3" name="message" />
      </label>
      <Button type="submit" className="w-full sm:w-auto">
        {t("apply")}
      </Button>
    </form>
  );
}
