async function search(){

const q=document.getElementById('q').value
const category=document.getElementById('category').value
const minPrice=document.getElementById('minPrice').value
const maxPrice=document.getElementById('maxPrice').value

const params=new URLSearchParams()

if(q)params.append('q',q)
if(category)params.append('category',category)
if(minPrice)params.append('minPrice',minPrice)
if(maxPrice)params.append('maxPrice',maxPrice)

const res=await fetch(`http://localhost:5000/search?${params}`)
const data=await res.json()

const container=document.getElementById('results')

if(data.length===0){
container.innerHTML="<h3>No results found</h3>"
return
}

let html="<table><tr><th>Name</th><th>Category</th><th>Price</th><th>Supplier</th></tr>"

data.forEach(item=>{
html+=`<tr>
<td>${item.productName}</td>
<td>${item.category}</td>
<td>${item.price}</td>
<td>${item.supplier}</td>
</tr>`
})

html+="</table>"
container.innerHTML=html
}