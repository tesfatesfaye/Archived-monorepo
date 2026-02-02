const typeIs = (input) => {
  if (input === null) return "null";
  if (typeof input !== "object") {
    return typeof input;
  }
   let type = (input?.constructor?.name).toLowerCase();
  return type ?? (new Error("unknownType"))

};
let m="jjj"
console.log(typeIs())
console.log("test")