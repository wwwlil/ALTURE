import Link from 'next/link';
import Navigation from './navigation';
import Motion from './motion';
import './phase2.css';
import './phase6.css';
export default function Layout({children}:{children:React.ReactNode}){return <div className="p2"><a className="p3skip" href="#p3main">Skip to content</a><Navigation key="navigation"/><main id="p3main" tabIndex={-1}><Motion/>{children}</main><footer className="p2footer"><Link href="/" className="p2brand">ALTURE</Link><h2>Weight loss, elevated.</h2><nav aria-label="Footer navigation"><Link href="/treatments">Treatments</Link><Link href="/how-it-works">How it works</Link><Link href="/providers">Our providers</Link><Link href="/transparency">Transparency</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of service</Link></nav><p>Educational information only. Clinical services are not available through this demo.</p></footer></div>}
