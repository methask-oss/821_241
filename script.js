/*
object
*/

let student = [
    {
        age: 30,
        name: 'aa',
        grade: 'A',
    },
    {
        age: 50,
        name: 'bb',
        grade: 'B',
    }
]

for (let index = 0; index < student.length; index++) {
    console.log(student[index].age)
    console.log(student[index].name)
    console.log(student[index].grade)
}

//

//ประกาศฟังก์ชัน
function calculation_grade (score) {
if (score >= 80) {
    grade = 'A'
} else if (score >= 70) {
    grade = 'B'
}else if (score >= 60) {
    grade = 'C'
}else if (score >= 50) {
    grade = 'D'
}else {
    grade = 'F'
}
return grade
}
//เรียกใช้งานฟังก์ชัน
let grade1 = calculation_grade(80)
console.log(grade1)

let score = [10, 20, 30]
for (let index = 0; index < score.length; index++) {
    console.log('score' , score[index])
}
score = score.map((s) => {
    return s * 2
})

score.forEach((s) => {
    console.log('score' , s)
})