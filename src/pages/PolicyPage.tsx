import { useParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function PolicyPage() {
  const { type } = useParams<{ type: string }>();
  const { siteSettings } = useStore();
  const isPrivacy = type === "privacy";

  return (
    <div className="min-h-screen bg-[#0c0703] px-4 py-10 text-[#faf6ed] sm:px-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#e6b34c]/30 bg-[#160e06] p-6 sm:p-10">
        <h1 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
          {isPrivacy
            ? "Privacy Policy"
            : "Terms & Conditions & Refund Policy"}
        </h1>
        <div className="mt-5 space-y-4 whitespace-pre-line text-sm leading-relaxed text-[#d9ccb4]">
          {isPrivacy ? (
            <>
              <p>{siteSettings.privacyPolicyText}</p>
              {siteSettings.privacyPolicyFile && (
                <p className="text-xs text-[#f3c861]">
                  Document: {siteSettings.privacyPolicyFile}
                </p>
              )}
            </>
          ) : (
            <>
              <div>
                <h2 className="mb-1 font-bold text-[#f3c861]">
                  Terms &amp; Conditions
                </h2>
                <p>{siteSettings.termsConditionsText}</p>
              </div>
              <div>
                <h2 className="mb-1 font-bold text-[#f3c861]">
                  Refund &amp; Return Policy
                </h2>
                <p>{siteSettings.refundReturnPolicyText}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
