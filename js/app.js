const elLoading = document.getElementById("loading")
const elSkeleton = document.getElementById("skeleton")
const elContainer = document.getElementById("container")
const elCardTEmplate = document.getElementById("cardTemplate")
const elError = document.getElementById("error")


    setTimeout(() => {
        elLoading.classList.add("hidden");
        elSkeleton.classList.remove("hidden")
    }, 1000)



fetch("https://json-api.uz/api/project/fn43/cars").then((res) => {
    return res.json()
}).then((res) => {
    ui(res.data)
}).catch(() => {
    elError.classList.remove("hidden")
    console.log("Hatolik");
}).finally(() => {
    elSkeleton.remove()
})


function ui (cars) {
    cars.forEach(element => {
        const clone = elCardTEmplate.cloneNode(true).content;
        const elTitle = clone.querySelector("h2");
        const elText = clone.querySelector("p");

        elTitle.innerText = element.name;
        elText.innerText = element.description;

        elContainer.append(clone)
    });
    console.log("salom");
}