import React, { useEffect, useState  } from "react";
import { Card, Container, Row, Col,Button } from "react-bootstrap";
import { successToast } from "./Toaster";
import {useNavigate} from 'react-router-dom';

const ProductList = () => {
const [products, setProducts] = useState([]);
const [iserror, seterror] = useState(null);


 const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responseData = await fetch(
          "https://api.escuelajs.co/api/v1/products"
        );
        const data = await responseData.json();
        setProducts(data);
        successToast();
      } catch (error) {
        seterror(error.message);
      }
    };

    fetchData();
  }, []);



  return (
    <Container>
      <Row className="mt-5">
        {iserror && <p>{iserror}</p>}

        {products.map((product) => (
          <Col lg={4} md={6} sm={12} key={product.id} className="mb-4">
            <Card style={{ width: "100%" }}>
              <Card.Img variant="top" src={product.images?.[0]} />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>{product.description}</Card.Text>
                  <Button onClick={()=>navigate(`/productItem/${product.id}`)}>View</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductList;
