export default function About() {
  return (
    <section id="about" className="bg-panel">
      <div className="section grid gap-10 md:grid-cols-[1.7fr_1fr] md:gap-16">
        <div>
          <h2 className="section-title">About</h2>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed">
            I work mostly on the parts of a product users never see: payments that reconcile, reports
            that finish, and services that keep running. I care about query performance, sensible
            logging and keeping cloud costs under control, and I can carry a feature through to the
            React or Vue frontend.
          </p>
        </div>
        <dl className="space-y-6">
          <div>
            <dt className="font-semibold">Education</dt>
            <dd className="mt-1 text-muted">
              B.E. Mechanical Engineering, SACS MAVMM Engineering College, Madurai, 2019. CGPA
              8.13/10.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Languages</dt>
            <dd className="mt-1 text-muted">Tamil (native), English (professional)</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
