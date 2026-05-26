const form =
  document.getElementById("productForm");

form.addEventListener("submit",
async (e) => {

  e.preventDefault();

  const productName =
    document.getElementById("product").value;

  console.log(productName);

  try {

    const response =
      await axios.post(
        "/api/products",
        {
          productName,
        }
      );

    alert(response.data);

  } catch (error) {

    console.log(error.response.data);

    alert(error.response.data.message);

  }

});