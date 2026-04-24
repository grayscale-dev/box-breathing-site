export default function PrivacyPolicyPage() {
  const effectiveDate = 'April 24, 2026';

  return (
    <main className="container">
      <h1>Privacy Policy</h1>
      <p className="meta">Box Breathing</p>
      <p className="meta">Effective date: {effectiveDate}</p>

      <section>
        <h2>Overview</h2>
        <p>
          Box Breathing is designed to work without accounts, ads, or analytics.
          We do not collect personal information from you through the app.
        </p>
      </section>

      <section>
        <h2>Data Collection</h2>
        <p>We do not collect, store, or sell personal data.</p>
      </section>

      <section>
        <h2>Tracking and Analytics</h2>
        <p>We do not use third-party analytics, tracking SDKs, or advertising identifiers.</p>
      </section>

      <section>
        <h2>Local Data</h2>
        <p>
          The app may store basic session state locally on your device (and in the app group used
          by widgets) so features like countdown/start state work correctly. This data stays on
          your device and is not sent to external servers.
        </p>
      </section>

      <section>
        <h2>Third-Party Services</h2>
        <p>The app does not rely on external backend services for core functionality.</p>
      </section>

      <section>
        <h2>Children&apos;s Privacy</h2>
        <p>
          Because no personal information is collected, there is no intentional collection of
          children&apos;s personal data.
        </p>
      </section>

      <section>
        <h2>Changes to This Policy</h2>
        <p>
          We may update this policy from time to time. If we make changes, we will update the
          effective date on this page.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          For privacy questions, contact: <a href="mailto:privacy@grayscale.dev">privacy@grayscale.dev</a>
        </p>
      </section>
    </main>
  );
}
