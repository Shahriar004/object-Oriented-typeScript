class Person{
    name: string;

    constructor(name: string){
        this.name = name;
    }

    getSleep(numberOfHours: number){
        console.log(`${this.name} sleeps for ${numberOfHours} hours`);
    }

}

class Student extends Person{
    constructor(name: string){
        super(name);
    }

    doStudy(numberOfHours: number){
        console.log(`${this.name} studies for ${numberOfHours} hours`);
    }
}

class Teacher extends Person{
    constructor(name: string){
        super(name);
    }

    takeClasses(numberOfHours: number){
        console.log(`${this.name} takes classes for ${numberOfHours} hours`);
    }
}


const getInfo = (user: Person) =>{
    if(user instanceof Student){
     user.doStudy(12);  
    }
    else if(user instanceof Teacher){
        user.takeClasses(2);
    }
    else {
        user.getSleep(12);
    }
};

const student1 = new Student ('Anas');
const teacher1 = new Teacher("Mr. teacher");
const person1  = new Person('Mr. Person');

getInfo(student1);
getInfo(teacher1);
getInfo(person1);