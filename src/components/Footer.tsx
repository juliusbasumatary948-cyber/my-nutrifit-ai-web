import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <Link href="/" className="wordmark">MyNutriFitAI</Link>
          <nav aria-label="Footer navigation" className="footer-links">
            <Link id="shop" href="/shop">Shop</Link>
            <Link href="/support#contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href="https://www.instagram.com/healthy_it_/">Instagram</a>
          </nav>
        </div>
        <p>For general wellness information. For medical advice, speak with your doctor or a registered dietitian.</p>
        <small>© {new Date().getFullYear()} MyNutriFitAI</small>
      </div>
    </footer>
  );
}
