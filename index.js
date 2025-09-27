const db = require("./models/index");

// insert data in tenant
async function forInsertData() {
    try {
        const Tenant = db.models.Tenant;
        await Tenant.create({ username: "yogesh_12", email: "test@gmail.com" });
    } catch (e) {
        console.log(e);
    }
}
// insert data in master'
async function forInsertDataInMaster() {
    try {
        const Master = db.models.Master;
        await Master.create({ username: "jai_12", email: "demo@gmail.com" });
    } catch (e) {
        console.log(e);
    }
}

// forInsertData();
forInsertDataInMaster();