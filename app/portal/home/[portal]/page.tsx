import { AdminOverview } from "@/components/admin/overview";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { GraduationCap, BookOpen, ShieldCheck, ArrowRight, CalendarClock, Wallet, MapPin } from "lucide-react";
import { requireAccount } from "@/lib/auth/session";
import { isPortal, canEnterPortal, portalLabels, portalRoles } from "@/lib/auth/portals";
import { roleLabels } from "@/lib/auth/roles";
import { createSupabaseServerClient } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export default async function PortalHome({ params }: { params: Promise<{ portal: string }> }) {
  const { portal } = await params;
  if (!isPortal(portal)) notFound();
  const account = await requireAccount("/login/" + portal);
  if (!canEnterPortal(account.roles, account.status, portal)) redirect("/portal");
  if (portal === "admin") return <AdminOverview />;
  if (portal === "finance") redirect("/portal/finance");
  const academic = account.roles.some(role => ["super_admin", "academic_admin"].includes(role));
  const access = account.roles.some(role => ["super_admin", "system_admin", "auditor"].includes(role));
  const title = <div className="dash-title"><div><span className="eyebrow">{portalLabels[portal]} portal</span><h1>Welcome, {account.fullName}.</h1><p>{account.user.email}</p></div></div>;

  if (portal === "student") {
    const db = await createSupabaseServerClient();
    const [enrolmentsResult, nextSessionResult, invoicesResult] = await Promise.all([
      account.studentNumber ? db.from("enrolments").select("status,courses(name,code)").eq("student_id", account.user.id).order("created_at") : Promise.resolve({ data: null }),
      account.studentNumber ? db.from("class_sessions").select("topic,venue,starts_at,meeting_link,courses(name)").eq("status", "scheduled").gt("starts_at", new Date().toISOString()).order("starts_at").limit(1).maybeSingle() : Promise.resolve({ data: null }),
      account.studentNumber ? db.from("invoices").select("reference,total_amount,balance_amount,status,created_at").eq("student_id", account.user.id).order("created_at", { ascending: false }) : Promise.resolve({ data: null }),
    ]);
    const enrolments = (enrolmentsResult.data ?? []) as unknown as { status: string; courses: { name: string; code: string } | null }[];
    const nextSession = nextSessionResult.data as unknown as { topic: string; venue: string; starts_at: string; meeting_link: string | null; courses: { name: string } | null } | null;
    const invoices = (invoicesResult.data ?? []) as { reference: string; total_amount: number; balance_amount: number; status: string; created_at: string }[];
    const totalBalance = invoices.reduce((sum, invoice) => sum + Number(invoice.balance_amount), 0);
    const totalInvoiced = invoices.reduce((sum, invoice) => sum + Number(invoice.total_amount), 0);
    const paidPercent = totalInvoiced > 0 ? Math.round(((totalInvoiced - totalBalance) / totalInvoiced) * 100) : 0;
    const firstName = account.fullName.split(/\s+/)[0] || account.fullName;
    const nextStart = nextSession ? new Date(nextSession.starts_at) : null;
    return <div className="dash">
      <div className="dash-title"><div><span className="eyebrow">Student portal</span><h1>Welcome, {firstName}</h1><p>{account.user.email}{account.studentNumber ? " · " + account.studentNumber : ""}</p></div>
        <div className="dash-actions"><Link className="btn outline-dark" href="/portal/assignments">Assignments</Link><Link className="btn teal" href="/portal/library">Open library <ArrowRight size={16}/></Link></div>
      </div>
      <div className="highlight-row">
        <section className="next-class" aria-labelledby="next-class-title">
          <span className="glow g1" aria-hidden="true"/><span className="glow g2" aria-hidden="true"/>
          <span className="tag">Next class</span>
          {nextSession && nextStart ? <>
            <h2 id="next-class-title">{nextSession.courses?.name ?? "Class"}</h2>
            <p>{nextSession.topic}</p>
            <ul>
              <li><CalendarClock size={18}/>{nextStart.toLocaleString("en-GB", { timeZone: "Africa/Blantyre", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</li>
              <li><MapPin size={18}/>{nextSession.venue}</li>
            </ul>
            {nextSession.meeting_link && <a className="btn gold" href={nextSession.meeting_link} target="_blank" rel="noreferrer">Join lesson <ArrowRight size={16}/></a>}
          </> : <>
            <h2 id="next-class-title">No upcoming classes</h2>
            <p>Your scheduled classes and meeting links will appear here.</p>
          </>}
        </section>
        <section className="panel balance" aria-labelledby="balance-title">
          <header><h2 id="balance-title">Balance due</h2>{invoices.length > 0 && <span className={totalBalance > 0 ? "badge warn" : "badge ok"}>{totalBalance > 0 ? "Outstanding" : "Paid up"}</span>}</header>
          <strong>MWK {totalBalance.toLocaleString("en-GB")}</strong>
          {invoices.length ? <>
            <small>of MWK {totalInvoiced.toLocaleString("en-GB")} invoiced</small>
            <div className="meter"><em style={{ width: paidPercent + "%" }}/></div>
            <p><span>{invoices.length} invoice{invoices.length === 1 ? "" : "s"}</span><b>{paidPercent}% paid</b></p>
          </> : <small>No invoices yet. Your invoice appears here after enrolment.</small>}
        </section>
      </div>
      <div className="stats">
        <div className="stat green"><i><GraduationCap size={21}/></i><div><span>Student number</span><strong>{account.studentNumber ?? "Pending"}</strong></div></div>
        <div className="stat"><i><BookOpen size={21}/></i><div><span>Enrolled courses</span><strong>{enrolments.length}</strong></div></div>
        <div className="stat gold"><i><ShieldCheck size={21}/></i><div><span>Account status</span><strong>{account.status === "active" ? "Active" : "Pending"}</strong></div></div>
        <div className="stat violet"><i><Wallet size={21}/></i><div><span>Invoices</span><strong>{invoices.length}</strong></div></div>
      </div>
      <div className="dashgrid">
        <div className="panel"><header><h2>Your courses</h2><Link href="/portal/assignments">Assignments</Link></header>
          {enrolments.length ? <ul className="course-list">{enrolments.map((enrolment, index) => <li key={index}><i><BookOpen size={18}/></i><span><small>{enrolment.courses?.code ?? "—"}</small><b>{enrolment.courses?.name ?? "Unknown course"}</b></span><span className="badge ok cap">{enrolment.status.replaceAll("_", " ")}</span></li>)}</ul>
            : <p className="empty">No course registrations yet. <Link href="/portal/applications">Prepare your application</Link> to get started.</p>}
        </div>
        <div className="panel"><header><h2>Billing</h2></header>
          {invoices.length ? <div className="rows">{invoices.map((invoice, index) => <div key={index}><span>{invoice.reference}</span><span>MWK {Number(invoice.total_amount).toLocaleString("en-GB")}</span><span>{invoice.status.replaceAll("_", " ")}</span><span>MWK {Number(invoice.balance_amount).toLocaleString("en-GB")} due</span></div>)}</div>
            : <p className="empty">No invoices yet.</p>}
        </div>
        <div className="panel"><header><h2>Quick actions</h2></header>
          <div className="quick">
            <Link href="/portal/applications"><span>My applications</span><ArrowRight size={16}/></Link>
            <Link href="/portal/assignments"><span>Assignments</span><ArrowRight size={16}/></Link>
            <Link href="/portal/library"><span>Student library</span><ArrowRight size={16}/></Link>
            <Link href="/portal/messages"><span>Messages</span><ArrowRight size={16}/></Link>
            <Link href="/portal/announcements"><span>Announcements</span><ArrowRight size={16}/></Link>
            <Link href="/portal/profile"><span>My profile</span><ArrowRight size={16}/></Link>
          </div>
        </div>
      </div>
    </div>;
  }
  return <div className="dash">{title}
    <div className="dashgrid">
      <div className="panel"><header><h2>Your workspaces</h2></header>
        <div className="workspace-grid">{account.roles.filter(role => portalRoles[portal].includes(role)).map(role => <Link className="account-panel" key={role} href={"/portal/" + role}><h2>{roleLabels[role]}</h2><p>Open your workspace</p></Link>)}</div>
      </div>
      {(academic || access) && <div className="panel"><header><h2>Quick actions</h2></header>
        <div className="quick">
          {academic && <Link href="/portal/academics"><span>Academic configuration</span><ArrowRight size={16}/></Link>}
          {access && <Link href="/portal/staff"><span>Staff access management</span><ArrowRight size={16}/></Link>}
        </div>
      </div>}
    </div>
  </div>;
}
