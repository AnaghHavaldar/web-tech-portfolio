$(document).ready(function () {
    $("#year").text(new Date().getFullYear());

    // Mobile navigation toggle
    $(".menu-btn").on("click", function () {
        $(".nav").toggleClass("open");
    });

    // Print or save resume as PDF
    $("#printResume").on("click", function () {
        window.print();
    });

    // Interactive skill highlight on Resume page
    $("#skillList span").on("click", function () {
        $(this).toggleClass("picked");
    });

    // Quick contact form interactive feedback
    $("#contactForm").on("submit", function (e) {
        e.preventDefault();
        const sender = $("#cname").val().trim();
        $("#formNotice").text("Thanks, " + sender + "! Your message preview is ready.");
        this.reset();
    });
});
