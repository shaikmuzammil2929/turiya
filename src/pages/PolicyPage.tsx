import { useParams } from "react-router-dom";

export function PolicyPage() {
  const { type } = useParams<{ type: string }>();
  const isPrivacy = type === "privacy";

  return (
    <div className="min-h-screen bg-[#0c0703] px-4 py-10 text-[#faf6ed] sm:px-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#e6b34c]/30 bg-[#160e06] p-6 sm:p-10">
        <h1 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
          {isPrivacy
            ? "Privacy Policy"
            : "Terms & Conditions & Refund Policy"}
        </h1>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#d9ccb4]">
          {isPrivacy ? (
            <>
              <p>
                Turiya respects your privacy and protects your personal contact
                and delivery information. We only collect details necessary to
                fulfill your orders and provide customer support.
              </p>
              <p>
                We never sell or rent customer data to third parties. For any
                privacy inquiries, please reach out to support@turiya.in.
              </p>
            </>
          ) : (
            <>
              <p>
                All Turiya products—including Etikoppaka wooden crafts, daily
                groceries, and handloom clothing—undergo strict quality checks
                prior to dispatch.
              </p>
              <p>
                <strong>Refund &amp; Replacement Policy:</strong> If you receive a
                damaged item or experience a quality issue, please contact us
                within 7 days of delivery with photos of the package for an
                immediate replacement or full refund.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
