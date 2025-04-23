const useFetch = () => {
  return ({ endpoint, method, body, onCompleted }) => {
    fetch(`http://localhost:5000/${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body
    }).then(async res => {
      const resJson = await res.json();
      onCompleted(resJson)
    });
  }
};

export { useFetch };