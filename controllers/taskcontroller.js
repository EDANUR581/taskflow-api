
let tasks = [
    {
        id: 1,
        title: "Web sitesi tasarımı",
        description: "Ana sayfa hazırlanacak",
        assignee: "Ahmet",
        status: "pending",
        priority: "high",
        createdAt: new Date().toISOString()
    }
];

// 1. Tüm görevleri listeleme
const getTasks = (req, res) => {
    res.status(200).json(tasks);
};

// 2. Belirli bir görevin detayını görüntüleme
const getTaskById = (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Görev bulunamadı."
        });
    }

    res.status(200).json(task);
};

// 3. Yeni görev oluşturma
const createTask = (req, res) => {
    const { title, description, assignee, priority } = req.body;

    if (!title || !description || !assignee || !priority) {
        return res.status(400).json({
            message: "Lütfen tüm görev bilgilerini doldurun."
        });
    }

    const newTask = {
        id: tasks.length > 0
            ? Math.max(...tasks.map(task => task.id)) + 1
            : 1,
        title,
        description,
        assignee,
        status: "pending",
        priority,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Görev başarıyla oluşturuldu.",
        task: newTask
    });
};

// 4. Görev güncelleme
const updateTask = (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Görev bulunamadı."
        });
    }

    const { title, description, assignee, status, priority } = req.body;

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (assignee !== undefined) task.assignee = assignee;
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;

    res.status(200).json({
        message: "Görev başarıyla güncellendi.",
        task
    });
};

// 5. Görev silme
const deleteTask = (req, res) => {
    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Görev bulunamadı."
        });
    }

    tasks.splice(taskIndex, 1);

    res.status(200).json({
        message: "Görev başarıyla silindi."
    });
};

// Fonksiyonları dışarı aktarma
module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
