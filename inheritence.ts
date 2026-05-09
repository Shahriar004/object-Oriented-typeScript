class Parent {
     name: string;
    age: number;
    address: string;

    constructor(name: string, age: number, address: string){
        this.name = name;
        this.age = age;
        this.address = address;
    }

    getSleep( numOfHours: number){
        console.log(`${this.name} ${numOfHours} ghonta ghumai ghumai katai`);
    }
}

class Student extends Parent {
   

}

class Teacher extends Parent{
    designation: string;

    constructor( name: string, age: number, address: string, designation: string){
        super(name, age, address)

        this.designation = designation;
    }
    getClass (hourOfClass: number){
        console.log(`${this.name} takes classes for ${hourOfClass} hours`);
    }
}

const teacher1 = new Teacher('Mr. Smart Teacher', 30, "Bangladeshi", 'Senior teacher');
teacher1.getClass(4); 
const student1 = new Student('Atik ME', 23, 'inBangladesh');
// student1.getSleep(12);