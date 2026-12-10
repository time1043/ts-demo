interface Animal {
  name: string
  eat(): void
}

class Dog implements Animal {
  name = 'Dog'

  eat() {
    console.log('Dog is eating')
  }
}

class Cat implements Animal {
  name = 'Cat'

  eat() {
    console.log('Cat is eating')
  }
}

export function interfaceExample() {
  const dog: Animal = new Dog()
  const cat: Animal = new Cat()

  dog.eat()
  cat.eat()
  console.log(dog.name, cat.name)
}
