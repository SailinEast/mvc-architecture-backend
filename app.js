import express from 'express';

const app = express();
const port = 3000;

express.json()

app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${port}`);
})