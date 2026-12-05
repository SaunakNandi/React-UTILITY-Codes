Promise.myall = function (promises) {
  return new Promise((resolve, reject) => {
    let count = 0;
    let result = [];
    if (promises.length === 0) return resolve(promises);
    promises.forEach((promise, i) => {
      Promise.resolve(promise)
        .than((data) => {
          result[i] = data;
          count++;
          if (count === promises.length) resolve(result);
        })
        .catch((err) => {
          reject(err);
        });
    });
  });
};
