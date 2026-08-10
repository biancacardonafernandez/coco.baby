document.addEventListener("DOMContentLoaded", () => {


    // =================================
    // AÑO AUTOMÁTICO
    // =================================

    const year = document.getElementById("year");


    if (year) {

        year.textContent = new Date().getFullYear();

    }



    // =================================
    // ANIMACIÓN DE LOS LINKS
    // =================================

    const links = document.querySelectorAll("a");


    links.forEach(link => {


        link.addEventListener("click", () => {


            link.classList.add("clicked");


            setTimeout(() => {

                link.classList.remove("clicked");

            }, 180);


        });


    });


});