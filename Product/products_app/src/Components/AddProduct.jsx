import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button, Form, Table } from "react-bootstrap";
// import { toast, ToastContainer } from "react-toastify/unstyled";

export const BASE_API_URL = "http://localhost:8080/products-api";

function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [productList, setProductList] = useState([]);
  const [id, setId] = useState("");

  function getAllProducts() {
    axios
      .get(BASE_API_URL + "/allProducts")
      .then((res) => {
        setProductList(res.data);
      })
      .catch((e) => {
        alert("Error while fetching data!");
      });
  }

  function addProduct() {
    const product = { name, price };
    axios
      .post(BASE_API_URL + "/addProduct", product)
      .then((res) => {
        alert(res.data);
        getAllProducts();
        clearAll();
      })
      .catch((e) => {
        alert("Failed to add product!");
      });
  }

  function clearAll() {
    setName("");
    setPrice("");
    setId("");
  }

  useEffect(() => {
    getAllProducts();
  }, []);

  function assignData(data) {
    setName(data.name);
    setPrice(data.price);
    setId(data.id);
  }

  function updateProduct() {
    const product = {id, name, price};
    axios.put(BASE_API_URL + `/updateProduct/${id}`, product)
    .then((res) => {
      alert(res.data);
      getAllProducts();
      clearAll();
    })
    .catch((err) => {
      alert(err.message);
    })
  }

  function deleteProduct(id) {
    axios.delete(BASE_API_URL + `/deleteProduct/${id}`)
    .then((res) => {
      alert(res.data);
    
      getAllProducts();
    })
    .catch((err) => {
      alert(err.message);
      
      
    })
  }

  return (
    <div className="container">
      <div className="card mt-5 ">
        <h3 className="text-primary text-center mt-3">Add Product</h3>
        <Form className="p-3">
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Product name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </Form.Group>

          <Button
            variant={id ? "warning" : "primary"}
            className="float-end me-2 mt-2"
            onClick={id ? updateProduct : addProduct}
          >
            {id ? "Update Product" : "Add Product"}
          </Button>
        </Form>
      </div>
      <div className="col-12 mt-4 mx-auto text-center">
        <Table striped bordered hover size="sm">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Product Price</th>
              <th colSpan={2}>Action</th>
            </tr>
          </thead>
          <tbody>
            {productList?.map((product, index) => (
              <tr key={index}>
                <td>{product.name}</td>
                <td>{product.price}</td>
                <td>
                  <button
                    className="btn btn-warning"
                    onClick={() => assignData(product)}
                  >
                    Update
                  </button>
                </td>
                <td>
                  <button className="btn btn-danger" onClick={() => deleteProduct(product.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      
    </div>
  );
}

export default AddProduct;
