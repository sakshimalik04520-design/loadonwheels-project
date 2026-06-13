/* vechiles option*/
document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();
    window.location.href = "option.html";
});

/*check price option */
document.getElementById("requirementsForm").addEventListener("submit", function (e) {
    e.preventDefault();
    window.location.href = "order.html";
});


// not working currently
document.querySelectorAll("#btn")
    .forEach((button) => {
        button.addEventListener("click", function (e) {
            window.location.href = "order.html";
        });
    });
