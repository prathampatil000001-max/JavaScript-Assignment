let heading = `<h2>Hello <em style="color:red">Folks</em></h2>`
document.body.innerHTML=heading;

let productCard = `<div style="border:3px solid; width:30vw">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx9-GCnMuAijOmGmKq4GH7PVZa7CMmmpDsLcXk8uxnuQ&s=10"  width=100%>
        <h3 >Product Name :Nike Shoes</h3>
        <p>Price :1000 Rs.</p>
        <button>Add to Cart</button>
    </div>`
    document.body.innerHTML = productCard

  


data.forEach(product => {
    let card = `<div style="border:3px solid; width:30vw">
        <img src="" width=100%>
        <h3>Product Name: ${product.name}</h3>
        <p>Price: ${product.price}</p>
        <button>Add to Cart</button>
    </div>`;

    productCard2 += card;
});

document.body.innerHTML = productCard2;