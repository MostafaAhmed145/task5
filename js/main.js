

let allProduct = [ { name : "المنتج 1" , price : 50  } ,   { name : "المنتج 2" , price : 100  }  , { name : "المنتج 3" , price : 150  }   ,  { name : "المنتج 4" , price : 200  }  ]

let content = document.querySelector(".row")

let inputFltr = document.querySelector("form input")
let btn = document.querySelector("form button")




function displayProduct() {
    let card = ""
    
    for (let i = 0; i < allProduct.length; i++) {

        card += `
        
        <div class="col-lg-3  col-md-6 col-sm-12 ">
        <div class="innar border p-2 shadow rounded-2 text-center">
                    <h3 class="h5 text-primary">${allProduct[i].name}</h3>
                    <h4 class=" h6 text-danger align-middle">السعر ${allProduct[i].price} جنيه</h4>
                </div>
                </div>
        
        `


    }

    content.innerHTML = card
}



btn.addEventListener("click" , (e)=>{

    let filteredHTML = ""
        e.preventDefault()


         for (let i = 0; i < allProduct.length; i++) {
        if (Number(inputFltr.value) >= allProduct[i].price ) {
            filteredHTML += `
            
            <div class="col-lg-3  col-md-6 col-sm-12 ">
            <div class="innar border p-2 shadow rounded-2 text-center">
                    <h3 class="h5 text-primary">${allProduct[i].name}</h3>
                    <h4 class=" h6 text-danger align-middle">السعر ${allProduct[i].price} جنيه</h4>
                </div>
                </div>
            
            `
        } 

    }

    if (filteredHTML === "") {
        content.innerHTML = "<p class='text-center text-danger'>لا توجد منتجات بهذا السعر</p>";
    }else{

        content.innerHTML = filteredHTML
    }
})


displayProduct()







