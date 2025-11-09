let Display = document.getElementById('DShow')
// console.log(Display)
let OperatorValue = document.getElementById('OperatorValue')
let FValue = document.getElementById('LValue')
let flag = true


function NButton(value){
    if(flag==true){
         Display.innerHTML+= value
    }
}


function OButton(Operator){
    if(flag==true){
    Display.innerHTML+=Operator

    }
}
function FButton(FunctionBtn){
    // console.log(FunctionBtn)
    if(FunctionBtn == 'C'){
        flag=true
        Display.innerHTML=""
        OperatorValue.innerText=""
    }
    else if(FunctionBtn == "=") {
        // Display.innerText=""
        try{
               let RValue = eval(Display.innerText)
        // console.log(RValue)
        Display.innerText=RValue

        }
        catch(err){
            flag=false
            Display.innerText=`syntax error`
        }
     

    }
}