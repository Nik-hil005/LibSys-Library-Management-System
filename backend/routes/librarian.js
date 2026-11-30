const express = require("express");
const  router = express.Router();
const {librarianController} = require("../controller/librarian")
const {booksController} = require("../controller/books")
const {upload} = require("../utils/cloudConfig")

const {userAuth} = require("../middlewares/userAuth");
const {checkRole} = require("../middlewares/checkRole");

// RESTful Book Management for Librarians & Admins
router.get("/books", userAuth, checkRole(["admin", "librarian"]), booksController.getAllBooks);
router.post("/books", userAuth, checkRole(["admin", "librarian"]), upload.single("coverImage"), booksController.addNewBook);
router.put("/books/:id", userAuth, checkRole(["admin", "librarian"]), booksController.updateBook);
router.delete("/books/:id", userAuth, checkRole(["admin", "librarian"]), booksController.deleteBook);

router.get("/bookissued",userAuth,checkRole(["admin", "librarian"]),librarianController.bookIssued)
router.get("/issuerequest",userAuth,checkRole("librarian"),librarianController.issueRequest)
router.get("/returnrequest",userAuth,checkRole("librarian"),librarianController.returnRequest)
router.put("/approverequest/:id",userAuth,checkRole("librarian"),librarianController.approveRequest)
router.put("/approvereturnrequest/:id",userAuth,checkRole("librarian"),librarianController.approveReturnRequest)



module.exports = router