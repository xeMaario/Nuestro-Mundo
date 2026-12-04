
document.addEventListener("DOMContentLoaded", () => {

  const quizForm = document.getElementById("quizForm");
  const anniversaryMessage = document.getElementById("anniversaryMessage");

  // Navegación suave
  const navigationLinks = document.querySelectorAll(".navigation a");

  navigationLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (targetId && targetId.startsWith("#")) {

        const target = document.querySelector(targetId);

        if (target) {
          event.preventDefault();

          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }

    });

  });


  // Mostrar la sorpresa al terminar el cuestionario
  quizForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // Comprobar que todas las preguntas obligatorias estén contestadas
    if (!quizForm.checkValidity()) {
      quizForm.reportValidity();
      return;
    }

    // Ocultar el cuestionario
    quizForm.style.display = "none";

    // Mostrar la carta
    anniversaryMessage.hidden = false;

    // Llevar a Victoria al comienzo de la carta
    setTimeout(() => {

      anniversaryMessage.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }, 150);

  });

});
