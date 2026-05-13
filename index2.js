const form=document.querySelector('form');

form.addEventListener('submit',function(e){
  e.preventDefault();

  const height=parseInt(document.querySelector('#height').value);
  const weight=parseInt(document.querySelector('#weight').value);
  const result=document.querySelector('#results');


  if(height<=0 || isNaN(height))
  {
    result.innerHTML=`Please give a valid height ${height}`
  }
  else if(weight<=0 || isNaN(weight))

  {
    result.innerHTML=`Please enter a valid weight ${weight}`;
  }

  else {
    let bmi = (weight / ((height / 100) ** 2)).toFixed(2);
    result.innerHTML=`<span>${bmi}</span>`;

    bmi = Number((weight / ((height / 100) ** 2)).toFixed(2));
    if(bmi<18.6){
      console.log("The person is underweight");
    }
    else if(18.6 <=bmi && bmi<=24.9){
      console.log("The person lies in the normal range");
    }
    else{
      console.log("The person is overweight");
    }
  }

  
})