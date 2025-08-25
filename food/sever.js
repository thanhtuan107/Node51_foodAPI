import express from 'express';
import rootRouter from './src/routers/root.router';
import { responseError } from './src/common/helper/response.helper';
import { appError } from './src/common/app-error/app-error.error';
 
const app = express();

express.json(); // Middleware to parse JSON bodies

app.use(express.json()); // Middleware to parse JSON bodies

app.use('/api', rootRouter)

//middleware dac biet
app.use(appError);

// Middleware to parse JSON bodies
const port = 3069;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

export default app;