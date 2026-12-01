//Transition de page
function loadPage(url, direction) {
    const container = document.querySelector(".corps");
    if (!container)
        return;
    const transitionDiv = document.createElement("div");
    transitionDiv.classList.add("page-transition", `slide-${direction}-in`);
    fetch(url)
        .then((res) => res.text())
        .then((html) => {
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = html;
        const newContent = tempDiv.querySelector(".corps") ?? tempDiv;
        transitionDiv.innerHTML = newContent.innerHTML;
        container.appendChild(transitionDiv);
        window.setTimeout(() => {
            transitionDiv.classList.add("show");
        }, 50);
        window.setTimeout(() => {
            container.innerHTML = "";
            container.appendChild(transitionDiv);
            transitionDiv.classList.remove("page-transition", `slide-${direction}-in`, "show");
        }, 700);
    })
        .catch((err) => {
        console.error("Erreur chargement page:", err);
    });
}
// Nav mobile
function faireApparaitre() {
    document.getElementById("menu-nav-mobile")?.classList.toggle("montrer");
}
document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement) ||
        (!target.matches("#ouverture") && !target.matches("#img-ouverture"))) {
        const openDropdown = document.getElementById("menu-nav-mobile");
        if (openDropdown?.classList.contains("montrer")) {
            openDropdown.classList.remove("montrer");
        }
    }
});
//  Dragon 
function couleurInfini() {
    return {
        r: Math.round(Math.random() * 255),
        g: Math.round(Math.random() * 255),
        b: Math.round(Math.random() * 255),
    };
}
function positionrdn() {
    const btn = document.querySelector("#btnbouge");
    if (!btn)
        return;
    const y = Math.round(Math.random() * 80);
    const x = Math.round(Math.random() * 80);
    btn.style.left = `${x}%`;
    btn.style.top = `${y}%`;
    const { r, g, b } = couleurInfini();
    btn.style.color = `rgb(${r},${g},${b})`;
}
document.addEventListener("mouseover", (event) => {
    if (event.target instanceof HTMLElement && event.target.matches("#btnbouge")) {
        positionrdn();
    }
});
document.addEventListener("click", (event) => {
    if (event.target instanceof HTMLElement && event.target.matches("#btnbouge")) {
        const boiteMessage = document.querySelector("#divmessage");
        if (!boiteMessage)
            return;
        const message = document.createElement("p");
        message.textContent =
            "Bravo vous avez attraper le dragon. En espérant que vous l'ayez fait sans tricher. Vous n'avez rien gagné si ce n'est le droit de recommencer";
        message.style.color = "rgb(243, 158, 22)";
        boiteMessage.appendChild(message);
    }
});
// Formulaire de contact
const ENDPOINT_FORMSPREE = "https://formspree.io/f/xppdgeod";
document.addEventListener("submit", (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || form.id !== "formulaire-contact") {
        return;
    }
    event.preventDefault();
    const confirmation = form.querySelector("#messageconfirmation");
    const bouton = form.querySelector("#boutonenvoi");
    if (!confirmation || !bouton)
        return;
    bouton.disabled = true;
    confirmation.hidden = false;
    confirmation.textContent = "Envoi en cours…";
    fetch(ENDPOINT_FORMSPREE, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
    })
        .then((reponse) => {
        if (!reponse.ok) {
            throw new Error(`Statut ${reponse.status}`);
        }
        form.reset();
        confirmation.textContent =
            "Merci ! Votre message a bien été envoyé, je vous répondrai dès que possible.";
    })
        .catch(() => {
        confirmation.textContent =
            "Une erreur est survenue pendant l'envoi. Réessayez ou écrivez directement à ghis.cost@gmail.com.";
    })
        .finally(() => {
        bouton.disabled = false;
    });
});
Object.assign(window, { loadPage, faireApparaitre });
