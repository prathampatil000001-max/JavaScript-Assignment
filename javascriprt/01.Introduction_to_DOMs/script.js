fetch("data.json")
.then(response => response.json())
.then(data => {

    let container = document.getElementById("container");

    data.forEach(user => {

        container.innerHTML += `
            <div>
                <img src="${user.img}" width="100">
                <h2>${user.name}</h2>
                <p>Age: ${user.age}</p>
                <p>Contact: ${user.contact}</p>
                <hr>
            </div>
        `;

    });

})
.catch(error => console.log(error));