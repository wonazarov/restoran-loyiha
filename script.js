const tabs = document.querySelectorAll('.tabheader__item');
const tabContents = document.querySelectorAll('.tab_content');
const tabParent = document.querySelector('.tabheader__items');

function hideTabs() {
  tabContents.forEach(item => item.style.display = 'none');
  tabs.forEach(tab => tab.classList.remove('tabheader__item_active'));
}

hideTabs();

function show(index) {
  tabContents[index].style.display = 'flex';
  tabs[index].classList.add("tabheader__item_active");
}
show(0);

tabParent.addEventListener("click", (event) => {
  if (event.target && event.target.classList.contains("tabheader__item")) {
    tabs.forEach((tab, index) => {
      if (event.target === tab) {
        hideTabs();
        show(index);
      }
    });
  }
});




const modalOpen = document.querySelectorAll(".phone")
const modal = document.querySelector('.modal')
const modalClose = document.querySelector(".modal__close")

modalOpen.forEach(i =>{
i.addEventListener("click", ()=>{
  modal.classList.add('show')
  modal.classList.remove("hide")
})
})

modalClose.addEventListener("click",()=>{
  modal.classList.add('hide')
  modal.classList.remove("show")
}

)