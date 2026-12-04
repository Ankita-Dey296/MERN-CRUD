import React, { useState, useEffect } from "react";
import { bookBaseUrl } from '../axiosInstance';
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";

const Home = () => {
  const [bookFrom, setBookForm] = useState({
    "BookName": "",
    "BookTitle": "",
    "Author": "",
    "SellingPrice": "",
    "PublishDate": "",
    "Id": "",
  });

  const [bookList, setBookList] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false);

  const getAllbookList = async () => {
    try {
      const { data } = await bookBaseUrl.get("booklists");
      setBookList(data?.BookList);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllbookList();
  }, []);

  const handelFormChange = (e) => {
    const { name, value } = e.target;
    setBookForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handelFormSubmit = async () => {
    try {
      if (!isUpdating) {
        if (!bookFrom.BookName || !bookFrom.BookTitle || !bookFrom.Author || !bookFrom.SellingPrice) {
          alert("Please fill in all required fields.");
          return;
        }
        const { data } = await bookBaseUrl.post("/addbook", bookFrom);
        if (data?.Success) {
          alert(data?.Message);
          getAllbookList();
          setBookForm({
            "BookName": "",
            "BookTitle": "",
            "Author": "",
            "SellingPrice": "",
            "PublishDate": "",
          });
          setIsUpdating(false);
        }
      } else {

        const { data } = await bookBaseUrl.put("/updatebook", bookFrom);
        if (data?.Success) {
          alert(data?.Message);
          getAllbookList();
          setBookForm({
            "BookName": "",
            "BookTitle": "",
            "Author": "",
            "SellingPrice": "",
            "PublishDate": "",
            "Id": "",
          });
          setIsUpdating(false);
        }

      }

    } catch (error) {
      console.log("Error:", error.response?.data);
      console.log("Status:", error.response?.status);
    }
  };

  const handelBookDelete = async (id) => {
    try {
      const { data } = await bookBaseUrl.post("/deletebook", { Id: id });
      console.log("Book deleted successfully:", data);
      getAllbookList(); // Refresh the book list
    } catch (error) {
      console.log("Error:", error.response?.data);
    }
  };

  const handelBookEdit = async (book) => {
    setBookForm({
      "BookName": book?.BookName,
      "BookTitle": book?.BookTitle,
      "Author": book?.Author,
      "SellingPrice": book?.SellingPrice,
      PublishDate: book?.PublishDate ? book.PublishDate.split("T")[0] : "",
      "Id": book?._id,
    });
    setIsUpdating(true);
  };

  console.log("bookFrom", bookFrom);
  return (
    <div className="w-full px-5 min-h-[calc(100vh-60px)]">
      <div className="w-full grid grid-cols-5 gap-3 my-4">
        <div className="w-full flex flex flex-col gap-2">
          <label htmlFor="bookName">Book Name</label>
          <input
            type="text"
            placeholder="Book Name"
            className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2 "
            name="BookName"
            value={bookFrom.BookName}
            onChange={handelFormChange}
          />
        </div>
        <div className="w-full flex flex flex-col gap-2">
          <label htmlFor="bookName">Book Title</label>
          <input
            type="text"
            placeholder="Book Title"
            className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2 "
            name="BookTitle"
            value={bookFrom.BookTitle}
            onChange={handelFormChange}
          />
        </div>
        <div className="w-full flex flex flex-col gap-2">
          <label htmlFor="bookName">Author</label>
          <input
            type="text"
            placeholder="Author"
            className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2 "
            name="Author"
            value={bookFrom.Author}
            onChange={handelFormChange}
          />
        </div>
        <div className="w-full flex flex flex-col gap-2">
          <label htmlFor="bookName">Selling Price</label>
          <input
            type="text"
            placeholder="Selling Price"
            className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2 "
            name="SellingPrice"
            value={bookFrom.SellingPrice}
            onChange={handelFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="bookName">Publish Date</label>
          <input
            type="date"
            placeholder="Publish Date"
            className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2 "
            name="PublishDate"
            value={bookFrom.PublishDate}
            onChange={handelFormChange}
          />
        </div>
      </div>
      <div className="w-full flex justify-end">
        <button className="bg-gray-700 text-white h-9 w-22 rounded-sm cursor-pointer" onClick={handelFormSubmit}>
          Submit
        </button>
      </div>
      <div className="w-full mt-10">
        <div className="w-full">
          <table className="w-full bg-white divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Name
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Title
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Author
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Selling Price
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Publish Date
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {
                bookList?.map((book, index) => {
                  return (
                    <tr className="hover:bg-gray-200" key={index}>
                      <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{book?.BookName}</td>
                      <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{book?.BookTitle}</td>
                      <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{book?.Author}</td>
                      <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{book?.SellingPrice}</td>
                      <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                        {book?.PublishDate ? book.PublishDate.split("T")[0] : ""}
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap">
                        <div className="w-20 flex justify-center gap-5">
                          <div className="h-8 w-8 flex justify-center items-center bg-red-100 text-red-600 rounded text-lg cursor-pointer" onClick={() => handelBookDelete(book._id)}>
                            <span><MdDelete /></span>
                          </div>
                          <div className="h-8 w-8 flex justify-center items-center bg-green-100 text-green-600 rounded text-lg cursor-pointer" onClick={() => handelBookEdit(book)}>
                            <span><MdEdit /></span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )
                })
              }
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Home