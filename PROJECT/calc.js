function getGrade(score) {
    if (typeof score !== 'number' || isNaN(score)) {
        return 'Error: Please enter a valid number';
    }

    if (score < 0 || score > 100) {
        return 'Error: Score must be between 0 and 100';
    }


    if (score >= 90) {
      return 'A';
    } else if (score >= 80) {
      return 'B';
    } else if (score >= 70) {
      return 'C';
    } else if (score >= 60) {
      return 'D';
    } else {
      return 'F';
    }
}

console.log(getGrade(95));
console.log(getGrade(-4));
console.log(getGrade(150));
console.log(getGrade("michelle"));