import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { Col, Row, Spin } from "antd";
import Doctor from "../components/Doctor";
import { useDispatch } from "react-redux";
import { showLoading, hideLoading } from "../redux/alertsSlice";

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false); // Local loading state for data fetching
  const dispatch = useDispatch();

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true); // Start loading
        dispatch(showLoading()); // Show global loading
        const response = await axios.get("http://localhost:3000/api/user/get-all-approved-doctors", {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        });
        dispatch(hideLoading()); // Hide global loading
        if (response.data.success) {
          setDoctors(response.data.data);
        }
      } catch (error) {
        dispatch(hideLoading()); // Ensure hide loading in case of error
        setLoading(false); // Stop loading on error
      } finally {
        setLoading(false); // Stop loading in all cases
      }
    };

    getData();
  }, [dispatch]); // Add dispatch to the dependency array

  return (
    <Layout>
      <h1 className="page-title">Our Doctors</h1>
      <hr />
      {/* Show loading spinner until data is fetched */}
      {loading ? (
        <div className="spinner-container">
          <Spin size="large" /> {/* Ant Design's loading spinner */}
        </div>
      ) : (
        <Row gutter={20}>
          {doctors.length > 0 ? (
            doctors.map((doctor) => (
              <Col span={8} xs={24} sm={24} lg={8} key={doctor._id}>
                <Doctor doctor={doctor} />
              </Col>
            ))
          ) : (
            <Col span={24}>
              <p>No doctors available at the moment.</p>
            </Col>
          )}
        </Row>
      )}
    </Layout>
  );
}

export default Home;
