const container = document.querySelector(".container");
const cards = document.querySelectorAll(".card");
for (let card of cards)
{
    card.addEventListener("click", ()=>
    {
        card.classList.toggle("card-show");
        setTimeout(() =>{card.classList.toggle("card-show")},2000);
    });
};