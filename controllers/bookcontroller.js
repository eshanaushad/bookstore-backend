const Books = require('../models/bookmodel')
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// add book - create -
exports.addBook = async (req, res) => {
    console.log("Inside Add Book");
    console.log(req.files);
    const { title, author, noOfPages, imageUrl, price, discountPrice, abstract, publisher, language, isbn, category } = req.body
    const userMail = req.payload
    var uploadImage = []
    req.files.map(item => uploadImage.push(item.filename))
    console.log(title, author, noOfPages, imageUrl, price, discountPrice, abstract, publisher, language, isbn, category, uploadImage, userMail);
    try { 
        const existingBook = await Books.findOne({ title, userMail })
        if (existingBook) {
            res.status(401).json("You have already added the book")
        } else {
            const newBook = new Books({
                title, author, noOfPages, imageUrl, price, discountPrice, abstract, publisher, language, isbn, category, uploadImage, userMail
            })
            await newBook.save()
            res.status(200).json({ messge: "Book Added", newBook })
        }
    } catch (err) {
        res.status(500).json(err)
    }
}

// get all books
exports.getAllBooks = async (req, res) => {
    console.log(req.query);
    const searchKey = req.query.search
    console.log('Inside Add books');
    try {
        const query = {
            title: {
                $regex: searchKey,
                $options: "i"
            }
        }
        const AllBooks = await Books.find(query)
        res.status(200).json(AllBooks)

    }
    catch (err) {
        res.status(500).json("Error" + err)
    }

}

exports.getHomeBooks = async (req, res) => {
    try {
        const homeBooks = await Books.find().sort({ _id: -1 }).limit(4)
        res.status(200).json(homeBooks)

    }
    catch (err) {
        res.status(500).json("Error" + err)

    }
}

exports.viewABooks = async (req, res) => {
    console.log('Inside viewBooks');
    const { id } = req.params
    console.log(id);
    try {
        const Book = await Books.findOne({ _id: id })
        res.status(200).json(Book)
    }
    catch (err) {
        res.status(500).json("err" + err)

    }


}

// get all books - adminside
exports.getAllBooksByAdmin = async (req, res) => {
    try {
        const adminBooks = await Books.find()
        res.status(200).json(adminBooks)

    }
    catch (err) {
        res.status(500).json("Error" + err)

    }
}

exports.makePayment = async (req, res) => {
    const { bookDetails } = req.body
    const email = req.payload
    // console.log(req.body, email);
    // console.log(bookDetails);

    try {
        console.log("inside try");

        const existingBook = await Books.findByIdAndUpdate(bookDetails._id, {
            title: bookDetails.title,
            author: bookDetails.author,
            noOfPages: bookDetails.noOfPages,
            imageUrl: bookDetails.imageUrl,
            price: bookDetails.price,
            discountPrice: bookDetails.discountPrice,
            abstract: bookDetails.abstract,
            publisher: bookDetails.publisher,
            language: bookDetails.language,
            isbn: bookDetails.isbn,
            category: bookDetails.category,
            uploadImage: bookDetails.uploadImage,
            status: "Sold",
            userMail: bookDetails.userMail,
            bought: email
        }, { new: true })
        console.log(existingBook);
        //create stripe checkout session

        const line_items = [
            {
                price_data: {
                    currency: "usd",
                    product_data: {
                        name: bookDetails.title,
                        description: `${bookDetails.author} | ${bookDetails.publisher}`,
                        images: [bookDetails.imageUrl],
                        metadata: {
                            title: String(bookDetails.title),
                            author: String(bookDetails.author),
                            noOfPages: String(bookDetails.noOfPages),
                            imageUrl: String(bookDetails.imageUrl),
                            price: String(bookDetails.price),
                            discountPrice: String(bookDetails.discountPrice),
                            abstract: String(bookDetails.abstract),
                            publisher: String(bookDetails.publisher),
                            language: String(bookDetails.language),
                            isbn: String(bookDetails.isbn),
                            category: String(bookDetails.category),
                            uploadImage: String(bookDetails.uploadImage),
                            status: "Sold",
                            userMail: String(bookDetails.userMail),
                            bought: String(email)
                        }
                        ,
                    },
                    unit_amount: Math.round(Number(bookDetails.discountPrice) * 100),
                },
                quantity: 1,
            },
        ];

        const session = await stripe.checkout.sessions.create({
            //purchased using card
            payment_method_types: ["card"],

            success_url: 'http://localhost:5173/payment-success',
            cancel_url: 'http://localhost:5173/payment-error',

            //details of purchased product
            line_items,
            mode: 'payment',
        });
        console.log(session);

        res.status(200).json({ url: session.url });

        // res.status(200).json({sessionID:session.id})

    }
    catch (err) {
        res.status(500).json("Err" + err)
    }
}

exports.addBook = async(req,res)=>{
    console.log("inside addbook");
    const {price,discountPrice,abstract,publisher}=req.body

    try{
        const exbook = await books.findOne({title,userMail})
        if(exbook){
            res.status(401).json("already added")
        }
        else{
            const newbook = new books({title,author,noOfPages,imageUrl,price,discountPrice,abstract})
            newbook.save()
            res.status(200).json({msge:"book added",newbook})
        
        }

    }
    catch(err){
        res.status(500).json(err)

    }

}