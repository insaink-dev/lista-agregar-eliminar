const agregar = document.querySelector(".agregar");
const eliminar = document.querySelector(".eliminar");
const contador = document.querySelector(".contador");
const lista = document.querySelector(".lista");

const actualizarContador = () => {
    contador.innerHTML = `Elementos de la Lista: <b>${lista.children.length}</b>`;
};

agregar.addEventListener("click", () => {
    const fragmento = document.createDocumentFragment();

    if (lista.children.length + 20 > 100) {
        alert("El limite es 100 elementos");
        return;
    }

    for (let i = 0; i < 20; i++) {
        const elementoLi = document.createElement("li");
        elementoLi.textContent = "Hola mundo desde JavaScript";
        elementoLi.style.listStyle = "none";
        elementoLi.style.fontSize = "18px";

        elementoLi.addEventListener("mouseover", () => {
            const r = Math.trunc(Math.random() * 256);
            const g = Math.trunc(Math.random() * 256);
            const b = Math.trunc(Math.random() * 256);
            const color = `rgb(${r}, ${g}, ${b})`;

            elementoLi.style.backgroundColor = color;
            elementoLi.style.width = "242px";
        });

        elementoLi.addEventListener("mouseout", () => {
            elementoLi.style.backgroundColor = "";
        });

        fragmento.appendChild(elementoLi);
    }

    lista.appendChild(fragmento);
    actualizarContador();
});

eliminar.addEventListener("click", () => {
    lista.replaceChildren();
    actualizarContador();
});
