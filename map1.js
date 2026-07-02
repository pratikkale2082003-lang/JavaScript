const mynumber= [1,2,3,4,5,6,7,8,9,10];

 const newarray = mynumber.map((value) => 
  value * 10).map((num) => num + 5).filter((num) => num >= 50)


 console.log(newarray);