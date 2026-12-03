import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footline">
          <span>© {new Date().getFullYear()} Gaurang Joshi</span>
          <div><a href="https://github.com/Gaurang-joshi16">GitHub</a><a href="https://linkedin.com/in/gaurang-joshi-92a68b217">LinkedIn</a><a href="https://instagram.com/_gaurangj">Instagram</a><Link href="/contact">Contact</Link><Link href="/#content">Home</Link></div>
        </div>
      </div>
    </footer>
  );
}
