use("user");
// db.users.find()

// db.users.find({ name: "Jaden Gorczany" }).explain('executionStats')

// db.users.createIndex({name:1})

// db.users.getIndexes()

// db.users.dropIndex('email_1')

const cursor = db.users.find()

// console.log(cursor);
index = 1; 
while (cursor.hasNext()) {
    console.log("index: ", index);
    console.log(cursor.next());
    index++;
}