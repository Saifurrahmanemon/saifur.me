/* eslint-disable react/no-unescaped-entities */
import Link from 'next/link';
import { getAllWritingsViews } from '~/lib/views';
import { getSortedWritings } from '~/lib/writings';
import { formatDate, formatNumber } from '../utils';
import HeroSection from './components/hero-section';
import { EyeIcon } from './components/static-icons';

const ReachMe = () => {
  return (
    <section className="mt-20 text-sm text-secondary">
      <p>
        Reach me at{' '}
        <a
          href="mailto:saifemon789@gmail.com"
          className="underline underline-offset-4 hover:text-primary transition-colors"
        >
          saifemon789@gmail.com
        </a>
      </p>
    </section>
  );
};

const About = () => {
  return (
    <section className="space-y-5 text-lg leading-relaxed text-secondary max-w-xl">
      <p>
        Crafting software that feels inevitable.
      </p>
      <p>
        A practice of care—turning raw ideas into tools that quietly earn their place.
      </p>
      <p>
        Elsewhere: the depth of books, the clarity of open roads.
      </p>
    </section>
  );
};

const RecentWritings = async () => {
  const recent = getSortedWritings()?.slice(0, 2);

  if (recent.length === 0) {
    return <p className="text-primary">No Writings Found</p>;
  }

  const getViews = await getAllWritingsViews(recent);

  return (
    <section className="mt-16 text-secondary">
      <p className="mb-4 text-sm uppercase tracking-wider text-secondary/70">
        Recent Writings
      </p>
      <div className="space-y-1">
        {recent.map((writing) => (
          <Link href={`/writing/${writing.slug}`} key={writing.slug}>
            <div className="group py-3 -mx-2 px-2 rounded-md transition-colors hover:bg-primary/5">
              <span className="text-primary group-hover:underline underline-offset-4">
                {writing.metadata.title}
              </span>
              <div className="flex items-center gap-3 mt-1 text-xs text-secondary/80">
                <span>{formatDate(writing.metadata.publishedAt)}</span>
                <span className="flex items-center gap-1">
                  <EyeIcon />
                  {formatNumber(writing.slug, getViews, {
                    notation: 'compact'
                  })}{' '}
                  views
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <main className="px-4 sm:px-0">
      <HeroSection />
      <About />
      <RecentWritings />
      <ReachMe />
    </main>
  );
};

export default Page;
