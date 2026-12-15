import { Link } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';

export default function NotFound() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-page px-5 py-32 md:px-10">
        <h1 className="font-display text-5xl md:text-7xl">This page does not exist</h1>
        <p className="mt-5 text-lg text-ink/80">The link may be old, or the project may have been unpublished.</p>
        <Link to="/" className="mt-8 inline-block border border-ink px-5 py-2.5 font-medium hover:bg-ink hover:text-paper">
          Back to the homepage
        </Link>
      </div>
    </PageTransition>
  );
}
