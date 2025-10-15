import { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Checkbox = props => {
  const {
    onChange,
    data: { id, description, done, pending }
  } = props;
  return (
    <Container className="text-start">
      <Row border border-dark p-3>
      <Col xs="auto" className="text-start">
        <input
          name={id}
          type="checkbox"
          defaultChecked={done}
          onChange={onChange}
        />
        </Col>
        <Col xs="auto" className="text-start">
        <input
          type="checkbox"
          defaultChecked={pending}
          onChange={onChange}
        />
        </Col>
        <Col xs="auto" className="text-start">
        <p className='mytextTask'>
        {description}
        </p>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkbox;