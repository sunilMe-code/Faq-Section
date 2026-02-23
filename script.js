const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        // Close other open answers
        document.querySelectorAll(".faq-answer").forEach((item) => {
            if (item !== answer) {
                item.style.maxHeight = null;
            }
        });

        // Change the icon directions
        document.querySelectorAll(".faq-question").forEach((q) => {
            if (q !== question) {
                q.classList.remove("active")
            }
        });

        // Toggle current answer
        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            question.classList.remove("active");
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
            question.classList.add("active")
        }
    });
});