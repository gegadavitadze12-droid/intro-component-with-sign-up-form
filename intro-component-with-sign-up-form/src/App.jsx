import { useState } from 'react'
import './App.css';

function App() {

  function validateEmail(value) {
    var mailformat =
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    return value.match(mailformat);
  }

  function handleSubmit(event) {
    event.preventDefault();

    var firstName = document.getElementById("f-name");
    var lastName = document.getElementById("l-name");
    var email = document.getElementById("email");
    var password = document.getElementById("password");

    if (firstName.value === "") {
      document.querySelector(".nr1").innerHTML =
        "First Name cannot be empty";
      firstName.classList.add("emptyTextBox");
    } else {
      document.querySelector(".nr1").innerHTML = "";
      firstName.classList.remove("emptyTextBox");
    }

    if (lastName.value === "") {
      document.querySelector(".nr2").innerHTML =
        "Last Name cannot be empty";
      lastName.classList.add("emptyTextBox");
    } else {
      document.querySelector(".nr2").innerHTML = "";
      lastName.classList.remove("emptyTextBox");
    }

    if (!validateEmail(email.value)) {
      document.querySelector(".nr3").innerHTML =
        "Look like this is not an email";
      email.classList.add("emptyTextBox");
    } else {
      document.querySelector(".nr3").innerHTML = "";
      email.classList.remove("emptyTextBox");
    }

    if (password.value === "") {
      document.querySelector(".nr4").innerHTML =
        "Password cannot be empty";
      password.classList.add("emptyTextBox");
    } else {
      document.querySelector(".nr4").innerHTML = "";
      password.classList.remove("emptyTextBox");
    }
  }

  return (
    <div>
      <main>

        <article className="container1">
          <h1>Learn to code by watching others</h1>

          <p className="description">
            See how experienced developers solve problems in real-time.
            Watching scripted tutorials is great, but understanding how
            developers think is invaluable.
          </p>
        </article>

        <section className="container2">
          <div className="box2">

            <button className="btn-try">
              Try it free 7 days{" "}
              <span>then $20/mo. thereafter</span>
            </button>

            <div className="form-box">

              <form onSubmit={handleSubmit}>

                <input
                  type="text"
                  id="f-name"
                  placeholder="First Name"
                />
                <p className="info nr1"></p>

                <input
                  type="text"
                  id="l-name"
                  placeholder="Last Name"
                />
                <p className="info nr2"></p>

                <input
                  type="text"
                  id="email"
                  placeholder="Email Address"
                />
                <p className="info nr3"></p>

                <input
                  type="password"
                  id="password"
                  placeholder="Password"
                />
                <p className="info nr4"></p>

                <input
                  type="submit"
                  value="Claim your free trial"
                />

              </form>

              <p className="terms">
                By clicking the button, you are agreeing to our{" "}
                <a href="#">Terms and Services</a>
              </p>

            </div>
          </div>
        </section>

      </main>
    </div>
  );
}


export default App;
