import express from 'express';
import cors from 'cors';
import userRouter from './routes/userRouter.js';
import adminRouter from './routes/adminRoute.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
    res.send('Hello, World!');
});


app.use('/api', userRouter);

app.use('/api/admin', adminRouter);




app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
