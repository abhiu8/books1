import { useState } from "react";

function Contact() {
  const [username, setUsername] = useState("Megha");

  const onSubmitHandler = (event) => {
    event.preventDefault();
    console.log(username);
  };

  const onChangeHandler = (event) => {
    console.log(event.target.value);
    setUsername(event.target.value);
  };

  return (
    <>
      <p>Single input using useState</p>

      <form onSubmit={onSubmitHandler}>
        <input
          type="text"
          value={username}
          onChange={onChangeHandler}
        />

        <br />
        <br />

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default Contact;