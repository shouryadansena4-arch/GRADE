function checkGrade() {

    let studentName =
        document.getElementById("name").value;

    let marks =
        Number(document.getElementById("marks").value);

    let grade;

    if (marks >= 90) {

        grade = "A";

    }

    else {

        if (marks >= 75) {

            grade = "B";

        }

        else {

            if (marks >= 60) {

                grade = "C";

            }

            else {

                if (marks >= 40) {

                    grade = "D";

                }

                else {

                    grade = "Fail";

                }

            }

        }

    }

    document.getElementById("result").innerText =
        studentName + " Got Grade " + grade;

}