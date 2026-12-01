const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  const username = req.body.username;
  const password = req.body.password;

  // Check if username or password is missing
  if (!username || !password) {
      return res.status(404).json({ message: "Debe registrar nombre de usuario y contraseña" });
  }

  const existingUser = users.find(
    user => user.username === username
  );

  if (existingUser) {
    return res.status(400).json({message: "Nombre de usuario ya existente."});
  }

  users.push({username: username, password: password});
  //return res.status(201).json({message: users});
  return res.status(201).json({message: "Usuario registrado exitosamente!"});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
  //Write your code here
  let sorted = "";
  Object.entries(books).forEach(([id, book]) => {
    sorted = sorted +`
        ID: ${id}
        Título : ${book.title}
        Autor  : ${book.author}
        Reseñas: ${JSON.stringify(book.reviews)}
        -----------------------------`;
    });
  res.type("text/plain");
  return res.status(200).send(sorted);
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  let foundBook = books[isbn];

  if (!foundBook) {
    return res.status(404).json({
        message: "Libro no encontrado"
    });
  }

  return res.status(200).json({message: foundBook});
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
    const authorName = req.params.author;
    console.log(authorName)
    const foundBook = Object.entries(books).find(
        ([id, book]) => book.author === authorName
    );

    if (!foundBook) {
        return res.status(404).json({
            message: "Libro no encontrado"
        });
    }

  return res.status(200).json({message: foundBook});
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
    const title = req.params.title;
    const foundBook = Object.entries(books).find(
        ([id, book]) => book.title === title
    );

    if (!foundBook) {
        return res.status(404).json({
            message: "Libro no encontrado"
        });
    }

  return res.status(200).json({message: foundBook});
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    const isbn = req.params.isbn;
    let foundBook = books[isbn];
  
    if (!foundBook) {
      return res.status(404).json({
          message: "Libro no encontrado"
      });
    }
  
    return res.status(200).json({message: foundBook.reviews});
});

module.exports.general = public_users;
