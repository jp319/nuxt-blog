export function useRandomInt(min: number, max: number) {
    const number = ref(min)

    const seed = Math.ceil(Math.random() * (max - min)) + min
    number.value = max % seed

    return {
        number,
    }
}