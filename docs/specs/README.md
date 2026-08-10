# Especificações de implementação

Este diretório contém as especificações oficiais do `site-curriculo-johann`.

O repositório foi derivado do `business-site-template`, porém as specs históricas usadas para construir a base foram removidas deste diretório. A arquitetura e as guidelines existentes continuam sendo documentos normativos e devem ser respeitadas pela implementação.

## Precedência

Em caso de divergência, seguir:

1. `docs/ARCHITECTURE.md`;
2. `docs/CODING_GUIDELINES.md`;
3. spec aprovada;
4. documentação técnica correspondente às versões instaladas;
5. convenções existentes no módulo afetado.

## Specs atuais

| Ordem | Spec | Status |
|---:|---|---|
| 1 | [Site-currículo bilíngue de Johann Simon Hoffmann](./01-site-curriculo-johann.md) | Aprovada para implementação |

## Regra de execução

- Ler a spec integralmente antes de editar o projeto.
- Implementar somente o escopo aprovado.
- Não alterar `docs/ARCHITECTURE.md` ou `docs/CODING_GUIDELINES.md` apenas para acomodar a implementação.
- Preservar static-first, TypeScript estrito, Server Components por padrão, CSS Modules e CSS Custom Properties.
- Não adicionar dependências sem necessidade comprovada.
- Executar todas as validações aplicáveis antes de marcar a implementação como concluída.
- Não afirmar que uma validação passou sem executá-la.
