const testMap=new Map([[1,1],[2,2],[5,5]]) 
testMap.set(5,testMap.get(5)+1)
testMap.set(9,12)
testMap.set(8,7)
testMap.set(15,6)
console.log(testMap)
testMap.delete(5)
console.log(testMap.entries()) // returns a map iterator obj
console.log(testMap.get(9))
