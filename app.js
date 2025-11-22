function CreateNode(element, depth = 0) {
  element.classList.add("node")
  element.addEventListener("click", function(e) {
    e.stopPropagation();
    if (element.dataset.split === "true")
    element.dataset.split = "true"; 

    element.innerHTML = " "; 

    const left = document.createElement("div");
    const right = document.createElement("div");
    
    //complte later, i need to eat first
