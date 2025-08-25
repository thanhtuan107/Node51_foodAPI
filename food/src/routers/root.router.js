import express from 'express';
// import demoRouter from "./demo.router";
import foodRouter from "./food.router";

const rootRouter = express.Router();

// rootRouter.use('/demo', demoRouter);
rootRouter.use('/food', foodRouter);

export default rootRouter;