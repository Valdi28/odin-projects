const contactInfo = {
    "John Doe": {
        role: "Chief",
        phone: "123 456 789",
        email: "john@doe.com"
    },
    "Jane Doe": {
        role: "Manager",
        phone: "123 456 789",
        email: "jane@doe.com"
    },
    "J. Doe": {
        role: "Waiter",
        phone: "123 123 123",
        email: "j@doe.com"
    }
}

function renderContactPage() {
    const contactPage = document.createElement("div");
    contactPage.classList.add("contact-page");

    Object.values(contactInfo).map((person, index) => {
        console.log(person);
        
        const personContainer = document.createElement("div");
        personContainer.classList.add("person");

        const personName = document.createElement("h2");
        personName.textContent = Object.keys(contactInfo)[index];

        const personRole = document.createElement("p");
        personRole.textContent = person.role;

        const personPhone = document.createElement("p");
        personPhone.textContent = person.phone;

        const personEmail = document.createElement("p");
        personEmail.textContent = person.email


        personContainer.append(personName, personRole, personPhone, personEmail);

        contactPage.append(personContainer);
    })

    

    return contactPage;
}

export default renderContactPage;