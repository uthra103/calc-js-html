// 1. display number in text box
function displayNumber(num){
  result.value+=num
}

// 2. CLEAR THE TEXT BOX
function clearBox(){
  result.value=" "
}

// evaluate expresion
function evaluatExp(){
  result.value=eval(result.value)
}

// 4. Remove last item from text box

function removelastitem(){
  result.value=result.value.slice(0,-1)
}