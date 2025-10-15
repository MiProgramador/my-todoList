import {useState} from 'react';
import FormTodo from './FormTodo';
import TaskList from './TaskList';
import MenuRedes from './redes';
import React from 'react';
import { Container, Row, Col } from "react-bootstrap";

const Main = () => {
  const [list, setList] = useState([]);

  const handleAddItem = addItem => {
    setList([...list, addItem]);
  };

return (
    <div>
    <Container fluid className="App-header">
      <Row className="align-items-center">
        <Col>
         <h3> Task Manager </h3>
        </Col>
        <Col className="text-end">
          <MenuRedes/>
        </Col>
      </Row>
    </Container>
      <div className='myclass'> 
      <p className='mytext'>Task list to do today!</p> 
      <FormTodo handleAddItem={handleAddItem} />
      </div>
      <div className='myclass'>
      <Container className="text-start">
        <Row>
        <Col xs="auto" className="text-start"><p className='mytext'>D</p></Col>
        <Col xs="auto" className="text-start"><p className='mytext'>P</p></Col>
        <Col xs="auto" className="text-start"><p className='mytext'>Description</p></Col>
        </Row>
      </Container>
      <TaskList list={list} setList={setList} />
      <p className='mytextFoot'>  D : Done,  P : Pendieng</p>
      </div>
    </div>
  );
};

export default Main;