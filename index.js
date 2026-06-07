/*
  [x] create function => performSearch(searchTerm, isUsersSelected)
  [x] call performSearch inside Button eventListener
  [x] performSearch Implementation:
    [x] fetch data from url
    [x] if ok then show data in the page
    [x] if not, show error message
*/

import { searchInput, buttonElement, cardsElement, userInputElement } from "./scripts/elements";
import performSearch from "./scripts/performSearch";

buttonElement.addEventListener("click", (e) => {
  e.preventDefault();
  performSearch(searchInput.value, userInputElement.checked);
});
