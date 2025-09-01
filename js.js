  let age = 18;
  let iscitizen = true;
  let  registered = false;


  if(age >=18 && iscitizen && registered){
    console.log("He is eligible to vote");
  }
  else if(age < 18){
    console.log("they are not eligible to vote");
  }
  else if(age >= 18 && iscitizen){
    console.log("They are not eligible due to citizenship status");
  }
  else if(age >= 18 &&iscitizen  &&  registered){
    console.log("they are not eligible due to registration -status.");
  }





