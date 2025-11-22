const result=document.getElementById("result")
const input=document.getElementById("rope-lengths");
const myForm=document.getElementById("form")



function calculateMinCost() {
  //your code here
	const splitTheInput=input.value.trim().split(",").map(Number)
  let minimumCost=Infinity
	for(let num of splitTheInput){
		if(minimumCost>num){
			minimumCost=num
		}
	}
	result.innerText=minimumCost
}  

//myForm.addEventListener("submit",calculateMinCost)
