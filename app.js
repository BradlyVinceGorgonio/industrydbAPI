const express = require('express');
const app = express();
require('dotenv').config();

const setupSwagger = require('./swagger');
setupSwagger(app);


app.use(express.json());

const industryRoutes = require('./routes/industry.routes');
app.use('/industry', industryRoutes);

const PORT = 3004;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;