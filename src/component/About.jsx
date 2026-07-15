import { useContext, useRef } from "react";
import { Themecontext } from "../context/Theamcontext";

function About() {
  const{theme}=useContext(Themecontext)
  const username = useRef();
  const password =useRef();

  const onsubmitHandler = (event) => {
    event.preventDefault();
    console.log(username.current.value);
    console.log(password.current.value);
  };

  return (
    <>
      <p>This is About Component</p>

      <form onSubmit={onsubmitHandler}>
        <input ref={username} />
        <br />
        <br />
        <input ref={password} />
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default About;