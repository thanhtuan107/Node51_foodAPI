// import { DataTypes } from "sequelize";
// import sequelize from "../../common/sequelize/init.sequelize";

// //CODE FIRST
// const Role = sequelize.define(
//     "Role", // ten su dung trong code
//     {
//         id:{
//             type: DataTypes.INTEGER,
//             primaryKey: true,
//             autoIncrement: true,
//             allowNull: false, 
//         },
//         name: {
//             type: DataTypes.STRING(255),
//             allowNull: false,
//         },
//         description: {
//             type: DataTypes.STRING(255),
//             allowNull: true,
//         },
//         isActive:{
//             type: DataTypes.BOOLEAN,
//             defaultValue: 1, // 1: active, 0: inactive
//         },
//         deleteBy:{
//             type: DataTypes.INTEGER,
//             allowNull: true, // Allow null if not deleted
//             defaultValue: 0,
//         },
//         isDelete:{
//             type: DataTypes.BOOLEAN,
//             allowNull: false,
//             defaultValue: 0, // 0: not deleted, 1: deleted
//         },
//         deleteAt: {
//             type: "TIMESTAMP",
//             allowNull: true, // Allow null if not deleted
//             defaultValue: null, // Default to null if not deleted
//         },
//         createAt:{
//             type: "TIMESTAMP",
//             allowNull: false,
//             defaultValue: sequelize.literal("CURRENT_TIMESTAMP"), // Automatically set to current timestamp
//         },
//         updateAt:{
//             type: "TIMESTAMP",
//             allowNull: false,
//             defaultValue: sequelize.literal("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"), // Automatically set to current timestamp
//         },  
//     },
//     {
//         tableName: "Roles", // ten cua table trong databases
//         timestamps: false, // Defaults : true , sequelize se tu quan li | false: tu quan li
//         freezeTableName: true, // Prevent Sequelize from pluralizing the table name
//     }
// )
// Role.sync({alter: false})

// export default Role;


// //DATABASE FIRST : di tao database truoc roi moi code

// //database => code | dung thu vien sequelize-auto de keo code
// // sequelize-auto -h <host> -d <database> -u <user> -x [password] -p [port]  --dialect [dialect] -c [/path/to/config] -o [/path/to/models] -t [tableName]
// /**
//  * <host>: localhost
//  * <database>: db_cyber_community
//  * <user>: root
//  * [password]: 1234
//  * port: 3307 port ben tay trai docker
//  * dialect: mysql/mongodb/postgres ...
//  * /path/to/config:   duong dan file config sequelize (KHONG SAI)
//  * [/path/to/models]: duong dan mong muon chua models sau khi keo vao
//  * [tabelName]: chi dinh bang keo tu trong database (neu khong co se keo het)
//  * -l esm : de su dung ES Modules
//  * -a [/path/to/additional.json]: de them cac thuoc tinh vao model
//  */
// // sequelize-auto -h localhost -d db_cyber_community -u root -x 1234 -p 3307  --dialect mysql  -o src\models\sequelize-auto -l esm -a src\models\additional.json
