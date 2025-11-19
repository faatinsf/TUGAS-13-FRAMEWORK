import React, { Component } from 'react';
import { Breadcrumb } from 'react-bootstrap';

export class BlankPage extends Component {
  render() {
    return (
      <div>
        {/* Breadcrumb */}
        <div className="page-header">
          <h3 className="page-title">Blank Page</h3>
          <Breadcrumb>
            <Breadcrumb.Item href="!#" onClick={evt => evt.preventDefault()}>
              Home
            </Breadcrumb.Item>
            <Breadcrumb.Item active>Blank Page</Breadcrumb.Item>
          </Breadcrumb>
        </div>

        {/* Main Content Card */}
        <div className="row">
          <div className="col-12 grid-margin">
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Welcome to Blank Page</h4>
                <p className="card-description">
                  This is a blank page template with basic layout components.
                </p>
                <div className="mt-4">
                  <p>You can add your content here. This card provides a clean container for your main content.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default BlankPage;