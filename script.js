////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Footer Linkbilder farblich ändern anfang //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function changeImagei(x,image)
{
    if(x==1) {
        image.src = 'assets/images/icon_instagram_hover_salmon.PNG';
    }
    if(x==2) {
        image.src = 'assets/images/icon_instagram.png';
    }
}

function changeImaged(x,image)
{
    if(x==1) {
        image.src = 'assets/images/icon_discord_hover_salmon.PNG';
    }
    if(x==2) {
        image.src = 'assets/images/icon_discord.png';
    }
}
function changeImagep(x,image)
{
    if(x==1) {
        image.src = 'assets/images/icon_pinterest_hover_salmon.PNG';
    }
    if(x==2) {
        image.src = 'assets/images/icon_pinterest.png';
    }
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Footer Linkbilder farblich ändern ende //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Navbar farbliche Markierung anfang //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
document.addEventListener("DOMContentLoaded", function() {
    const currentUrl = window.location.href;
    const navLinks = document.querySelectorAll(".navigationbar a");

    navLinks.forEach(link => {
        if (link.href === currentUrl) {
            link.classList.add("activenav"); // Markiert das aktuelle Element

            // Schleife durch alle Eltern-Elemente und markiere diese
            let parentLi = link.closest('.parent');
            while (parentLi) {
                parentLi.classList.add("parent-activenav"); // Markiert die Überkategorie
                const parentLink = parentLi.querySelector('a');
                if (parentLink) {
                    parentLink.classList.add("activenav"); // Markiert das Elternmenü, wenn ein Untermenü aktiv ist
                }
                parentLi = parentLi.closest('.parent').parentElement.closest('.parent');
            }
        }
    });
});

function updateNavBar(category) {
    // Entferne vorherige Markierungen
    const activeLinks = document.querySelectorAll(".navigationbar a.activenav, .navigationbar .parent-activenav");
    activeLinks.forEach(link => {
        link.classList.remove("activenav");
        link.classList.remove("parent-activenav");
    });

    // Markiere die neuen Elemente basierend auf dem Filter
    const navLinks = document.querySelectorAll(".navigationbar a");
    navLinks.forEach(link => {
        if (link.href.includes(category)) {
            link.classList.add("activenav"); // Markiert das passende Element
            let parentLi = link.closest('.parent');
            while (parentLi) {
                parentLi.classList.add("parent-activenav"); // Markiert die Überkategorie
                const parentLink = parentLi.querySelector('a');
                if (parentLink) {
                    parentLink.classList.add("activenav"); // Markiert das Elternmenü, wenn ein Untermenü aktiv ist
                }
                parentLi = parentLi.closest('.parent').parentElement.closest('.parent');
            }
        }
    });
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Navbar farbliche Markierung ende //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Kontakformular überprüfen anfang //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function chkFormular() {
    // if(document.Formular.name.value == "") {
    //     alert("Bitte Ihren Namen eingeben!");
    //     document.Formular.name.focus();
    //     return false;
    // }
    // if(document.Formular.email.value == "") {
    //     alert("Bitte Ihre E-Mail-Adresse eingeben!");
    //     document.Formular.email.focus();
    //     return false;
    // }
    // if(document.Formular.email.value.indexOf('@') == -1) {
    //     alert("Keine E-Mail-Adresse!");
    //     document.Formular.email.focus();
    //     return false;
    // }
    // if(document.Formular.nachricht.value == "") {
    //     alert("Bitte eine Nachricht an uns eingeben!");
    //     document.Formular.nachricht.focus();
    //     return false;
    // }
    // if(document.Formular.daten.checked == false) {
    //     alert("Bitte die Checkbox anklicken!");
    //     document.Formular.daten.focus();
    //     return false;
    // }
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var messagetext = document.getElementById("messagetext").value;

    alert("Folgende Daten werden gesendet:\nName: "+name+"\nE-Mail: "+email+"\nNachricht an uns: \n\n"+messagetext);
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Kontaktformular überprüfen ende //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Galerie anfang //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
document.addEventListener("DOMContentLoaded", function() {
    const urlParams = new URLSearchParams(window.location.search);
    const filter = urlParams.get('filter');
    
    console.log(filter);

    if (filter) {
        filterGallery(filter, null);
        highlightFilter(filter);
    }
});

const galleryItem = document.getElementsByClassName("gallery-item");
const lightBoxContainer = document.createElement("div");
const lightBoxContent = document.createElement("div");
const lightBoxImg = document.createElement("img");
const lightBoxCaption = document.createElement("div");
const lightBoxPrev = document.createElement("div");
const lightBoxNext = document.createElement("div");
const lightBoxClose = document.createElement("div");

lightBoxContainer.classList.add('lightbox');
lightBoxContent.classList.add('lightbox-content');
lightBoxPrev.classList.add("fa","fa-angle-left","lightbox-prev");
lightBoxNext.classList.add("fa","fa-angle-right","lightbox-next");
lightBoxClose.classList.add("fa","fa-xmark","lightbox-close");
lightBoxCaption.classList.add("lightbox-caption");

lightBoxContainer.appendChild(lightBoxContent);
lightBoxContent.appendChild(lightBoxImg);
lightBoxContent.appendChild(lightBoxCaption);
lightBoxContent.appendChild(lightBoxPrev);
lightBoxContent.appendChild(lightBoxNext);
lightBoxContent.appendChild(lightBoxClose);
document.body.appendChild(lightBoxContainer);

let visibleItems = Array.from(galleryItem);
let index = 1;

function showLightBox(n) {
    if (n > visibleItems.length) {
        index = 1;
    } else if(n < 1){
        index = visibleItems.length;
    }

    let imageLocation = visibleItems[index-1].children[0].getAttribute("src");
    let captionText = visibleItems[index-1].getAttribute("data-caption");
    lightBoxImg.setAttribute("src", imageLocation);
    lightBoxCaption.textContent = captionText;

    lightBoxContainer.style.display = "block";
    document.body.style.overflow = "hidden";

    // Deactivate touch scrolling
    document.body.addEventListener('touchmove', preventScroll, { passive: false });
    document.body.addEventListener('wheel', preventScroll, { passive: false });
}

function hideLightBox() {
    lightBoxContainer.style.display = "none";
    document.body.style.overflow = "auto"; // Enable scrolling

    // Reactivate touch scrolling
    document.body.removeEventListener('touchmove', preventScroll, { passive: false });
    document.body.removeEventListener('wheel', preventScroll, { passive: false });
}

function preventScroll(event) {
    event.preventDefault();
}

function currentImage(){
    // lightBoxContainer.style.display="block";

    let imageIndex = visibleItems.indexOf(this) + 1;
    showLightBox(index = imageIndex);
}

function updateVisibleItems() {
    visibleItems = Array.from(galleryItem).filter(item => item.style.display !== 'none');
}

for (let i = 0; i<galleryItem.length; i++){
    galleryItem[i].addEventListener("click", currentImage);
}

function sliderImage(n){
    showLightBox(index += n);
}

function prevImage(){
    sliderImage(-1);
}

function nextImage(){
    sliderImage(1);
}

lightBoxPrev.addEventListener("click", prevImage);
lightBoxNext.addEventListener("click", nextImage);

function closeLightBox(){
    if(this === event.target){
        lightBoxContainer.style.display = "none";
    }
}

lightBoxContainer.addEventListener("click", closeLightBox);

lightBoxContainer.addEventListener("click", function(event) {
    if (event.target === lightBoxContainer || event.target === lightBoxClose) {
        hideLightBox();
    }
});


function filterGallery(category, element) {
    let items = document.getElementsByClassName('gallery-item');
    
    var filterOptions = document.getElementById('filter-options').getElementsByTagName('li');
    for (var i = 0; i < filterOptions.length; i++) {
        filterOptions[i].classList.remove('activegallery');
    }
    
    if(element)
        element.classList.add('activegallery');
    
    if (category === 'allebilder') {
        for (var i = 0; i < items.length; i++) {
            items[i].style.display = 'block';
        }
    } else {
        for (var i = 0; i < items.length; i++) {
            if (items[i].classList.contains(category)) {
                items[i].style.display = 'block';
            } else {
                items[i].style.display = 'none';
            }
        }
    }
    updateVisibleItems();

    updateNavBar(category);

}

document.addEventListener("DOMContentLoaded", updateVisibleItems);

function highlightFilter(filter) {
    let filterOptions = document.querySelectorAll('#filter-options li');
    filterOptions.forEach(option => {
        option.classList.remove('activegallery');
        console.log(option.textContent.toLowerCase());
        let filtername = option.textContent.toLowerCase();
        filtername = filtername.replace("ä", "ae");
        filtername = filtername.replace("ü", "ue");
        filtername = filtername.replace("ö", "oe");
        filtername = filtername.replace(/\s+/g, '');
        if (filtername === filter) {
            option.classList.add('activegallery');
        }
    });
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Galerie ende //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Rezeptübersicht anfang //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

 // auslesen des Filters aus der URL
 document.addEventListener("DOMContentLoaded", function() {
    const urlParams = new URLSearchParams(window.location.search);
    const filterrecipe = urlParams.get('filterrecipe');

    console.log(filterrecipe);

    if (filterrecipe) {
        filterRecipe(filterrecipe, null);
        highlightFilterRecipe(filterrecipe);
        checkSubcategory(filterrecipe);
    }
    
    // Versuche, den Filter aus `history.state` zu laden, wenn vorhanden
    const stateFilter = history.state ? history.state.filterrecipe : null;

    // Nutze den Filter aus `history.state`, falls vorhanden, sonst den aus der URL
    const activeFilter = stateFilter || filterrecipe || 'allerezepte';

    if (activeFilter) {
        filterRecipe(activeFilter, null);
        highlightFilterRecipe(activeFilter);
        updateNavBar(activeFilter);
    }
});

// Rezepte filtern
function filterRecipe(category, element) {
    let items = document.getElementsByClassName('Rezeptseiten');

    // Remove active class from all filter options
    var filterOptions = document.getElementById('filter-options-recipe').getElementsByTagName('li');
    for (var i = 0; i < filterOptions.length; i++) {
        filterOptions[i].classList.remove('activerecipe');
    }

    // Add active class to the clicked element (if li)
    if (element && element.tagName === 'LI') {
        element.classList.add('activerecipe');
    }

    // Remove active class from all buttons
    var filterButtons = document.getElementById('filter-options-recipe').getElementsByTagName('button');
    for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].classList.remove('activerecipebtn');
    }

    // Add active class to the clicked element (if button)
    if (element && element.tagName === 'BUTTON') {
        element.classList.add('activerecipebtn');
    }

    // Remove active class from all dropdown buttons
    var dropdownButtons = document.getElementsByClassName('dropdown-btn');
    for (var i = 0; i < dropdownButtons.length; i++) {
        dropdownButtons[i].classList.remove('activerecipebtn_sub');
    }

    // Add active class to the relevant dropdown button if it's a subcategory
    if (element && element.closest('.dropdown-container')) {
        element.closest('.dropdown-container').previousElementSibling.classList.add('activerecipebtn_sub');
    }

    // Filter items based on the category
    if (category === 'allerezepte') {
        for (var i = 0; i < items.length; i++) {
            items[i].style.display = 'block';
        }
    } else {
        for (var i = 0; i < items.length; i++) {
            if (items[i].classList.contains(category)) {
                items[i].style.display = 'block';
            } else {
                items[i].style.display = 'none';
            }
        }
    }

    // // Optional: Entferne die aktive Klasse von allen Listenelementen
    // const URLitems = document.querySelectorAll('.filter-list-rezepte li');
    // URLitems.forEach(item => item.classList.remove('activerecipe'));

    // // Füge die aktive Klasse zum geklickten Element hinzu
    // element.classList.add('activerecipe');

    // // Aktualisiere die URL mit dem neuen Filter
    // const newUrl = `${window.location.pathname}?filterrecipe=${category}`;
    // window.history.pushState({ path: newUrl }, '', newUrl);

    // Speichern des aktuellen Filters im `history.state`
    history.pushState({ filterrecipe: category }, "", "?filterrecipe=" + category);

    // Aktualisiere die Navigation
    updateNavBar(category);
}

// function updateNavBar(category) {
//     // Entferne vorherige Markierungen
//     const activeLinks = document.querySelectorAll(".navigationbar a.activenav, .navigationbar .parent-activenav");
//     activeLinks.forEach(link => {
//         link.classList.remove("activenav");
//         link.classList.remove("parent-activenav");
//     });

//     // Markiere die neuen Elemente basierend auf dem Filter
//     const navLinks = document.querySelectorAll(".navigationbar a");
//     navLinks.forEach(link => {
//         if (link.href.includes(category)) {
//             link.classList.add("activenav"); // Markiert das passende Element
//             let parentLi = link.closest('.parent');
//             while (parentLi) {
//                 parentLi.classList.add("parent-activenav"); // Markiert die Überkategorie
//                 const parentLink = parentLi.querySelector('a');
//                 if (parentLink) {
//                     parentLink.classList.add("activenav"); // Markiert das Elternmenü, wenn ein Untermenü aktiv ist
//                 }
//                 parentLi = parentLi.closest('.parent').parentElement.closest('.parent');
//             }
//         }
//     });
// }



// zum farblichen unterlegen des Filters, wenn der Filter durch die Navbar ausgewählt wird
function highlightFilterRecipe(filterrecipe) {
    let filterOptions = document.querySelectorAll('#filter-options-recipe li');
    filterOptions.forEach(option => {
        option.classList.remove('activerecipe');
        let filtername = option.textContent.toLowerCase();
        filtername = filtername.replace("ä", "ae");
        filtername = filtername.replace("ü", "ue");
        filtername = filtername.replace("ö", "oe");
        filtername = filtername.replace(/\s+/g, '');
        filtername = filtername.replace("ß", "ss");
        if (filtername === filterrecipe) {
            option.classList.add('activerecipe');
        }
    });

    let filterButtons = document.querySelectorAll('#filter-options-recipe button');
    filterButtons.forEach(button => {
        button.classList.remove('activerecipebtn');
        let filtername = button.textContent.toLowerCase();
        filtername = filtername.replace("ä", "ae");
        filtername = filtername.replace("ü", "ue");
        filtername = filtername.replace("ö", "oe");
        filtername = filtername.replace(/\s+/g, '');
        filtername = filtername.replace("ß", "ss");
        if (filtername === filterrecipe) {
            button.classList.add('activerecipebtn');
            // Highlight the parent dropdown button if it's a subcategory
            if (button.closest('.dropdown-container')) {
                button.closest('.dropdown-container').previousElementSibling.classList.add('activerecipebtn_sub');
            }
        }
    });

    // Remove active class from all dropdown buttons
    var dropdownButtons = document.getElementsByClassName('dropdown-btn');
    for (var i = 0; i < dropdownButtons.length; i++) {
        dropdownButtons[i].classList.remove('activerecipebtn_sub');
    }
}

function checkSubcategory(filterrecipe) {
    const subcategories = document.querySelectorAll('.dropdown-container li');
    subcategories.forEach(subcategory => {
        let subcategoryName = subcategory.textContent.toLowerCase();
        subcategoryName = subcategoryName.replace("ä", "ae");
        subcategoryName = subcategoryName.replace("ü", "ue");
        subcategoryName = subcategoryName.replace("ö", "oe");
        subcategoryName = subcategoryName.replace(/\s+/g, '');
        subcategoryName = subcategoryName.replace("ß", "ss");
        if (subcategoryName === filterrecipe) {
            subcategory.closest('.dropdown-container').style.display = 'block';
            subcategory.closest('.dropdown-container').previousElementSibling.classList.add('activerecipebtn_sub');
            subcategory.classList.add('activerecipe');
        }
    });
}


// wenn ich auf den Button clicke, öffnet sich das Untermenü
var dropdown = document.getElementsByClassName("dropdown-btn");
var i;

for (i = 0; i < dropdown.length; i++) {
    dropdown[i].addEventListener("click", function() {
        this.classList.toggle("activerecipebtn");
        var dropdownContent = this.nextElementSibling;
        if (dropdownContent.style.display === "block") {
        dropdownContent.style.display = "none";
        } else {
        dropdownContent.style.display = "block";
        }
    });
}

// Event listeners for li and button elements
document.querySelectorAll('#filter-options-recipe li').forEach(li => {
    li.addEventListener('click', function() {
        let filtername = li.textContent.toLowerCase();
        filtername = filtername.replace("ä", "ae");
        filtername = filtername.replace("ü", "ue");
        filtername = filtername.replace("ö", "oe");
        filtername = filtername.replace(/\s+/g, '');
        filtername = filtername.replace("ß", "ss");
        filterRecipe(filtername, li);
    });
});

document.querySelectorAll('#filter-options-recipe button').forEach(button => {
    button.addEventListener('click', function() {
        let filtername = button.textContent.toLowerCase();
        filtername = filtername.replace("ä", "ae");
        filtername = filtername.replace("ü", "ue");
        filtername = filtername.replace("ö", "oe");
        filtername = filtername.replace(/\s+/g, '');
        filtername = filtername.replace("ß", "ss");
        filterRecipe(filtername, button);
    });
});

document.querySelectorAll('.sidebar-rezepte .dropdown-container li:first-child').forEach(li => {
    li.addEventListener('click', function() {
        let allaway = li.textContent.toLowerCase();
        allaway = allaway.slice(5);
        filterRecipe(allaway,li);
    });
});

document.querySelectorAll('.sidebar-rezepte .dropdown-container #backen').forEach(li => {
    li.addEventListener('click', function() {
        let backen = li.textContent.toLowerCase();
        backen = backen.replace(backen,"backen");
        console.log(backen);
        filterRecipe(backen,li);
        
    });
});

function search_recipe() {
    let input = document.getElementById('searchbar').value.toLowerCase();
    let elements = document.getElementsByClassName('Rezeptseiten');

    for (let i = 0; i < elements.length; i++) {
        let element = elements[i];
        let textContent = element.innerHTML.toLowerCase();
        let classList = Array.from(element.classList).join(' ').toLowerCase();

        if (textContent.includes(input) || classList.includes(input)) {
            element.style.display = 'list-item';
        } else {
            element.style.display = 'none';
        }
    }
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Rezeptübersicht ende //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////