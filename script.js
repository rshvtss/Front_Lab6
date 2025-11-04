document.getElementById("btn").addEventListener("click", () => {
    fetch("https://randomuser.me/api")
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const user = data.results[0];


            const picture = user.picture.large;
            const country = user.location.country;
            const postcode = user.location.postcode;
            const phone = user.phone;
            const name = user.name.first + " " + user.name.last;

            document.getElementById("user").innerHTML = `
                <img src="${picture}" alt="user photo"><br>
                <b>Country:</b> ${country}<br>
                <b>Postcode:</b> ${postcode}<br>
                <b>Phone:</b> ${phone}<br>
                <b>Name:</b> ${name}
            `;
        })
        .catch(error => console.error("Помилка:", error));
});
