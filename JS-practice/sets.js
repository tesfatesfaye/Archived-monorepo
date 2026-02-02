let set= new Set([1,2,3,4,5])
set.has(1)// returns boolean based on whether or not set has value
set.add(12)
set.add(6)
set.add(7) // adds specified value and returns the set with the value added
for(let i of set){
    console.log(i)
}

set.delete(7) // deletes value that is specified if it exists returns a boolean on whether or not it existed
console.log(set.size + "hello")
