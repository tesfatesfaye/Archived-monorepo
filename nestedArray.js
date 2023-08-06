const nestedValues=(arr,values=[],level=0)=>{

    for(let i of arr){
        if(Array.isArray(i)){
            nestedValues(i,values,level+1)
        }
        else{
            values.push(i)
        }

    }
    if(!level){
        return values
    }

}
console.log(nestedValues([1,2,3,4,5,[6,7,[8,9,[10]]],11]))