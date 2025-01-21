
// try {
//     console.log("Start of try")
//     unicycle;
//     console.log("End of try runs");
// } catch (error) {
//     console.error(`Error has occured ${error}`)
// }
// finally{
//         console.log("This always runs")
// }
// console.log('Then the execution persists')
let json='{"age":30}'
let user=JSON.parse(json)
try{
    if(!user.person){
        throw new SyntaxError("Incomplete data:no name")
    }
    console.log(user.name)
}
catch(e){
    console.log(`JSON Error: ${e}`)
}
