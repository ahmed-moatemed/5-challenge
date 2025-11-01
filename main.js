

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn");
  const adviceText = document.querySelector(".advice-text");
  const adviceId = document.querySelector(".advice-id");
  const divider = document.querySelector(".divider");

  const fetchDevice = async() => {
    try{
      const response = await fetch("https://api.adviceslip.com/advice");
      const data = await response.json();
    
    
      adviceId.innerHTML = data.slip.id;
      adviceText.innerHTML = `
      "${data.slip.advice}"
      `;
    }catch{
      adviceId.innerHTML = "Error";
      adviceText.innerHTML = `
      "Could not fetch advice. Please try again later."
      `;
    }
  };

  const changeDivider = () => {
    if(window.innerWidth <= 450){
      divider.src = "./images/pattern-divider-mobile.svg";
    }else{
      divider.src = "./images/pattern-divider-desktop.svg";
    }
  };

  btn.addEventListener("click", fetchDevice);

  fetchDevice();
  changeDivider();

  window.addEventListener("resize", changeDivider);
})


