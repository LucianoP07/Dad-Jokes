const API_URL = "https://icanhazdadjoke.com/"

export async function fetchRandomJoke(signal) {
    const response = await fetch(API_URL, {
        signal,
        headers: {
            Accept: "application/json",
            "User-Agent": "dad-jokes (https://github.com/LucianoP07/dad-jokes)"
       
        },
    })
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data.joke;
}