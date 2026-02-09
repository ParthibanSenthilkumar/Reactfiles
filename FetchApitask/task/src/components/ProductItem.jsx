import React, { useState, useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { successToast } from './Toaster'
import Loader from './Loader'

const ProductItem = () => {
  const { id } = useParams()

  const [details, setdetails] = useState(null)
  const [error, seterror] = useState(null)

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await fetch(
          `https://api.escuelajs.co/api/v1/products/${id}`
        )
        const data = await response.json()
        setdetails(data)
        successToast()
      } catch (err) {
        seterror(err.message)
      }
    }

    fetchDetails()
  }, [id])

  if (error) {
    return <p className="text-danger text-center mt-5">{error}</p>
  }

  if (!details) {
    return <Loader />
  }

  return (
    <Container>
      <Row className="mt-5 align-items-center">
        <Col lg={6} className="text-center">
          <img
            src={details.images?.[0]}
            alt={details.title}
            className="w-75"
          />
        </Col>

        <Col lg={6}>
          <h5>{details.title}</h5>
          <p className="mt-2">{details.description}</p>

          <Link to="/cart" className="btn btn-primary mt-3">
            Add to Cart
          </Link>
        </Col>
      </Row>
    </Container>
  )
}

export default ProductItem
