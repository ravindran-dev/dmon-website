import { PageHead, Section, Ext } from "@/components/ui";
import { DEV, WEB_REPO, meta } from "@/lib/site";
export const metadata = meta("Privacy", "What happens to your data on dmonos.tech and in Dmon.", "/privacy/");
export default function Page() { return <><PageHead title="Privacy" tone="s"><p>Last changed on 24 December 2026.</p></PageHead><Section><div className="prose narrow">
  <h2>This website</h2><p>dmonos.tech is a set of plain files. It sets no cookies and has no analytics, ads or accounts. Fonts and images come from this site. If you close the support line at the top, your browser remembers that. Nothing is sent.</p>
  <p>It is hosted on GitHub Pages. GitHub receives your IP address with every visit and logs it for security. The <Ext href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</Ext> explains how it is handled.</p>
  <h2>Forms</h2><p>The feedback and bug forms work inside your browser. This site does not receive or store what you type. If you continue to GitHub, the text is passed to GitHub, and it becomes public when you submit it there.</p>
  <h2>Contact form</h2><p>When you send a message on the contact page, your name, email address and message go to <Ext href="https://formsubmit.co/privacy.pdf">FormSubmit</Ext>, a separate service that forwards them to our mailbox under its own privacy policy. It also sees your IP address. Nothing is sent until you press Send. If you would rather not use it, write an email instead.</p>
  <h2>Donations</h2><p>UPI payments happen in your own payment app. This site does not see or store them. The developer sees the name and UPI ID that your app shares with a payment.</p>
  <h2>Downloads and links</h2><p>ISO files are hosted on SourceForge, which has its own privacy policy and logs. Other links lead to GitHub and LinkedIn.</p>
  <h2>Email</h2><p>If you write to us, we use your message and address only to answer you. The mailbox is provided by Google.</p>
  <h2>Dmon itself</h2><p>Dmon has no telemetry. Some features connect to the internet when you use them: package updates, the optional Google calendar connection, weather in Clock, and game stores in the Gaming Hub.</p>
  <h2>Questions</h2><p>Write to <Ext href={`mailto:${DEV.email}`}>{DEV.email}</Ext>. The <Ext href={WEB_REPO}>source of this website</Ext> is public.</p></div></Section></>; }
