import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function ProductCard(props) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img style={{height: "179px"}} variant="top" src={props.imgUrl || "https://via.placeholder.com/150"} />
      <Card.Body>
        <Card.Title>{props.productName}</Card.Title>
        <Card.Title>{props.price || "Out of Stock"}</Card.Title>
        <Card.Text>{props.description || "No description provided"}</Card.Text>
        <Button variant="dark">Buy Now</Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;