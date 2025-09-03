const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')

const prompt = require('prompt-sync')()

const username = prompt('What is your name? ')

const Customer = require('./models/customer.js')



const createCustomer = async () => {

    const createName = prompt("Enter customer name: ")

    const createAge = prompt("Enter customer age: ")

    const customer =  await Customer.create({name:createName, age: createAge})

    console.log(`Customer "${createName}" created successfully!`)
}

async function viewCustomers() {

    const customers = await Customer.find()

        console.log("Customer List")

        customers.forEach(customer =>
            console.log(`ID: ${customer._id} -- Name: ${customer.name}, Age: ${customer.age}`)
        )
    }




const updateCustomer = async () => {

    const id = prompt("Enter ID Of Customer You Wish To Update")

    const newName = prompt("Enter New Name")

    const newAge = prompt(" Enter New Age")

    const updatedCustomer = await Customer.findByIdAndUpdate(
        id,
        {name: newName, age: newAge},
        { new: true }
    )


    console.log(`Customer "${newName}" Updated Sucessfully!`)

}


const deleteCustomer = async () => {

    const id = prompt("Enter ID Of Customer You Wish To Delete")

    const deletedCustomer = await Customer.findByIdAndDelete(id)
    if (!deleteCustomer) {
        console.log("Can't Find")
    }
    else {
        console.log(`Customer "${deletedCustomer.name}" Deleted.`)
    }
}





console.log(`Your name is ${username}`)

const connect = async () => {
    // Connect to MongoDB using the MONGODB_URI specified in our .env file.
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')

    await runQueries()

    await mongoose.disconnect()
    console.log('Disconnected from MongoDB')

    process.exit()
}

async function showMenu() {
    console.log(`
Welcome to the CRM

What would you like to do?

  1. Create a customer
  2. View all customers
  3. Update a customer
  4. Delete a customer
  5. Quit
    `);

    const choice = prompt("Number of action to run: ")

    switch (choice) {
        case "1":
            await createCustomer()
            break;
        case "2":
            await viewCustomers()
            break;
        case "3":
            await updateCustomer()
            break;
        case "4":
            await deleteCustomer()
            break;
        case "5":
            console.log("Exiting...")
            await mongoose.connection.close()
            process.exit(0)
        default:
            console.log("Invalid choice, please try again!")
    }

    await showMenu()
}


const runQueries = async () => {
    console.log('Queries running.')
    // The functions calls to run queries in our db will go here as we write them.
    await showMenu()
    await createCustomer()
    await viewCustomers()
    await updateCustomer()
    await deleteCustomer()


    // await findTodos()
    //await updateTodo()
    //await deleteTodo()
}

connect()