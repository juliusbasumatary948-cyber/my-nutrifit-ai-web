import Image from "next/image";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="wrap hero">
      <div className="hero-copy">
        <h1>Meal planning<br />for <em>real life.</em></h1>
        <p>Plan your meals, keep a food log, and make room for movement. Explore a day with MyNutriFitAI.</p>
        <a className="primary-link" href="#features">Try the app preview <ArrowDown size={17} /></a>
      </div>
      <figure className="hero-photo">
        <Image src="/meal-lunch.jpg" alt="A plate of melon, grapes and walnuts in afternoon light" fill preload sizes="(max-width: 720px) 92vw, 52vw" />
      </figure>
    </section>
  );
}
