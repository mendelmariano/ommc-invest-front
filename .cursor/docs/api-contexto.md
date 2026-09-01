# Contexto da API — MMC Invest (Frontend)

Documento de referência para criar e manter **services HTTP** no Angular, alinhado ao backend REST e à estrutura atual do projeto.

Relacionado: [doc-contexto.md](./doc-contexto.md) (visão do produto e pastas).

---

## 1. Configuração base

| Item | Valor |
|------|--------|
| Base URL (dev) | `environment.apiBaseUrl` → `http://localhost:8085` |
| Arquivo | `src/environments/environment.ts` |
| Cliente HTTP | `ApiService` em `src/app/core/services/api.service.ts` |
| Modelos/DTOs | `src/app/core/models/api.models.ts` |
| Services CRUD | `src/app/core/services/*.service.ts` |
| Autenticação | `AuthService` em `src/app/features/auth/services/` (não usa `ApiService`) |

Todas as URLs abaixo são **paths relativos** à `apiBaseUrl` (ex.: `GET /users` → `http://localhost:8085/users`).

O `AuthInterceptor` anexa `Authorization: Bearer <token>` quando houver token no `localStorage`.

---

## 2. Padrão de service (CRUD)

### Regras

1. **Um service por recurso** em `src/app/core/services/`.
2. Injetar apenas `ApiService` — não usar `HttpClient` direto nos services de domínio.
3. `@Injectable({ providedIn: 'root' })` e registrar também no `CoreModule` (padrão atual do projeto).
4. Métodos retornam `Observable<T>`; componentes usam `async` pipe ou `takeUntilDestroyed`.
5. Tipar respostas com DTOs e `Page<T>` de `api.models.ts`.
6. **Nomenclatura**: `get{Recurso}s`, `get{Recurso}ById`, `create{Recurso}`, `update{Recurso}`, `delete{Recurso}`.

### Template

```typescript
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ExemploDTO, Page } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class ExemploService {
  constructor(private apiService: ApiService) {}

  getExemplos(page = 0, size = 10): Observable<Page<ExemploDTO>> {
    return this.apiService.get<Page<ExemploDTO>>('/exemplos', { page, size });
  }

  getExemploById(id: number): Observable<ExemploDTO> {
    return this.apiService.get<ExemploDTO>(`/exemplos/${id}`);
  }

  createExemplo(body: ExemploDTO): Observable<ExemploDTO> {
    return this.apiService.post<ExemploDTO>('/exemplos', body);
  }

  updateExemplo(id: number, body: ExemploDTO): Observable<ExemploDTO> {
    return this.apiService.put<ExemploDTO>(`/exemplos/${id}`, body);
  }

  deleteExemplo(id: number): Observable<void> {
    return this.apiService.delete<void>(`/exemplos/${id}`);
  }
}
```

Para recursos com **ID UUID** (`string`), troque `id: number` por `id: string` (Users, Movements).

### ApiService

| Método | Uso |
|--------|-----|
| `get<T>(path, params?)` | Query params opcionais (`page`, `size`, filtros) |
| `post<T>(path, body)` | Criação |
| `put<T>(path, body)` | Atualização |
| `delete<T>(path)` | Remoção |

Parâmetros `undefined`/`null` são ignorados na montagem de `HttpParams`.

---

## 3. Paginação (Spring Data)

Listagens usam `?page=0&size=10` (base **0**).

Resposta tipada como `Page<T>`:

| Campo | Descrição |
|-------|-----------|
| `content` | Array de itens da página |
| `totalElements` | Total de registros |
| `totalPages` | Total de páginas |
| `number` | Índice da página atual |
| `size` | Tamanho da página |
| `first` / `last` | Primeira / última página |
| `empty` | Página sem itens |

Exemplo no componente:

```typescript
this.movementService.getMovements(0, 20).subscribe(page => {
  this.itens = page.content;
  this.total = page.totalElements;
});
```

---

## 4. Endpoints e services

### Resumo

| Recurso | Path base | Service | ID na URL | Status no projeto |
|---------|-----------|---------|-----------|-------------------|
| Users | `/users` | `UserService` | `string` (UUID) | Implementado |
| Categories | `/categories` | `CategoryService` | `number` | Implementado |
| Movements | `/movements` | `MovementService` | `string` (UUID) | Implementado |
| Patrimonies | `/patrimonies` | `PatrimonyService` | `number` | Implementado |
| Profiles | `/profiles` | `ProfileService` | `number` | Implementado |
| Types | `/types` | `TypeService` | `number` | Implementado |

---

### 4.1 Users — `UserService`

| Método HTTP | Path | Método no service |
|-------------|------|-------------------|
| GET | `/users?page=&size=` | `getUsers(page, size)` |
| GET | `/users/{id}` | `getUserById(id)` |
| POST | `/users` | `createUser(user)` |
| PUT | `/users/{id}` | `updateUser(id, user)` |
| DELETE | `/users/{id}` | `deleteUser(id)` |

**DTO — `UserDTO`**

| Campo | Tipo | Observação |
|-------|------|------------|
| `id` | `string` | UUID |
| `uuid` | `string` | |
| `name` | `string` | |
| `email` | `string` | |
| `whatsapp` | `string?` | Opcional |
| `passwordHash` | `string?` | Envio em cadastro; omitir em listagens |
| `profileId` | `number` | FK → Profile |
| `createdAt` | `string` | ISO date-time (somente leitura na resposta) |
| `updatedAt` | `string` | |

---

### 4.2 Categories — `CategoryService`

| Método HTTP | Path | Método no service |
|-------------|------|-------------------|
| GET | `/categories?page=&size=` | `getCategories(page, size)` |
| GET | `/categories/{id}` | `getCategoryById(id)` |
| POST | `/categories` | `createCategory(category)` |
| PUT | `/categories/{id}` | `updateCategory(id, category)` |
| DELETE | `/categories/{id}` | `deleteCategory(id)` |

**DTO — `CategoryDTO`**

| Campo | Tipo | Observação |
|-------|------|------------|
| `id` | `number` | |
| `name` | `string` | |
| `typeId` | `number` | FK → Type (Receita/Despesa etc.) |
| `createdAt` | `string` | |
| `updatedAt` | `string` | |

---

### 4.3 Movements — `MovementService`

| Método HTTP | Path | Método no service |
|-------------|------|-------------------|
| GET | `/movements?page=&size=` | `getMovements(page, size, options?)` |
| GET | `/movements/{id}` | `getMovementById(id)` |
| POST | `/movements` | `createMovement(movement)` |
| PUT | `/movements/{id}` | `updateMovement(id, movement)` |
| DELETE | `/movements/{id}` | `deleteMovement(id)` |

**Query params extras** (filtros no dashboard / receitas / gastos):

| Param | Tipo | Uso |
|-------|------|-----|
| `startDate` | `string` | Ex.: `2025-01-01` |
| `endDate` | `string` | Ex.: `2025-01-31` |
| `typeId` | `number` | Filtrar por tipo (receita vs despesa) |

Constante no front: `MOVEMENT_TYPE_RECEITA_ID = 1` (ajustar se o backend usar outro ID).

**DTO — `MovementDTO`**

| Campo | Tipo | Observação |
|-------|------|------------|
| `id` | `string` | UUID |
| `userId` | `string` | Usuário dono do lançamento |
| `categoryId` | `number` | FK → Category |
| `typeId` | `number` | FK → Type |
| `description` | `string` | Nome/descrição do lançamento |
| `amount` | `number` | Valor (decimal no backend) |
| `date` | `string` | Data do lançamento |
| `createdAt` | `string` | |
| `updatedAt` | `string` | |

**Domínio:** receitas e gastos do MVP são **movimentos** filtrados por `typeId` e período, não endpoints separados.

---

### 4.4 Patrimonies — `PatrimonyService`

| Método HTTP | Path | Método no service |
|-------------|------|-------------------|
| GET | `/patrimonies?page=&size=` | `getPatrimonies(page, size)` |
| GET | `/patrimonies/{id}` | `getPatrimonyById(id)` |
| POST | `/patrimonies` | `createPatrimony(patrimony)` |
| PUT | `/patrimonies/{id}` | `updatePatrimony(id, patrimony)` |
| DELETE | `/patrimonies/{id}` | `deletePatrimony(id)` |

**DTO — `PatrimonyDTO`**

| Campo | Tipo | Observação |
|-------|------|------------|
| `id` | `number` | |
| `userId` | `string` | |
| `name` | `string` | Nome do ativo |
| `value` | `number` | Valor atual |
| `createdAt` | `string` | |
| `updatedAt` | `string` | |

---

### 4.5 Profiles — `ProfileService`

| Método HTTP | Path | Método no service |
|-------------|------|-------------------|
| GET | `/profiles?page=&size=` | `getProfiles(page, size)` |
| GET | `/profiles/{id}` | `getProfileById(id)` |
| POST | `/profiles` | `createProfile(profile)` |
| PUT | `/profiles/{id}` | `updateProfile(id, profile)` |
| DELETE | `/profiles/{id}` | `deleteProfile(id)` |

**DTO — `ProfileDTO`**: `id`, `name`, `createdAt`, `updatedAt`.

Usado em cadastro de usuário (`UserDTO.profileId`) e resposta de login (`AuthResponse.profileId`).

---

### 4.6 Types — `TypeService`

| Método HTTP | Path | Método no service |
|-------------|------|-------------------|
| GET | `/types?page=&size=` | `getTypes(page, size)` |
| GET | `/types/{id}` | `getTypeById(id)` |
| POST | `/types` | `createType(type)` |
| PUT | `/types/{id}` | `updateType(id, type)` |
| DELETE | `/types/{id}` | `deleteType(id)` |

**DTO — `TypeDTO`**: `id`, `name`, `createdAt`, `updatedAt`.

Classifica categorias e movimentos (ex.: Receita, Despesa).

---

## 5. Autenticação (fora do CRUD)

Não passar por `UserService` para login/cadastro de sessão. Usar `AuthService` + `HttpClient`:

| Método | Path | Body / resposta |
|--------|------|-----------------|
| POST | `/auth/login` | `LoginRequest` → `AuthResponse` |
| POST | `/auth/signup` | `SignupRequest` → `AuthResponse` |
| POST | `/auth/google` | `{ credential: string }` → `AuthResponse` |

**`AuthResponse`**: `token`, `type`, `userId`, `userName`, `userEmail`, `profileId`.

`UserService` (`/users`) é CRUD administrativo/cadastro de entidade usuário; autenticação é outro fluxo.

---

## 6. Relacionamentos entre entidades

```mermaid
erDiagram
    Profile ||--o{ User : profileId
    Type ||--o{ Category : typeId
    Type ||--o{ Movement : typeId
    Category ||--o{ Movement : categoryId
    User ||--o{ Movement : userId
    User ||--o{ Patrimony : userId
```

Fluxos típicos no front:

1. Carregar `Type` e `Category` para selects em formulários de movimento.
2. Criar movimento com `userId` do usuário logado (`AuthService.getCurrentUser()?.userId`).
3. Dashboard: `getMovements` com `startDate`, `endDate` e `typeId` conforme o card (receita/despesa).

---

## 7. Body em POST/PUT

| Situação | Prática |
|----------|---------|
| Criar | Enviar campos obrigatórios do DTO; **omitir** `id`, `createdAt`, `updatedAt` se o backend gerar |
| Atualizar | Enviar objeto completo ou campos alterados (conforme contrato do backend); `id` na URL |
| Campos sensíveis | `passwordHash` só em cadastro; não expor em listagens |
| Datas | Strings ISO (`YYYY-MM-DD` ou date-time conforme API) |

Se o backend passar a exigir DTOs de request distintos (`CreateMovementRequest`), criar interfaces em `api.models.ts` (ex.: `MovementCreateDTO`) e usá-las nos métodos `create*` / `update*`.

---

## 8. Checklist — novo service ou endpoint

- [ ] DTO em `api.models.ts` (ou interface de request separada)
- [ ] Service em `core/services/` seguindo o template da seção 2
- [ ] Provider em `core.module.ts` (se seguir o padrão atual)
- [ ] Path e tipo de `id` (`string` vs `number`) conferidos na tabela da seção 4
- [ ] Listagem com `Page<T>` e defaults `page = 0`, `size = 10`
- [ ] Filtros extras só em `get` via objeto `params` no `ApiService`
- [ ] Componente: `async` pipe ou unsubscribe explícito
- [ ] Não duplicar headers de auth (interceptor centralizado)

---

## 9. Mapeamento feature → API

| Feature Angular | Services principais |
|-----------------|---------------------|
| `features/auth` | `AuthService` |
| `features/dashboard` | `MovementService`, `PatrimonyService` |
| `features/receitas` | `MovementService` (+ `typeId` receita) |
| `features/gastos` | `MovementService` (+ `typeId` despesa) |
| `features/patrimonio` | `PatrimonyService` |
| `features/configuracoes` | `CategoryService`, `TypeService`, `ProfileService`, `UserService` |

---

## 10. Erros HTTP (orientação)

Tratar no componente ou em interceptor global (futuro):

| Status | Significado usual |
|--------|-------------------|
| 400 | Validação — exibir mensagens do body |
| 401 | Não autenticado — redirecionar para login |
| 403 | Sem permissão |
| 404 | Recurso não encontrado |
| 409 | Conflito (ex.: email duplicado) |
| 500 | Erro interno — mensagem genérica |

Formato exato do body de erro depende do backend; alinhar quando houver contrato documentado.

---

*Última revisão: alinhado aos endpoints REST informados e aos services em `src/app/core/services/`.*
