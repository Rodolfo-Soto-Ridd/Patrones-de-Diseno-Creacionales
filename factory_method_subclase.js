// Factory Method Pattern
class Creator {
  factoryMethod() {
    throw new Error('Implementar en subclase');
  }

  createProduct() {
    const product = this.factoryMethod();
    return product;
  }
}

class CarCreator extends Creator {
  factoryMethod() {
    return new Car('Toyota Camry');
  }
}

class BikeCreator extends Creator {
  factoryMethod() {
    return new Bike('Honda CBR');
  }
}

// Uso
const carCreator = new CarCreator();
const car = carCreator.createProduct();