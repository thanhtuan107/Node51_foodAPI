// import demoService from "../services/demo.service";
import restaurantService from '../services/food.service.js';
import { responseSuccess } from "../common/helper/response.helper";

const restaurantController = {
  like: async (req, res, next) => {
    try {
      const { userId, resId } = req.body;
      const result = await restaurantService.likeRestaurant(userId, resId);
      res.json(responseSuccess(result, "Liked restaurant", 200));
    } catch (error) { next(error); }
  },
  unlike: async (req, res, next) => {
    try {
      const { userId, resId } = req.body;
      const result = await restaurantService.unlikeRestaurant(userId, resId);
      res.json(responseSuccess(result, "Unliked restaurant", 200));
    } catch (error) { next(error); }
  },
  getLikesByRestaurant: async (req, res, next) => {
    try {
      const { restaurantId } = req.params;
      const result = await restaurantService.getLikesByRestaurant(Number(restaurantId));
      res.json(responseSuccess(result, "Likes by restaurant", 200));
    } catch (error) { next(error); }
  },
  getLikesByUser: async (req, res, next) => {
    try {
      const { userId } = req.params;
      const result = await restaurantService.getLikesByUser(Number(userId));
      res.json(responseSuccess(result, "Likes by user", 200));
    } catch (error) { next(error); }
  },
  addReview: async (req, res, next) => {
    try {
      const { userId, resId, amount } = req.body;
      // content không có trong bảng RateRestaurants
      const result = await restaurantService.addReview(userId, resId, null, amount);
      res.json(responseSuccess(result, "Review added", 200));
    } catch (error) { next(error); }
  },
  getReviewsByRestaurant: async (req, res, next) => {
    try {
      const { restaurantId } = req.params;
      const result = await restaurantService.getReviewsByRestaurant(Number(restaurantId));
      res.json(responseSuccess(result, "Reviews by restaurant", 200));
    } catch (error) { next(error); }
  },
  getReviewsByUser: async (req, res, next) => {
    try {
      const { userId } = req.params;
      const result = await restaurantService.getReviewsByUser(Number(userId));
      res.json(responseSuccess(result, "Reviews by user", 200));
    } catch (error) { next(error); }
  },
  addOrder: async (req, res, next) => {
    try {
      const { userId, foodId, amount } = req.body;
      const result = await restaurantService.addOrder(userId, foodId, amount);
      res.json(responseSuccess(result, "Order added", 200));
    } catch (error) { next(error); }
  },
  getOrdersByUser: async (req, res, next) => {
    try {
      const { userId } = req.params;
      const result = await restaurantService.getOrdersByUser(Number(userId));
      res.json(responseSuccess(result, "Orders by user", 200));
    } catch (error) { next(error); }
  }
};

export default restaurantController;
