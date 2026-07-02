 let body=document.body
  let div=document.createElement("div")

   div.style.color="black"
//    <table rules="all" border="1px"  cellpadding="10px"> 
   div.innerHTML += `<table border="1px"  cellpadding="10px" cellspacing="10px" bgcolor="lightyellow">
        
   <tr>
   <th>id </th>
    <th>name</th>
     <th>city</th>
      <th>sal</th>
      <th>company</th>
   </tr>

   <tr>
   <th>1</th>
   <th>Kartik</th>
   <th>Mumbai</th>
   <th>25000</th>
   <th>Infosys</th>
   </tr>
   
   <tr>
    <th>2</th>
    <th>Somal</th>
    <th>Nashik</th>
    <th>35600</th>
    <th>Wipro</th>
   </tr>

   <tr>
   <th>3</th>
   <th>Abhay</th>
   <th>ChSambhaji Nagar</th>
   <th>15420</th>
   <th>Amazon</th>
   </tr>
   
   <tr>
        <th>4</th>
         <th>Manoj</th>
          <th>Nagpur</th>
           <th>44200</th>
            <th>Deolite</th>
   </tr>
   
   `
  body.appendChild(div)
