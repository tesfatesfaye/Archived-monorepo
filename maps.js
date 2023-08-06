const map1=new Map([[1,1],[2,2],[5,5]]) 
map1.set(5,map1.get(5)+1)
map1.set(9,12)
map1.set(8,7)
map1.set(15,6)
map1.delete(5)
let ent=map1.entries() // returns a map iterator obj
console.log(ent.next().value)// return the array containing the key value pair
console.log(map1.get(9))
console.log(map1.set(9,[map1.get(9),5]))
console.log(map1.get(9))
console.log(map1.get(9).push(6))
console.log(map1)
map1.forEach((value,key)=>{
    map1.set(key,value*2)
})
console.log(map1)
map1.has(5) // return a boolean true or false depending on whether or not a key exists

for(let i of map1){
    console.log(i[0])
}

console.log(map1.values()) // values return a map iterator object
console.log(map1.size+ "hello")