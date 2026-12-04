const { Book } = require("../model/book.model");

const handelBookStoreController = async (req, res) => {
    try {
        const body = req.body;

        if (!body.BookName || !body.BookTitle || !body.Author || !body.SellingPrice) {
            return res.status(400).json({
                Message: "All fields are required",
                Success: false
            });
        }

        const bookAdd = await Book.create(body);

        if (bookAdd) {
            return res.status(201).json({
                Message: "Book added successfully",
                Success: true,
                Id: bookAdd._id
            });
        }

    } catch (error) {
        return res.status(500).json({
            Message: error.message,
            Success: false
        });
    }
};

const handelBookListController = async (req, res) => {
    try {
        const bookList = await Book.find();
        return res.status(200).json({
            Message: "Book lists retrieved successfully",
            Success: true,
            TotalCount: bookList.length,
            BookList: bookList,
        });
    } catch (error) {
        return res.status(400).json({
            Message: error.message,
            Success: false
        });
    }
};

const handelBookDeleteController = async (req, res) => {
  const body = req.body;
  try {
    const deleted = await Book.deleteOne({ _id: body.Id });
    console.log("deleted", deleted);
    if (deleted.deletedCount > 0) {
      return res.json({
        Message: "Book deleted successfully !",
        Success: true,
      });
    }
  } catch (error) {
    return res.status(400).json({ Message: error.message, Success: false });
  }
};

const handleBookUpdateController = async (req, res) => {
  try {
    const body = req.body;

    const updating = await Book.updateOne({ _id: body?.Id }, { $set: body });

    if (updating?.acknowledged) {
      return res.json({
        Message: "Book updated successfully !",
        Success: true,
      });
    }
  } catch (error) {
    return res.status(400).json({ Message: error.message, Success: false });
  }
};

module.exports = { handelBookStoreController, handelBookListController, handelBookDeleteController, handleBookUpdateController };