export function InquiryForm({ compact = false }: { compact?: boolean }) {
  return (
    <form className={compact ? "inquiry-form compact" : "inquiry-form"}>
      <label>
        Name
        <input name="name" placeholder="Your name" />
      </label>
      <label>
        Email
        <input name="email" type="email" placeholder="name@company.com" />
      </label>
      <label>
        Country
        <input name="country" placeholder="United States" />
      </label>
      <label>
        WhatsApp
        <input name="whatsapp" placeholder="+1 ..." />
      </label>
      <label className="full">
        Product Requirement
        <input name="requirement" placeholder="Aluminum die casting parts, drawing available..." />
      </label>
      <label className="full">
        Drawing / File Upload
        <input name="file" type="file" />
      </label>
      <label className="full">
        Message
        <textarea name="message" placeholder="Material, quantity, surface finish, delivery market..." rows={compact ? 4 : 5} />
      </label>
      <button type="button">Send Inquiry</button>
    </form>
  );
}
