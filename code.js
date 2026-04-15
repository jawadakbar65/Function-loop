function checkResult() {

    let students = parseInt(prompt("Enter number of students:"));

    for (let i = 1; i <= students; i++) {

        console.log("----- Student " + i + " -----");

        let math = parseInt(prompt("Enter Math marks:"));
        let english = parseInt(prompt("Enter English marks:"));
        let computer = parseInt(prompt("Enter Computer marks:"));

        let total = math + english + computer;
        let percentage = (total / 300) * 100;

        console.log("Total Marks: " + total);
        console.log("Percentage: " + percentage + "%");

        
        if (math >= 40 && english >= 40 && computer >= 40) {
            console.log("Status: PASS");

            
            if (percentage >= 80) {
                console.log("Grade: A+");
            }
            else if (percentage >= 70) {
                console.log("Grade: A");
            }
            else if (percentage >= 60) {
                console.log("Grade: B");
            }
            else {
                console.log("Grade: C");
            }

        } else {
            console.log("Status: FAIL");
        }

        console.log("-------------------------");
    }
}


checkResult();