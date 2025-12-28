const baseUrl = "https://ecommerce.routemisr.com"

const productsContainer = document.getElementById("productsContainer")
const toastBody = document.querySelector(".toast-body")
async function getProducts() {

  try {
    loadingProducts()
    const res = await fetch(`${baseUrl}/api/v1/products`)
    const data = await res.json()
    if (!res.ok) {
      throw data.message
    }
    console.log('data: ', data);
    displayProducts(data.data)
  } catch (error) {
    toastBody.innerHTML = error

    const liveToast = document.getElementById("liveToast")

    const toastBootstrap = bootstrap.Toast.getOrCreateInstance(liveToast)
    toastBootstrap.show()


  }
}

getProducts()


function displayProducts(data) {

  let box = ""
  for (const product of data) {
    box += `
        <div class="col">
          <div
            class="placeholder-glow d-flex gap-2 flex-column border p-4 rounded-2"
          >
            <img src="${product?.imageCover}" alt="${product?.title}" />
            <h3> ${product?.title} </h3>
            <span>${product?.price}</span>
            <div class="d-flex gap-2">
              <p>${product?.quantity}</p>
              <p>${product?.category?.name ? product?.category?.name : "-"}</p>
            </div>
          </div>
        </div>
  `
  }
  productsContainer.innerHTML = box;

}


function loadingProducts() {
  // const data = [1, 2, 3, 4, 5, 6, 7, 8]
  const data = Array.from({
    length: 8
  })
  let box = '';
  for (const _ of data) {
    box += `

      <div class="col">
          <div
            class="placeholder-glow d-flex gap-2 flex-column border p-4 rounded-2"
          >
            <div class="placeholder w-100 placeholder-image rounded-2"></div>
            <div class="placeholder placeholder-title rounded-2"></div>
            <div class="placeholder placeholder-desc w-50 rounded-2"></div>
            <div class="d-flex gap-2">
              <div class="placeholder placeholder-price w-75 rounded-2"></div>
              <div class="placeholder placeholder-price w-25 rounded-2"></div>
            </div>
          </div>
        </div>

  `
  }


  productsContainer.innerHTML = box
}
