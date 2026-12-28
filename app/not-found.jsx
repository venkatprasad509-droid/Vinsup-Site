import Link from "next/link";

export const metadata = { title: "Page not found | Vinsup Skill Academy" };

export default function NotFound() {
  return (
    <section style={{ minHeight: "60vh", padding: "140px 20px 60px", textAlign: "center" }}>
      <h1>Page not found</h1>
      <p style={{ margin: "12px 0 24px" }}>The page you are looking for does not exist.</p>
      <Link href="/">Go to the home page</Link>
    </section>
  );
}
