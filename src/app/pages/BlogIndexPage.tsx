import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BUSINESS } from '../site';
import { POSTS, postPath, formatDate, type Post } from '../posts';
import { TOPICS, MOST_READ, blogInfo, readMinutes } from '../blog';
import { H, T } from '../typeset';

const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
const featured = posts[0];
const mostRead = MOST_READ.map((slug) => {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`MOST_READ names a post that does not exist: ${slug}`);
  return post;
});
const searchText = (p: Post) => [p.h1, p.card, p.description, blogInfo(p).topic].join(' ').toLowerCase();

function Meta({ post }: { post: Post }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 text-[0.82rem] leading-snug text-neutral-600">
      <span className="font-bold text-cyan-700 whitespace-nowrap">{blogInfo(post).topic}</span>
      <time dateTime={post.date} className="whitespace-nowrap">{formatDate(post.date)}</time>
    </div>
  );
}

export function BlogIndexPage() {
  // The page is prerendered unfiltered; the address is read after it loads.
  const [topic, setTopic] = useState('');
  const [query, setQuery] = useState('');
  const listTitle = useRef<HTMLHeadingElement>(null);
  const side = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // Topic and search live in the address (?topic=, ?q=), so a filtered view
  // can be linked to and the back button works.
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.search);
      const asked = params.get('topic') ?? '';
      setTopic((TOPICS as readonly string[]).includes(asked) ? asked : '');
      setQuery(params.get('q') ?? '');
    };
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);

  // Keep the whole sidebar reachable: when it is taller than the window, it
  // sticks by its bottom edge instead of its top.
  useEffect(() => {
    const el = side.current;
    const header = document.querySelector('header');
    if (!el || !header) return;
    const stick = () => {
      el.style.setProperty('--stick', `${Math.min(header.offsetHeight + 24, window.innerHeight - el.offsetHeight - 24)}px`);
      document.documentElement.style.setProperty('--header', `${header.offsetHeight}px`);
    };
    const watch = new ResizeObserver(stick);
    watch.observe(el);
    watch.observe(header);
    window.addEventListener('resize', stick);
    return () => {
      watch.disconnect();
      window.removeEventListener('resize', stick);
    };
  }, []);

  const go = (next: { topic?: string; q?: string }, push: boolean) => {
    const url = new URL(window.location.href);
    for (const [k, v] of Object.entries(next)) {
      if (v.trim()) url.searchParams.set(k, v.trim());
      else url.searchParams.delete(k);
    }
    window.history[push ? 'pushState' : 'replaceState'](null, '', url);
    if (next.topic !== undefined) setTopic(next.topic);
    if (next.q !== undefined) setQuery(next.q);
  };
  // After a pick, bring the top of the list into view if it has scrolled away.
  const toList = () => {
    const el = listTitle.current;
    const top = document.querySelector('header')?.offsetHeight ?? 0;
    if (el && el.getBoundingClientRect().top < top) el.scrollIntoView();
  };
  const pick = (name: string) => (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    go({ topic: name }, true);
    toList();
  };

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = Boolean(topic || words.length);
  const shown = posts.filter((p) =>
    filtered
      ? (!topic || blogInfo(p).topic === topic) && words.every((w) => searchText(p).includes(w))
      : p !== featured,
  );
  const topicLink = (name: string, label: string, count: number) => (
    <li key={label}>
      <a
        href={name ? `/blog/?topic=${encodeURIComponent(name)}` : '/blog/'}
        onClick={pick(name)}
        aria-current={topic === name ? 'true' : undefined}
        className={`flex justify-between gap-4 py-1.5 border-b border-neutral-200 text-[0.97rem] transition-all hover:text-cyan-700 hover:pl-1 ${topic === name ? 'font-bold text-cyan-700' : 'text-neutral-900'}`}
      >
        <span className="whitespace-nowrap">{label}</span>
        <span className="font-normal text-neutral-600 tabular-nums">{count}</span>
      </a>
    </li>
  );

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Header />
      <main>
        <div className="container mx-auto px-4 max-w-7xl pt-10 pb-20 md:pt-14 md:pb-28">
          <nav aria-label="Breadcrumb" className="text-sm text-neutral-600 mb-4">
            <ol className="flex flex-wrap items-center gap-2">
              <li><a href="/" className="hover:text-cyan-700 transition-colors">Home</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-neutral-900">Blog</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Auto Body Tips and Advice</h1>
          <p className="mt-3 mb-9 max-w-3xl text-lg text-neutral-600 leading-relaxed">
            <T>Straight answers about accidents, insurance claims and car repairs in San Francisco, from the team at Consumer Auto Body.</T>
          </p>

          {!filtered && (
            <article className="group grid gap-6 md:grid-cols-[1.15fr_1fr] md:gap-12 md:items-center pb-10 md:pb-14 border-b border-neutral-200">
              <a href={postPath(featured)} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-lg bg-neutral-200">
                <img src={blogInfo(featured).photo} alt="" width={720} height={480} className="w-full aspect-[3/2] object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </a>
              <div>
                <Meta post={featured} />
                <h2 className="mt-3 mb-4 text-3xl lg:text-4xl font-bold leading-tight text-balance">
                  <a href={postPath(featured)} className="hover:text-cyan-700 transition-colors"><H>{featured.h1}</H></a>
                </h2>
                <p className="text-neutral-600 leading-relaxed"><T>{featured.card}</T></p>
                <a href={postPath(featured)} aria-label={`Read the article: ${featured.h1}`} className="group/more mt-5 inline-flex items-center gap-2 border-b-2 border-cyan-500 pb-0.5 font-bold whitespace-nowrap">
                  Read the article
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/more:translate-x-1" />
                </a>
              </div>
            </article>
          )}

          <div className="grid gap-9 pt-9 md:pt-12 min-[960px]:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] min-[960px]:gap-14 min-[960px]:items-start">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 ref={listTitle} id="list-title" className="text-2xl font-bold scroll-mt-[calc(var(--header,150px)+20px)]">
                  {topic || (words.length ? 'Search results' : 'Latest articles')}
                </h2>
                <span role="status" className="text-sm text-neutral-600 whitespace-nowrap">
                  {filtered ? `${shown.length} ${shown.length === 1 ? 'article' : 'articles'}` : ''}
                </span>
              </div>
              <ul aria-labelledby="list-title">
                {shown.map((post) => (
                  <li key={post.slug} className="border-b border-neutral-200">
                    <a href={postPath(post)} className="group grid grid-cols-[6.6rem_1fr] gap-[1.1rem] py-6 items-start sm:grid-cols-[13rem_1fr] sm:gap-[1.6rem] sm:py-7">
                      <span className="block overflow-hidden rounded-lg bg-neutral-200">
                        <img src={blogInfo(post).photo} alt="" width={720} height={480} loading="lazy" className="w-full aspect-[3/2] object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                      </span>
                      <div>
                        <Meta post={post} />
                        <h3 className="mt-1.5 text-[1.2rem] sm:text-[1.4rem] font-bold leading-tight text-balance group-hover:text-cyan-700 transition-colors"><H>{post.h1}</H></h3>
                        <p className="mt-2 text-[0.97rem] text-neutral-600 leading-relaxed"><T narrow>{post.card}</T></p>
                        <span className="mt-2.5 block text-[0.82rem] text-neutral-600">{readMinutes(post)} min read</span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
              {shown.length === 0 && (
                <div className="py-10">
                  <h3 className="text-xl font-bold">No articles match that</h3>
                  <p className="mt-1.5 text-neutral-600">Try a shorter word, such as Muni, estimate or claim.</p>
                  <button
                    type="button"
                    onClick={() => { go({ topic: '', q: '' }, true); input.current?.focus(); }}
                    className="mt-4 rounded-lg border border-neutral-300 px-4 py-2 font-bold hover:border-cyan-600 transition-colors cursor-pointer"
                  >
                    Show all articles
                  </button>
                </div>
              )}
            </div>

            {/* One column on small screens: search and topics come before the list, the rest after it. */}
            <aside ref={side} aria-label="Find an article" className="contents min-[960px]:block min-[960px]:sticky min-[960px]:top-[var(--stick,170px)]">
              <div className="order-first">
                <form role="search" action="/blog/" onSubmit={(e) => { e.preventDefault(); input.current?.blur(); toList(); }} className="relative">
                  <label htmlFor="q" className="sr-only">Search the articles</label>
                  <Search aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-neutral-600 pointer-events-none" />
                  <input
                    ref={input}
                    id="q"
                    name="q"
                    type="search"
                    autoComplete="off"
                    placeholder="Search the articles"
                    value={query}
                    onChange={(e) => go({ q: e.target.value }, false)}
                    className="w-full rounded-lg border border-neutral-500 bg-white py-2.5 pl-10 pr-3 text-base placeholder:text-neutral-600 focus:outline-none focus:border-cyan-700 focus:ring-3 focus:ring-cyan-100"
                  />
                </form>
                <h2 className="mt-5 mb-1 text-lg font-bold">Topics</h2>
                <ul>
                  {topicLink('', 'All articles', posts.length)}
                  {TOPICS.map((t) => topicLink(t, t, posts.filter((p) => blogInfo(p).topic === t).length))}
                </ul>
              </div>
              <div>
                <h2 className="mb-1 text-lg font-bold min-[960px]:mt-5">Most Read</h2>
                <ol>
                  {mostRead.map((post, i) => (
                    <li key={post.slug} className="border-b border-neutral-200 last:border-b-0">
                      <a href={postPath(post)} className="relative block py-[0.42rem] pl-8 text-[0.92rem] font-semibold leading-snug hover:text-cyan-700 transition-colors">
                        <span aria-hidden="true" className="absolute left-0 text-xl leading-none font-bold text-cyan-700">{i + 1}</span>
                        <H>{post.h1}</H>
                      </a>
                    </li>
                  ))}
                </ol>
                <div className="mt-4 rounded-lg bg-neutral-900 p-5">
                  <h2 className="text-xl font-bold text-white">Need a free estimate?</h2>
                  <p className="mt-1 text-[0.95rem] text-neutral-300">Call and tell us what happened.</p>
                  <a href={BUSINESS.phoneHref} className="mt-3 block rounded-lg bg-cyan-500 px-3 py-3 text-center font-bold text-neutral-900 whitespace-nowrap hover:bg-cyan-400 transition-colors">
                    Call {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
