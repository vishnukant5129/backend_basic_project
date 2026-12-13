use("user");
db.users.find()

db.users.find({ name: "Jaden Gorczany" }).explain('executionStats')

// db.users.createIndex({name:1})

// db.users.getIndexes()

// db.users.dropIndex('email_1')