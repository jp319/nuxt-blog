import {useRandomInt} from "~/composables/useRandomInt";

export function useFakeParagraphs(length: number = 10) {
    const paragraphs = ref([''])

    const {number: sentencesPerParagraph} = useRandomInt(3, length)

    paragraphs.value = constructParagraphs(length, sentencesPerParagraph.value)

    function constructParagraphs(numberOfParagraphs: number, sentencesPerParagraph: number) {
        let paragraphs = []
        const lorem = [
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
            'Amet assumenda beatae cumque ea eaque error iusto laborum nisi officia praesentium!',
            'Accusamus eaque eveniet expedita harum illo, molestias reiciendis rerum sed.'
        ];

        for (let i = 0; i < numberOfParagraphs; i++) {
            let sentences = '';
            for (let j = 0; j < sentencesPerParagraph; j++) {
                const {number: randomLorem} = useRandomInt(1, 3)

                sentences = sentences + lorem[randomLorem.value]
            }
            paragraphs.push(sentences)
        }

        return paragraphs
    }

    return {
        paragraphs,
    }
}