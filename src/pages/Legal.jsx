export function Privacy() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        GAHLOT ASSOCIATES collects only the information you share with us
        directly — such as your name, phone number and documents provided
        for filing purposes. This information is used solely to deliver the
        accounting and tax services you request, and is never sold or
        shared with third parties beyond what is required by law (for
        example, filings submitted to government portals on your behalf).
      </p>
      <p>
        Documents shared over WhatsApp or email are stored securely and
        retained only as long as necessary to complete your engagement and
        meet statutory record-keeping requirements.
      </p>
    </LegalLayout>
  )
}

export function Terms() {
  return (
    <LegalLayout title="Terms of Service">
      <p>
        By engaging GAHLOT ASSOCIATES for tax, accounting, audit or advisory
        services, you agree to provide accurate and complete information and
        documents in a timely manner. Filing deadlines depend on documents
        being received with sufficient time before the statutory due date.
      </p>
      <p>
        Fees for services are communicated prior to engagement. GAHLOT
        ASSOCIATES is not liable for penalties arising from incorrect or
        incomplete information provided by the client, or from delays beyond
        our reasonable control.
      </p>
    </LegalLayout>
  )
}

export function Disclaimer() {
  return (
    <LegalLayout title="Disclaimer">
      <p>
        The content on this website is for general informational purposes
        only and does not constitute professional tax or legal advice.
        Please consult with us directly regarding your specific
        circumstances before acting on any information found here.
      </p>
    </LegalLayout>
  )
}

function LegalLayout({ title, children }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-3xl font-semibold text-ink dark:text-paper">
        {title}
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/75 dark:text-paper/75">
        {children}
      </div>
    </div>
  )
}
