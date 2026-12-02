// Se ejecuta antes de cada archivo de pruebas.
// Las pruebas nunca usan el .env real ni se conectan a Neon.
process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "secreto-solo-para-pruebas";
