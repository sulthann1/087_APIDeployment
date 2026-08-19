const express = require('express');
// PERBAIKAN 1: Kita panggil dari folder models, BUKAN config/db
const db = require('./models'); 

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let databaseReady = false;
let databasePromise = null;

// Middleware untuk memastikan database terkoneksi sebelum melayani request
app.use(async (req, res, next) => {
    try {
        if (!databaseReady) {
            if (!databasePromise) {
                // PERBAIKAN 2: Gunakan fungsi authenticate() bawaan Sequelize
                databasePromise = db.sequelize.sync({alter:true});
            }

            await databasePromise;
            databaseReady = true;
        }

        next();

    } catch (error) {
        console.error("Error connecting to the database:", error.message);

        databasePromise = null;
        return res.status(500).json({
             error: "Database connection error" 
        });
    }
});

app.use('/api', require('./routes/api'));

async function startServer() {
    try {
        // PERBAIKAN 3: Gunakan authenticate() di sini juga
        await db.sequelize.authenticate();
        console.log("Berhasil terhubung ke Database Supabase!");
        
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Gagal menjalankan server:", error.message);
    }
}

startServer();

// PERBAIKAN 4 (WAJIB UNTUK VERCEL): Ekspor aplikasi Express Anda
module.exports = app;