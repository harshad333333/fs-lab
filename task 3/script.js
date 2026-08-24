// Create Student class
class Student {

    // Constructor to initialize student properties
    constructor(name, rollNo, department, cgpa) {

        this.name = name;
        this.rollNo = rollNo;
        this.department = department;
        this.cgpa = cgpa;

    }
}


// Select HTML elements
const nameInput = document.getElementById("name");
const rollNoInput = document.getElementById("rollNo");
const departmentInput = document.getElementById("department");
const cgpaInput = document.getElementById("cgpa");

const displayBtn = document.getElementById("displayBtn");
const profile = document.getElementById("profile");


// Add click event to button
displayBtn.addEventListener("click", function () {

    // Get values entered by the user
    const name = nameInput.value;
    const rollNo = rollNoInput.value;
    const department = departmentInput.value;
    const cgpa = cgpaInput.value;


    // Check whether all fields are filled
    if (
        name === "" ||
        rollNo === "" ||
        department === "" ||
        cgpa === ""
    ) {

        alert("Please enter all student details.");

        return;
    }


    // Create Student object
    const student = new Student(
        name,
        rollNo,
        department,
        cgpa
    );


    // Clear previous profile
    profile.innerHTML = "";


    // Create profile card dynamically
    const profileCard = document.createElement("div");

    profileCard.className = "profile-card";


    // Create heading
    const heading = document.createElement("h2");

    heading.textContent = "Student Profile";


    // Create Name paragraph
    const namePara = document.createElement("p");

    namePara.innerHTML =
        "<strong>Name:</strong> " + student.name;


    // Create Roll Number paragraph
    const rollPara = document.createElement("p");

    rollPara.innerHTML =
        "<strong>Roll No:</strong> " + student.rollNo;


    // Create Department paragraph
    const departmentPara = document.createElement("p");

    departmentPara.innerHTML =
        "<strong>Department:</strong> " + student.department;


    // Create CGPA paragraph
    const cgpaPara = document.createElement("p");

    cgpaPara.innerHTML =
        "<strong>CGPA:</strong> " + student.cgpa;


    // Add elements to profile card
    profileCard.appendChild(heading);

    profileCard.appendChild(namePara);

    profileCard.appendChild(rollPara);

    profileCard.appendChild(departmentPara);

    profileCard.appendChild(cgpaPara);


    // Add profile card to webpage
    profile.appendChild(profileCard);

});