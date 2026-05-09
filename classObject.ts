class Animal {
    name : string;
    species : string;
    sound : string;

    constructor (name : string, species : string, sound : string) {
        this.name = name;
        this.species = species;
        this.sound = sound;

        
    }
    makeSound () {
            console.log(`${this.name} is making sound : ${this.sound}`);
        }
}
const cat = new Animal ('Catesh bhai', 'Cat', 'Meaw Meaw');
const dog = new Animal ('Dogesh bhau', 'Dog', 'Ghew Ghew');

cat.makeSound();