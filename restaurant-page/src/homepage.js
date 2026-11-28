import image from "./assets/restaurant-2.jpg"

function renderHomepage() {
    const homepage = document.createElement("div");
    homepage.classList.add("homepage");

    const title = document.createElement("div");
    title.classList.add("title")
    
    const h1 = document.createElement("h1");
    h1.textContent = "My Awesome Restaurant";

    const h2 = document.createElement("h2");
    h2.textContent = "The best place to eat";

    title.append(h1, h2);


    const description = document.createElement("div")
    description.classList.add("description");

    const restaurantImg = document.createElement("img");
    restaurantImg.src = image;
    restaurantImg.classList.add("restaurant-img");

    const descriptionP = document.createElement("p");
    descriptionP.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam voluptatibus similique sit ea. Et, possimus sit laudantium facere ea natus maiores ipsum labore aliquid tenetur non at distinctio impedit. Rem natus cum autem doloremque reprehenderit suscipit quam laboriosam dolorem eveniet eligendi, nulla soluta, aperiam facilis incidunt debitis voluptatibus distinctio beatae."

    description.append(restaurantImg, descriptionP);


    const openingHours = document.createElement("div");
    openingHours.classList.add("opening-hours");

    const openingHoursTitle = document.createElement("h3");
    openingHoursTitle.textContent = "Opening hours"

    const weekdays = document.createElement("p");
    weekdays.textContent = "Monday-Friday: 12:00-16:00";

    const weekends = document.createElement("p");
    weekends.textContent = "Saturday-Sunday: Closed";

    openingHours.append(openingHoursTitle, weekdays, weekends);

    homepage.append(title, description, openingHours);

    return homepage;
};

export default renderHomepage;