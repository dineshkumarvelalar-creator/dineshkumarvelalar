var promise = new Promise((resolve, reject) => {
  var success = false;
  var year = 10;
  if (success && year === 10) {
    resolve("LIC was benifical");
  } else {
    reject("LIC was benifical");
  }
});
promise
  .then((sucRespone) => {
    console.log(sucRespone);
  })
  .catch((failRespone) => {
    console.log(failRespone);
  });
