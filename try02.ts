class Animal {
    

    constructor(public name: string, public species: string, public sound: string){
       
    }   
    
    makeSound(){
        console.log(`${this.name} is doing sound : ${this.sound}`);
    }
}
    
const dog = new Animal('Dogesh bhau', 'Dog', 'Ghew Ghew');
dog.makeSound();