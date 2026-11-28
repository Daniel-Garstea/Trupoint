import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { FadeUp } from "@/components/Reveal";
import { BtnPrimary } from "@/components/Buttons";
import { getArticle, ARTICLES } from "@/data/journal";

export default function Article() {
  const { id } = useParams();
  const article = getArticle(id);

  if (!article) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-cream px-6 pt-20">
        <div className="text-center">
          <h1 className="font-sora text-3xl font-semibold text-ink">Article not found</h1>
          <BtnPrimary to="/journal" testid="article-not-found-back" className="mt-8">
            Back to the journal
          </BtnPrimary>
        </div>
      </section>
    );
  }

  const more = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <article className="bg-cream" data-testid="article-page">
      <header className="mx-auto w-full max-w-[900px] px-6 sm:px-10 pt-36 lg:pt-44 pb-12">
        <FadeUp>
          <Link to="/journal" data-testid="article-back-link" className="group inline-flex items-center gap-2 text-sm font-medium font-poppins text-ink">
            <ArrowLeft size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-x-1" />
            All stories
          </Link>
        </FadeUp>
        <FadeUp delay={0.05}>
          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest font-poppins">
            {article.category} · {article.readTime}
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h1 className="mt-4 font-sora text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-ink">
            {article.title}
          </h1>
        </FadeUp>
      </header>

      <div className="mx-auto w-full max-w-[1100px] px-6 sm:px-10">
        <FadeUp>
          <div className="img-frame">
            <img src={article.image} alt={article.title} className="aspect-[21/10] w-full object-cover" />
          </div>
        </FadeUp>
      </div>

      <div className="mx-auto w-full max-w-[720px] px-6 sm:px-10 py-14 lg:py-20">
        {article.body.map((p, i) => (
          <FadeUp key={i} delay={Math.min(i * 0.05, 0.2)}>
            <p className={`font-poppins leading-[1.85] ${i === 0 ? "text-lg text-ink" : "mt-7 text-base text-ink/80"}`}>
              {p}
            </p>
          </FadeUp>
        ))}
        <FadeUp className="mt-12 border-t border-sand pt-6">
          <p className="text-xs text-muted font-poppins">
            This story is sample editorial content, written for the Trupoint design preview.
          </p>
        </FadeUp>
      </div>

      <section className="mx-auto w-full max-w-[1100px] px-6 sm:px-10 pb-24" data-testid="article-more">
        <FadeUp>
          <h2 className="font-sora text-2xl font-medium tracking-tight text-ink">More from the journal</h2>
        </FadeUp>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {more.map((a, i) => (
            <FadeUp key={a.id} delay={i * 0.08}>
              <Link to={`/journal/${a.id}`} data-testid={`article-more-${a.id}`} className="group block">
                <div className="img-frame">
                  <img src={a.image} alt={a.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest font-poppins">{a.category}</p>
                <h3 className="mt-2 font-sora text-base font-medium leading-snug text-ink group-hover:text-forest transition-colors">{a.title}</h3>
              </Link>
            </FadeUp>
          ))}
        </div>
      </section>
    </article>
  );
}
