const { Sequelize, DataTypes } = require('sequelize');
const express = require('express');
// Initialize Express app
const app = express();

// Database connection setup through Sequelize
const sequelize = new Sequelize('FBR-KR4', 'postgres', '2234562', {
    host: 'localhost',
    dialect: 'postgres',
    port: 5432
});

// Test the database connection
sequelize.authenticate()
    .then(() => {
        console.log('Connection has been established successfully.');
    })
    .catch(err => {
        console.error('Unable to connect to the database:', err);
    });

// Middleware to parse JSON bodies
app.use(express.json());

// === MODELS ===
const User = sequelize.define('User', {
    first_name: { type: DataTypes.STRING, },
    second_name: { type: DataTypes.STRING, },
    age: { type: DataTypes.INTEGER, },
    created_at: { type: DataTypes.DATE, defaultValue: Sequelize.NOW },
    updated_at: { type: DataTypes.DATE, defaultValue: Sequelize.NOW }
}, {
    tableName: 'user',
    timestamps: true,
    underscored: true
}
);

// === ROUTES ===
app.post('/api/users', async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).send(user);
        console.log('User created:', user.toJSON());
    } catch (error) {
        res.status(400).send(error.message);
    }
});

app.get('/api/users', async (req, res) => {
    try {
        const users = await User.findAll();
        res.status(200).send(users);
    } catch (error) {
        res.status(500).send(error.message);
    }
})

app.get('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (user) {
            res.status(200).send(user);
        } else {
            res.status(404).send('User not found');
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
})

app.patch('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (user) {
            await user.update(req.body);
            res.status(200).send(user);
        } else {
            res.status(404).send('User not found');
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
})

app.delete('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (user) {
            await user.destroy();
            res.status(200).send('User deleted');
        } else {
            res.status(404).send('User not found');
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
})

sequelize.sync({ alter: true })
    .then(() => {
        console.log('Database & tables created!');
        app.listen(3000, () => {
            console.log('Server is running on http://localhost:3000');
        });
    })
    .catch(err => {
        console.error('Error syncing database:', err);
    });
