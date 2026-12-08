/*const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("TASKFLOW API çalışıyor!");
});

app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor.`);
});
*/

const express = require("express");

const app = express();

const PORT = 3000;

// JSON verilerini okuyabilmek için
app.use(express.json());
// Logger middleware'i projeye dahil et
const logger = require("./middleware/logger");
app.use(logger);

// Görev rotalarını projeye dahil et
const taskRoutes = require("./routes/taskRoutes");

app.use("/tasks", taskRoutes);

// Ana sayfa
app.get("/", (req, res) => {
    res.send("TASKFLOW API çalışıyor!");
});

// Sunucuyu başlat
app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor.`);
});
