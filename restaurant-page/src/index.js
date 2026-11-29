import './styles.css';
import renderHomepage from './homepage.js';
import renderMenuPage from './menu.js';
import renderContactPage from './contact.js';

const availableTabs = [
    {
        name: "home",
        renderer: renderHomepage
    },
    {
        name: "menu",
        renderer: renderMenuPage
    },
    {
        name: "contact",
        renderer: renderContactPage
    }
]

const content = document.querySelector("#content");
content.append(renderHomepage())

function eraseChildren(element) {
    element.innerHTML = ""
}



document.addEventListener('click', (e) => {
    const clickedTab = e.target.dataset.tab

    if (!clickedTab) return

    e.target.classList.toggle('activeTabBtn')

    availableTabs.map((tab, index) => {
        if (tab.name == clickedTab) {
            
            eraseChildren(content);
            content.append(tab.renderer())
        }
    })
})