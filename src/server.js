const Hapi = require('@hapi/hapi');
const routes = require('./routes');

const init = async () => {
    const isProduction = process.env.NODE_ENV === 'production';
    const port = Number(process.env.PORT) || (isProduction ? 80 : 5000);
    const host = process.env.HOST || (isProduction ? '0.0.0.0' : 'localhost');

    const server = Hapi.server({
        port,
        host,
        routes: {
            cors: {
                origin: ['*'], // Mengizinkan CORS dari semua asal
            },
        },
    });

    server.route(routes); // Menambahkan rute ke server

    await server.start();
    console.log(`Server berjalan pada ${server.info.uri}`);
};

// Menjalankan fungsi init untuk memulai server
init().catch((err) => {
    console.error(err);
    process.exit(1);
});