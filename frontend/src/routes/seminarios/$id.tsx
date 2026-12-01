import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { seminarios, formatarData } from "@/lib/seminarios";

export const Route = createFileRoute("/seminarios/$id")({
  loader: ({ params }) => {
    const s = seminarios.find((x) => x.id === params.id);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.titulo ?? "Seminário"} — Acervo de Seminários` },
      { name: "description", content: loaderData?.resumo ?? "" },
      { property: "og:title", content: loaderData?.titulo ?? "Seminário" },
      { property: "og:description", content: loaderData?.resumo ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Detalhe,
});

function Detalhe() {
  const s = Route.useLoaderData();
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-8">
      <Link to="/" className="text-sm text-muted-foreground hover:text-primary">← Voltar ao acervo</Link>
      <p className="eyebrow mt-8">{s.disciplina} · {formatarData(s.data)}</p>
      <h1 className="mt-2 font-display text-5xl leading-tight">{s.titulo}</h1>
      <img src={s.capa} alt={s.titulo} width={1280} height={800} className="mt-8 aspect-[16/8] w-full rounded-sm object-cover shadow-paper" />
      <div className="mt-12 grid gap-12 md:grid-cols-[2fr_1fr]">
        <section>
          <h2 className="eyebrow">Resumo</h2>
          <p className="mt-3 text-lg leading-relaxed">{s.resumo}</p>
        </section>
        <aside>
          <h2 className="eyebrow">Apresentadores</h2>
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {s.apresentadores.map((a) => (
              <li key={a.nome} className="py-3">
                <p className="font-display text-lg">{a.nome}</p>
                <p className="text-sm text-muted-foreground">{a.curso} · {a.idade} anos</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <section className="mt-14">
        <h2 className="eyebrow">Fotos e vídeos</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {s.midias.map((m, i) => (
            <figure key={i}>
              {m.tipo === "foto" ? (
                <img src={m.src} alt={m.legenda} loading="lazy" width={1280} height={800} className="aspect-[16/10] w-full rounded-sm object-cover" />
              ) : (
                <video src={m.src} controls className="aspect-[16/10] w-full rounded-sm bg-muted object-cover" />
              )}
              <figcaption className="mt-2 text-sm text-muted-foreground">{m.legenda}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
