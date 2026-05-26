const getAllProductsService = () => {

    return "Fetching all products";
  
  };
  
  const getProductByIdService = (id) => {
  
    if (!id) {
  
      const error =
        new Error("Product ID is required");
  
      error.statusCode = 400;
  
      throw error;
  
    }
  
    return `Fetching product with ID: ${id}`;
  
  };
  
  const addProductService = (productName) => {
  
    if (!productName) {
  
      const error =
        new Error("Product name is required");
  
      error.statusCode = 400;
  
      throw error;
  
    }
  
    return `Product Added: ${productName}`;
  
  };
  
  module.exports = {
    getAllProductsService,
    getProductByIdService,
    addProductService,
  };