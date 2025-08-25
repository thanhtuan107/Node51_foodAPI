// import pool from '../common/mysql2/init.mysql2';
// import sequelize from '../common/sequelize/init.sequelize';
// import models from '../models/app.model';
// import Role from '../models/my-models/role.models';
import prisma from '../common/prisma/init.prisma'; // Import Prisma client if needed
import { BadRequestException } from '../common/helper/exception.helper';

const restaurantService = {
  // Like a restaurant
  likeRestaurant: async (userId, resId) => {
    return await prisma.LikeRestaurants.create({ data: { userId, resId, dateLike: new Date() } });
  },
  // Unlike a restaurant
  unlikeRestaurant: async (userId, resId) => {
    return await prisma.LikeRestaurants.delete({ where: { userId_resId: { userId, resId } } });
  },
  // Get likes by restaurant
  getLikesByRestaurant: async (resId) => {
    return await prisma.LikeRestaurants.findMany({ where: { resId } });
  },
  // Get likes by user
  getLikesByUser: async (userId) => {
    return await prisma.LikeRestaurants.findMany({ where: { userId } });
  },
  // Add review (rate)
  addReview: async (userId, resId, content, amount) => {
    // content không có trong bảng RateRestaurants, chỉ có amount
    return await prisma.RateRestaurants.create({ data: { userId, resId, amount, dateRate: new Date() } });
  },
  // Get reviews by restaurant
  getReviewsByRestaurant: async (resId) => {
    return await prisma.RateRestaurants.findMany({ where: { resId } });
  },
  // Get reviews by user
  getReviewsByUser: async (userId) => {
    return await prisma.RateRestaurants.findMany({ where: { userId } });
  },
  // Add order
  addOrder: async (userId, foodId, amount) => {
    return await prisma.Orders.create({ data: { userId, foodId, amount, createdAt: new Date() } });
  },
  // Get orders by user
  getOrdersByUser: async (userId) => {
    return await prisma.Orders.findMany({ where: { userId } });
  }
};

export default restaurantService;