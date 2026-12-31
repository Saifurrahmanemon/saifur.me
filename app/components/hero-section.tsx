'use client';

import { name } from '~/lib/user_details';

const githubLink = 'https://github.com/Saifurrahmanemon';
const linkedInLink = 'https://linkedin.com/in/saifurrahmanemon';
const xLink = 'https://x.com/Saifur_Maker';

function HeroSection() {
  return (
    <section className="mb-16 sm:mb-20">
      <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-primary">
        {name}
      </h1>
      <p className="mt-3 text-lg text-secondary">
        <em>Software Engineer</em>
      </p>
      <div className="flex items-center gap-6 mt-6 text-sm text-secondary">
        <a
          href={xLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors duration-200"
        >
          X
        </a>
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors duration-200"
        >
          GitHub
        </a>
        <a
          href={linkedInLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors duration-200"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}

export default HeroSection;
