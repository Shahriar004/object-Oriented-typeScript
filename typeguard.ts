type AlphaNumeric = number | string;
const add = (num1: AlphaNumeric, num2: AlphaNumeric) => {
    if(typeof num1 === 'number' && typeof num2 === 'number'){
        return num1 + num2;
    }
    else{
        return num1.toString() + num2.toString();
    }
}

const result = add(2, 2);
// console.log(result);

type User = {
    name: string;
};

type Admin = {
    name: string;
    role: "Admin"
}

const UserInfo = (user: User | Admin) => {
    if('role' in user){
        console.log(`${user.name} is playing a role for ${user.role}`);
    }
    else {
        console.log(`${user.name}`);
    }
}

UserInfo({name:'Abir', role: "Admin"});