import React from "react";
import { Navbar, Container, Card, Row, Col } from "react-bootstrap";

function App() {
    return (
        <>
            <div className="App">

                {/* Navbar */}
                <Navbar bg="dark" variant="dark">
                    <Container>
                        <Navbar.Brand>My First React App</Navbar.Brand>
                    </Container>
                </Navbar>

                {/* Heading */}
                <Container className="mt-4">
                    <h1 className="text-center mb-4">Welcome to React Bootstrap</h1>

                    {/* Cards */}
                    <Row>
                        <Col md={4}>
                            <Card>
                                <Card.Body>
                                    <Card.Title>Card One</Card.Title>
                                    <Card.Text>
                                        This is the first card.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card>
                                <Card.Body>
                                    <Card.Title>Card Two</Card.Title>
                                    <Card.Text>
                                        This is the second card.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card>
                                <Card.Body>
                                    <Card.Title>Card Three</Card.Title>
                                    <Card.Text>
                                        This is the third card.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>

            </div>
        </>
    );
}

export default App;
