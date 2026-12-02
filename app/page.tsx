import { Portfolio } from "@/app/portfolio";

// The project list lives in app/portfolio.tsx, shared with app/[slug]/page.tsx.
export default function Home() {
  return <Portfolio />;
}
