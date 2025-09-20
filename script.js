function getData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data loaded!");
    }, 1000);
  });
}

getData()
  .then((result) => console.log(result))  // success
  .catch((err) => console.error(err));    // error
