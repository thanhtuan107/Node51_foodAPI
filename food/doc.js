/**
 * controller: chua cac ham xu ly logic show du lieu
 *             - xu ly logic lay du lieu tu request, tuong tac voi service -> do lai cho frontend
 * service: chua cac ham logic xu ly du lieu, tuong tac voi database -> tra ve ket qua
 * models: chua cac model tuong ung voi cac bang trong database
 * common: chua cac khoi tao ket noi toi cac database
 * routers: chua cac route, tuong ung voi cac api
 * 
 * Cac thu vien:
 * extensionless : de giup import khong can them .js
 * nodemon: de load lai sever khi co code thay doi 
 * 
 * Tuong tac voi database:
 * mysql2: de ket noi toi mysql
 * sequelize: ORM tuong tac voi database
 * sequelize-auto: (database first) tu dong tao model tu database
 * prisma: ORM tuong tac voi database
 *         - npx prisma init: khoi tao thu muc prisma
 *          - npx prisma db pull : keo du lieu tu database ve
 *         - npx prisma generate: tao ra cac object de cham lay cac table, tuong ung voi database
 * dotenv: nap bien moi truong tu file .env
 */
