import { LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("/privacy", "Privacy Policy", `What ${site.name} collects and why.`);

// A minimal starting point. Replace it with a policy that matches what your site and product actually do.
export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        If you join the waitlist, {site.company} keeps your email address to tell you when you can get in. Nothing else on this website collects
        personal data, sets cookies or loads third-party scripts.
      </p>
      <p>
        To have your email deleted, write to <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
