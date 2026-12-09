// 4. Automatic Slideshow Logic
let slideIndex = 0;
showSlides();

function showSlides() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }    
    slides[slideIndex - 1].style.display = "block";  
    setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// 6. Progress Bar Animation Logic
function animateSkills() {
    let bars = document.querySelectorAll(".progress-bar");
    bars.forEach(bar => {
        let targetWidth = bar.getAttribute("data-target");
        bar.style.width = targetWidth;
        bar.textContent = targetWidth;
    });
}

// Trigger progress bars automatically when page loads
window.onload = animateSkills;

// 7. Collapsible Section Logic
let collapsibles = document.getElementsByClassName("collapsible");
for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function() {
        this.classList.toggle("active");
        let content = this.nextElementSibling;
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
}
