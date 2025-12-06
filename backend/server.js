import express from "express";
import cors from "cors";
import mongoose from "mongoose";

console.log("Server file loaded");

const app = express();
app.use(express.json());
app.use(cors());

// 🔗 Connexion MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/taskmanager")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

// 🧱 Schéma + Modèle Task
const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Task = mongoose.model("Task", taskSchema);

// ✅ Route test
app.get("/", (req, res) => {
  res.send("API is working with MongoDB");
});

// 📥 Récupérer toutes les tâches
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    // On renvoie un id simple pour le front
    res.json(
      tasks.map((t) => ({
        id: t._id,
        title: t.title,
        completed: t.completed,
      }))
    );
  } catch (err) {
    console.error("GET /tasks error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ➕ Créer une tâche
app.post("/tasks", async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    const task = await Task.create({ title: title.trim() });

    res.status(201).json({
      id: task._id,
      title: task.title,
      completed: task.completed,
    });
  } catch (err) {
    console.error("POST /tasks error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✏️ Mettre à jour une tâche
app.put("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    const update = {};
    if (title !== undefined) update.title = title;
    if (completed !== undefined) update.completed = completed;

    const task = await Task.findByIdAndUpdate(id, update, { new: true });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({
      id: task._id,
      title: task.title,
      completed: task.completed,
    });
  } catch (err) {
    console.error("PUT /tasks error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🗑️ Supprimer une tâche
app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("DELETE /tasks error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🚀 Lancer serveur sur le port 3001
const PORT = 3001;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
