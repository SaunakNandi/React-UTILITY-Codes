Array.prototype.myMap = function (callback, thisArgs) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArgs, this[i], i, this);
    }
  }
  return result;
};
