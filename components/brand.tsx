import { GraduationCap } from "lucide-react";

/** Summit ScholarsBridge logo: a teal tile with the wordmark beside it. */
export function Brand({ dark = false }: { dark?: boolean }) {
  return <span className={dark ? "brand brand-dark" : "brand"}>
    <span className="brand-mark" aria-hidden="true"><GraduationCap size={22} /></span>
    <span><b>Summit</b><small>ScholarsBridge</small></span>
  </span>;
}
