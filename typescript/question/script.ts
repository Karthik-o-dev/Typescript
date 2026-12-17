const api = "https://opentdb.com/api.php?amount=10";

type results = {
    type: string,
    difficulty: string,
    category: string,
    question: string,
    correct_answer: string,
    incorrect_answers: string[]
}

const getapi = async () => {
    try {
        const res = await fetch(api);
        const response = await res.json();
        return response;
    } catch (err) {
        console.log(err)
    }
}

(async () => {
    const response = await getapi();
    response.results.forEach(() => {

    })
})

