// alert("hello")

// display category
const category_all = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((json) => display_category(json.categories)
);
};


//show all category
const display_category = (data) =>{

   
    const cat_container = document.getElementById('category_id');
    cat_container.innerHTML = "";


  for (let cat of data) {
    const btnDiv = document.createElement("div");
    
    btnDiv.innerHTML = `<button id="lesson-btn-${cat.id}"  onclick="load_category_filter(${cat.id})" class="hover:bg-green-500 ml-[10px] text-left w-full px-[30px] py-2 rounded-2xl mt-[20px] lesson-btn">${cat.category_name}</button>`
    
    cat_container.appendChild(btnDiv);
  }
}



category_all();



// show cards
 
const plants_all = () => {
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((json) => display_card(json.plants)
);
};

//show all card
const display_card = (data) =>{

   
    const card_container = document.getElementById('card_id');
    card_container.innerHTML = "";


  for (let card of data) {
    const btnDiv = document.createElement("div");
    
    btnDiv.innerHTML = `
    <div
              class="bg-white rounded-3xl shadow-md  hover:shadow-2xl flex flex-col items-center mt-[20px] p-3"
            >
              <img
                class="w-[311.33px] h-[186.8px] object-cover rounded-2xl mb-4"
                src="${card.image}"
                alt="Tree Image"
              />
              <h2 onclick="load_details(${card.id})" class="text-xl font-semibold mb-2 text-[#15803d]">
                ${card.name}
              </h2>
              <p class="text-gray-600 mb-4 text-center">
                ${card.description}
              </p>

              <div class="flex gap-7 justify-between items-center my-3">
                <h2 class="bg-[#dcfce7] rounded-3xl px-5 py-3">${card.category}</h2>
                <h2>${card.price} <i class="font-bold fa-solid fa-bangladeshi-taka-sign"></i> </h2>
              </div>

              <button data-id="${card.id}" data-name="${card.name}" data-price="${card.price}" onclick="add_cart(this)"
                class="btn bg-green-400 rounded-3xl px-6 py-2 hover:bg-[#bcac6d] text-[#1f2937] font-bold"
              >
                Add to Cart
              </button>
            </div>`
    card_container.appendChild(btnDiv);
  }
}

plants_all()


// category button click
const removeActive = () => {
    const activebtn = document.querySelectorAll(".lesson-btn");

    activebtn.forEach((btn) => btn.classList.remove("active"));
}


const load_category_filter = (id) => {
  const url = `https://openapi.programming-hero.com/api/category/${id}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) =>{
        removeActive();  //remove active class
        const clickbtn = document.getElementById(`lesson-btn-${id}`);
        
        clickbtn.classList.add("active");
        // console.log(data)
        display_plants(data.plants);
    } );
};


const display_plants = (plants) => {
  // console.log(plants);

  const plant_container = document.getElementById("card_id");
  plant_container.innerHTML = "";

  
  plants.forEach((card) => {
    const card_div = document.createElement("div");

    
    card_div.innerHTML = `
        <div
              class="bg-white rounded-3xl shadow-md  hover:shadow-2xl flex flex-col items-center mt-[20px] p-3"
            >
              <img
                class="w-[311.33px] h-[186.8px] object-cover rounded-2xl mb-4"
                src="${card.image}"
                alt="Tree Image"
              />
              <h2 onclick="load_details(${card.id})" class="text-xl font-semibold mb-2 text-[#15803d]">
                ${card.name}
              </h2>
              <p class="text-gray-600 mb-4 text-center">
                ${card.description}
              </p>

              <div class="flex gap-7 justify-between items-center my-3">
                <h2 class="bg-[#dcfce7] rounded-3xl px-5 py-3">${card.category}</h2>
                <h2>${card.price} <i class="font-bold fa-solid fa-bangladeshi-taka-sign"></i> </h2>
              </div>

              <button  data-id="${card.id}" data-name="${card.name}" data-price="${card.price}" onclick="add_cart(this)"
                class="btn bg-green-400 rounded-3xl px-6 py-2 hover:bg-[#bcac6d] text-[#1f2937] font-bold"
              >
                Add to Cart
              </button>
            </div>`;

    plant_container.append(card_div);
  });
};



// modal show

// plant details : 

/* {
  "status": true,
  "message": "successfully fetched plant data",
  "plants": {
    "id": 5,
    "image": "https://i.ibb.co.com/qY8qS7YN/champa-min.jpg",
    "name": "Champa",
    "description": "A fragrant flowering tree that adorns gardens with its delicate white blossoms. Widely cherished in traditional rituals and perfumery.",
    "category": "Flowering Tree",
    "price": 300
  }
} */


const load_details = async(id) => {
    const url = `https://openapi.programming-hero.com/api/plant/${id}`;

    const res = await fetch(url)
    const details = await  res.json()
    // console.log(details)

    display_details(details.plants);
}


const display_details = (plant) => {
    const detailsbox = document.getElementById('details-container');


    detailsbox.innerHTML = `
    <div class="p-4 md:p-6 max-w-md mx-auto">
  <h1 class="text-xl md:text-2xl font-semibold mb-2">${plant.name}</h1>

  <img src="${plant.image}" alt="Plant Image"
       class="rounded-3xl h-[250px] md:h-[300px] w-full object-cover mb-4" />

  <h1 class="text-lg md:text-xl font-semibold mb-1">
    <span class="text-[#050605]">Category:</span> ${plant.category}
  </h1>

  <p class="text-sm md:text-base text-gray-700">
    <span class="font-semibold">Description:</span> ${plant.description}
  </p>
</div>

        
    `;
    document.getElementById("word_modal").showModal();
}



// at first alert and add cart 


let convert_total = 0;

const add_cart = (btn) => {
  const name = btn.getAttribute("data-name");
  const price = parseInt(btn.getAttribute("data-price"));
  alert(`${name} has been added to your cart.`);
  convert_total += price;

  const totalDisplay = document.getElementById('total-value');
  totalDisplay.textContent = `Total : ${convert_total} BDT`;

  const cart_container = document.getElementById("cart");

  const cart_div = document.createElement("div");
  cart_div.innerHTML = `
    <div class="card-dash bg-base-100 w-full mt-4">
      <div class="p-[20px] flex justify-between items-center bg-green-200 rounded-2xl">
        <div>
          <h2 class="card-title">${name}</h2>
          <p>${price} BDT</p>
        </div>
        <div class="card-actions justify-end">
          <button class="btn remove-btn">
            <i class="text-red-600 fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  cart_container.appendChild(cart_div);

  const removeBtn = cart_div.querySelector(".remove-btn");
  removeBtn.addEventListener("click", () => {
    convert_total -= price;
    totalDisplay.textContent = `Total : ${convert_total} BDT`;
    cart_div.remove();
  });
};





