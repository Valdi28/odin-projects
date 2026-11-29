import './styles.css';
import renderHomepage from './homepage.js';
import renderMenuPage from './menu.js';
import renderContactPage from './contact.js';

const content = document.querySelector("#content");
content.append(renderContactPage());
