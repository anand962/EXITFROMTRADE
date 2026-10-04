import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container narrow section">
      <h1>Page not found</h1>
      <p>That page does not exist. Try one of these instead:</p>
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/tools">Free tools</Link></li>
        <li><Link href="/guides">Selling guides</Link></li>
      </ul>
    </div>
  );
}
