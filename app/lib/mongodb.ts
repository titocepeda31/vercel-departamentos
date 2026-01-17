import { MongoClient, ServerApiVersion } from 'mongodb';



// const uri = process.env.MONGODB_URI;

const uri = process.env.MONGODB_URI;

console.log('>>> MONGODB_URI USADA POR NODE:', uri);

if (!uri) {
  throw new Error('MONGODB_URI no definida');
}


if (!uri) throw new Error('Falta MONGODB_URI en variables de entorno');

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (!global._mongoClientPromise) {
  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });
  global._mongoClientPromise = client.connect(); // guardamos promise para reusar
}

const clientPromise = global._mongoClientPromise!; // el ! le dice a TS que confíe en que existe
export default clientPromise;
