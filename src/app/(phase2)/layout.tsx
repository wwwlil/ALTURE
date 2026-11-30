import Link from 'next/link';
import Navigation from './navigation';
import Motion from './motion';
import './phase2.css';
export default function Layout({children}:{children:React.ReactNode}){return <div className="p2"><a className="p3skip" href="#p3main">Skip to content</a><Navigation key="navigation"/><main id="p3main" tabIndex={-1}><Motion/>{children}</main><footer className="p2footer"><Link href="/" className="p2brand">ALTURE</Link><h2>Your years, elevated.</h2><nav><Link href="/wellness">Wellness</Link><Link href="/about">About</Link><Link href="/faq">FAQ</Link><Link href="/portal">Portal</Link></nav><p>Educational information only. Clinical services are not available through this demo.</p></footer></div>}
