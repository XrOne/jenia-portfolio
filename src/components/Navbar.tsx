const navItems = [
    ['Work', '#work'],
    ['Process', '#process'],
    ['Products', '#products'],
    ['XR', '#xr'],
    ['About', '#about'],
];

export function Navbar() {
    return (
        <header className="site-header">
            <a className="site-wordmark" href="#top" aria-label="Jenial, back to top">
                JENIAL
            </a>
            <nav className="site-nav" aria-label="Portfolio navigation">
                {navItems.map(([label, href]) => (
                    <a key={href} href={href}>{label}</a>
                ))}
            </nav>
            <a className="site-contact" href="mailto:charles.desgrottes@studioxr.one">
                Contact
            </a>
        </header>
    );
}
