function getJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(response => response.json())
        .then(data => {
            document.getElementById("setup").innerHTML = data.setup;
            document.getElementById("punchline").innerHTML = data.punchline;
        })
        .catch(error => {
            document.getElementById("setup").innerHTML = "Error fetching joke!";
            console.error(error);
        });
}


