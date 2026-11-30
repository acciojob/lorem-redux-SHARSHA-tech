import React from "react";
import './../styles/App.css';
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { fetchData } from "./redux/actions";

const App = () => {
  return (
    <div>
       function App({ data, loading, error, fetchData }) {

  // Fetch API data when component loads
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Loading condition
  if (loading) {
    return <h2>Loading...</h2>;
  }

  // Error condition
  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="container">
      <h1>Lorem Redux</h1>

      {data && (
        <>
          <h2>{data.Title || data.title}</h2>

          <p>
            {data.Body || data.body}
          </p>
        </>
      )}
    </div>
  );
}

// Get data from Redux store
const mapStateToProps = (state) => {
  return {
    data: state.data,
    loading: state.loading,
    error: state.error
  };
};

// Connect component to Redux
export default connect(
  mapStateToProps,
  { fetchData }
)(
    </div>
  )
}

export default App
