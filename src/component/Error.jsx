import { useRouteError } from "react-router-dom";

function Error() {
  const err = useRouteError();

  console.log(err);

  return (
    <>
      <h1>Something went wrong!!!</h1>
      <h2>{err.status}</h2>
      <h3>{err.statusText}</h3>
      <h4>{err.data}</h4>
      <img src="images" alt="" />
    </>
  );
}

export default Error;