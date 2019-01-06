import React, { Component } from "react";
import map from "lodash/map";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import { fetchBlogs } from "../../actions";

class BlogList extends Component {
  componentDidMount() {
    this.props.fetchBlogs();
  }

  renderBlogs() {
    return map(this.props.blogs, blog => {
      return (
        <div className="col s12 m8 offset-m2 l6 offset-l3">
          <div
            style={{ background: "#9e9e9e" }}
            className="card-panel lighten-5 z-depth-1"
          >
            <div className="row valign-wrapper">
              <div className="col s2">
                <img
                  alt={blog.title}
                  src={
                    "https://s3.amazonaws.com/globe-trekker-dev-ci/" +
                    blog.imageUrl
                  }
                  className="circle responsive-img"
                />
              </div>
              <div className="col s10">
                <div className="card-action">
                  <Link to={`/blogs/${blog._id}`} style={{ color: "#FFF" }}>
                    {blog.title}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    });
  }

  render() {
    return <div>{this.renderBlogs()}</div>;
  }
}

function mapStateToProps({ blogs }) {
  return { blogs };
}

export default connect(
  mapStateToProps,
  { fetchBlogs }
)(BlogList);
