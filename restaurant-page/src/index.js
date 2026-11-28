import './styles.css';
import renderHomepage from './homepage.js';

const content = document.querySelector("#content");
content.append(renderHomepage())