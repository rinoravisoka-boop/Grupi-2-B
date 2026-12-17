export function isValid(raw) {
  const vlera=Number(raw);
  const value=vlera>=1 && vlera<=10;
  

if(Number.isInteger(value)==="" || Number.isInteger(value)<=0 || Number.isInteger(value)>=10)
  {return false;
}
return value ;
  
}
export function finalPrice(item, quantity) {
  const total=item.amount*quantity;

  if(total>=50){
    const zbritja=total-0.1*total;
    return zbritja;
  }
  else{
    return total
  };
}
