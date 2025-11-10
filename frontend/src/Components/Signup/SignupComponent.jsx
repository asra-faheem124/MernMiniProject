import React, { useState } from "react";
import axios from 'axios'

const SignupComponent = () => {
  const { userData, setUserData } = useState({
    userName: "",
    userEmail: "",
    userPassword: "",
  });

  const handleData = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value,
    });
  };

  const submitData = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post("http://localhost:3000/project/signup", userData);
      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="text-center">Signup</div>
          <div className="col-6">
            <input
              type="text"
              name="userName"
              className="form-control"
              onChange={handleData}
            />
            <br />
            <input
              type="text"
              name="userEmail"
              className="form-control"
              onChange={handleData}
            />
            <br />
            <input
              type="text"
              name="userPassword"
              className="form-control"
              onChange={handleData}
            />
            <br />
            <input type="submit" value="Signup" onClick={submitData}/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupComponent;
