// database.js - ES6 modules son singletons por defecto
let connection = null;

const connect = () => {
  if (!connection) {
    connection = { status: 'connected', timestamp: Date.now() };
    console.log('Conectando a base de datos...');
  }
  return connection;
};

const disconnect = () => {
  connection = null;
  console.log('Desconectado');
};

export { connect, disconnect };