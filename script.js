// Store birthdays in an array
var birthdays = [];

// Function to calculate age
function calculateAge() {

    var name = document.getElementById("name").value;
    var dob = document.getElementById("dob").value;

    // Check if inputs are empty
    if (name == "" || dob == "") {
        document.getElementById("result").innerHTML = "Please enter name and date of birth.";
        return;
    }

    var birthDate = new Date(dob);
    var today = new Date();

    // Check if date is in the future
    if (birthDate > today) {
        document.getElementById("result").innerHTML = "Date of birth cannot be in the future.";
        return;
    }

    var years = today.getFullYear() - birthDate.getFullYear();
    var months = today.getMonth() - birthDate.getMonth();
    var days = today.getDate() - birthDate.getDate();

    // Adjust days
    if (days < 0) {

        months = months - 1;

        var previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);

        days = days + previousMonth.getDate();
    }

    // Adjust months
    if (months < 0) {

        years = years - 1;
        months = months + 12;
    }

    // Display age
    document.getElementById("result").innerHTML =
        name + " is " + years + " years, " + months + " months and " + days + " days old.";

    // Save birthday
    saveBirthday(name, dob);
}


// Function to save birthday
function saveBirthday(name, dob) {

    // Check for duplicate birthday
    for (var i = 0; i < birthdays.length; i++) {

        if (birthdays[i].name.toLowerCase() == name.toLowerCase() &&
            birthdays[i].dob == dob) {

            document.getElementById("result").innerHTML +=
                "<br>This birthday is already saved!";

            return;
        }
    }

    // Create birthday object
    var birthday = {
        name: name,
        dob: dob
    };

    // Add birthday to array
    birthdays.push(birthday);

    displayBirthdays();
}


// Function to calculate age of a saved birthday
function calculateSavedAge(index) {

    var name = birthdays[index].name;
    var dob = birthdays[index].dob;

    var birthDate = new Date(dob);
    var today = new Date();

    var years = today.getFullYear() - birthDate.getFullYear();
    var months = today.getMonth() - birthDate.getMonth();
    var days = today.getDate() - birthDate.getDate();

    // Adjust days
    if (days < 0) {

        months = months - 1;

        var previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);

        days = days + previousMonth.getDate();
    }

    // Adjust months
    if (months < 0) {

        years = years - 1;
        months = months + 12;
    }

    // Display age
    document.getElementById("result").innerHTML =
        name + " is " + years + " years, " + months + " months and " + days + " days old.";
}


// Function to display birthdays
function displayBirthdays() {

    var birthdayList = document.getElementById("birthdayList");

    birthdayList.innerHTML = "";

    for (var i = 0; i < birthdays.length; i++) {

        var birthDate = new Date(birthdays[i].dob);
        var today = new Date();

        var age = today.getFullYear() - birthDate.getFullYear();

        // Adjust age if birthday hasn't occurred this year
        if (today.getMonth() < birthDate.getMonth() ||
            (today.getMonth() == birthDate.getMonth() && today.getDate() < birthDate.getDate())) {

            age = age - 1;
        }

        birthdayList.innerHTML +=
            "<div class='birthday-card'>" +
            "<h3>" + birthdays[i].name + "</h3>" +
            "<p>Date of Birth: " + birthdays[i].dob + "</p>" +
            "<p>Age: " + age + " years</p>" +
            "<button onclick='calculateSavedAge(" + i + ")'>Calculate Age</button>" +
            "<button class='delete-button' onclick='deleteBirthday(" + i + ")'>Delete</button>" +
            "</div>";
    }
}


// Function to delete birthday
function deleteBirthday(index) {

    birthdays.splice(index, 1);

    displayBirthdays();
}


// Function to search birthdays
function searchBirthdays() {

    var searchText = document.getElementById("search").value.toLowerCase();

    var birthdayList = document.getElementById("birthdayList");

    birthdayList.innerHTML = "";

    for (var i = 0; i < birthdays.length; i++) {

        var name = birthdays[i].name.toLowerCase();

        // Check if name matches search
        if (name.includes(searchText)) {

            var birthDate = new Date(birthdays[i].dob);
            var today = new Date();

            var age = today.getFullYear() - birthDate.getFullYear();

            // Adjust age if birthday hasn't occurred this year
            if (today.getMonth() < birthDate.getMonth() ||
                (today.getMonth() == birthDate.getMonth() && today.getDate() < birthDate.getDate())) {

                age = age - 1;
            }

            birthdayList.innerHTML +=
                "<div class='birthday-card'>" +
                "<h3>" + birthdays[i].name + "</h3>" +
                "<p>Date of Birth: " + birthdays[i].dob + "</p>" +
                "<p>Age: " + age + " years</p>" +
                "<button onclick='calculateSavedAge(" + i + ")'>Calculate Age</button>" +
                "<button class='delete-button' onclick='deleteBirthday(" + i + ")'>Delete</button>" +
                "</div>";
        }
    }
}