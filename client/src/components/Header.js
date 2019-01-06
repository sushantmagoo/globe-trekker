import React, { Component } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";

class Header extends Component {
  renderContent() {
    switch (this.props.auth) {
      case null:
        return;
      case false:
        return (
          <li>
            <a href={"/auth/google"}>
              <img
                style={{ width: "200px", "padding-top": "10px" }}
                className="logo"
                alt="google-logo"
                src={"google-l.png"}
              />
            </a>
          </li>
        );
      default:
        return [
          <li key="3" style={{ margin: "0 10px" }}>
            <Link to="/blogs">MY JOURNALS</Link>
          </li>,
          <li key="2">
            <a href={"/auth/logout"}>LOGOUT</a>
          </li>
        ];
    }
  }

  render() {
    return (
      <nav
        style={{
          background: "#6F7F6F"
        }}
      >
        <div className="nav-wrapper">
          <Link
            to={this.props.auth ? "/blogs" : "/"}
            className="left brand-logo"
            style={{
              marginLeft: "10px",
              "font-size": "36px",
              "font-family": "georgia, serif",
              color: "#EFE6BB"
            }}
          >
            GlobeTrekker
          </Link>
          <ul className="right">{this.renderContent()}</ul>
        </div>
      </nav>
    );
  }
}

function mapStateToProps({ auth }) {
  return { auth };
}

export default connect(mapStateToProps)(Header);
