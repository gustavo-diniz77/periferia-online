import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { seminarios, formatarData } from "@/lib/seminarios";
import sem1 from "@/assets/sem-1.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Acervo de Seminários — registros da turma" },
      { name: "description", content: "Fotos, vídeos, resumos e apresentadores dos seminários dos colegas da universidade." },
      { property: "og:title", content: "Acervo de Seminários" },
      { property: "og:description", content: "Registro da criação e apresentação dos seminários da turma." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [busca, setBusca] = useState("");
  const lista = seminarios.filter((s) =>
    (s.titulo + s.disciplina + s.apresentadores.map((a) => a.nome).join()).toLowerCase().includes(busca.toLowerCase()),
  );
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-xl">Acervo de Seminários</span>
        <span className="text-sm text-muted-foreground">{seminarios.length} registros</span>
      </header>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-6 md:grid-cols-2 md:items-center">
        <div>
          <p className="eyebrow">Arquivo da turma</p>
          <h1 className="mt-3 font-display text-5xl leading-[1.05] md:text-6xl">
            Cada seminário, <em className="text-primary">guardado</em> do rascunho ao palco.
          </h1>
          <p className="mt-5 max-w-md text-muted-foreground">
            Fotos, vídeos, resumo e quem apresentou — tudo em um só lugar para consultar depois.
          </p>
        </div>
        <img src={sem1} alt="Estudante apresentando seminário" width={1280} height={800} className="aspect-[4/3] w-full rounded-sm object-cover shadow-paper" />
      </section>
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl">Seminários</h2>
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por tema, disciplina ou nome…"
              className="w-full max-w-sm rounded-sm border border-input bg-background px-4 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((s) => (
              <Link key={s.id} to="/seminarios/$id" params={{ id: s.id }} className="group block">
                <div className="overflow-hidden rounded-sm">
                  <img src={s.capa} alt={s.titulo} loading="lazy" width={1280} height={800} className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <p className="eyebrow mt-4">{s.disciplina} · {formatarData(s.data)}</p>
                <h3 className="mt-1 font-display text-2xl group-hover:text-primary">{s.titulo}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{s.resumo}</p>
                <p className="mt-3 text-sm">{s.apresentadores.map((a) => a.nome).join(", ")}</p>
              </Link>
            ))}
            {lista.length === 0 && <p className="text-muted-foreground">Nenhum seminário encontrado.</p>}
          </div>
        </div>
      </section>
    </main>
  );
}
