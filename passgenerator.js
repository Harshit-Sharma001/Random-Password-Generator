const bt = document.getElementById(`bt`);
const p = document.getElementById('p');

function passwordGen(length, includelowercase, includeuppercase, includenumber, includespecial){
  const lowercasechar = `abcdefghijklmnopqrstuvwxyz`;
  const uppercasechar = `ABCDEFGHIJKLMNOPQRSTUVWXYZ`;
  const numberchar = `0123456789`;
  const specialchar = `@#$-!/.,`;
  let allowedchar = ``;
  let password = ``;
  allowedchar += includelowercase ? lowercasechar : ``;
  allowedchar += includeuppercase ? uppercasechar : ``;
  allowedchar += includenumber ? numberchar : ``;
  allowedchar += includespecial ? specialchar : ``;
  if (length <= 0) {
    return ` password length must be at least one`;
  }
  if(allowedchar.length===0){
    return `atleast one set of character must be selected`
  }
  for (let i = 0; i < length; i++) {
    const randomindex = Math.floor(Math.random()*allowedchar.length);
    password+=allowedchar[randomindex];
 }
    return password;
  
}
const passlength = 12;
const includeuppercase = true;
const includelowercase = true;
const includenumber =true;
const includespecial = true ; 
bt.onclick =() => {
  p.textContent = passwordGen(
    passlength,
    includelowercase,
    includeuppercase,
    includenumber,
    includespecial)
}