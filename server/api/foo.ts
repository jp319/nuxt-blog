export default defineEventHandler(async () => {
  await new Promise(resolve => setTimeout(resolve, 3000))

  return {
    foo: 'bar',
  }
})
