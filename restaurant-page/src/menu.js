const importedImages = {}

function importAll(r) {
    for (const img of r.keys()) {
        importedImages[img] = r(img);
    }
}



importAll(import.meta.webpackContext('./assets', {
    recursive: true,
    regExp: /^\.\/.*$/,
    mode: "sync",
}));

console.log(importedImages);


const menu = {
    "Beverages": {
        "products": [
            {
                "name": "Soda drink",
                "price": 1.20,
                "image": "./menuImages/soda.jpg",
                "description": "An awesome drink for drinking"
            },
            {
                "name": "Orange drink",
                "price": 1.30,
                "image": "./menuImages/orange.jpg",
                "description": "An awesome drink for drinking orange"
            },
            {
                "name": "Water",
                "price": 0.80,
                "image": "./menuImages/water.jpg",
                "description": "H2O btw"
            }
        ]
    },
    "Sides": {
        "products": [
            {
                "name": "Toast and Jam",
                "price": 3.50,
                "image": "./menuImages/toast-jam.jpg",
                "description": "With the world's best bread"
            },
            {
                "name": "Fresh Fruit",
                "price": 1.25,
                "image": "./menuImages/fruit.jpg",
                "description": "Directly from our garden"
            }
        ]
    },
    "Main Dishes": {
        "products": [
            {
                "name": "Tortilla",
                "price": 7.50,
                "image": "./menuImages/tortilla.jpg",
                "description": "With high quality eggs!!"
            },
            {
                "name": "Paella",
                "price": 18.25,
                "image": "./menuImages/paella.jpg",
                "description": "Rice + Seafood = Happiness"
            },
            {
                "name": "Mashed potatoes",
                "price": 6.25,
                "image": "./menuImages/potatoes.jpg",
                "description": "The favorite of our clients"
            }
        ]
    }
}

function renderMenuPage() {
    const menuPage = document.createElement("div");
    menuPage.classList.add("menu-page")

    Object.keys(menu).map((value, index) => {
        const groupContainer = document.createElement("div");
        groupContainer.classList.add("group-container");

        const groupName = document.createElement("h2");
        groupName.textContent = Object.keys(menu)[index];

        const groupItems = document.createElement("div");
        groupItems.classList.add("group-items");


        groupContainer.append(groupName, groupItems);

        Object.values(menu)[index].products.map((item, index) => {
            const menuItem = document.createElement("div");
            menuItem.classList.add('menu-item')

            const itemName = document.createElement("h3");
            itemName.textContent = item.name

            const itemPrice = document.createElement("p");
            itemPrice.textContent = item.price + "$"

            const itemDescription = document.createElement("p");
            itemDescription.textContent = item.description

            const itemImage = document.createElement("img");
            itemImage.src = importedImages[item.image]
            itemImage.classList.add('item-img')
            console.log(importedImages);
            

            menuItem.append(itemName, itemPrice, itemDescription, itemImage);
            groupItems.append(menuItem);
        })

        menuPage.append(groupContainer);
    })

    return menuPage;
};

export default renderMenuPage;