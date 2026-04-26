import fs from 'node:fs'
import { parse } from 'csv-parse'

const csvPath = new URL('./tasks.csv', import.meta.url)
const apiUrl = 'http://localhost:3333/tasks'

async function importCSV() {
  const parser = fs
    .createReadStream(csvPath)
    .pipe(parse({
      columns: true,
      skip_empty_lines: true,
      trim: true
    }))

  for await (const record of parser) {
    const { title, description } = record

    if (!title || !description) {
      console.log('Linha ignorada por falta de title ou description:', record)
      continue
    }

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, description })
    })

    const data = await response.json()

    if (response.ok) {
      console.log(`Tarefa importada: ${data.title}`)
    } else {
      console.log('Erro ao importar tarefa:', data)
    }
  }
}

importCSV()
