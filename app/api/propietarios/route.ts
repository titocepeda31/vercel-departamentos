import clientPromise from '../../lib/mongodb';

export async function GET() {
  try {
    const client = await clientPromise;       // conexión MongoDB
    const db = client.db('departamentoss');             // reemplaza con tu base de datos
    const users = await db.collection('propietarios').find().toArray();

    return new Response(JSON.stringify(users), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ message: 'Error leyendo la colección' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
