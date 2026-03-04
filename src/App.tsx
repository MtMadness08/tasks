import React from "react";
import "./App.css";
<<<<<<< HEAD
import { Container, Row, Col, Button } from "react-bootstrap";
=======
import { ChangeType } from "./components/ChangeType";
import { RevealAnswer } from "./components/RevealAnswer";
import { TwoDice } from "./components/TwoDice";
import { Counter } from "./components/Counter";
>>>>>>> upstream/task-state

function App(): React.JSX.Element {
    return (
        <div className="App">
            <h1> Welcome to COS 420</h1>
            <header className="App-header">
                UM COS420 with React Hooks TypeScript
            </header>
<<<<<<< HEAD
            <p>
                Edit <code>src/App.tsx</code> and save. This page will
                automatically reload. Alex St Jarre "Hello World!"
            </p>
            <ul>
                <li>First thing</li>
                <li>Another thing</li>
                <li>A third item</li>
            </ul>
            <Container>
                <Row>
                    <Col>
                        <div
                            style={{
                                height: "1px solid red",
                                width: "4px",
                                backgroundColor: "red",
                            }}
                        ></div>
                        <p>
                            Edit <code>src/App.tsx</code> and save. This page
                            will automatically reload. Alex St Jarre "Hello
                            World!"
                        </p>
                    </Col>

                    <Col>
                        <div
                            style={{
                                height: "1px solid red",
                                width: "4px",
                                backgroundColor: "red",
                            }}
                        ></div>
                        <img
                            src="C:\Users\Alex\tasks\src\images\PopGoestheDiesel16.webp"
                            alt="Henry The Green Engine"
                        />
                        <Button
                            onClick={() => {
                                console.log("Hello World!");
                            }}
                        >
                            Log Hello World
                        </Button>
                    </Col>
                </Row>
            </Container>
=======
            <hr></hr>
            <Counter></Counter>
            <hr />
            <RevealAnswer></RevealAnswer>
            <hr />
            <TwoDice></TwoDice>
            <hr />
            <ChangeType></ChangeType>
>>>>>>> upstream/task-state
        </div>
    );
}

export default App;
