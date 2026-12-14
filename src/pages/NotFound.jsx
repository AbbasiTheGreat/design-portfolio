import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ivory-50 pt-32">
      <div className="container-site text-center">
        <p className="eyebrow justify-center text-charcoal/60">404</p>
        <h1 className="heading-xl mt-8 text-charcoal">Page not found</h1>
        <Link to="/" className="btn btn-dark mt-12"><span>Back to Home</span></Link>
      </div>
    </section>
  );
}
