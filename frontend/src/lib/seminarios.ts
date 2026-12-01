import sem1 from "@/assets/sem-1.jpg";
import sem2 from "@/assets/sem-2.jpg";
import sem3 from "@/assets/sem-3.jpg";

export type Apresentador = { nome: string; curso: string; idade: number };
export type Midia = { tipo: "foto" | "video"; src: string; legenda: string };
export type Seminario = {
  id: string;
  titulo: string;
  disciplina: string;
  data: string;
  resumo: string;
  capa: string;
  apresentadores: Apresentador[];
  midias: Midia[];
};

export const seminarios: Seminario[] = [
  {
    id: "saude-mental-universitaria",
    titulo: "Saúde mental na vida universitária",
    disciplina: "Psicologia Social",
    data: "2026-10-14",
    resumo:
      "Panorama sobre ansiedade e esgotamento entre estudantes, com dados recentes e propostas de redes de apoio dentro do campus.",
    capa: sem1,
    apresentadores: [
      { nome: "Marina Alves", curso: "Psicologia", idade: 21 },
      { nome: "Lucas Prado", curso: "Psicologia", idade: 22 },
    ],
    midias: [
      { tipo: "foto", src: sem1, legenda: "Abertura da apresentação" },
      { tipo: "foto", src: sem2, legenda: "Ensaio na biblioteca" },
      { tipo: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4", legenda: "Trecho gravado" },
    ],
  },
  {
    id: "politica-global",
    titulo: "Relações internacionais no século XXI",
    disciplina: "Ciência Política",
    data: "2026-09-30",
    resumo:
      "Discussão sobre a nova ordem multipolar, o papel dos blocos econômicos e os desafios diplomáticos atuais.",
    capa: sem2,
    apresentadores: [
      { nome: "Ana Ribeiro", curso: "Relações Internacionais", idade: 23 },
      { nome: "Pedro Costa", curso: "Relações Internacionais", idade: 20 },
      { nome: "Júlia Tanaka", curso: "Direito", idade: 22 },
    ],
    midias: [{ tipo: "foto", src: sem2, legenda: "Preparação do grupo" }],
  },
  {
    id: "metodos-pesquisa",
    titulo: "Métodos de pesquisa aplicados",
    disciplina: "Metodologia Científica",
    data: "2026-11-05",
    resumo:
      "Como escolher entre entrevistas, questionários e estudos de caso, com exemplos de análise de dados reais.",
    capa: sem3,
    apresentadores: [{ nome: "Beatriz Lima", curso: "Sociologia", idade: 24 }],
    midias: [
      { tipo: "foto", src: sem3, legenda: "Explicando a pergunta de pesquisa" },
      { tipo: "foto", src: sem1, legenda: "Turma durante a apresentação" },
    ],
  },
];

export const formatarData = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
