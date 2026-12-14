import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="wordmark" href="/" aria-label="MyNutriFitAI home">
          <Image src="/app-icon.jpg" alt="" width={32} height={32} />
          MyNutriFitAI
        </Link>
        <nav aria-label="Main navigation" className="site-nav">
          <Link href="/#features">App preview</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/support">Support</Link>
        </nav>
      </div>
    </header>
  );
}
