class Person{
    getSleep(){
        console.log(`I am a Normal person. I sleep for eight hours`);
    }
}

class Student extends Person{
    getSleep(){
        console.log(`I am a student.I sleep for 7 hours.`);
    }
}

class NextLevelDeveloper extends Person{
    getSleep (){
       console.log(`I am a Next Lever Developer. I sleep for 6 hours`);
    }
}


const getSleepingHours =(param: Person) =>{
    param.getSleep() ;
}

const constance1 = new Person();
const constance2 = new Student();
const constans3 = new NextLevelDeveloper();

// getSleepingHours(constance2);







class Shape{
    getArea(){
        return 0;
    }
}

class Circle extends Shape{
    radius: number;

    constructor(radius: number){
        super()
        this.radius = radius;
    }
    getArea(radius: number){
        return Math.PI * this.radius * this.radius;
    }
}

class Rectangle extends Shape{
    length: number;
    width: number;

    constructor(length: number, width: number){
        super();
        this.length = length;
        this.width = width;
    }
    getArea(length: number, width: number){
        return this.length * this.width;
    }
}

const getArea = (param: Shape) =>{
    console.log (param.getArea());
}
const shape1 = new Shape();
const circle1 = new Circle(10);
const rectangular1 = new Rectangle(10, 20);

getArea(circle1);
getArea(rectangular1);