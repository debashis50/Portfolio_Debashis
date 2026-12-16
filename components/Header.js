
import Link from "next/link";
import "./Header.css";

export default function Header() {
    return (
        <header className="header">

            <div className="logo">
                    Debashis Kumar Das<span>.</span>
                
            </div>

            <nav>
                <Link href="/">Home</Link>
                <Link href="/#experience">Experience</Link>
                <Link href="/skills">Skills</Link>
                <Link href="/projects">Projects</Link>
                <Link href="/education">Education</Link>
                <Link href="/certifications">Certifications</Link>
                <Link href="/contact">Contact</Link>
            </nav>

        </header>
    );
}
