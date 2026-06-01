 // TASK 1 — VARIABLES & DATA TYPES
      let firstName = "Edward";
      let lastName = "Oche";
      let age = 22;
      let isEnrolled = true;
      let graduationDate = null;

      const studentId = "STU-00123";
      const gpa = 4.75;

      console.log("First Name:", firstName);
      console.log("Last Name:", lastName);
      console.log("Age:", age);
      console.log("Student ID:", studentId);
      console.log("GPA:", gpa);
      console.log("Is Enrolled:", isEnrolled);
      console.log("Graduation Date:", graduationDate);

      firstName = "Rocky";

      console.log("Updated First Name (Nickname):", firstName);

    // TASK 2 — OPERATORS

      let totalScore = 0;
      console.log("Initial Score:", totalScore);

      totalScore += 45;
      console.log("After First Test (+45):", totalScore);

      totalScore += 30;
      console.log("After Second Test (+30):", totalScore);

      totalScore -= 5;
      console.log("After Deduction (-5):", totalScore);

      totalScore *= 2;
      console.log("After Bonus Round (*2):", totalScore);

      totalScore++;
      console.log("After Increment (++):", totalScore);

      console.log("Remainder when divided by 7:", totalScore % 7);

    // TASK 3 — TYPE CONVERSION

      let studentAge = "19";
      let examScore = "74.5";
      let passMark = "50";
      let studentName = 101;

      // I used parseInt() since it is whole number conversion.
      studentAge = parseInt(studentAge);

      // I used parseFloat() since it is decimal number conversion.
      examScore = parseFloat(examScore);

      // I used Number() since it can handle both whole and decimal number conversion.
      passMark = Number(passMark);

      // I used String() since it can convert any value to a string.
      studentName = String(studentName);

      console.log("studentAge:", studentAge, "| Type:", typeof studentAge);
      console.log("examScore:", examScore, "| Type:", typeof examScore);
      console.log("passMark:", passMark, "| Type:", typeof passMark);
      console.log("studentName:", studentName, "| Type:", typeof studentName);

      // Check if examScore is greater than passMark
      console.log("Exam Score > Pass Mark:", examScore > passMark);

    // TASK 4 — CONDITIONAL STATEMENTS

      // PART A — IF / ELSE IF / ELSE

      // Test Run 1
      /*
      let score = 73;

      if (score >= 70) {
      console.log(`Score: ${score} | Grade: A — Distinction`);
      } else if (score >= 60) {
      console.log(`Score: ${score} | Grade: B — Merit`);
      } else if (score >= 50) {
      console.log(`Score: ${score} | Grade: C — Pass`);
      } else if (score >= 40) {
      console.log(`Score: ${score} | Grade: D — Near Pass`);
      } else {
      console.log(`Score: ${score} | Grade: F — Fail`);
      }
      */

      /*
      Test Run 2

      let score = 65;

      if (score >= 70) {
      console.log(`Score: ${score} | Grade: A — Distinction`);
      } else if (score >= 60) {
      console.log(`Score: ${score} | Grade: B — Merit`);
      } else if (score >= 50) {
      console.log(`Score: ${score} | Grade: C — Pass`);
      } else if (score >= 40) {
      console.log(`Score: ${score} | Grade: D — Near Pass`);
      } else {
      console.log(`Score: ${score} | Grade: F — Fail`);
      }
      */

      //Test Run 3

      let score = 38;

      if (score >= 70) {
      console.log(`Score: ${score} | Grade: A — Distinction`);
      } else if (score >= 60) {
      console.log(`Score: ${score} | Grade: B — Merit`);
      } else if (score >= 50) {
      console.log(`Score: ${score} | Grade: C — Pass`);
      } else if (score >= 40) {
      console.log(`Score: ${score} | Grade: D — Near Pass`);
      } else {
      console.log(`Score: ${score} | Grade: F — Fail`);
      }

      // PART B — SWITCH STATEMENT

      // Test 1
      let monthNumber = 5;

      switch (monthNumber) {
      case 1:
      console.log("January");
      break;
      case 2:
      console.log("February");
      break;
      case 3:
      console.log("March");
      break;
      case 4:
      console.log("April");
      break;
      case 5:
      console.log("May");
      break;
      case 6:
      console.log("June");
      break;
      case 7:
      console.log("July");
      break;
      case 8:
      console.log("August");
      break;
      case 9:
      console.log("September");
      break;
      case 10:
      console.log("October");
      break;
      case 11:
      console.log("November");
      break;
      case 12:
      console.log("December");
      break;
      default:
      console.log("Invalid Month Number");
      }

      /*
      Test 2

      let monthNumber = 11;

      switch (monthNumber) {
      case 1:
      console.log("January");
      break;
      case 2:
      console.log("February");
      break;
      case 3:
      console.log("March");
      break;
      case 4:
      console.log("April");
      break;
      case 5:
      console.log("May");
      break;
      case 6:
      console.log("June");
      break;
      case 7:
      console.log("July");
      break;
      case 8:
      console.log("August");
      break;
      case 9:
      console.log("September");
      break;
      case 10:
      console.log("October");
      break;
      case 11:
      console.log("November");
      break;
      case 12:
      console.log("December");
      break;
      default:
      console.log("Invalid Month Number");
      }
      */

      /*
      Test 3 (Invalid Value)

      let monthNumber = 15;

      switch (monthNumber) {
      case 1:
      console.log("January");
      break;
      case 2:
      console.log("February");
      break;
      case 3:
      console.log("March");
      break;
      case 4:
      console.log("April");
      break;
      case 5:
      console.log("May");
      break;
      case 6:
      console.log("June");
      break;
      case 7:
      console.log("July");
      break;
      case 8:
      console.log("August");
      break;
      case 9:
      console.log("September");
      break;
      case 10:
      console.log("October");
      break;
      case 11:
      console.log("November");
      break;
      case 12:
      console.log("December");
      break;
      default:
      console.log("Invalid Month Number");
      }
      */