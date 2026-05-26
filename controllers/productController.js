const path = require("path");

const {
  getAllProductsService,
  getProductByIdService,
  addProductService,
} = require("../services/productService");

// HTML Page
const getProductsPage = (req, res) => {

  res.sendFile(
    path.join(__dirname,
    "../VIEW/products.html")
  );

};

// GET Products
const getAllProducts =
(req, res, next) => {

  try {

    const result =
      getAllProductsService();

    res.send(result);

  } catch (error) {

    next(error);

  }

};

// GET Product By ID
const getProductById =
(req, res, next) => {

  try {

    const result =
      getProductByIdService(
        req.params.id
      );

    res.send(result);

  } catch (error) {

    next(error);

  }

};

// POST Product
const addProduct =
(req, res, next) => {

  try {

    const { productName } = req.body;

    console.log(productName);

    const result =
      addProductService(productName);

    res.send(result);

  } catch (error) {

    next(error);

  }

};

module.exports = {
  getProductsPage,
  getAllProducts,
  getProductById,
  addProduct,
};