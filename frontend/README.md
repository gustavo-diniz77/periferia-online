# Acervo de Seminários

Aplicativo em React, TanStack Start e Tailwind CSS para consultar os seminários da turma.

## Executar no Windows

Com as dependências instaladas, abra `executar.cmd` na raiz do repositório. No PowerShell, rode `.\executar.cmd`. O comando usa o Node.js e o Bun portáteis de `frontend/.tools.local` quando disponíveis.

Abra o endereço exibido no terminal. A porta padrão é `5173`.

## Instalar as dependências

Use Node.js 24 e Bun. Na raiz do repositório, execute os comandos abaixo.

```powershell
Set-Location frontend
if (Test-Path -LiteralPath .tools.local) {
  $env:Path = "$(Resolve-Path -LiteralPath .tools.local);$env:Path"
}
bun install --frozen-lockfile
bun run dev
```

## Teste e build

Na pasta `frontend`, execute `bun run test` para testar as rotas. Use `bun run build` para gerar a versão de produção e `bun run preview` para executá-la localmente.
