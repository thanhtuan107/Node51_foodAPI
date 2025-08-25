// import express from "express";
// import demoController from "../controllers/demo.controller.js";

// const demoRouter = express.Router();

// demoRouter.get(
//   "/check-server",
//   (req,res,next) => {
//     console.log(`mid1`);
//     next(); // Call next middleware or route handler
//   },
//   (req,res,next) => {
//     console.log(`mid2`);
//     next(1); // Call next middleware or route handler
//   },
//   (req,res,next) => {
//     console.log(`mid3`);
//     next(); // Call next middleware or route handler
//   },
//   demoController.checkServer
// );

// // NHAN DU LIEU O QUERY
// /**
//  * nhan biet : Sau dau '?' và trước dấu '&' là các tham số truy vấn
//  thuong dung cho: phan trang, loc du lieu, tim kiem
//  Tranh: thiet ke nhan qua body vi FE (axios) chan nhan du lieu qua body
//  */
// demoRouter.get("/query", demoController.query);
// // PATH PARAMS
// /**
//  * Nhan biet: duoc xac dinh bang day hai cham ':' trong URL
//  * Thuong dung cho: (lay/xoa/cap nhan) 1 phan cu the thong qua ID
//  * id: se luon la CHUOI (neu la so thi se chuyen ve chuoi so),
//  */
// demoRouter.put("/path/:id", demoController.path);
// // HEADERS
// /**
//  * Headers
//  * thuong dung khi xac thuc authorization, token, api key, metadata
//  */
// demoRouter.delete("/delete", demoController.delete);
// // BODY
// /**
//  * Thuong dung khi gui du lieu tu form, dang json, file
//  * Body se khong nhan duoc du lieu tu query va path params
//  * Phai su dung middleware de parse body
//  */
// demoRouter.post("/body", demoController.body);

// export default demoRouter;
