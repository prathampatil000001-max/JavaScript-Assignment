// Section 15: Complete Example
// 01]Create a student object with a scores array and a method that returns the total of all scores.
// 02]Modify the getAverage method so that it works for any number of scores.
// 03]Create an object with a method that returns both total and average of marks.
// 04]Write a method that returns the highest score from the scores array using this.
// 05]Create a student object with name, scores array, and two methods: one for average and one for grade (A/B/C based on average).
// 01] Create a student object with a scores array and a method that returns the total of all scores

let student = {
    name: "Rahul",
    scores: [80, 85, 90, 75],

    getTotal: function() {
        let total = 0;

        for (let score of this.scores) {
            total = total + score;
        }

        return total;
    }
};

console.log("Total Scores: " + student.getTotal());


// 02] Modify the getAverage method so that it works for any number of scores

let student1 = {
    name: "Amit",
    scores: [80, 90, 70, 85, 95],

    getAverage: function() {
        let total = 0;

        for (let score of this.scores) {
            total = total + score;
        }

        return total / this.scores.length;
    }
};

console.log("Average Marks: " + student1.getAverage());


// 03] Create an object with a method that returns both total and average of marks

let student2 = {
    name: "Priya",
    marks: [85, 90, 80, 95],

    getResult: function() {
        let total = 0;

        for (let mark of this.marks) {
            total = total + mark;
        }

        let average = total / this.marks.length;

        return {
            total: total,
            average: average
        };
    }
};

console.log(student2.getResult());


// 04] Write a method that returns the highest score using this

let student3 = {
    name: "John",
    scores: [75, 90, 85, 95, 80],

    getHighest: function() {
        let highest = this.scores[0];

        for (let score of this.scores) {
            if (score > highest) {
                highest = score;
            }
        }

        return highest;
    }
};

console.log("Highest Score: " + student3.getHighest());


// 05] Create a student object with name, scores array, and two methods:
// One for average and one for grade (A/B/C based on average)

let student4 = {
    name: "Neha",
    scores: [90, 85, 95, 80, 90],

    getAverage: function() {
        let total = 0;

        for (let score of this.scores) {
            total = total + score;
        }

        return total / this.scores.length;
    },

    getGrade: function() {
        let average = this.getAverage();

        if (average >= 80) {
            return "A";
        } else if (average >= 60) {
            return "B";
        } else {
            return "C";
        }
    }
};

console.log("Student Name: " + student4.name);
console.log("Average Marks: " + student4.getAverage());
console.log("Grade: " + student4.getGrade());