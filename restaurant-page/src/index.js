import './styles.css';
import renderHomepage from './homepage.js';
import renderMenuPage from './menu.js';

const content = document.querySelector("#content");
content.append(renderMenuPage());
