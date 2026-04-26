# Tasks API Node.js

API REST em Node.js para gerenciamento de tarefas com CRUD completo e importação em massa via CSV usando `csv-parse`.

## Requisitos

- Node.js 18 ou superior
- npm

## Como instalar

```bash
npm install
```

## Como rodar o servidor

```bash
npm run dev
```

Servidor:

```bash
http://localhost:3333
```

## Rotas

### Criar tarefa

```http
POST /tasks
```

Body:

```json
{
  "title": "Task 01",
  "description": "Descrição da Task 01"
}
```

### Listar tarefas

```http
GET /tasks
```

Com filtro:

```http
GET /tasks?search=Task
```

### Atualizar tarefa

```http
PUT /tasks/:id
```

Body:

```json
{
  "title": "Novo título",
  "description": "Nova descrição"
}
```

### Deletar tarefa

```http
DELETE /tasks/:id
```

### Marcar/desmarcar como concluída

```http
PATCH /tasks/:id/complete
```

## Importar CSV

Com o servidor rodando, execute:

```bash
npm run import:csv
```

O arquivo usado é `tasks.csv`.

Formato esperado:

```csv
title,description
Task 01,Descrição da Task 01
Task 02,Descrição da Task 02
```

## Observação

O enunciado menciona `PATCH /tasks/:id/completea`, mas este projeto usa `PATCH /tasks/:id/complete`, que é o padrão correto para a funcionalidade.
