const mongoose = require('mongoose');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://YourMongoAdmin:1234@localhost:27017/admin';

app.use(express.json());

// Подключение к MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Connection error:', err));


// === Модели данных ===
const userSchema = new mongoose.Schema({
    ID: { type: mongoose.Schema.Types.ObjectId, default: () => new mongoose.Types.ObjectId(), unique: true },
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    age: { type: Number, min: 18 },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now }

});
const User = mongoose.model('User'
    , userSchema);

app.get('/', (req, res) => {
    res.send('API status: active');
});

app.post('/users', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).send(user);
    } catch (err) {
        res.status(400).send(err.message);
    }
});

app.get('/users', async (req, res) => {
    try {
        const users = await User.find();
        res.send(users);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.patch('/users/:id', async (req, res) => {
    try {
        req.body.updated_at = new Date();
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: 'after' } // Возвращает обновленный документ
        );
        if (!user) return res.status(404).send('User not found');
        res.send(user);
    } catch (err) {
        res.status(400).send(err.message);
    }
});

app.delete('/users/:id', async (req, res) => {
        try {
            const user = await User.findByIdAndDelete(req.params.id);
            if (!user) return res.status(404).send('User not found');
            res.send(user);
        } catch (err) {
            res.status(500).send(err.message);
        }
    });
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
