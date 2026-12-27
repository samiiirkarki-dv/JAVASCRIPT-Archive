// static = keyboard that defines properties or method that belong
//          to a class itself rather than the object created
//          form thta class (class owns anything static, not the objects)

class mathUtil {
  static PI = 3.14159;

  static getDiamter(radius) {
    return radius * 2;
  }

  static getCircumference(radius) {
    return 2 * this.PI * radius;
  }
  static getArea(radius) {
    return this.PI * radius * radius;
  }
}

console.log(mathUtil.PI);
console.log(mathUtil.getDiamter(6));
console.log(mathUtil.getCircumference(3));
console.log(mathUtil.getArea(10));

class User {
  static userCount = 0;

  constructor(username) {
    this.username = username;
    User.userCount++;
  }

  static getUserCount() {
console.log(`There are ${this.userCount} users online`);
  }

  sayHello() {
    console.log(`Hello, My user name is ${this.username}`);
  }
}

const user1 = new User("samir");
const user2 = new User("curry");
const user3 = new User("lebron");

user1.sayHello();
user2.sayHello();
user3.sayHello();

console.log(User.getUserCount);

console.log(user1.username);
console.log(user2.username);
console.log(user3.username);
User.getUserCount();

console.log(User.userCount);
