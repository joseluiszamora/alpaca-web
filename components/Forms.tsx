import { Button } from "@/components/Button";

const inputClass =
  "min-h-12 rounded-md border border-soft bg-cream px-4 text-charcoal placeholder:text-charcoal/45";

export function ContactForm() {
  return (
    <form className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-brown">
          Name
          <input className={inputClass} name="name" required />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-brown">
          Email
          <input className={inputClass} name="email" type="email" required />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-brown">
        Message
        <textarea
          className="min-h-36 rounded-md border border-soft bg-cream px-4 py-3 text-charcoal"
          name="message"
          required
        />
      </label>
      <Button type="submit" className="w-full sm:w-auto">
        Send Message
      </Button>
    </form>
  );
}

export function TradeApplicationForm() {
  return (
    <form className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        {["Name", "Company", "Email", "Country"].map((field) => (
          <label key={field} className="grid gap-2 text-sm font-semibold text-brown">
            {field}
            <input
              className={inputClass}
              name={field.toLowerCase()}
              type={field === "Email" ? "email" : "text"}
              required
            />
          </label>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-brown">
          Type of business
          <select className={inputClass} name="businessType" required>
            <option>Interior design studio</option>
            <option>Boutique store</option>
            <option>Hotel or hospitality</option>
            <option>Corporate gifting</option>
            <option>Other</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-brown">
          Estimated order volume
          <select className={inputClass} name="volume" required>
            <option>10-25 pieces</option>
            <option>26-75 pieces</option>
            <option>76-150 pieces</option>
            <option>150+ pieces</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-brown">
        Message
        <textarea className="min-h-36 rounded-md border border-soft bg-cream px-4 py-3" name="message" />
      </label>
      <Button type="submit" className="w-full sm:w-auto">
        Apply for Trade Access
      </Button>
    </form>
  );
}
