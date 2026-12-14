import { getPublicCourses, type PublicCourse } from "@/lib/admissions/public-catalogue";
export const dynamic = "force-dynamic";
import Link from "next/link";
import {
  ArrowRight, BookOpen, CalendarDays, CheckCircle2, ClipboardList, Clock, Library, MapPin,
  MessageSquare, School, ShieldCheck, Users, Video, Wallet,
} from "lucide-react";
import { Brand } from "@/components/brand";

const features = [
  { icon: Users, tone: "teal", title: "Online & face-to-face", text: "Choose the learning mode that fits your timetable: join from home or meet your tutor in person." },
  { icon: Video, tone: "blue", title: "Google Meet classes", text: "Online sessions come with a meeting link in your portal, so you can join from your phone or laptop." },
  { icon: ClipboardList, tone: "violet", title: "Assignments & feedback", text: "Submit work online and see your results once they are reviewed and approved." },
  { icon: Wallet, tone: "gold", title: "Clear fees", text: "Your invoices and balance are always visible in your student portal." },
  { icon: Library, tone: "teal", title: "Digital library", text: "Read course notes and study materials online, whenever you need them." },
  { icon: MessageSquare, tone: "red", title: "Stay in touch", text: "Course announcements and direct messages with your tutors in one place." },
] as const;

const steps = [
  ["Apply online", "Submit your details for free. No password needed to start."],
  ["Choose courses", "Select your level, courses and learning mode."],
  ["Confirm enrolment", "Receive approval, your student number and portal access."],
  ["Start learning", "Join classes, read materials and get support from your tutor."],
] as const;

const courseTones = ["teal", "gold", "blue", "violet"] as const;

function Public({ courses }: { courses: PublicCourse[] }) {
  return <div className="site">
    <header className="top">
      <Link href="/" aria-label="Summit ScholarsBridge home"><Brand /></Link>
      <nav aria-label="Main"><a href="#courses">Courses</a><a href="#process">How it works</a><Link href="/tutors">Our tutors</Link><a href="#contact">Contact</a></nav>
      <div><Link className="link" href="/login/student">Log in</Link><Link className="btn teal" href="/apply">Apply now <ArrowRight size={17} /></Link></div>
    </header>
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="pill"><b>Now enrolling</b>Mzuzu University · Online &amp; face-to-face</span>
          <h1>Tutoring that helps students <em>reach the summit.</em></h1>
          <p>Structured part-time classes for university students, delivered online or face-to-face by experienced tutors, with your classes, coursework and fees in one student portal.</p>
          <div className="actions"><Link className="btn teal" href="/apply">Start application <ArrowRight size={17} /></Link><a className="btn ghost-btn" href="#courses">Explore courses</a></div>
          <small><ShieldCheck size={18} /> No password needed to apply. Course enrolment and payments follow admission.</small>
        </div>
        <aside className="hero-visual" aria-hidden="true">
          <span className="glow g1" /><span className="glow g2" /><span className="glow g3" />
          <div className="preview p1">
            <div className="preview-head"><i className="tone-blue"><Video size={20} /></i><span><em>Next class · Online</em><b>Your course session</b></span></div>
            <p><Clock size={16} /> Today · Google Meet</p>
            <span className="btn teal">Join Google Meet <ArrowRight size={16} /></span>
          </div>
          <div className="preview p2">
            <div className="preview-row"><b>Assignment</b><span className="badge warn">Due Friday</span></div>
            <div className="meter"><em style={{ width: "72%" }} /></div>
            <div className="preview-row"><small>Submitted online</small><small className="strong">72%</small></div>
          </div>
          <div className="preview p3">
            <i className="tone-teal"><CheckCircle2 size={22} /></i>
            <span><em>Student portal</em><b>Classes, work &amp; fees</b><small>All in one place</small></span>
          </div>
        </aside>
      </section>

      <section className="trust-wrap" aria-label="At a glance">
        <div className="trust">
          <div><School /><b>Mzuzu University</b><span>Initial institution</span></div>
          <div><Users /><b>Experienced tutors</b><span>Guided support</span></div>
          <div><CalendarDays /><b>Flexible learning</b><span>Two study modes</span></div>
          <div><ShieldCheck /><b>Secure payments</b><span>PayChangu</span></div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="heading center"><span className="eyebrow">Why Summit</span><h2>Everything you need to succeed, in one place</h2><p>From your first application to your final result, Summit keeps classes, coursework and fees organised for students and tutors.</p></div>
        <div className="feature-grid">{features.map(f => { const Icon = f.icon; return <article key={f.title}><i className={"tone-" + f.tone}><Icon size={24} /></i><h3>{f.title}</h3><p>{f.text}</p></article>; })}</div>
      </section>

      <section className="section process" id="process">
        <div className="heading center"><span className="eyebrow">How it works</span><h2>From application to your first class in four steps</h2></div>
        <ol className="steps">{steps.map(([title, text], i) => <li key={title}><div><b>{i + 1}</b>{i < steps.length - 1 && <span />}</div><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="section" id="courses">
        <div className="heading"><div><span className="eyebrow">Level 1</span><h2>Build a stronger foundation</h2></div><p>Choose one or more courses and study in the mode that works for you.</p></div>
        {courses.length === 0 && <p>Course information is temporarily unavailable. Please contact admissions.</p>}
        <div className="course-grid">{courses.map((c, i) => <article key={c.id}>
          <div className={"course-banner tone-" + courseTones[i % courseTones.length]}><i><BookOpen size={26} /></i><span className="badge ok">Online &amp; face-to-face</span></div>
          <div className="course-body">
            <span>Level {c.level}{c.university ? " · " + c.university : ""}</span>
            <h3>{c.name}</h3>
            <p>{c.description}</p>
            <Link className="course-link" href={"/courses/" + c.id}>View course <ArrowRight size={15} /></Link>
          </div>
        </article>)}</div>
      </section>

      <section className="cta" id="apply">
        <span className="glow" aria-hidden="true" />
        <div><span className="eyebrow">Start your journey</span><h2>Ready to strengthen your semester?</h2><p>Apply with just your email and get ready for online or face-to-face learning.</p></div>
        <div className="cta-actions"><Link className="btn gold" href="/apply">Start application <ArrowRight size={17} /></Link><Link className="btn white-btn" href="/login/student">Log in</Link></div>
      </section>
    </main>
    <footer id="contact">
      <div className="footer-brand"><Brand /><p>Independent academic support for university students in Malawi, starting with Mzuzu University.</p></div>
      <div><b>Visit us</b><p><MapPin size={16} /> St. Augustine Hall, next to St. Augustine Catholic Church</p></div>
      <div><b>Contact</b><p>0989 127 308 / 0998 878 269</p><p>summitscholarsbridge@gmail.com</p></div>
      <small>© {new Date().getFullYear()} Summit ScholarsBridge Academic Solutions</small>
    </footer>
  </div>;
}

export default async function Page() { return <Public courses={await getPublicCourses()} />; }
