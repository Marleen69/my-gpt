export async function sendToAI(prompt) {
  const delay = 650 + Math.random() * 400
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        `Получил: “${prompt.slice(0, 180)}”. Я готов помочь с идеями, планами и подсказками.`,
      )
    }, delay)
  })
}

