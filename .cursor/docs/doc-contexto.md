# Plano de Contexto do Projeto — MMC Invest

---

# 1. Nome do Projeto

**MMC Invest**

---

# 2. Visão Geral do Projeto

O **MMC Invest** será uma aplicação web moderna de controle financeiro pessoal, criada para ajudar usuários a organizarem suas finanças, acompanharem gastos, receitas e evolução patrimonial de forma simples, visual e eficiente.

O sistema permitirá registrar entradas financeiras, despesas, patrimônio acumulado e acompanhar a evolução mensal do patrimônio líquido.

A proposta principal é transformar dados financeiros em clareza e tomada de decisão.

---

# 3. Problemas que o Produto Resolve

Grande parte das pessoas enfrenta dificuldades como:

- Falta de controle dos gastos mensais
- Não saber para onde o dinheiro está indo
- Dificuldade em acompanhar evolução patrimonial
- Falta de visão clara entre receitas x despesas
- Ausência de metas financeiras organizadas
- Falta de histórico financeiro confiável
- Uso de planilhas complexas ou desatualizadas

O **MMC Invest** resolve isso centralizando tudo em um único sistema.

---

# 4. Público-Alvo

## Primário

- Jovens adultos (20 a 40 anos)
- Trabalhadores CLT
- Autônomos
- Profissionais liberais
- Casais organizando finanças
- Pessoas que desejam enriquecer com disciplina financeira

## Secundário

- Investidores iniciantes
- Pessoas endividadas buscando reorganização
- Usuários de planilhas financeiras

---

# 5. Objetivos do Produto

## Objetivo Principal

Criar uma plataforma intuitiva para gestão financeira pessoal e patrimonial.

## Objetivos Específicos

- Controlar receitas mensais
- Controlar gastos mensais
- Visualizar saldo real
- Acompanhar patrimônio líquido
- Organizar categorias de despesas
- Criar disciplina financeira
- Facilitar decisões de investimento
- Mostrar evolução ao longo do tempo

---

# 6. Proposta de Valor

Ao invés de apenas registrar gastos, o **MMC Invest** mostrará ao usuário:

- Quanto sobra por mês
- Quanto cresce seu patrimônio
- Quanto está sendo desperdiçado
- Tendência futura financeira
- Evolução histórica real

---

# 7. Funcionalidades Principais (MVP)

## 7.1 Onboarding Inicial

Tela inicial com opções:

- Entrar
- Criar conta
- Conhecer plataforma

---

## 7.2 Autenticação

- Cadastro com email e senha
- Login seguro
- Login com Gmail
- Recuperação de senha
- Logout
- Sessão autenticada

---

## 7.3 Dashboard Financeiro

Painel principal contendo:

- Receita total do período
- Gasto total do período
- Saldo do período
- Patrimônio total
- Evolução percentual mensal
- Gráficos financeiros

---

## 7.4 Controle de Receitas

Cadastro de receitas:

- Nome
- Valor
- Data
- Tipo
- Categoria
- Recorrente ou única

Exemplos:

- Salário
- Freelance
- Dividendos
- Aluguel recebido

Filtros:

- Data inicial/final
- Mês
- Ano
- Categoria

---

## 7.5 Controle de Gastos

Cadastro de despesas:

- Nome
- Valor
- Data
- Categoria
- Tipo
- Fixa ou variável

Categorias:

- Moradia
- Alimentação
- Transporte
- Saúde
- Lazer
- Educação
- Assinaturas
- Imprevistos

Filtros:

- Período
- Categoria
- Tipo

---

## 7.6 Gestão Patrimonial

Cadastro de patrimônio:

- Conta corrente
- Poupança
- Ações
- Fundos
- Criptoativos
- Imóveis
- Veículos
- Reserva de emergência

Campos:

- Nome do ativo
- Valor atual
- Valor inicial
- Data de atualização
- Tipo de patrimônio

---

## 7.7 Histórico Patrimonial

Visualização de:

- Crescimento mensal
- Evolução anual
- Comparativos
- Gráfico de patrimônio

---

# 8. Funcionalidades Futuras (Nice to Have)

- Metas financeiras
- Controle de dívidas
- Simulador de aposentadoria
- Exportar PDF
- Exportar Excel
- Integração bancária
- Open Finance
- Notificações
- App mobile
- Multi idioma
- IA sugerindo economia
- Score financeiro pessoal

---

# 9. Requisitos Técnicos

## Frontend

- :contentReference[oaicite:0]{index=0} 16+
- TypeScript
- RxJS
- Angular Material ou PrimeNG
- SCSS
- Responsive Design

## Backend

- :contentReference[oaicite:1]{index=1}
- Java 17+
- Spring Security
- JWT
- JPA / Hibernate

## Banco de Dados

- :contentReference[oaicite:2]{index=2}

## Deploy

- Frontend: Vercel / Netlify / Firebase
- Backend: Railway / Render / AWS

---

# 10. Requisitos Não Funcionais

- Segurança de dados
- Senhas criptografadas
- Boa performance
- Interface intuitiva
- Responsividade mobile/tablet/desktop
- Código escalável
- Fácil manutenção
- Logs de erros
- Backup futuro

---

# 11. Estrutura Moderna Angular (Pastas)

```bash
src/
 ├── app/
 │   ├── core/
 │   │   ├── guards/
 │   │   ├── interceptors/
 │   │   ├── services/
 │   │   └── models/
 │   │
 │   ├── shared/
 │   │   ├── components/
 │   │   ├── pipes/
 │   │   ├── directives/
 │   │   └── utils/
 │   │
 │   ├── features/
 │   │   ├── auth/
 │   │   ├── dashboard/
 │   │   ├── receitas/
 │   │   ├── gastos/
 │   │   ├── patrimonio/
 │   │   └── configuracoes/
 │   │
 │   ├── layout/
 │   │   ├── navbar/
 │   │   ├── sidebar/
 │   │   └── footer/
 │   │
 │   └── app.routes.ts
 │
 └── assets/