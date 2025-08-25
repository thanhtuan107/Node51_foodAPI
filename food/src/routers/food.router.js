import express from 'express';
import restaurantController from '../controllers/demo.controller';

const foodRouter = express.Router();

// Like a restaurant
foodRouter.post('/like', restaurantController.like);

// Unlike a restaurant
foodRouter.post('/unlike', restaurantController.unlike);

// Get likes by restaurant
foodRouter.get('/likes/restaurant/:restaurantId', restaurantController.getLikesByRestaurant);

// Get likes by user
foodRouter.get('/likes/user/:userId', restaurantController.getLikesByUser);

// Add review
foodRouter.post('/review', restaurantController.addReview);

// Get reviews by restaurant
foodRouter.get('/reviews/restaurant/:restaurantId', restaurantController.getReviewsByRestaurant);

// Get reviews by user
foodRouter.get('/reviews/user/:userId', restaurantController.getReviewsByUser);

// Add order
foodRouter.post('/order', restaurantController.addOrder);

// Get orders by user
foodRouter.get('/orders/user/:userId', restaurantController.getOrdersByUser);

export default foodRouter;
