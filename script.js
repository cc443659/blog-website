
function checkButton() {
    const navbarContents = document.getElementById("navbar")
    console.log(navbarContents)
    if (navbarContents.style.display == "none") {
        navbarContents.style.display = "flex"
    } else if (navbarContents.style.display == "flex") {
        navbarContents.style.display = "none"
    }
}

function contactFormSubmit() {
    alert("Form submitted.")
}

// function displayImage(elementID) {
//     console.log(elementID)
// }

window.onload = function() {
    const navbarToggler = document.getElementById("navbar-toggle")
    console.log(navbarToggler)
    navbarToggler.addEventListener("click", checkButton)

    const contactForm = document.getElementById("contact-form")
    if (contactForm !== null) {
        console.log(contactForm)
        contactForm.addEventListener("submit", contactFormSubmit)
    }

    // const imgs = document.getElementsByTagName('img')
    // const imgTags = []
    // for (elementNo = 1; elementNo < imgs.length; elementNo ++) {
    //     console.log(elementNo)
    //     let element = imgs.item(elementNo)
    //     imgTags.push(element)
    //     console.log(element)
    //     imgTags.element.addEventListener("click", displayImage(element.id))
    // }
}

