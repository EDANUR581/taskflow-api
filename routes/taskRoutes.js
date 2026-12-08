
const express = require("express");

const router = express.Router();

const {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
}= require("../controllers/taskcontroller");

// Tüm görevleri listele
router.get("/", getTasks);

// Yeni görev oluştur
router.post("/", createTask);

// Görev detayını getir
router.get("/:id", getTaskById);

// Görevi güncelle
router.put("/:id", updateTask);

// Görevi sil
router.delete("/:id", deleteTask);

module.exports = router;
