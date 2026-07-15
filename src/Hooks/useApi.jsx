import { useEffect, useState } from "react";

export const useApi = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetch(url)
      .then((res) => res.json())
      .then((result) => setData(result))
      .finally(() => setLoading(false));
  }, [url]);

  console.log(data);

  return [data, loading];
};