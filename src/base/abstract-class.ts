abstract class Animal {
  constructor(public name: string) {}

  move() {
    console.log(`${this.name} is moving`)
  }

  abstract eat(): void
}

class Dog extends Animal {
  eat() {
    console.log(`${this.name} is eating`)
  }
}

class Cat extends Animal {
  eat() {
    console.log(`${this.name} is eating`)
  }
}

export function abstractClassExample() {
  const dog = new Dog('ddd')
  const cat = new Cat('ccc')

  dog.move()
  dog.eat()
  cat.move()
  cat.eat()
}
